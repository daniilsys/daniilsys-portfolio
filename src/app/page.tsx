"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import { useGitHubStats, useCrateStats } from "@/lib/stats";
import Link from "next/link";
import Image from "next/image";
import BuildIntro from "@/components/BuildIntro";
import { track, trackScroll } from "@/lib/analytics";

const NAME = "daniil";

const SCRAMBLE_CHARS = "!@#$%&*_+-=[]{}|;:.<>?";

function scrambleText(el: HTMLElement) {
  const original = el.textContent || "";
  const duration = 600;
  const start = performance.now();

  function update(now: number) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const resolved = Math.floor(progress * original.length);

    let result = "";
    for (let i = 0; i < original.length; i++) {
      if (original[i] === " ") {
        result += " ";
      } else if (i < resolved) {
        result += original[i];
      } else {
        result +=
          SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
      }
    }
    el.textContent = result;

    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = original;
  }

  requestAnimationFrame(update);
}

function AnimatedNumber({
  value,
  duration = 800,
}: {
  value: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          observer.disconnect();
          const start = performance.now();
          function tick(now: number) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            el!.textContent = String(Math.round(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration]);

  return <span ref={ref}>0</span>;
}

const projects = [
  {
    name: "epiplan",
    descKey: "desc.epiplan" as const,
    stack: ["Python", "MCP"],
    link: "https://github.com/daniilsys/epiplan",
    stars: 3,
    featured: true,
    github: "daniilsys/epiplan",
  },
  {
    name: "kerak",
    descKey: "desc.kerak" as const,
    stack: ["React Native", "Express", "Prisma", "Mistral AI"],
    link: "/projects/kerak",
    internal: true,
    stars: 4,
    github: "daniilsys/kerak",
  },
  {
    name: "diself",
    descKey: "desc.diself" as const,
    stack: ["Rust"],
    link: "/projects/diself",
    internal: true,
    stars: 3,
    featured: true,
    github: "daniilsys/diself",
    crate: "diself",
  },
  {
    name: "cleanapp",
    descKey: "desc.cleanapp" as const,
    stack: ["Rust"],
    link: "/projects/cleanapp",
    internal: true,
    stars: 2,
    github: "daniilsys/cleanapp",
  },
];

const freelanceWork = [
  {
    name: "PC Optimization Tool",
    descKey: "desc.pc-optim" as const,
    stack: ["Rust", "Tauri", "React"],
  },
];

const TG_ICONS = {
  cart: (
    <>
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </>
  ),
  wallet: (
    <>
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    </>
  ),
  folder: (
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  ),
  bag: (
    <>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
    </>
  ),
} as const;

function TgIcon({ name }: { name: keyof typeof TG_ICONS }) {
  return (
    <svg
      className="tg-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {TG_ICONS[name]}
    </svg>
  );
}

function TelegramTerminal({
  visible,
  t,
}: {
  visible: boolean;
  t: ReturnType<typeof useI18n>["t"];
}) {
  const delay = (s: number) =>
    ({ "--tg-delay": `${s}s` }) as React.CSSProperties;
  const cls = (base: string) => `${base}${visible ? " visible" : ""}`;

  return (
    <div className="tg-terminal" aria-hidden="true">
      <div className="tg-chat-header">
        <div className="tg-avatar">
          <TgIcon name="cart" />
        </div>
        <div>
          <p className="tg-header-name">AutoShop Bot</p>
          <p className="tg-header-sub">{t("tgDemo.bot")}</p>
        </div>
        <div className="tg-header-status">
          <div className="tg-online-dot" />
          <span className="tg-online-label">{t("tgDemo.offline")}</span>
        </div>
      </div>

      <div className="tg-chat-area">
        <div className={cls("tg-msg-user")} style={delay(0.1)}>
          <div className="tg-bubble-user">
            <span className="tg-cmd">/start</span>
            <span className="tg-ts">18:50</span>
          </div>
        </div>

        <div className={cls("tg-msg-bot")} style={delay(0.55)}>
          <div className="tg-bubble-bot">
            <p className="tg-shop-name">
              <TgIcon name="cart" /> AutoShop
            </p>
            <div className="tg-divider" />
            <div className="tg-info-row">
              <TgIcon name="wallet" /> {t("tgDemo.balance")}&nbsp;
              <span className="tg-info-val">0.00€</span>
            </div>
            <div className="tg-info-row">
              <TgIcon name="folder" /> {t("tgDemo.categories")}&nbsp;
              <span className="tg-info-val">3</span>
            </div>
            <div className="tg-info-row">
              <TgIcon name="bag" /> {t("tgDemo.products")}&nbsp;
              <span className="tg-info-val">12</span>
            </div>
            <div className="tg-divider" />
            <p className="tg-question">
              <TgIcon name="sliders" /> {t("tgDemo.question")}
            </p>
            <p className="tg-bot-footer">18:50</p>
          </div>
        </div>

        <div className={cls("tg-keyboard")} style={delay(0.95)}>
          <div className="tg-kbd-row">
            <div className="tg-kbd-btn">
              <TgIcon name="wallet" /> {t("tgDemo.topup")}
            </div>
            <div className="tg-kbd-btn">
              <TgIcon name="folder" /> {t("tgDemo.categoriesBtn")}
            </div>
          </div>
          <div className="tg-kbd-row">
            <div className="tg-kbd-btn">
              <TgIcon name="bag" /> {t("tgDemo.allProducts")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TelegramShowcase({
  t,
  onContact,
}: {
  t: ReturnType<typeof useI18n>["t"];
  onContact: () => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !ref.current) return;
    const h2 = ref.current.querySelector("h2");
    if (h2 && !h2.dataset.scrambled) {
      h2.dataset.scrambled = "1";
      scrambleText(h2);
    }
  }, [visible]);

  return (
    <section
      id="telegram-bot"
      ref={ref}
      className={`section-divider px-6 py-32 md:px-16 lg:px-24 transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] gap-12 lg:gap-20 items-start">
          <div>
            <h2 data-intro="tg-h" className="w-fit text-xs tracking-[0.2em] uppercase text-fg-muted mb-16">
              {t("spotlight")}
            </h2>

            <div className="border-t border-border pt-8">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <h3 data-intro="tg-title" className="text-2xl md:text-3xl font-light tracking-[-0.02em] text-fg">
                  Telegram Auto-Shop Bot
                </h3>
                <span data-intro="tg-badge" className="text-[10px] tracking-[0.1em] uppercase text-accent/70 border border-accent/30 px-2 py-0.5">
                  {t("client")}
                </span>
                <span data-intro="tg-badge" className="text-[10px] tracking-[0.1em] uppercase text-fg-muted/70 border border-border px-2 py-0.5">
                  {t("archived")}
                </span>
              </div>

              <p data-intro="tg-desc" className="font-[family-name:var(--font-body)] text-sm md:text-base text-fg-muted leading-relaxed max-w-[560px] mb-10">
                {t("desc.telegram-bot")}
              </p>

              <div data-intro="tg-stats" className="grid grid-cols-2 gap-6 mb-10 border-t border-border pt-8 max-w-[560px]">
                <div>
                  <div className="text-[2rem] font-light text-accent tabular-nums leading-none">
                    <AnimatedNumber value={50} />
                    <span>+</span>
                  </div>
                  <div className="text-[10px] tracking-[0.12em] uppercase text-fg-muted mt-2">
                    {t("telegram.clients")}
                  </div>
                </div>
                <div>
                  <div className="text-[2rem] font-light text-fg tabular-nums leading-none">
                    100%
                  </div>
                  <div className="text-[10px] tracking-[0.12em] uppercase text-fg-muted mt-2">
                    {t("telegram.auto")}
                  </div>
                </div>
              </div>

              <div data-intro="tg-chips" className="flex flex-wrap gap-2 mb-10">
                {["JavaScript", "Telegram Bot API", "CryptAPI"].map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] tracking-[0.1em] uppercase text-fg-muted/70 border border-border/60 px-2 py-1"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div data-intro="tg-cta" className="flex flex-col gap-2 w-fit">
                <button
                  onClick={onContact}
                  className="cta-glow w-fit text-xs tracking-[0.2em] uppercase text-bg bg-accent px-6 py-3 hover:bg-accent/80 transition-colors duration-150 cursor-pointer"
                >
                  {t("telegram.cta")}
                </button>
                <p className="text-[10px] tracking-[0.12em] uppercase text-fg-muted/40">
                  {t("telegram.since")}
                </p>
              </div>
            </div>
          </div>

          <div data-intro="tg-term" className="hidden lg:block mt-20">
            <TelegramTerminal visible={visible} t={t} />
          </div>
        </div>
      </div>
    </section>
  );
}

const ALL_STACKS = ["All", "Rust", "C", "React", "TypeScript", "Mobile"] as const;
type StackFilter = (typeof ALL_STACKS)[number];

const STACK_MAP: Record<StackFilter, string[]> = {
  All: [],
  Rust: ["Rust"],
  C: ["C"],
  React: ["React", "Tauri"],
  TypeScript: ["TypeScript", "Express"],
  Mobile: ["React Native"],
};

/* ── Option 2: htop monitor (kept for reference) ──────────────────
const BASE_PROCS = [
  { pid: 1337, name: "cargo build", baseCpu: 44.2, baseMem: 312 },
  { pid: 2048, name: "epiplan",     baseCpu: 22.7, baseMem: 148 },
  { pid: 2049, name: "kerak",       baseCpu: 11.3, baseMem: 89  },
  { pid: 2050, name: "diself",      baseCpu: 8.1,  baseMem: 42  },
  { pid: 2051, name: "ts-server",   baseCpu: 3.4,  baseMem: 201 },
  { pid: 2052, name: "cleanapp",    baseCpu: 1.2,  baseMem: 28  },
];
────────────────────────────────────────────────────────────────── */

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function HeroMonitor() { return null; }

// ── Option 3: Skill Constellation ─────────────────────────────────

const CST_R  = 210; // sphere radius
const CST_W  = 540;
const CST_H  = 540;
const CST_CX = CST_W / 2;
const CST_CY = CST_H / 2;

// Colors per category
// Systems:  #4DFFB4 (accent green)  — Rust, C, Tauri
// Web:      #60a5fa (blue)          — TypeScript, React, Next.js
// Mobile:   #a78bfa (purple)        — Expo
// Runtime:  #4ade80 (light green)   — Node.js, Python
// Infra:    #38bdf8 (sky)           — Docker, Nginx
// Database: #e879f9 (fuchsia)       — PostgreSQL, SQLite, Prisma

const CST_NODES = [
  { id: "rust",   label: "Rust",       color: "#4DFFB4", theta:   0, phi:  90, primary: true  },
  { id: "c",      label: "C",          color: "#4DFFB4", theta: -20, phi:  60, primary: false },
  { id: "tauri",  label: "Tauri",      color: "#4DFFB4", theta:  22, phi: 130, primary: false },
  { id: "ts",     label: "TypeScript", color: "#60a5fa", theta:  65, phi:  38, primary: false },
  { id: "react",  label: "React",      color: "#60a5fa", theta: -55, phi:  45, primary: false },
  { id: "nextjs", label: "Next.js",    color: "#60a5fa", theta: -30, phi: 128, primary: false },
  { id: "expo",   label: "Expo",       color: "#a78bfa", theta:-115, phi:  70, primary: false },
  { id: "nodejs", label: "Node.js",    color: "#4ade80", theta:  90, phi:  65, primary: false },
  { id: "python", label: "Python",     color: "#4ade80", theta: 145, phi:  72, primary: false },
  { id: "docker", label: "Docker",     color: "#38bdf8", theta: 160, phi:  48, primary: false },
  { id: "nginx",  label: "Nginx",      color: "#38bdf8", theta: 175, phi: 108, primary: false },
  { id: "pg",     label: "PostgreSQL", color: "#e879f9", theta: 115, phi: 118, primary: false },
  { id: "sqlite", label: "SQLite",     color: "#e879f9", theta:  15, phi: 148, primary: false },
  { id: "prisma", label: "Prisma",     color: "#e879f9", theta:  70, phi: 132, primary: false },
] as const;

type NodeId = typeof CST_NODES[number]["id"];

const CST_EDGES: [NodeId, NodeId][] = [
  ["rust",   "tauri"],
  ["rust",   "sqlite"],
  ["rust",   "c"],
  ["c",      "python"],
  ["tauri",  "react"],
  ["tauri",  "ts"],
  ["react",  "ts"],
  ["react",  "nextjs"],
  ["react",  "expo"],
  ["ts",     "nextjs"],
  ["ts",     "nodejs"],
  ["ts",     "expo"],
  ["nextjs", "nodejs"],
  ["nodejs", "pg"],
  ["nodejs", "docker"],
  ["python", "docker"],
  ["python", "pg"],
  ["pg",     "prisma"],
  ["pg",     "docker"],
  ["sqlite", "prisma"],
  ["docker", "nginx"],
];

function project3D(theta_deg: number, phi_deg: number, rotY: number) {
  const th = (theta_deg * Math.PI) / 180;
  const ph = (phi_deg  * Math.PI) / 180;
  const x0 = CST_R * Math.sin(ph) * Math.cos(th);
  const y0 = CST_R * Math.cos(ph);
  const z0 = CST_R * Math.sin(ph) * Math.sin(th);
  const cosR = Math.cos(rotY), sinR = Math.sin(rotY);
  const xr =  x0 * cosR + z0 * sinR;
  const zr = -x0 * sinR + z0 * cosR;
  return {
    sx: CST_CX + xr,
    sy: CST_CY - y0,
    depth: (zr + CST_R) / (2 * CST_R), // 0 = back, 1 = front
  };
}

function HeroConstellation() {
  const nodeEls  = useRef<(HTMLDivElement | null)[]>([]);
  const lineEls  = useRef<(SVGLineElement | null)[]>([]);
  const glowEl   = useRef<HTMLDivElement>(null);
  const angleRef = useRef(0);
  const hoverRef = useRef<NodeId | null>(null);
  const rafRef   = useRef(0);
  const entryRef = useRef(0); // 0→1 entrance progress
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function tick() {
      // Entrance fade-in over ~80 frames
      entryRef.current = Math.min(1, entryRef.current + 0.014);
      const entry = entryRef.current;

      if (!hoverRef.current && !reduceMotion) angleRef.current += 0.0035;
      const rot = angleRef.current;

      // Compute all projected positions once
      const positions = CST_NODES.map(n => ({
        id: n.id,
        ...project3D(n.theta, n.phi, rot),
      }));

      // Update node DOM elements directly (no React state → no re-render)
      CST_NODES.forEach((node, i) => {
        const el = nodeEls.current[i];
        if (!el) return;
        const { sx, sy, depth } = positions[i];
        const scale   = node.primary ? 0.78 + 0.22 * depth : 0.62 + 0.38 * depth;
        const opacity = (node.primary ? 0.45 + 0.55 * depth : 0.12 + 0.88 * depth) * entry;
        const isHov   = hoverRef.current === node.id;
        const isConn  = !!hoverRef.current && CST_EDGES.some(
          ([a, b]) => (a === hoverRef.current && b === node.id) || (b === hoverRef.current && a === node.id)
        );
        el.style.transform = `translate(${sx}px,${sy}px) translate(-50%,-50%) scale(${scale})`;
        el.style.opacity   = String(opacity);
        el.style.zIndex    = String(Math.floor(depth * 10));
        el.style.filter    = isHov
          ? `drop-shadow(0 0 10px ${node.color}90)`
          : isConn
          ? `drop-shadow(0 0 5px ${node.color}55)`
          : "";
      });

      // Update SVG edges
      CST_EDGES.forEach(([aId, bId], i) => {
        const line = lineEls.current[i];
        if (!line) return;
        const a = positions.find(p => p.id === aId)!;
        const b = positions.find(p => p.id === bId)!;
        const avgDepth = (a.depth + b.depth) / 2;
        const isActive = !!hoverRef.current && (aId === hoverRef.current || bId === hoverRef.current);
        line.setAttribute("x1", String(a.sx));
        line.setAttribute("y1", String(a.sy));
        line.setAttribute("x2", String(b.sx));
        line.setAttribute("y2", String(b.sy));
        line.style.opacity     = String((isActive ? avgDepth * 0.85 : Math.max(0, avgDepth * 0.3 - 0.05)) * entry);
        line.style.strokeWidth = isActive ? "1" : "0.5";
      });

      // Pulsing glow on primary node (Rust)
      if (glowEl.current) {
        const rustPos = positions.find(p => p.id === "rust")!;
        glowEl.current.style.transform = `translate(${rustPos.sx}px,${rustPos.sy}px) translate(-50%,-50%)`;
        glowEl.current.style.opacity   = String(rustPos.depth * 0.5 * entry);
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [mounted]);

  return (
    <div
      className="relative"
      style={{ width: CST_W, height: CST_H }}
      aria-hidden="true"
    >
      {/* Ambient glow center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(77,255,180,0.04) 0%, transparent 65%)",
        }}
      />

      {/* Rust primary node pulsing halo */}
      <div
        ref={glowEl}
        className="absolute w-20 h-20 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(77,255,180,0.18) 0%, transparent 70%)",
          animation: "availablePulse 2.8s ease-in-out infinite",
          opacity: 0,
        }}
      />

      {/* SVG edges */}
      <svg
        className="absolute inset-0 pointer-events-none"
        width={CST_W}
        height={CST_H}
        viewBox={`0 0 ${CST_W} ${CST_H}`}
      >
        {CST_EDGES.map((_, i) => (
          <line
            key={i}
            ref={el => { lineEls.current[i] = el; }}
            stroke="#4DFFB4"
            strokeWidth="0.5"
            opacity="0"
          />
        ))}
      </svg>

      {/* Nodes */}
      <div className="absolute inset-0">
        {CST_NODES.map((node, i) => (
          <div
            key={node.id}
            ref={el => { nodeEls.current[i] = el; }}
            className="absolute top-0 left-0"
            style={{ opacity: 0, transition: "filter 0.2s ease" }}
            onMouseEnter={() => { hoverRef.current = node.id; }}
            onMouseLeave={() => { hoverRef.current = null; }}
          >
            <div
              className={`whitespace-nowrap border tracking-[0.14em] uppercase cursor-default ${
                node.primary
                  ? "px-4 py-2 text-[11px]"
                  : "px-2.5 py-1.5 text-[10px]"
              }`}
              style={{
                fontFamily:      "var(--font-mono)",
                color:           node.color,
                borderColor:     `${node.color}30`,
                backgroundColor: `${node.color}07`,
              }}
            >
              {node.label}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

function NavBar({
  onContact,
  t,
  locale,
  toggle,
  onVisibilityChange,
}: {
  onContact: () => void;
  t: ReturnType<typeof useI18n>["t"];
  locale: Locale;
  toggle: () => void;
  onVisibilityChange: (v: boolean) => void;
}) {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const check = () => {
      const v = window.scrollY > 80;
      setVisible(v);
      onVisibilityChange(v);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [onVisibilityChange]);

  useEffect(() => {
    const ids = ["telegram-bot", "projects", "about-section"];
    const observers = ids.map((id) => {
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

  const navItems = [
    { href: "#telegram-bot", label: t("spotlight") },
    { href: "#projects", label: t("projects") },
    { href: "#about-section", label: t("about") },
  ];

  return (
    <nav
      className={`navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 -translate-y-full pointer-events-none"
      }`}
      aria-label="Site navigation"
    >
      <div className="flex items-center justify-between px-6 md:px-16 lg:px-24 h-12">
        <a
          href="#main-content"
          className="text-[11px] tracking-[0.2em] uppercase text-fg-muted/60 hover:text-accent transition-colors duration-150"
        >
          daniil
        </a>
        <div className="flex items-center gap-4 md:gap-6">
          <div className="hidden md:flex items-center gap-6">
            {navItems.map(({ href, label }) => {
              const id = href.slice(1);
              return (
                <a
                  key={href}
                  href={href}
                  className={`text-[10px] tracking-[0.18em] uppercase transition-colors duration-150 ${
                    active === id
                      ? "text-accent"
                      : "text-fg-muted/50 hover:text-fg-muted"
                  }`}
                >
                  {label}
                </a>
              );
            })}
          </div>
          <button
            onClick={onContact}
            className="text-[10px] tracking-[0.18em] uppercase text-bg bg-accent px-3 py-1.5 hover:bg-accent/80 transition-colors duration-150 cursor-pointer"
          >
            {t("contactMe")}
          </button>
          <button
            onClick={toggle}
            className="text-[10px] tracking-[0.15em] uppercase border border-border px-3 py-1.5 text-fg-muted/60 hover:text-accent hover:border-accent transition-colors duration-150 cursor-pointer"
            aria-label="Toggle language"
          >
            {locale === "en" ? "FR" : "EN"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default function Home() {
  const { t, locale, toggle } = useI18n();
  const projectsRef = useRef<HTMLDivElement>(null);
  const freelanceRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);
  const [introRun, setIntroRun] = useState(0); // 0 = no intro playing
  const [contactOpen, setContactOpen] = useState(false);
  const [stackFilter, setStackFilter] = useState<StackFilter>("All");
  const [navVisible, setNavVisible] = useState(false);

  // layout.tsx flags <html> before paint when the intro should play
  useEffect(() => {
    if (document.documentElement.classList.contains("intro-running")) {
      setIntroRun(1);
    }
  }, []);

  useEffect(() => trackScroll(), []);

  const endIntro = useCallback(() => setIntroRun(0), []);

  const openContact = useCallback(() => {
    track("contact_opened");
    setContactOpen(true);
  }, []);

  const replayIntro = useCallback(() => {
    track("intro_replayed");
    window.scrollTo(0, 0);
    document.documentElement.classList.add("intro-running");
    setIntroRun((n) => n + 1);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            if (el.classList.contains("animate-in")) return;
            const delay = Number(el.dataset.index) * 80;
            setTimeout(() => el.classList.add("animate-in"), delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.05, rootMargin: "50px" },
    );

    [projectsRef, freelanceRef].forEach((ref) => {
      if (!ref.current) return;
      ref.current
        .querySelectorAll("[data-project-row]")
        .forEach((row) => observer.observe(row));
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!sectionsRef.current) return;
    const sections = sectionsRef.current.querySelectorAll(".section-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("visible");
            // Scramble headings inside this section
            const h2 = (entry.target as HTMLElement).querySelector("h2");
            if (h2 && !h2.dataset.scrambled) {
              h2.dataset.scrambled = "1";
              scrambleText(h2);
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Hero cursor glow + 3D parallax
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
        const cx = x / rect.width - 0.5;
        const cy = y / rect.height - 0.5;

        glow.style.setProperty("--glow-x", `${x}px`);
        glow.style.setProperty("--glow-y", `${y}px`);

        if (grid) {
          grid.style.setProperty("--grid-x", `${cx * -15}px`);
          grid.style.setProperty("--grid-y", `${cy * -15}px`);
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

      {introRun > 0 && (
        <BuildIntro key={introRun} locale={locale} onDone={endIntro} />
      )}

      <NavBar
        onContact={() => openContact()}
        t={t}
        locale={locale}
        toggle={toggle}
        onVisibilityChange={setNavVisible}
      />

      <main id="main-content" className="min-h-screen relative">
        <LangToggle
          locale={locale}
          toggle={toggle}
          hidden={navVisible}
        />

        <section
          ref={heroRef}
          className="h-screen flex flex-col justify-center md:justify-end px-6 pb-0 md:pb-16 md:px-16 lg:px-24 relative overflow-hidden"
        >
          <div ref={glowRef} className="hero-glow" aria-hidden="true" />

          <div
            ref={gridRef}
            className="hero-grid absolute inset-0 pointer-events-none"
            aria-hidden="true"
          />

          <div
            className="absolute inset-0 pointer-events-none overflow-hidden"
            aria-hidden="true"
          >
            {[
              { top: "20%", left: "10%", dur: "7s", delay: "0s" },
              { top: "60%", left: "85%", dur: "9s", delay: "2s" },
              { top: "45%", left: "50%", dur: "10s", delay: "4s" },
            ].map((p, i) => (
              <div
                key={i}
                className="hero-particle"
                style={
                  {
                    top: p.top,
                    left: p.left,
                    "--dur": p.dur,
                    "--delay": p.delay,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          <div className="w-full relative z-10 pointer-events-none">
            <div>
              <div
                data-intro="winner"
                className="winner-badge mb-5 flex w-fit max-w-full flex-col items-stretch sm:flex-row border border-accent/60 bg-accent/10 text-[10px] sm:text-[11px] md:text-xs font-medium tracking-[0.15em] sm:tracking-[0.2em] uppercase text-accent"
              >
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
                <h1 data-intro="name" className="w-fit text-fg">
                  {NAME}
                </h1>
              </div>

              <div
                data-intro="line"
                className="h-px w-full max-w-[300px] bg-accent/40 mt-6"
              />

              <div className="mt-6 flex items-center gap-3">
                <span
                  data-intro="tagline"
                  className="text-sm md:text-base text-fg-muted tracking-wide uppercase"
                >
                  {t("tagline")}
                </span>
                <span data-intro="caret" className="cursor-blink text-accent text-lg">_</span>
                <span data-intro="avail" className="flex items-center gap-1.5 ml-2">
                  <span className="available-dot" aria-hidden="true" />
                  <span className="text-[10px] tracking-[0.15em] uppercase text-accent/70">
                    {t("freelance")}
                  </span>
                </span>
              </div>

              <div
                data-intro="ctas"
                className="mt-12 flex flex-wrap items-center gap-4 pointer-events-auto w-fit"
              >
                <a
                  href="#telegram-bot"
                  className="inline-block text-xs tracking-[0.2em] uppercase text-fg-muted border border-border px-6 py-3 hover:text-accent hover:border-accent transition-colors duration-150"
                >
                  {t("cta")}
                </a>
                <button
                  onClick={() => openContact()}
                  className="cta-glow inline-block text-xs tracking-[0.2em] uppercase text-bg bg-accent px-6 py-3 hover:bg-accent/80 transition-colors duration-150 cursor-pointer"
                >
                  {t("contactMe")}
                </button>
              </div>

              <div data-intro="stats" className="mt-10 flex w-fit items-center gap-2">
                <span className="text-xs font-light text-accent tabular-nums">50+</span>
                <span className="text-[10px] tracking-[0.1em] uppercase text-fg-muted/50">{t("telegram.clients")}</span>
                <span className="text-fg-muted/20" aria-hidden="true">/</span>
                <span className="text-[10px] tracking-[0.1em] uppercase text-fg-muted/50">{t("student")}</span>
              </div>

            </div>
          </div>

          {/* Constellation — background layer behind the name, scaled up per breakpoint */}
          <div
            className="hidden lg:block absolute top-1/2 -translate-y-1/2 right-[calc(34vw-270px)] z-[1] pointer-events-none origin-center lg:scale-[1.1] xl:scale-[1.4] 2xl:scale-[1.75]"
            aria-hidden="true"
          >
            <div data-intro="constellation" className="pointer-events-auto">
              <HeroConstellation />
            </div>
          </div>

          {/* Legibility veil between the constellation and the text */}
          <div
            className="hidden lg:block absolute inset-y-0 left-0 w-[55%] z-[2] pointer-events-none bg-gradient-to-r from-bg/85 via-bg/40 to-transparent"
            aria-hidden="true"
          />

          <div className="hidden md:block absolute bottom-8 left-6 md:left-16 lg:left-24">
            <div data-intro="scroll" className="w-px h-16 bg-fg-muted/20" />
          </div>

          <button
            data-intro="replay"
            onClick={replayIntro}
            className="absolute bottom-8 right-6 md:right-16 lg:right-24 z-10 text-[10px] tracking-[0.15em] uppercase text-fg-muted/40 hover:text-accent transition-colors duration-150 cursor-pointer"
          >
            {t("replayIntro")}
          </button>

          <div
            data-intro="coords"
            className="absolute top-8 left-6 md:left-16 lg:left-24 z-10 text-[10px] tracking-[0.15em] text-fg-muted/30 uppercase"
          >
            47.7508&deg;N 7.3359&deg;E
          </div>
        </section>

        <section
          id="about-section"
          className="section-reveal section-divider px-6 py-32 md:px-16 lg:px-24"
        >
          <div className="w-full grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8">
            <h2 data-intro="about-h" className="w-fit h-fit text-xs tracking-[0.2em] uppercase text-fg-muted">
              {t("about")}
            </h2>
            <div className="max-w-[600px]">
              <p data-intro="about-p" className="font-[family-name:var(--font-body)] text-sm md:text-base leading-relaxed text-fg/80">
                {t("aboutText")}
              </p>
              <div data-intro="about-edu" className="mt-10 border-t border-border pt-4 grid grid-cols-[100px_1fr] gap-4 items-center">
                <span className="text-[10px] tracking-[0.15em] uppercase text-fg-muted/50">
                  {t("education")}
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm text-fg">{t("educationDetail")}</span>
                  <span className="text-[10px] tracking-[0.1em] uppercase text-accent/70 border border-accent/30 px-2 py-0.5">
                    {t("student")}
                  </span>
                </div>
              </div>
              <p data-intro="about-free" className="w-fit mt-6 text-xs tracking-[0.15em] uppercase text-accent">
                {t("freelance")}
              </p>
              <div data-intro="about-photo" className="mt-6 border-t border-border pt-4 grid grid-cols-[100px_1fr] gap-4 items-center">
                <span className="text-[10px] tracking-[0.15em] uppercase text-fg-muted/50">
                  {t("award")}
                </span>
                <div className="group flex items-center gap-4">
                  <div className="relative w-28 shrink-0 overflow-hidden border border-border sm:w-36">
                    <Image
                      src="/assets/rhinetech-ctf-winners.jpg"
                      alt={t("winnerPhotoAlt")}
                      width={1206}
                      height={795}
                      sizes="144px"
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
              </div>
            </div>
          </div>
        </section>

        <TelegramShowcase t={t} onContact={() => openContact()} />

        <section
          data-section="freelance"
          className="section-reveal px-6 pt-32 pb-16 md:px-16 lg:px-24"
          ref={freelanceRef}
        >
          <div className="w-full">
            <h2 data-intro="fw-h" className="w-fit text-xs tracking-[0.2em] uppercase text-fg-muted block mb-16">
              {t("freelanceWork")}
            </h2>

            <div className="border-t border-border">
              {freelanceWork.map((entry, i) => (
                <div
                  key={entry.name}
                  data-intro="fw-row"
                  data-project-row
                  data-index={i}
                  className="group border-b border-border py-6 md:py-8 opacity-0 translate-x-[-12px] transition-none [&.animate-in]:opacity-100 [&.animate-in]:translate-x-0 [&.animate-in]:transition-all [&.animate-in]:duration-400 [&.animate-in]:ease-out"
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

                    <div className="flex flex-wrap gap-2 md:justify-end">
                      {entry.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] tracking-[0.1em] uppercase text-fg-muted/70 border border-border/60 px-2 py-1"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="px-6 pt-16 pb-32 md:px-16 lg:px-24"
          ref={projectsRef}
        >
          <div className="w-full">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-16">
              <h2 data-intro="pj-h" className="text-xs tracking-[0.2em] uppercase text-fg-muted">
                {t("projects")}
              </h2>
              <div
                data-intro="pj-filters"
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter by stack"
              >
                {ALL_STACKS.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      track("stack_filter", { stack: s });
                      setStackFilter(s);
                    }}
                    className={`text-[10px] tracking-[0.12em] uppercase px-3 py-1.5 border transition-colors duration-150 cursor-pointer ${
                      stackFilter === s
                        ? "border-accent text-accent"
                        : "border-border text-fg-muted/50 hover:border-fg-muted/30 hover:text-fg-muted"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-border">
              {projects.map((project, i) => {
                const matches =
                  stackFilter === "All" ||
                  project.stack.some((tech) =>
                    STACK_MAP[stackFilter].some((m) =>
                      tech.toLowerCase().includes(m.toLowerCase()),
                    ),
                  );
                return (
                  <div
                    key={project.name}
                    data-intro="project"
                    className={`transition-all duration-200 ease-out ${
                      matches
                        ? "opacity-100 scale-100"
                        : "opacity-15 scale-[0.99] pointer-events-none"
                    }`}
                  >
                    <ProjectRow project={project} index={i} t={t} />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section data-section="contact" className="section-reveal px-6 py-24 md:px-16 lg:px-24 border-t border-border flex flex-col items-center text-center gap-6">
          <p data-intro="cta-p" className="text-sm text-fg-muted">{t("freelance")}</p>
          <button
            data-intro="cta-btn"
            onClick={() => openContact()}
            className="text-xs tracking-[0.2em] uppercase text-bg bg-accent px-8 py-4 hover:bg-accent/80 transition-colors duration-150 cursor-pointer"
          >
            {t("contactMe")}
          </button>
          <p data-intro="cta-small" className="text-[10px] tracking-[0.15em] uppercase text-fg-muted/40">
            {t("responseTime")}
          </p>
        </section>

        <footer data-intro="footer" className="px-6 py-8 md:px-16 lg:px-24 border-t border-border flex items-center justify-between">
          <p className="text-[10px] tracking-[0.15em] uppercase text-fg-muted/40">
            daniil &mdash; 2026
          </p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => openContact()}
              className="text-[10px] tracking-[0.15em] uppercase text-fg-muted/40 hover:text-accent transition-colors duration-150 cursor-pointer"
            >
              {t("contactMe")}
            </button>
            <a
              href="https://github.com/daniilsys/daniilsys-portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] tracking-[0.15em] uppercase text-fg-muted/40 hover:text-accent transition-colors duration-150"
            >
              Source
            </a>
          </div>
        </footer>
      </main>

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        t={t}
      />
    </div>
  );
}

const FORMSPREE_ID = "xpqyleee";

const CONTACT_LINKS = [
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-5 h-5"
      >
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email",
    value: "daniiliss@proton.me",
    href: "mailto:daniiliss@proton.me",
    copy: "daniiliss@proton.me",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    label: "GitHub",
    value: "github.com/daniilsys",
    href: "https://github.com/daniilsys",
    copy: "https://github.com/daniilsys",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
    label: "Discord",
    value: "discord.com/users/daniilsys",
    href: "https://discord.com/users/1153408586026856468",
    copy: "https://discord.com/users/1153408586026856468",
  },
];

function ContactModal({
  open,
  onClose,
  t,
}: {
  open: boolean;
  onClose: () => void;
  t: ReturnType<typeof useI18n>["t"];
}) {
  const [formStatus, setFormStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [closing, setClosing] = useState(false);
  const [visible, setVisible] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setVisible(true);
      setClosing(false);
    }
  }, [open]);

  const handleClose = useCallback(() => {
    setClosing(true);
    setTimeout(() => {
      setVisible(false);
      setClosing(false);
      onClose();
    }, 250);
  }, [onClose]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, handleClose]);

  // Lock scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleCopy = useCallback(async (text: string, idx: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setFormStatus("sent");
        track("contact_form_sent");
        form.reset();
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
  }

  if (!visible) return null;

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-[90] flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === backdropRef.current) handleClose();
      }}
    >
      <div
        onClick={handleClose}
        className={`absolute inset-0 bg-bg/90 transition-opacity duration-250 ${closing ? "opacity-0" : "opacity-100"}`}
      />

      <div
        className={`relative w-full max-w-[480px] max-h-[90dvh] overflow-y-auto border border-border bg-bg p-6 md:p-10 transition-all duration-250 ease-out ${closing ? "opacity-0 translate-y-4 scale-[0.97]" : "animate-[fadeSlideUp_0.3s_cubic-bezier(0.16,1,0.3,1)]"}`}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-fg-muted hover:text-fg transition-colors duration-150 cursor-pointer"
          aria-label="Close"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="w-5 h-5"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <h2 className="text-xs tracking-[0.2em] uppercase text-fg-muted mb-8">
          {t("contact")}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            name="email"
            required
            placeholder={t("form.email")}
            className="bg-surface border border-fg-muted/20 px-4 py-3 text-sm text-fg placeholder:text-fg-muted/60 focus:border-accent focus:outline-none transition-colors duration-150"
          />
          <textarea
            name="message"
            required
            rows={4}
            placeholder={t("form.message")}
            className="bg-surface border border-fg-muted/20 px-4 py-3 text-sm text-fg placeholder:text-fg-muted/60 focus:border-accent focus:outline-none transition-colors duration-150 resize-none"
          />
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={formStatus === "sending" || formStatus === "sent"}
              className="text-xs tracking-[0.2em] uppercase text-bg bg-accent px-6 py-3 hover:bg-accent/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
            >
              {formStatus === "sending"
                ? t("form.sending")
                : formStatus === "sent"
                  ? t("form.sent")
                  : t("form.send")}
            </button>
            {formStatus === "error" && (
              <span className="text-xs text-red-400">{t("form.error")}</span>
            )}
            <span className="text-[10px] tracking-[0.1em] uppercase text-fg-muted/40 sm:ml-auto">
              {t("responseTime")}
            </span>
          </div>
        </form>

        <div className="mt-10 pt-6 border-t border-border">
          <p className="text-xs tracking-[0.15em] uppercase text-fg-muted/50 mb-5">
            {t("form.or")}
          </p>
          <div className="flex items-center gap-6">
            {CONTACT_LINKS.map((link, i) => (
              <div key={link.label} className="relative group">
                <button
                  onClick={() => {
                    if (link.href) {
                      window.open(link.href, "_blank");
                    }
                    handleCopy(link.copy, i);
                  }}
                  className="text-fg-muted hover:text-accent transition-colors duration-150 cursor-pointer p-2"
                  aria-label={`${link.label}: ${link.value}`}
                >
                  {link.icon}
                </button>

                <div className="absolute bottom-full left-0 mb-2 px-3 py-1.5 bg-surface border border-border text-[10px] tracking-[0.1em] text-fg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150">
                  {link.value}
                </div>

                {copiedIdx === i && (
                  <div className="absolute bottom-full left-0 mb-2 px-3 py-1.5 bg-accent text-bg text-[10px] tracking-[0.1em] font-medium whitespace-nowrap animate-[fadeSlideUp_0.2s_ease-out]">
                    {t("form.copied")}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LangToggle({
  locale,
  toggle,
  hidden,
}: {
  locale: Locale;
  toggle: () => void;
  hidden?: boolean;
}) {
  return (
    <button
      data-intro="lang"
      onClick={toggle}
      className={`fixed top-8 right-6 md:right-16 lg:right-24 z-40 text-xs tracking-[0.15em] uppercase border border-border px-3 py-1.5 text-fg-muted hover:text-accent hover:border-accent transition-colors duration-150 cursor-pointer ${hidden ? "hidden" : ""}`}
      aria-label="Toggle language"
    >
      {locale === "en" ? "FR" : "EN"}
    </button>
  );
}

function ProjectRow({
  project,
  index,
  t,
}: {
  project: (typeof projects)[number];
  index: number;
  t: ReturnType<typeof useI18n>["t"];
}) {
  const gh = useGitHubStats(project.github);
  const crate = useCrateStats(
    "crate" in project ? (project as { crate?: string }).crate : undefined,
  );

  const inner = (
    <div
      data-project-row
      data-index={index}
      className={`group border-b border-border py-6 md:py-8 opacity-0 translate-x-[-12px] transition-none [&.animate-in]:opacity-100 [&.animate-in]:translate-x-0 [&.animate-in]:transition-all [&.animate-in]:duration-400 [&.animate-in]:ease-out ${"featured" in project && project.featured ? "!py-8 md:!py-10" : ""}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)_minmax(0,340px)] gap-4 md:gap-8 items-start md:items-center">
        <div>
          <div className="flex items-center gap-3">
            <h3 className="text-base md:text-lg font-normal tracking-[-0.01em] group-hover:text-accent transition-colors duration-150">
              {project.name}
            </h3>
            {"featured" in project && project.featured && (
              <span className="text-[10px] tracking-[0.1em] uppercase text-bg bg-accent px-2 py-0.5">
                {t("featured")}
              </span>
            )}
          </div>

          <span
            className="flex items-center gap-2 mt-2.5"
            title={t("complexity.hint")}
            role="img"
            aria-label={`${t("complexity")} ${project.stars}/5 - ${t("complexity.hint")}`}
          >
            <span className="text-[10px] tracking-[0.15em] uppercase text-fg-muted/60">
              {t("complexity")}
            </span>
            <span className="flex gap-[3px]" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <span
                  key={i}
                  className={`block w-3 h-[5px] ${i < project.stars ? "bg-accent shadow-[0_0_4px_var(--color-accent)]" : "bg-border"}`}
                />
              ))}
            </span>
          </span>

          {(gh || crate) && (
            <div className="flex items-center gap-2 mt-3">
              {gh && gh.stars > 0 && (
                <span className="flex items-center gap-1.5 text-xs tracking-[0.05em] text-fg border border-accent/40 px-2 py-0.5">
                  <svg
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="w-3.5 h-3.5 text-accent"
                  >
                    <path d="M8 1.3l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4L2.2 5.5l4-.6z" />
                  </svg>
                  <AnimatedNumber value={gh.stars} />
                </span>
              )}
              {crate && (
                <>
                  <span className="flex items-center gap-1.5 text-xs tracking-[0.05em] text-fg border border-border px-2 py-0.5">
                    <svg
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      className="w-3.5 h-3.5 text-fg-muted"
                    >
                      <path d="M8 1L1 5v6l7 4 7-4V5L8 1zm0 1.2L13.5 5 8 7.8 2.5 5 8 2.2zM2 5.8l5.5 3v5.4L2 11.2V5.8zm7 8.4V8.8l5-3v5.4l-5 3z" />
                    </svg>
                    <AnimatedNumber value={crate.downloads} duration={1200} />
                  </span>
                  <span className="text-xs tracking-[0.05em] text-fg-muted">
                    v{crate.version}
                  </span>
                </>
              )}
            </div>
          )}
        </div>

        <div>
          <p className="font-[family-name:var(--font-body)] text-xs md:text-sm text-fg-muted leading-relaxed max-w-[720px]">
            {t(project.descKey)}
          </p>
          {project.internal && (
            <span className="text-[10px] tracking-[0.15em] uppercase text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200 mt-1.5 inline-block">
              {t("caseStudy")}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2 md:justify-end">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="text-[10px] tracking-[0.1em] uppercase text-fg-muted/70 border border-border/60 px-2 py-1"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  if (project.link) {
    if (project.internal) {
      return (
        <Link
          href={project.link}
          className="block"
          onClick={() => track("project_opened", { project: project.name })}
        >
          {inner}
        </Link>
      );
    }
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
        onClick={() => track("project_opened", { project: project.name })}
      >
        {inner}
      </a>
    );
  }

  return inner;
}
