"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { Translate } from "@/lib/i18n";
import type { Locale } from "@/lib/site";
import { CvButton, SocialLinks } from "@/components/QuickLinks";
import { MailIcon } from "@/components/icons";

const subscribeScroll = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
};

/** True once the page is scrolled past the top of the hero. */
export function useScrolled(threshold = 80) {
  return useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > threshold,
    () => false,
  );
}

export const NAV_SECTIONS = [
  { id: "about-section", key: "nav.about" },
  { id: "projects", key: "nav.projects" },
  { id: "client-work", key: "nav.clientWork" },
] as const;

export function LangToggle({
  locale,
  toggle,
  t,
  className = "",
}: {
  locale: Locale;
  toggle: () => void;
  t: Translate;
  className?: string;
}) {
  return (
    <button
      onClick={toggle}
      className={`tracking-[0.15em] uppercase border border-border px-3 py-1.5 text-fg-muted/70 hover:text-accent hover:border-accent transition-colors duration-150 cursor-pointer ${className}`}
      aria-label={t("lang.switch")}
    >
      {locale === "en" ? "FR" : "EN"}
    </button>
  );
}

export default function NavBar({
  onContact,
  t,
  locale,
  toggle,
}: {
  onContact: () => void;
  t: Translate;
  locale: Locale;
  toggle: () => void;
}) {
  const visible = useScrolled();
  const [active, setActive] = useState("");

  useEffect(() => {
    const observers = NAV_SECTIONS.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { threshold: 0.3 },
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <nav
      className={`navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
      }`}
      aria-label={t("nav.label")}
      inert={!visible}
    >
      <div className="flex items-center justify-between gap-3 px-4 sm:px-6 md:px-16 lg:px-24 h-12">
        <a
          href="#main-content"
          className="text-[11px] tracking-[0.2em] uppercase text-fg-muted/60 hover:text-accent transition-colors duration-150"
        >
          daniil
        </a>
        <div className="flex items-center gap-2 sm:gap-3 md:gap-5">
          <div className="hidden lg:flex items-center gap-6 mr-2">
            {NAV_SECTIONS.map(({ id, key }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`text-[10px] tracking-[0.18em] uppercase transition-colors duration-150 ${
                  active === id ? "text-accent" : "text-fg-muted/50 hover:text-fg-muted"
                }`}
              >
                {t(key)}
              </a>
            ))}
          </div>
          <div className="flex items-center">
            <SocialLinks compact />
          </div>
          <CvButton size="sm" />
          <button
            onClick={onContact}
            className="hidden sm:inline-block text-[10px] tracking-[0.18em] uppercase text-fg-muted border border-border px-3 py-1.5 hover:text-accent hover:border-accent transition-colors duration-150 cursor-pointer"
          >
            {t("contactMe")}
          </button>
          <button
            onClick={onContact}
            aria-label={t("contactMe")}
            title={t("contactMe")}
            className="sm:hidden p-1.5 text-fg-muted/60 hover:text-accent transition-colors duration-150 cursor-pointer"
          >
            <MailIcon className="w-4 h-4" />
          </button>
          <LangToggle locale={locale} toggle={toggle} t={t} className="text-[10px]" />
        </div>
      </div>
    </nav>
  );
}
