"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";
import type { Locale } from "./site";

export type { Locale };

const translations = {
  en: {
    // Navigation and quick links
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.clientWork": "Client work",
    "nav.label": "Site navigation",
    "lang.switch": "Switch language",
    contactMe: "Get in touch",
    "cv.download": "Download CV",
    "cv.aria": "Download my CV (English, PDF)",
    "cv.otherAria": "Download my CV in French (PDF)",

    // Hero
    role: "Software Engineer",
    roleStack: "Systems, Backend & Cloud (Rust, C, TypeScript)",
    "status.internship": "Seeking a 6-month internship · Jul - Dec 2027",
    "status.sub": "Epitech Mulhouse student · open to freelance missions",
    winner: "Winner",
    winnerPrize: "€1500 cash prize",

    // About
    about: "About",
    aboutText1:
      "Software engineer working on systems, backend and cloud, first-year student in the Programme Grande École at Epitech Mulhouse. I mostly build in Rust, I'm learning C at Epitech, and I use TypeScript for services and interfaces. I like owning the whole path: low-level tooling, APIs, and the infrastructure they run on (Linux, Docker, CI/CD).",
    aboutText2:
      "I'm looking for a 6-month internship from July to December 2027 in systems, backend or cloud engineering. I also take on freelance missions alongside school.",
    internship: "Internship",
    internshipDetail: "6 months · July 1 - December 31, 2027",
    internshipBadge: "open",
    education: "Education",
    educationDetail: "Epitech Mulhouse · Programme Grande École, 2026 - 2031",
    student: "student",
    freelance: "Freelance",
    freelanceDetail: "Available for missions alongside school",
    languages: "Languages",
    languagesDetail: "French (native) · English (B2+) · German (A2)",
    award: "Award",
    winnerPhotoAlt: "My team holding the first prize trophy at the RhineTech CTF in Mulhouse",
    winnerPlace: "1st place · team of 3 · Mulhouse",

    // Projects
    projects: "Projects",
    "filter.all": "All",
    "filter.label": "Filter projects by stack",
    featured: "featured",
    complexity: "complexity",
    "complexity.hint": "Technical complexity and time invested",
    caseStudy: "Case study →",
    website: "Website ↗",
    source: "Source ↗",
    stars: "stars",
    forks: "forks",
    downloads: "downloads",
    back: "Back",

    // Client work
    clientWork: "Freelance / Client Work",
    clientWorkIntro: "Missions delivered for private clients, alongside my studies.",
    client: "client",
    archived: "archived",
    "desc.telegram-bot":
      "Fully automated Telegram bot built for a private client. Handled product delivery, license key management, and cryptocurrency payments. The project has ended since the client stopped the activity.",
    "desc.pc-optim":
      "Desktop application for a private client. Native performance monitoring and system optimization tool built with a focus on low-level efficiency.",
    "telegram.clients": "clients served",
    "telegram.auto": "automated delivery",
    "telegram.cta": "Have a similar project?",
    "telegram.since": "project ended · client stopped the activity",
    "tgDemo.offline": "offline",
    "tgDemo.bot": "bot",
    "tgDemo.balance": "Your balance:",
    "tgDemo.categories": "Categories:",
    "tgDemo.products": "Products:",
    "tgDemo.question": "What would you like to do?",
    "tgDemo.topup": "Top up",
    "tgDemo.categoriesBtn": "Categories",
    "tgDemo.allProducts": "All products",

    // Bottom CTA, footer
    "cta.title": "Looking for a 6-month internship, July to December 2027.",
    "cta.text": "Systems, backend or cloud engineering. I'm also open to freelance missions.",
    responseTime: "I reply within 48 hours",

    // Contact modal
    contact: "Contact",
    close: "Close",
    "form.email": "Email",
    "form.message": "Message",
    "form.send": "Send",
    "form.sending": "Sending...",
    "form.sent": "Sent - I'll get back to you.",
    "form.error": "Something went wrong. Try emailing me directly.",
    "form.or": "Or reach out directly",
    "form.copied": "Copied!",
  },
  fr: {
    "nav.about": "À propos",
    "nav.projects": "Projets",
    "nav.clientWork": "Missions",
    "nav.label": "Navigation du site",
    "lang.switch": "Changer de langue",
    contactMe: "Me contacter",
    "cv.download": "Télécharger le CV",
    "cv.aria": "Télécharger mon CV (français, PDF)",
    "cv.otherAria": "Télécharger mon CV en anglais (PDF)",

    role: "Software Engineer",
    roleStack: "Systèmes, backend & cloud (Rust, C, TypeScript)",
    "status.internship": "Recherche un stage de 6 mois · juil. - déc. 2027",
    "status.sub": "Étudiant à Epitech Mulhouse · ouvert aux missions freelance",
    winner: "Vainqueur",
    winnerPrize: "1500 € de cashprize",

    about: "À propos",
    aboutText1:
      "Software engineer orienté systèmes, backend et cloud, en première année du Programme Grande École d'Epitech Mulhouse. Je développe surtout en Rust, j'apprends le C à Epitech et j'utilise TypeScript pour les services et les interfaces. J'aime maîtriser toute la chaîne : l'outillage bas niveau, les API et l'infrastructure qui les fait tourner (Linux, Docker, CI/CD).",
    aboutText2:
      "Je recherche un stage de 6 mois de juillet à décembre 2027 en développement systèmes, backend ou cloud. Je réalise aussi des missions freelance en parallèle de mes études.",
    internship: "Stage",
    internshipDetail: "6 mois · 1er juillet - 31 décembre 2027",
    internshipBadge: "recherche",
    education: "Formation",
    educationDetail: "Epitech Mulhouse · Programme Grande École, 2026 - 2031",
    student: "étudiant",
    freelance: "Freelance",
    freelanceDetail: "Disponible pour des missions en parallèle des études",
    languages: "Langues",
    languagesDetail: "Français (natif) · Anglais (B2+) · Allemand (A2)",
    award: "Palmarès",
    winnerPhotoAlt: "Mon équipe avec le trophée du premier prix au RhineTech CTF à Mulhouse",
    winnerPlace: "1ère place · équipe de 3 · Mulhouse",

    projects: "Projets",
    "filter.all": "Tous",
    "filter.label": "Filtrer les projets par stack",
    featured: "top",
    complexity: "complexité",
    "complexity.hint": "Complexité technique et temps investi",
    caseStudy: "Étude de cas →",
    website: "Site ↗",
    source: "Source ↗",
    stars: "étoiles",
    forks: "forks",
    downloads: "téléchargements",
    back: "Retour",

    clientWork: "Freelance / Missions clients",
    clientWorkIntro: "Missions réalisées pour des clients privés, en parallèle de mes études.",
    client: "client",
    archived: "archivé",
    "desc.telegram-bot":
      "Bot Telegram entièrement automatisé développé pour un client privé. Gérait la livraison de produits, les licences et les paiements en cryptomonnaie. Le projet est terminé : le client a arrêté son activité.",
    "desc.pc-optim":
      "Application desktop pour un client privé. Outil natif de monitoring des performances et d'optimisation système, conçu avec un focus sur l'efficacité bas niveau.",
    "telegram.clients": "clients servis",
    "telegram.auto": "livraison automatisée",
    "telegram.cta": "Un projet similaire ?",
    "telegram.since": "projet terminé · le client a arrêté son activité",
    "tgDemo.offline": "hors ligne",
    "tgDemo.bot": "bot",
    "tgDemo.balance": "Votre solde :",
    "tgDemo.categories": "Catégories :",
    "tgDemo.products": "Produits :",
    "tgDemo.question": "Que souhaitez-vous faire ?",
    "tgDemo.topup": "Recharger",
    "tgDemo.categoriesBtn": "Catégories",
    "tgDemo.allProducts": "Tous les produits",

    "cta.title": "Je recherche un stage de 6 mois, de juillet à décembre 2027.",
    "cta.text": "Développement systèmes, backend ou cloud. Je reste ouvert aux missions freelance.",
    responseTime: "Réponse sous 48 h",

    contact: "Contact",
    close: "Fermer",
    "form.email": "Email",
    "form.message": "Message",
    "form.send": "Envoyer",
    "form.sending": "Envoi...",
    "form.sent": "Envoyé - je reviens vers vous.",
    "form.error": "Une erreur est survenue. Essayez par email directement.",
    "form.or": "Ou contactez-moi directement",
    "form.copied": "Copié !",
  },
} as const;

export type TranslationKey = keyof (typeof translations)["en"];
export type Translate = (key: TranslationKey) => string;

/* Locale store: read once from localStorage / the browser language, shared by
   every component through useSyncExternalStore. The server always renders "en". */

const STORAGE_KEY = "locale";
let current: Locale | null = null;
const listeners = new Set<() => void>();

function readLocale(): Locale {
  if (current) return current;
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch {}
  current =
    stored === "fr" || stored === "en"
      ? stored
      : navigator.language.slice(0, 2) === "fr"
        ? "fr"
        : "en";
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function setLocale(next: Locale) {
  current = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {}
  listeners.forEach((l) => l());
}

interface I18nContextValue {
  locale: Locale;
  toggle: () => void;
  t: Translate;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, () => "en" as const);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const toggle = useCallback(() => setLocale(readLocale() === "en" ? "fr" : "en"), []);
  const t = useCallback<Translate>((key) => translations[locale][key], [locale]);

  return (
    <I18nContext.Provider value={{ locale, toggle, t }}>{children}</I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}

/** Keeps document.title in the active language (the server renders the English one). */
export function LocaleTitle({ titles }: { titles: Record<Locale, string> }) {
  const { locale } = useI18n();
  useEffect(() => {
    document.title = titles[locale];
  }, [locale, titles]);
  return null;
}
