"use client";

import { useEffect, useRef } from "react";

/* Rotating skill constellation shown behind the hero name (desktop only). */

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
// Infra:    #38bdf8 (sky)           — Docker, Nginx, Linux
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
  { id: "linux",  label: "Linux",      color: "#38bdf8", theta:-150, phi: 100, primary: false },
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
  ["linux",  "docker"],
  ["linux",  "nginx"],
  ["linux",  "c"],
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

export default function HeroConstellation() {
  const nodeEls  = useRef<(HTMLDivElement | null)[]>([]);
  const lineEls  = useRef<(SVGLineElement | null)[]>([]);
  const glowEl   = useRef<HTMLDivElement>(null);
  const angleRef = useRef(0);
  const hoverRef = useRef<NodeId | null>(null);
  const rafRef   = useRef(0);
  const entryRef = useRef(0); // 0→1 entrance progress

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function tick() {
      // Entrance fade-in over ~22 frames (< 400 ms)
      entryRef.current = Math.min(1, entryRef.current + 0.045);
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
  }, []);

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
