"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useI18n } from "@/lib/i18n";
import { projects } from "@/lib/projects";
import type { ProjectStats } from "@/lib/stats";
import { track, trackScroll } from "@/lib/analytics";
import { CvButton, SocialLinks } from "@/components/QuickLinks";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { LINKS, CV } from "@/lib/site";
import HeroConstellation from "./HeroConstellation";
import TelegramShowcase from "./TelegramShowcase";
import ContactModal from "./ContactModal";
import ProjectList from "./ProjectList";
import NavBar, { LangToggle, useScrolled } from "./NavBar";

const NAME = "daniil";

const SCRAMBLE_CHARS = "!@#$%&*_+-=[]{}|;:.<>?";

/** Decodes a heading in place (600 ms), once, when its section is revealed. */
function scrambleText(el: HTMLElement) {
  const original = el.textContent || "";
  const duration = 600;
  const start = performance.now();

  function update(now: number) {
    const progress = Math.min((now - start) / duration, 1);
    const resolved = Math.floor(progress * original.length);

    let result = "";
    for (let i = 0; i < original.length; i++) {
      if (original[i] === " ") result += " ";
      else if (i < resolved) result += original[i];
      else result += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
    }
    el.textContent = result;

    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = original;
  }

  requestAnimationFrame(update);
}

const clientWork = [
  {
    name: "PC Optimization Tool",
    descKey: "desc.pc-optim" as const,
    stack: ["Rust", "Tauri", "React"],
  },
];

const PARTICLES = [
  { top: "20%", left: "10%", dur: "7s", delay: "0s" },
  { top: "60%", left: "85%", dur: "9s", delay: "2s" },
  { top: "45%", left: "50%", dur: "10s", delay: "4s" },
];

export default function Home({ stats }: { stats: Record<string, ProjectStats | null> }) {
  const { t, locale, toggle } = useI18n();
  const sectionsRef = useRef<HTMLDivElement>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const scrolled = useScrolled();

  useEffect(() => trackScroll(), []);

  const openContact = useCallback(() => {
    track("contact_opened");
    setContactOpen(true);
  }, []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  // Section reveal + heading scramble on first view
  useEffect(() => {
    if (!sectionsRef.current) return;
    const sections = sectionsRef.current.querySelectorAll(".section-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).classList.add("visible");
          const h2 = (entry.target as HTMLElement).querySelector("h2");
          if (h2 && !h2.dataset.scrambled) {
            h2.dataset.scrambled = "1";
            scrambleText(h2);
          }
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Hero cursor glow + grid parallax
  const heroRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const glow = glowRef.current;
    const grid = gridRef.current;
    if (!hero || !glow) return;

    let rafId = 0;
    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        glow.style.setProperty("--glow-x", `${x}px`);
        glow.style.setProperty("--glow-y", `${y}px`);
        if (grid) {
          grid.style.setProperty("--grid-x", `${(x / rect.width - 0.5) * -15}px`);
          grid.style.setProperty("--grid-y", `${(y / rect.height - 0.5) * -15}px`);
        }
      });
    };
    const handleEnter = () => glow.classList.add("active");
    const handleLeave = () => {
      glow.classList.remove("active");
      if (grid) {
        grid.style.setProperty("--grid-x", "0px");
        grid.style.setProperty("--grid-y", "0px");
      }
    };

    hero.addEventListener("mousemove", handleMove, { passive: true });
    hero.addEventListener("mouseenter", handleEnter);
    hero.addEventListener("mouseleave", handleLeave);
    return () => {
      cancelAnimationFrame(rafId);
      hero.removeEventListener("mousemove", handleMove);
      hero.removeEventListener("mouseenter", handleEnter);
      hero.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div ref={sectionsRef}>
      <div className="grain-overlay" aria-hidden="true" />

      <NavBar onContact={openContact} t={t} locale={locale} toggle={toggle} />

      <main id="main-content" className="min-h-screen relative">
        {!scrolled && (
          <LangToggle
            locale={locale}
            toggle={toggle}
            t={t}
            className="fixed top-8 right-6 md:right-16 lg:right-24 z-40 text-xs"
          />
        )}

        {/* ── Hero ── */}
        <section
          ref={heroRef}
          className="min-h-[100svh] flex flex-col justify-center md:justify-end px-6 pt-24 pb-16 md:px-16 lg:px-24 relative overflow-hidden"
        >
          <div ref={glowRef} className="hero-glow" aria-hidden="true" />
          <div ref={gridRef} className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />

          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            {PARTICLES.map((p, i) => (
              <div
                key={i}
                className="hero-particle"
                style={{ top: p.top, left: p.left, "--dur": p.dur, "--delay": p.delay } as React.CSSProperties}
              />
            ))}
          </div>

          <div className="hero-enter w-full relative z-10 pointer-events-none">
            <div className="winner-badge mb-5 flex w-fit max-w-full flex-col items-stretch sm:flex-row border border-accent/60 bg-accent/10 text-[10px] sm:text-[11px] md:text-xs font-medium tracking-[0.15em] sm:tracking-[0.2em] uppercase text-accent">
              <span className="flex items-center gap-2 px-3 py-1.5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M8 4h8v6a4 4 0 0 1-8 0V4Z" />
                  <path d="M8 6H5v1.5A3 3 0 0 0 8 10.5" />
                  <path d="M16 6h3v1.5a3 3 0 0 1-3 3" />
                  <path d="M12 14v3" />
                  <path d="M8.5 20h7" />
                  <path d="M10 17h4v3h-4z" />
                </svg>
                <span>
                  {t("winner")} ·{" "}
                  <a
                    href="https://www.rhinetech-ctf.eu/"
                    onClick={() => track("winner_badge_click")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-accent/40 underline-offset-4 hover:decoration-accent transition-colors duration-150"
                  >
                    RhineTech CTF
                  </a>
                </span>
              </span>
              <span className="prize-wow flex items-center justify-center px-3 py-1.5 text-xs sm:text-sm md:text-base font-semibold tracking-[0.1em] sm:tracking-[0.12em] text-bg">
                <span className="relative z-10">{t("winnerPrize")}</span>
              </span>
            </div>

            <div
              className="glitch-container text-[clamp(3.5rem,12vw,9rem)] font-light leading-[0.85] tracking-[-0.05em]"
              data-text={NAME}
            >
              <h1 className="w-fit text-fg">
                {NAME}
                <span className="sr-only"> Issaev, {t("role")}</span>
              </h1>
            </div>

            <div className="h-px w-full max-w-[300px] bg-accent/40 mt-6" />

            <p className="mt-6 flex items-center gap-2 text-base md:text-xl text-fg tracking-wide" aria-hidden="true">
              {t("role")}
              <span className="cursor-blink text-accent">_</span>
            </p>
            <p className="mt-2 text-[11px] md:text-xs tracking-[0.18em] uppercase text-fg-muted">
              {t("roleStack")}
            </p>

            <div className="mt-8 flex flex-col gap-2">
              <p className="flex items-center gap-2 text-[11px] md:text-xs tracking-[0.15em] uppercase text-accent">
                <span className="available-dot" aria-hidden="true" />
                {t("status.internship")}
              </p>
              <p className="text-[10px] md:text-[11px] tracking-[0.15em] uppercase text-fg-muted/70 pl-[14px]">
                {t("status.sub")}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3 pointer-events-auto w-fit max-w-full">
              <span className="cta-glow inline-flex">
                <CvButton />
              </span>
              <button
                onClick={openContact}
                className="text-xs tracking-[0.2em] uppercase text-fg border border-fg-muted/40 px-5 py-3 hover:text-accent hover:border-accent transition-colors duration-150 cursor-pointer"
              >
                {t("contactMe")}
              </button>
              <SocialLinks />
            </div>
          </div>

          {/* Constellation: background layer behind the name, scaled up per breakpoint */}
          <div
            className="hidden lg:block absolute top-1/2 -translate-y-1/2 right-[calc(34vw-270px)] z-[1] pointer-events-none origin-center lg:scale-[1.1] xl:scale-[1.4] 2xl:scale-[1.75]"
            aria-hidden="true"
          >
            <div className="pointer-events-auto">
              <HeroConstellation />
            </div>
          </div>

          {/* Legibility veil between the constellation and the text */}
          <div
            className="hidden lg:block absolute inset-y-0 left-0 w-[55%] z-[2] pointer-events-none bg-gradient-to-r from-bg/85 via-bg/40 to-transparent"
            aria-hidden="true"
          />

          <div
            className="absolute top-8 left-6 md:left-16 lg:left-24 z-10 text-[10px] tracking-[0.15em] text-fg-muted/30 uppercase"
            aria-hidden="true"
          >
            47.7508&deg;N 7.3359&deg;E
          </div>
        </section>

        {/* ── About ── */}
        <section id="about-section" className="section-reveal section-divider px-6 py-32 md:px-16 lg:px-24">
          <div className="w-full grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8">
            <h2 className="w-fit h-fit text-xs tracking-[0.2em] uppercase text-fg-muted">{t("about")}</h2>
            <div className="max-w-[640px]">
              <p className="font-[family-name:var(--font-body)] text-sm md:text-base leading-relaxed text-fg/80">
                {t("aboutText1")}
              </p>
              <p className="mt-4 font-[family-name:var(--font-body)] text-sm md:text-base leading-relaxed text-fg/80">
                {t("aboutText2")}
              </p>

              <dl className="mt-10 border-t border-border">
                <AboutRow label={t("internship")}>
                  <span className="text-sm text-fg">{t("internshipDetail")}</span>
                  <span className="text-[10px] tracking-[0.1em] uppercase text-bg bg-accent px-2 py-0.5">
                    {t("internshipBadge")}
                  </span>
                </AboutRow>
                <AboutRow label={t("education")}>
                  <span className="text-sm text-fg">{t("educationDetail")}</span>
                  <span className="text-[10px] tracking-[0.1em] uppercase text-accent/70 border border-accent/30 px-2 py-0.5">
                    {t("student")}
                  </span>
                </AboutRow>
                <AboutRow label={t("freelance")}>
                  <span className="text-sm text-fg-muted">{t("freelanceDetail")}</span>
                </AboutRow>
                <AboutRow label={t("languages")}>
                  <span className="text-sm text-fg-muted">{t("languagesDetail")}</span>
                </AboutRow>
                <AboutRow label={t("award")}>
                  <div className="group flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                    <div className="relative w-56 max-w-full shrink-0 overflow-hidden border border-border">
                      <Image
                        src="/assets/rhinetech-ctf-winners.jpg"
                        alt={t("winnerPhotoAlt")}
                        width={1206}
                        height={795}
                        sizes="224px"
                        className="h-auto w-full grayscale-[40%] transition duration-500 group-hover:grayscale-0"
                      />
                      <span className="absolute left-1 top-1 h-2 w-2 border-l border-t border-accent" aria-hidden="true" />
                      <span className="absolute right-1 bottom-1 h-2 w-2 border-r border-b border-accent" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm text-fg">RhineTech CTF</span>
                      <span className="text-[10px] tracking-[0.1em] uppercase text-fg-muted/60">
                        {t("winnerPlace")}
                      </span>
                      <span className="w-fit text-[10px] tracking-[0.1em] uppercase text-accent/70 border border-accent/30 px-2 py-0.5">
                        {t("winnerPrize")}
                      </span>
                    </div>
                  </div>
                </AboutRow>
              </dl>
            </div>
          </div>
        </section>

        {/* ── Projects ── */}
        <section id="projects" className="section-reveal px-6 py-32 md:px-16 lg:px-24">
          <ProjectList projects={projects} stats={stats} t={t} locale={locale} />
        </section>

        {/* ── Freelance / Client work ── */}
        <section id="client-work" className="section-reveal section-divider px-6 pt-16 pb-32 md:px-16 lg:px-24">
          <h2 className="w-fit text-xs tracking-[0.2em] uppercase text-fg-muted">{t("clientWork")}</h2>
          <p className="mt-4 mb-16 font-[family-name:var(--font-body)] text-sm text-fg-muted/80">
            {t("clientWorkIntro")}
          </p>

          <TelegramShowcase t={t} onContact={openContact} />

          <ul className="mt-20 border-t border-border">
            {clientWork.map((entry, i) => (
              <li
                key={entry.name}
                data-project-row
                style={{ "--i": i } as React.CSSProperties}
                className="group border-b border-border py-6 md:py-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)_minmax(0,340px)] gap-4 md:gap-8 items-start md:items-center">
                  <div className="flex items-center gap-3">
                    <h3 className="text-base md:text-lg font-normal tracking-[-0.01em] group-hover:text-accent transition-colors duration-150">
                      {entry.name}
                    </h3>
                    <span className="text-[10px] tracking-[0.1em] uppercase text-accent/70 border border-accent/30 px-2 py-0.5">
                      {t("client")}
                    </span>
                  </div>
                  <p className="font-[family-name:var(--font-body)] text-xs md:text-sm text-fg-muted leading-relaxed max-w-[720px]">
                    {t(entry.descKey)}
                  </p>
                  <ul className="flex flex-wrap gap-2 md:justify-end" aria-label="Stack">
                    {entry.stack.map((tech) => (
                      <li
                        key={tech}
                        className="text-[10px] tracking-[0.1em] uppercase text-fg-muted/70 border border-border/60 px-2 py-1"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Contact CTA ── */}
        <section
          data-section="contact"
          className="section-reveal px-6 py-24 md:px-16 lg:px-24 border-t border-border flex flex-col items-center text-center gap-6"
        >
          <h2 className="max-w-[640px] text-lg md:text-2xl font-light tracking-[-0.01em] text-fg">
            {t("cta.title")}
          </h2>
          <p className="max-w-[560px] font-[family-name:var(--font-body)] text-sm text-fg-muted">
            {t("cta.text")}
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={openContact}
              className="text-xs tracking-[0.2em] uppercase text-bg bg-accent px-8 py-3 hover:bg-accent/80 transition-colors duration-150 cursor-pointer"
            >
              {t("contactMe")}
            </button>
            <CvButton />
            <SocialLinks />
          </div>
          <p className="text-[10px] tracking-[0.15em] uppercase text-fg-muted/40">{t("responseTime")}</p>
        </section>

        <footer className="px-6 py-8 md:px-16 lg:px-24 border-t border-border flex flex-wrap gap-4 items-center justify-between">
          <p className="text-[10px] tracking-[0.15em] uppercase text-fg-muted/40">Daniil Issaev &mdash; 2026</p>
          <div className="flex flex-wrap items-center gap-6 text-[10px] tracking-[0.15em] uppercase text-fg-muted/40">
            <button onClick={openContact} className="uppercase tracking-[0.15em] hover:text-accent transition-colors duration-150 cursor-pointer">
              {t("contactMe")}
            </button>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent transition-colors duration-150">
              <GitHubIcon className="w-3 h-3" /> GitHub
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent transition-colors duration-150">
              <LinkedInIcon className="w-3 h-3" /> LinkedIn
            </a>
            <a href={CV[locale]} download className="hover:text-accent transition-colors duration-150">
              CV
            </a>
            <a href={LINKS.source} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors duration-150">
              Source
            </a>
          </div>
        </footer>
      </main>

      {contactOpen && <ContactModal onClose={closeContact} t={t} />}
    </div>
  );
}

function AboutRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-border py-4 grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-2 sm:gap-4 items-start sm:items-center">
      <dt className="text-[10px] tracking-[0.15em] uppercase text-fg-muted/50">{label}</dt>
      <dd className="flex flex-wrap items-center gap-3">{children}</dd>
    </div>
  );
}
