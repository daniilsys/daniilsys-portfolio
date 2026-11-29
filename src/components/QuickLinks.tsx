"use client";

import { useI18n } from "@/lib/i18n";
import { CV, LINKS, type Locale } from "@/lib/site";
import { track } from "@/lib/analytics";
import { DownloadIcon, GitHubIcon, LinkedInIcon } from "./icons";

const other = (l: Locale): Locale => (l === "en" ? "fr" : "en");

/**
 * CV download in the site's language, labelled with that language. The `md`
 * variant adds a small segment for the other language; the compact navbar
 * variant leaves it out so it never sits next to the language toggle.
 */
export function CvButton({ size = "md" }: { size?: "sm" | "md" }) {
  const { locale, t } = useI18n();
  const alt = other(locale);
  const pad = size === "sm" ? "px-2.5 py-1.5 text-[10px]" : "px-5 py-3 text-xs";

  return (
    <span className="inline-flex items-stretch border border-accent/60">
      <a
        href={CV[locale]}
        download
        aria-label={t("cv.aria")}
        onClick={() => track("cv_download", { lang: locale })}
        className={`inline-flex items-center gap-2 tracking-[0.18em] uppercase bg-accent text-bg hover:bg-accent/80 transition-colors duration-150 ${pad}`}
      >
        <DownloadIcon className={size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"} />
        {size === "sm" ? "CV" : t("cv.download")}
        {/* The language of the file this button serves, i.e. the site's language */}
        <span className="border-l border-bg/30 pl-2">{locale}</span>
      </a>
      {size === "md" && (
        <a
          href={CV[alt]}
          download
          aria-label={t("cv.otherAria")}
          title={t("cv.otherAria")}
          onClick={() => track("cv_download", { lang: alt })}
          className="inline-flex items-center tracking-[0.15em] uppercase text-fg-muted hover:text-accent hover:bg-accent/10 transition-colors duration-150 px-3 py-3 text-[10px]"
        >
          {alt}
        </a>
      )}
    </span>
  );
}

const SOCIALS = [
  { key: "github", label: "GitHub", href: LINKS.github, Icon: GitHubIcon },
  { key: "linkedin", label: "LinkedIn", href: LINKS.linkedin, Icon: LinkedInIcon },
] as const;

/** GitHub + LinkedIn links. `compact` shows icons only (navbar). */
export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <>
      {SOCIALS.map(({ key, label, href, Icon }) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          onClick={() => track("outbound_click", { target: key })}
          className={
            compact
              ? "p-1.5 text-fg-muted/60 hover:text-accent transition-colors duration-150"
              : "inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-fg-muted border border-border px-4 py-3 hover:text-accent hover:border-accent transition-colors duration-150"
          }
        >
          <Icon className="w-4 h-4" />
          {!compact && <span>{label}</span>}
        </a>
      ))}
    </>
  );
}
