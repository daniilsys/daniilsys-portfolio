"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Translate } from "@/lib/i18n";
import type { Locale } from "@/lib/site";
import { projectHref, type Project } from "@/lib/projects";
import type { ProjectStats } from "@/lib/stats";
import { track } from "@/lib/analytics";
import { CrateIcon, StarIcon } from "@/components/icons";

const ALL = "__all";

/** Tags actually used by the listed projects, most frequent first. */
function tagFilters(projects: Project[]) {
  const counts = new Map<string, number>();
  for (const p of projects) for (const tag of p.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export default function ProjectList({
  projects,
  stats,
  t,
  locale,
}: {
  projects: Project[];
  stats: Record<string, ProjectStats | null>;
  t: Translate;
  locale: Locale;
}) {
  const [filter, setFilter] = useState<string>(ALL);
  const filters = useMemo(() => tagFilters(projects), [projects]);
  const visible =
    filter === ALL ? projects : projects.filter((p) => p.tags.includes(filter));

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-16">
        <h2 className="text-xs tracking-[0.2em] uppercase text-fg-muted">{t("projects")}</h2>
        {filters.length > 1 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label={t("filter.label")}>
            {[[ALL, projects.length] as const, ...filters].map(([value, count]) => (
              <button
                key={value}
                aria-pressed={filter === value}
                onClick={() => {
                  track("stack_filter", { stack: value === ALL ? "All" : value });
                  setFilter(value);
                }}
                className={`text-[10px] tracking-[0.12em] uppercase px-3 py-1.5 border transition-colors duration-150 cursor-pointer ${
                  filter === value
                    ? "border-accent text-accent"
                    : "border-border text-fg-muted/50 hover:border-fg-muted/30 hover:text-fg-muted"
                }`}
              >
                {value === ALL ? t("filter.all") : value}
                <span className="ml-1.5 opacity-50 tabular-nums">{count}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <ul className="border-t border-border">
        {visible.map((project, i) => (
          <li key={project.slug}>
            <ProjectRow
              project={project}
              stats={stats[project.slug] ?? null}
              index={i}
              t={t}
              locale={locale}
            />
          </li>
        ))}
      </ul>
    </>
  );
}

function ProjectRow({
  project,
  stats,
  index,
  t,
  locale,
}: {
  project: Project;
  stats: ProjectStats | null;
  index: number;
  t: Translate;
  locale: Locale;
}) {
  const href = projectHref(project);
  const internal = Boolean(project.caseStudy);
  const stars = stats?.stars ? stats.stars : undefined;
  const downloads = stats?.downloads ? stats.downloads : undefined;

  const inner = (
    <div
      data-project-row
      style={{ "--i": index } as React.CSSProperties}
      className={`group border-b border-border ${project.featured ? "py-8 md:py-10" : "py-6 md:py-8"}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)_minmax(0,340px)] gap-4 md:gap-8 items-start md:items-center">
        <div>
          <div className="flex items-center gap-3">
            <h3 className="text-base md:text-lg font-normal tracking-[-0.01em] group-hover:text-accent transition-colors duration-150">
              {project.name}
            </h3>
            {project.featured && (
              <span className="text-[10px] tracking-[0.1em] uppercase text-bg bg-accent px-2 py-0.5">
                {t("featured")}
              </span>
            )}
          </div>

          <span
            className="flex items-center gap-2 mt-2.5"
            title={t("complexity.hint")}
            role="img"
            aria-label={`${t("complexity")} ${project.complexity}/5 - ${t("complexity.hint")}`}
          >
            <span className="text-[10px] tracking-[0.15em] uppercase text-fg-muted/60">
              {t("complexity")}
            </span>
            <span className="flex gap-[3px]" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <span
                  key={i}
                  className={`block w-3 h-[5px] ${i < project.complexity ? "bg-accent shadow-[0_0_4px_var(--color-accent)]" : "bg-border"}`}
                />
              ))}
            </span>
          </span>

          {(stars || downloads) && (
            <div className="flex items-center gap-2 mt-3">
              {stars && (
                <span
                  className="flex items-center gap-1.5 text-xs tracking-[0.05em] text-fg border border-accent/40 px-2 py-0.5 tabular-nums"
                  aria-label={`${stars} ${t("stars")}`}
                >
                  <StarIcon className="w-3.5 h-3.5 text-accent" />
                  {stars}
                </span>
              )}
              {downloads && (
                <span
                  className="flex items-center gap-1.5 text-xs tracking-[0.05em] text-fg border border-border px-2 py-0.5 tabular-nums"
                  aria-label={`${downloads} ${t("downloads")}`}
                >
                  <CrateIcon className="w-3.5 h-3.5 text-fg-muted" />
                  {downloads}
                </span>
              )}
              {stats?.version && (
                <span className="text-xs tracking-[0.05em] text-fg-muted">v{stats.version}</span>
              )}
            </div>
          )}
        </div>

        <div>
          <p className="font-[family-name:var(--font-body)] text-xs md:text-sm text-fg-muted leading-relaxed max-w-[720px]">
            {project.desc[locale]}
          </p>
          <span className="text-[10px] tracking-[0.15em] uppercase text-accent md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-200 mt-1.5 inline-block">
            {internal ? t("caseStudy") : project.url ? t("website") : t("source")}
          </span>
        </div>

        <ul className="flex flex-wrap gap-2 md:justify-end" aria-label="Stack">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="text-[10px] tracking-[0.1em] uppercase text-fg-muted/70 border border-border/60 px-2 py-1"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const onClick = () => track("project_opened", { project: project.slug });

  return internal ? (
    <Link href={href} className="group block" onClick={onClick}>
      {inner}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group block" onClick={onClick}>
      {inner}
    </a>
  );
}
