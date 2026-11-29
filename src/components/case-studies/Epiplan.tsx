"use client";

import { useI18n } from "@/lib/i18n";
import type { ProjectStats } from "@/lib/stats";
import { GitHubIcon, StarIcon } from "@/components/icons";
import CaseStudyShell, { LiveStats } from "./CaseStudyShell";

/* ═══════════════════════════════════════════
   CASE STUDY TRANSLATIONS
   ═══════════════════════════════════════════ */

const copy = {
  en: {
    tagline:
      "MCP server that turns the my.epitech.eu planning into tools an AI agent can use: check what's open, get a clear report, register to activities, with you in the loop.",
    problem: "The Problem",
    problemText:
      "Registering to Epitech activities means checking my.epitech.eu again and again: which events are open, which close soon, which slots are left, whether they overlap with something already booked. The site has no public API, its sign-in goes through Microsoft Entra ID, and its internal refresh token dies after a few days of inactivity (measured: about 67 hours), so a simple script with a pasted token breaks constantly.",
    approach: "The Approach",
    approachText:
      "epiplan exposes the planning as a small set of MCP tools. The agent reads the next 14 days, matches them against the student's own rules, and returns a short report: already booked, open and matching, to decide, to watch. Every registration starts with a dry run that checks the module, the window, seats, slots and overlaps; the real call only happens after the student approves it in the agent.",
    choices: "Technical Choices",
    choiceGuards: "Guardrails in code, not in the prompt",
    choiceGuardsText:
      "All safety checks live in tools.py, so a confused agent can't talk its way around them. Write tools are dry runs by default, real writes need a kill switch (EPIPLAN_ENABLE_WRITES=1), are capped by a per-process write budget, limited to an allowlist of modules, and every attempt is written with a mandatory reason to a JSONL audit log.",
    choiceSso: "Session-based login with silent SSO",
    choiceSsoText:
      "Instead of storing a password or a short-lived token, epiplan saves the Microsoft browser session once (Playwright, MFA works). When the API refresh fails, a headless browser replays the Office 365 sign-in, lets Microsoft's silent SSO do its job and captures fresh tokens. Fallback chain: access token, POST /auth/refresh, silent SSO, then a clear error. No retry loops.",
    choiceRuntime: "On demand, or on a server",
    choiceRuntimeText:
      "Locally the server runs over stdio and only lives while the agent needs it. For a server, a Docker image serves MCP over HTTP with a single persistent volume holding the session. The installer registers the server and its agent skill with the claude and codex CLIs, with no system-wide install.",
    features: "Key Features",
    feat1: "8 MCP tools: profile, modules, events, schedule, register, unregister",
    feat2: "Dry run by default, real writes behind a kill switch",
    feat3: "Write budget and module allowlist per server process",
    feat4: "Overlap, exam and seat checks before any registration",
    feat5: "Audit log of every attempt, with a mandatory reason",
    feat6: "Read-only mode that does not even register write tools",
    feat7: "No other student's name ever reaches the agent",
    feat8: "stdio or HTTP transport, Docker image for servers",
    architecture: "Architecture",
    status: "Status",
    statusText:
      "Read tools are tested against the live API and the MCP server end to end over stdio. Event registration was tested by hand and reverted. It is an unofficial project: it talks to the same private API as the website, with the student's own account. An Apple Calendar add-on, built by a contributor, lives on its own branch.",
    source: "Source",
    viewOnGithub: "GitHub",
  },
  fr: {
    tagline:
      "Serveur MCP qui transforme le planning my.epitech.eu en outils utilisables par un agent IA : voir ce qui est ouvert, obtenir un rapport clair, s'inscrire aux activités, en gardant la main.",
    problem: "Le Problème",
    problemText:
      "S'inscrire aux activités Epitech oblige à consulter my.epitech.eu encore et encore : quels événements sont ouverts, lesquels ferment bientôt, quels créneaux restent, s'ils chevauchent quelque chose de déjà réservé. Le site n'a pas d'API publique, sa connexion passe par Microsoft Entra ID, et son refresh token interne expire après quelques jours d'inactivité (mesuré : environ 67 heures). Un simple script avec un token collé casse en permanence.",
    approach: "L'Approche",
    approachText:
      "epiplan expose le planning sous forme d'un petit ensemble d'outils MCP. L'agent lit les 14 prochains jours, les compare aux règles de l'étudiant et rend un rapport court : déjà réservé, ouvert et compatible, à décider, à surveiller. Chaque inscription commence par un dry run qui vérifie le module, la fenêtre, les places, les créneaux et les chevauchements ; l'appel réel n'a lieu qu'après validation de l'étudiant dans l'agent.",
    choices: "Choix Techniques",
    choiceGuards: "Des garde-fous dans le code, pas dans le prompt",
    choiceGuardsText:
      "Toutes les vérifications de sécurité vivent dans tools.py : un agent confus ne peut pas les contourner en argumentant. Les outils d'écriture sont en dry run par défaut, les écritures réelles exigent un kill switch (EPIPLAN_ENABLE_WRITES=1), sont plafonnées par un budget par processus, limitées à une liste de modules autorisés, et chaque tentative est consignée avec une raison obligatoire dans un journal d'audit JSONL.",
    choiceSso: "Connexion par session et SSO silencieux",
    choiceSsoText:
      "Plutôt que de stocker un mot de passe ou un token éphémère, epiplan enregistre une fois la session Microsoft du navigateur (Playwright, MFA compris). Quand le refresh de l'API échoue, un navigateur headless rejoue la connexion Office 365, laisse le SSO silencieux de Microsoft faire son travail et récupère de nouveaux tokens. Chaîne de repli : access token, POST /auth/refresh, SSO silencieux, puis une erreur claire. Aucune boucle de retry.",
    choiceRuntime: "À la demande, ou sur un serveur",
    choiceRuntimeText:
      "En local, le serveur tourne en stdio et ne vit que le temps où l'agent en a besoin. Sur un serveur, une image Docker sert MCP en HTTP avec un seul volume persistant qui contient la session. L'installateur enregistre le serveur et son skill auprès des CLI claude et codex, sans rien installer au niveau système.",
    features: "Fonctionnalités Clés",
    feat1: "8 outils MCP : profil, modules, événements, planning, inscription, désinscription",
    feat2: "Dry run par défaut, écritures réelles derrière un kill switch",
    feat3: "Budget d'écritures et liste de modules autorisés par processus",
    feat4: "Vérification des chevauchements, examens et places avant toute inscription",
    feat5: "Journal d'audit de chaque tentative, avec raison obligatoire",
    feat6: "Mode lecture seule qui n'enregistre même pas les outils d'écriture",
    feat7: "Aucun nom d'autre étudiant n'arrive jusqu'à l'agent",
    feat8: "Transport stdio ou HTTP, image Docker pour les serveurs",
    architecture: "Architecture",
    status: "État du projet",
    statusText:
      "Les outils de lecture sont testés sur l'API réelle et le serveur MCP de bout en bout en stdio. L'inscription à un événement a été testée à la main puis annulée. C'est un projet non officiel : il parle à la même API privée que le site, avec le compte de l'étudiant. Un add-on Apple Calendar, développé par un contributeur, vit sur sa propre branche.",
    source: "Source",
    viewOnGithub: "GitHub",
  },
} as const;

type CopyKey = keyof (typeof copy)["en"];

const ARCHITECTURE = ` AI agent ──MCP──▶ server.py ─▶ tools.py ─▶ client.py ─▶ my.epitech.eu/api
 (you ask)            │            │             │
                      │     guardrails +         └─ silent Microsoft SSO
                      │     audit log               when tokens expire
                      └─ stdio (on demand) or HTTP`;

const TOOLS = [
  "get_profile",
  "list_modules",
  "list_events",
  "my_schedule",
  "get_event",
  "register_event",
  "unregister_event",
  "register_module",
];

/* ═══════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════ */

export default function EpiplanCaseStudy({ stats }: { stats: ProjectStats | null }) {
  const { locale } = useI18n();
  const t = (key: CopyKey) => copy[locale][key];

  const features = [
    t("feat1"),
    t("feat2"),
    t("feat3"),
    t("feat4"),
    t("feat5"),
    t("feat6"),
    t("feat7"),
    t("feat8"),
  ];

  return (
    <CaseStudyShell>
      <div className="max-w-[800px]">
        {/* ── Hero ── */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[10px] tracking-[0.15em] uppercase text-accent border border-accent/30 px-2 py-1">
              Python
            </span>
            <span className="text-[10px] tracking-[0.15em] uppercase text-fg-muted/40">
              MCP Server · MIT
            </span>
          </div>
          <h1 className="text-[clamp(2.5rem,8vw,5rem)] font-light leading-[0.9] tracking-[-0.04em] text-fg mb-6">
            epiplan
          </h1>
          <p className="text-base md:text-lg text-fg-muted leading-relaxed max-w-[600px]">
            {t("tagline")}
          </p>
          <LiveStats stats={stats} />
        </div>

        {/* ── Problem ── */}
        <section className="section-reveal mb-20">
          <h2 className="text-xs tracking-[0.2em] uppercase text-fg-muted mb-6">{t("problem")}</h2>
          <p className="text-sm md:text-base leading-relaxed text-fg/80">{t("problemText")}</p>
        </section>

        {/* ── Approach ── */}
        <section className="section-reveal mb-20">
          <h2 className="text-xs tracking-[0.2em] uppercase text-fg-muted mb-6">{t("approach")}</h2>
          <p className="text-sm md:text-base leading-relaxed text-fg/80">{t("approachText")}</p>
        </section>

        {/* ── Architecture ── */}
        <section className="section-reveal mb-20">
          <h2 className="text-xs tracking-[0.2em] uppercase text-fg-muted mb-6">{t("architecture")}</h2>
          <div className="border border-border bg-[#080808] overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 bg-[#0f0f0f] border-b border-border">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="ml-4 text-[10px] tracking-[0.15em] uppercase text-fg-muted/40">
                request flow
              </span>
            </div>
            <pre className="p-4 overflow-x-auto text-xs md:text-sm leading-relaxed text-fg/80">
              {ARCHITECTURE}
            </pre>
            <div className="flex flex-wrap gap-2 px-4 pb-4">
              {TOOLS.map((tool) => (
                <code
                  key={tool}
                  className={`text-[11px] px-2 py-1 border ${
                    tool.startsWith("register") || tool.startsWith("unregister")
                      ? "border-accent/30 text-accent/80"
                      : "border-border text-fg-muted"
                  }`}
                >
                  {tool}
                </code>
              ))}
            </div>
          </div>
        </section>

        {/* ── Technical Choices ── */}
        <section className="section-reveal mb-20">
          <h2 className="text-xs tracking-[0.2em] uppercase text-fg-muted mb-8">{t("choices")}</h2>
          <div className="grid gap-8">
            {(["Guards", "Sso", "Runtime"] as const).map((key) => (
              <div key={key} className="border-l-2 border-accent/20 pl-6">
                <h3 className="text-sm font-medium text-fg mb-2">{t(`choice${key}`)}</h3>
                <p className="text-sm leading-relaxed text-fg-muted">{t(`choice${key}Text`)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Key Features ── */}
        <section className="section-reveal mb-20">
          <h2 className="text-xs tracking-[0.2em] uppercase text-fg-muted mb-8">{t("features")}</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feat) => (
              <li key={feat} className="flex items-start gap-3 text-sm text-fg/80">
                <span className="text-accent mt-0.5 shrink-0">
                  <StarIcon />
                </span>
                {feat}
              </li>
            ))}
          </ul>
        </section>

        {/* ── Status ── */}
        <section className="section-reveal mb-20">
          <h2 className="text-xs tracking-[0.2em] uppercase text-fg-muted mb-6">{t("status")}</h2>
          <p className="text-sm md:text-base leading-relaxed text-fg/80">{t("statusText")}</p>
        </section>

        {/* ── Source ── */}
        <section className="section-reveal pt-10 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-xs tracking-[0.2em] uppercase text-fg-muted">{t("source")}</span>
            <a
              href="https://github.com/daniilsys/epiplan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-[0.15em] uppercase text-fg-muted border border-border px-4 py-2 hover:text-accent hover:border-accent transition-colors duration-150 flex items-center gap-2"
            >
              <GitHubIcon />
              {t("viewOnGithub")}
            </a>
          </div>
        </section>
      </div>
    </CaseStudyShell>
  );
}
