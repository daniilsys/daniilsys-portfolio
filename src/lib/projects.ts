import type { Locale } from "./site";

type Localized = Record<Locale, string>;

export interface Project {
  slug: string;
  name: string;
  desc: Localized;
  /** Main languages / domain of the project. Drives the stack filter. */
  tags: string[];
  /** Tech shown on the card. */
  stack: string[];
  /** Self-rated technical complexity and time invested, out of 5. */
  complexity: number;
  featured?: boolean;
  /** GitHub "owner/repo", used for live stars. */
  repo?: string;
  /** crates.io crate name, used for live downloads. */
  crate?: string;
  /** External link when there is no internal case study. */
  url?: string;
  /** Internal case study at /projects/<slug>. */
  caseStudy?: {
    title: Localized;
    description: Localized;
    /** Last content update, for the sitemap. */
    updated: string;
  };
}

export const projects: Project[] = [
  {
    slug: "epiplan",
    name: "epiplan",
    desc: {
      en: "MCP server that lets an AI agent read the my.epitech.eu planning and register to activities, with dry runs, guardrails enforced in code and Microsoft SSO login.",
      fr: "Serveur MCP qui permet à un agent IA de lire le planning my.epitech.eu et de s'inscrire aux activités, avec dry runs, garde-fous dans le code et connexion SSO Microsoft.",
    },
    tags: ["Python"],
    stack: ["Python", "MCP", "Playwright", "Docker"],
    complexity: 3,
    featured: true,
    repo: "daniilsys/epiplan",
    caseStudy: {
      title: {
        en: "epiplan: MCP server for the Epitech planning",
        fr: "epiplan : serveur MCP pour le planning Epitech",
      },
      description: {
        en: "Case study: an open source MCP server that lets an AI agent read the my.epitech.eu planning and register to activities, with dry runs, guardrails and silent Microsoft SSO.",
        fr: "Étude de cas : un serveur MCP open source qui permet à un agent IA de lire le planning my.epitech.eu et de s'inscrire aux activités, avec dry runs, garde-fous et SSO Microsoft silencieux.",
      },
      updated: "2026-11-29",
    },
  },
  {
    slug: "diself",
    name: "diself",
    desc: {
      en: "Async Rust library for Discord selfbot automation, published on crates.io: typed gateway events, automatic reconnection and a rate-limit aware HTTP client.",
      fr: "Bibliothèque Rust asynchrone pour l'automatisation de selfbots Discord, publiée sur crates.io : événements gateway typés, reconnexion automatique et client HTTP conscient des rate limits.",
    },
    tags: ["Rust"],
    stack: ["Rust", "Tokio", "WebSocket"],
    complexity: 3,
    featured: true,
    repo: "daniilsys/diself",
    crate: "diself",
    caseStudy: {
      title: {
        en: "diself: async Rust library for Discord automation",
        fr: "diself : bibliothèque Rust async pour l'automatisation Discord",
      },
      description: {
        en: "Case study: diself, an async Rust crate built on tokio with 60+ typed gateway events, session resumption, exponential backoff and a rate-limit aware REST client.",
        fr: "Étude de cas : diself, une crate Rust async construite sur tokio avec 60+ événements gateway typés, reprise de session, backoff exponentiel et client REST conscient des rate limits.",
      },
      updated: "2026-11-29",
    },
  },
  {
    slug: "homelab",
    name: "homelab",
    desc: {
      en: "Self-hosted server and local smart home: Debian 13, services isolated with Docker Compose, zero ports exposed to the Internet (Tailscale only), encrypted nightly off-site backups with restic.",
      fr: "Serveur auto-hébergé et domotique locale : Debian 13, services isolés avec Docker Compose, aucun port exposé sur Internet (Tailscale uniquement), sauvegardes nocturnes chiffrées hors site avec restic.",
    },
    tags: ["Infra"],
    stack: ["Linux", "Docker", "Tailscale", "Home Assistant", "Zigbee", "Restic"],
    complexity: 3,
    caseStudy: {
      title: {
        en: "Homelab & Smart Home: self-hosted infrastructure",
        fr: "Homelab & domotique : infrastructure auto-hébergée",
      },
      description: {
        en: "Case study: a Debian 13 home server running Docker Compose services with zero ports exposed to the Internet, Tailscale-only access, encrypted off-site restic backups and a fully local Home Assistant smart home.",
        fr: "Étude de cas : un serveur Debian 13 qui fait tourner des services Docker Compose sans aucun port exposé sur Internet, accessible uniquement via Tailscale, avec sauvegardes restic chiffrées hors site et une domotique Home Assistant 100 % locale.",
      },
      updated: "2026-11-29",
    },
  },
  {
    slug: "gitem",
    name: "gitem",
    desc: {
      en: "Local-first desktop note-taking app. Turns Markdown notes into spaced-repetition flashcards (FSRS), while notes stay plain .md files on disk.",
      fr: "Application desktop de prise de notes local-first. Transforme les notes Markdown en flashcards à répétition espacée (FSRS), les notes restant de simples fichiers .md.",
    },
    tags: ["Rust", "TypeScript"],
    stack: ["Tauri 2", "Rust", "React", "SQLite"],
    complexity: 4,
    repo: "daniilsys/gitem",
    url: "https://gitem.daniilsys.dev",
  },
  {
    slug: "cleanapp",
    name: "cleanapp",
    desc: {
      en: "Cross-platform Rust CLI that finds and removes leftover files from uninstalled apps on macOS, Linux and Windows.",
      fr: "CLI Rust cross-platform qui trouve et supprime les fichiers résiduels d'apps désinstallées sur macOS, Linux et Windows.",
    },
    tags: ["Rust"],
    stack: ["Rust", "CLI"],
    complexity: 2,
    repo: "daniilsys/cleanapp",
    caseStudy: {
      title: {
        en: "cleanapp: Rust CLI to remove leftover app files",
        fr: "cleanapp : CLI Rust pour supprimer les fichiers résiduels",
      },
      description: {
        en: "Case study: cleanapp, a cross-platform Rust CLI that scans platform-specific paths for files left behind by uninstalled apps and removes them after confirmation.",
        fr: "Étude de cas : cleanapp, une CLI Rust cross-platform qui analyse les chemins propres à chaque OS pour trouver les fichiers laissés par les apps désinstallées et les supprime après confirmation.",
      },
      updated: "2026-11-29",
    },
  },
  {
    slug: "kerak",
    name: "kerak",
    desc: {
      en: "AI nutrition assistant: calorie tracking, recipe generation and weekly meal planning, with an Express + Prisma API driven by Mistral AI.",
      fr: "Assistant nutrition IA : suivi calorique, génération de recettes et planning hebdomadaire, avec une API Express + Prisma pilotée par Mistral AI.",
    },
    tags: ["TypeScript"],
    stack: ["React Native", "Express", "Prisma", "Mistral AI"],
    complexity: 4,
    repo: "daniilsys/kerak",
    caseStudy: {
      title: {
        en: "kerak: AI nutrition assistant",
        fr: "kerak : assistant nutrition IA",
      },
      description: {
        en: "Case study: kerak, a React Native app and Express + Prisma + PostgreSQL API that logs meals in plain language and builds meal plans with Mistral AI.",
        fr: "Étude de cas : kerak, une app React Native et une API Express + Prisma + PostgreSQL qui enregistre les repas en langage naturel et construit des plannings avec Mistral AI.",
      },
      updated: "2026-11-29",
    },
  },
];

export type CaseStudyProject = Project & { caseStudy: NonNullable<Project["caseStudy"]> };

export const caseStudies = projects.filter(
  (p): p is CaseStudyProject => p.caseStudy !== undefined,
);

export function getCaseStudy(slug: string) {
  return caseStudies.find((p) => p.slug === slug);
}

export function projectHref(p: Project) {
  return p.caseStudy ? `/projects/${p.slug}` : p.url ?? `https://github.com/${p.repo}`;
}
