import type { Project } from "./projects";

/**
 * Live GitHub / crates.io numbers, fetched on the server and cached with ISR.
 * Every field is optional: a failed or rate-limited call leaves it out, and the
 * UI hides the matching badge instead of showing 0.
 */
export interface ProjectStats {
  stars?: number;
  forks?: number;
  downloads?: number;
  version?: string;
}

export const STATS_REVALIDATE = 3600;

async function getJson(url: string, headers: Record<string, string>): Promise<unknown> {
  try {
    const res = await fetch(url, {
      headers,
      next: { revalidate: STATS_REVALIDATE },
      signal: AbortSignal.timeout(5000),
    });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

async function getRepoStats(repo: string): Promise<ProjectStats> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  // Optional: lifts the 60 requests/hour unauthenticated limit.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const data = (await getJson(`https://api.github.com/repos/${repo}`, headers)) as {
    stargazers_count?: unknown;
    forks_count?: unknown;
  } | null;
  if (!data) return {};
  return {
    ...(isNum(data.stargazers_count) && { stars: data.stargazers_count }),
    ...(isNum(data.forks_count) && { forks: data.forks_count }),
  };
}

async function getCrateStats(crate: string): Promise<ProjectStats> {
  // crates.io rejects requests without a descriptive User-Agent.
  const data = (await getJson(`https://crates.io/api/v1/crates/${crate}`, {
    "User-Agent": "daniilsys.dev portfolio (https://daniilsys.dev)",
  })) as { crate?: { downloads?: unknown; max_stable_version?: unknown; max_version?: unknown } } | null;
  const c = data?.crate;
  if (!c) return {};
  const version = c.max_stable_version || c.max_version;
  return {
    ...(isNum(c.downloads) && { downloads: c.downloads }),
    ...(typeof version === "string" && { version }),
  };
}

export async function getProjectStats(project: Project): Promise<ProjectStats | null> {
  const [gh, crate] = await Promise.all([
    project.repo ? getRepoStats(project.repo) : {},
    project.crate ? getCrateStats(project.crate) : {},
  ]);
  const stats = { ...gh, ...crate };
  return Object.keys(stats).length ? stats : null;
}

export async function getAllProjectStats(projects: Project[]) {
  const entries = await Promise.all(
    projects.map(async (p) => [p.slug, await getProjectStats(p)] as const),
  );
  return Object.fromEntries(entries) as Record<string, ProjectStats | null>;
}
