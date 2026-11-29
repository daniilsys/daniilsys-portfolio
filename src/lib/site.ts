export type Locale = "en" | "fr";

export const SITE_URL = "https://daniilsys.dev";
export const SITE_NAME = "Daniil Issaev";

/** Bump when the home page content changes (used by the sitemap). */
export const SITE_UPDATED = "2026-11-29";

export const LINKS = {
  github: "https://github.com/daniilsys",
  linkedin: "https://www.linkedin.com/in/daniil-issaev-0aa3123b0",
  email: "daniil.issaev@epitech.eu",
  discord: "https://discord.com/users/1153408586026856468",
  source: "https://github.com/daniilsys/daniilsys-portfolio",
} as const;

export const CV: Record<Locale, string> = {
  en: "/cv/CV_Daniil_Issaev_EN.pdf",
  fr: "/cv/CV_Daniil_Issaev_FR.pdf",
};

export const SITE_TITLE: Record<Locale, string> = {
  en: "Daniil Issaev | Software Engineer",
  fr: "Daniil Issaev | Software Engineer",
};

export const SITE_DESCRIPTION: Record<Locale, string> = {
  en: "Software engineer working on systems, backend & cloud (Rust, C, TypeScript), student at Epitech Mulhouse. Looking for a 6-month internship from July to December 2027, open to freelance missions.",
  fr: "Software engineer orienté systèmes, backend & cloud (Rust, C, TypeScript), étudiant à Epitech Mulhouse. Recherche un stage de 6 mois de juillet à décembre 2027, ouvert aux missions freelance.",
};

/** Title of an inner page, matching the `title.template` of the root layout. */
export function pageTitle(title: string) {
  return `${title} | ${SITE_NAME}`;
}
