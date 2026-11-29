"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import type { ProjectStats } from "@/lib/stats";
import { CvButton, SocialLinks } from "@/components/QuickLinks";
import { LangToggle } from "@/components/home/NavBar";
import { BackIcon, CrateIcon, ForkIcon, StarIcon } from "@/components/icons";

/** Shared chrome of the /projects/<slug> pages: nav, quick links, scroll reveals. */
export default function CaseStudyShell({ children }: { children: React.ReactNode }) {
  const { locale, toggle, t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);

  // Land at the top without the global smooth scroll
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = "";
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    const sections = ref.current.querySelectorAll(".section-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <nav
        aria-label={t("nav.label")}
        className="navbar fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-16 lg:px-24 h-14 flex items-center justify-between gap-3"
      >
        <Link
          href="/#projects"
          className="text-xs tracking-[0.2em] uppercase text-fg-muted hover:text-accent transition-colors duration-150 flex items-center gap-2"
        >
          <BackIcon />
          {t("back")}
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center">
            <SocialLinks compact />
          </div>
          <CvButton size="sm" />
          <LangToggle locale={locale} toggle={toggle} t={t} className="text-[10px]" />
        </div>
      </nav>

      <main id="main-content" className="min-h-screen pt-32 pb-24 px-6 md:px-16 lg:px-24">
        {children}
      </main>
    </div>
  );
}

/** Live repository / crate numbers from the server. Missing values are not shown. */
export function LiveStats({ stats }: { stats: ProjectStats | null }) {
  const { t } = useI18n();
  if (!stats) return null;

  const items = [
    stats.stars ? { Icon: StarIcon, value: stats.stars, label: t("stars") } : null,
    stats.forks ? { Icon: ForkIcon, value: stats.forks, label: t("forks") } : null,
    stats.downloads ? { Icon: CrateIcon, value: stats.downloads, label: t("downloads") } : null,
  ].filter((i) => i !== null);

  if (!items.length && !stats.version) return null;

  return (
    <div className="flex flex-wrap items-center gap-6 mt-6">
      {items.map(({ Icon, value, label }) => (
        <div key={label} className="flex items-center gap-2 text-sm text-fg-muted/60">
          <Icon className="w-4 h-4 text-accent/60" />
          <span className="text-fg/70 tabular-nums">{value}</span>
          <span className="text-[10px] tracking-[0.1em] uppercase">{label}</span>
        </div>
      ))}
      {stats.version && (
        <div className="text-sm text-fg-muted/60">
          <span className="text-accent/60">v</span>
          <span className="text-fg/70">{stats.version}</span>
        </div>
      )}
    </div>
  );
}
