"use client";

import { useI18n } from "@/lib/i18n";
import { StarIcon } from "@/components/icons";
import CaseStudyShell from "./CaseStudyShell";

/*
 * Architecture and technical choices only. Keep this page free of anything
 * that identifies the network: no IPs, hostnames, tailnet domain, usernames
 * or service URLs.
 */

const copy = {
  en: {
    tagline:
      "My own server and smart home, run like a small production setup: containerized services, no port open to the Internet, encrypted off-site backups, and home automation that keeps working without the cloud.",
    goal: "The Goal",
    goalText:
      "I wanted my services and my smart home to run on hardware I control, without opening my home network to the Internet and without depending on a vendor's cloud for the lights to turn on. It is also where I practice what I want to do professionally: Linux administration, networking, isolation and backups, on a machine that has to stay up every day.",
    approach: "The Approach",
    approachText:
      "A dedicated server runs Debian 13. Services run in containers defined with Docker Compose, isolated from each other and from the host, so the host stays minimal and a service can be rebuilt from its compose definition and its data. Nothing is reachable from the Internet: devices join a private Tailscale network, and services are published on it over HTTPS. Data leaves the house only as encrypted restic snapshots, every night.",
    architecture: "Architecture",
    choices: "Technical Choices",
    choiceNetwork: "Zero exposed ports",
    choiceNetworkText:
      "The router forwards nothing, so there is no attack surface from the Internet. Access goes through Tailscale, a WireGuard mesh where each device authenticates with its own key, and `tailscale serve` publishes services over HTTPS on the private network only. No reverse proxy facing the Internet, no dynamic DNS, no certificate to renew by hand.",
    choiceIsolation: "Services isolated in containers",
    choiceIsolationText:
      "Every service is declared with Docker Compose and runs in its own container. Updating, restarting or removing one does not touch the others or the host, and the whole setup is described in files rather than in manual changes on the machine.",
    choiceBackups: "Encrypted off-site backups",
    choiceBackupsText:
      "restic runs every night and sends deduplicated snapshots to a remote VPS. Data is encrypted on the server before it leaves, so the VPS only ever stores ciphertext, and a disk failure or a burglary at home does not take the backups with it.",
    choiceLocal: "A smart home that stays local",
    choiceLocalText:
      "Home Assistant drives Zigbee devices through ZHA and Bluetooth devices directly from the server. Automations run on the box itself: no vendor account, no cloud round trip, and everything keeps working when the Internet is down.",
    features: "Key Points",
    feat1: "Dedicated HP EliteDesk 800 G4 server on Debian 13",
    feat2: "Services isolated in Docker Compose containers",
    feat3: "No port forwarded on the router",
    feat4: "Access only through the Tailscale private network",
    feat5: "HTTPS on the tailnet with tailscale serve",
    feat6: "Nightly encrypted restic backups to a remote VPS",
    feat7: "Home Assistant with Zigbee (ZHA) and Bluetooth",
    feat8: "Fully local automations, no cloud dependency",
    stack: "Stack",
    stackHost: "Host",
    stackHostText: "HP EliteDesk 800 G4, Debian 13, Docker + Docker Compose",
    stackNetwork: "Network",
    stackNetworkText: "Tailscale (WireGuard), tailscale serve for HTTPS, no public ingress",
    stackBackups: "Backups",
    stackBackupsText: "restic, nightly, encrypted, to a remote VPS",
    stackHome: "Smart home",
    stackHomeText: "Home Assistant, Zigbee (ZHA), Bluetooth",
    note: "Addresses, hostnames and service names are intentionally left out of this page.",
  },
  fr: {
    tagline:
      "Mon propre serveur et ma domotique, gérés comme une petite prod : services conteneurisés, aucun port ouvert sur Internet, sauvegardes chiffrées hors site, et une domotique qui fonctionne sans le cloud.",
    goal: "L'Objectif",
    goalText:
      "Je voulais que mes services et ma domotique tournent sur du matériel que je maîtrise, sans ouvrir mon réseau domestique sur Internet et sans dépendre du cloud d'un fabricant pour allumer la lumière. C'est aussi là que je pratique ce que je veux faire professionnellement : administration Linux, réseau, isolation et sauvegardes, sur une machine qui doit tourner tous les jours.",
    approach: "L'Approche",
    approachText:
      "Un serveur dédié tourne sous Debian 13. Les services tournent dans des conteneurs définis avec Docker Compose, isolés entre eux et de l'hôte : l'hôte reste minimal et un service se reconstruit à partir de sa définition compose et de ses données. Rien n'est joignable depuis Internet : les appareils rejoignent un réseau privé Tailscale, sur lequel les services sont publiés en HTTPS. Les données ne quittent la maison que sous forme de snapshots restic chiffrés, chaque nuit.",
    architecture: "Architecture",
    choices: "Choix Techniques",
    choiceNetwork: "Aucun port exposé",
    choiceNetworkText:
      "Le routeur ne redirige aucun port : aucune surface d'attaque depuis Internet. L'accès passe par Tailscale, un maillage WireGuard où chaque appareil s'authentifie avec sa propre clé, et `tailscale serve` publie les services en HTTPS uniquement sur le réseau privé. Pas de reverse proxy exposé, pas de DNS dynamique, pas de certificat à renouveler à la main.",
    choiceIsolation: "Des services isolés en conteneurs",
    choiceIsolationText:
      "Chaque service est déclaré avec Docker Compose et tourne dans son propre conteneur. Mettre à jour, redémarrer ou supprimer l'un ne touche ni les autres ni l'hôte, et toute l'installation est décrite dans des fichiers plutôt que par des modifications manuelles sur la machine.",
    choiceBackups: "Sauvegardes chiffrées hors site",
    choiceBackupsText:
      "restic tourne chaque nuit et envoie des snapshots dédupliqués vers un VPS distant. Les données sont chiffrées sur le serveur avant de partir : le VPS ne stocke que du chiffré, et une panne de disque ou un cambriolage ne fait pas disparaître les sauvegardes avec le serveur.",
    choiceLocal: "Une domotique qui reste locale",
    choiceLocalText:
      "Home Assistant pilote les appareils Zigbee via ZHA et les appareils Bluetooth directement depuis le serveur. Les automatisations tournent sur la machine elle-même : pas de compte fabricant, pas d'aller-retour vers le cloud, et tout continue de fonctionner quand Internet tombe.",
    features: "Points Clés",
    feat1: "Serveur dédié HP EliteDesk 800 G4 sous Debian 13",
    feat2: "Services isolés en conteneurs Docker Compose",
    feat3: "Aucun port redirigé sur le routeur",
    feat4: "Accès uniquement via le réseau privé Tailscale",
    feat5: "HTTPS sur le tailnet avec tailscale serve",
    feat6: "Sauvegardes restic chiffrées chaque nuit vers un VPS distant",
    feat7: "Home Assistant avec Zigbee (ZHA) et Bluetooth",
    feat8: "Automatisations 100 % locales, sans dépendance cloud",
    stack: "Stack",
    stackHost: "Hôte",
    stackHostText: "HP EliteDesk 800 G4, Debian 13, Docker + Docker Compose",
    stackNetwork: "Réseau",
    stackNetworkText: "Tailscale (WireGuard), tailscale serve pour le HTTPS, aucune entrée publique",
    stackBackups: "Sauvegardes",
    stackBackupsText: "restic, chaque nuit, chiffré, vers un VPS distant",
    stackHome: "Domotique",
    stackHomeText: "Home Assistant, Zigbee (ZHA), Bluetooth",
    note: "Les adresses, noms d'hôtes et noms de services sont volontairement absents de cette page.",
  },
} as const;

type CopyKey = keyof (typeof copy)["en"];

const ARCHITECTURE = ` laptop / phone
      │  Tailscale (WireGuard), private network only
      ▼
 home server · Debian 13
      ├─ tailscale serve ──▶ HTTPS, tailnet only
      ├─ Docker Compose ───▶ isolated service containers
      ├─ Home Assistant ───▶ Zigbee (ZHA) · Bluetooth
      └─ restic, nightly ──▶ encrypted repo on a remote VPS

 Internet ──✕── router: no port forwarded`;

/** Inline `code` spans in the copy (backticks) rendered as <code>. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/).map((part, i) =>
        part.startsWith("`") ? (
          <code key={i} className="text-accent/80">
            {part.slice(1, -1)}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}

export default function HomelabCaseStudy() {
  const { locale } = useI18n();
  const t = (key: CopyKey) => copy[locale][key];

  const features = (["feat1", "feat2", "feat3", "feat4", "feat5", "feat6", "feat7", "feat8"] as const).map(t);

  return (
    <CaseStudyShell>
      <div className="max-w-[800px]">
        {/* ── Hero ── */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[10px] tracking-[0.15em] uppercase text-accent border border-accent/30 px-2 py-1">
              Infra
            </span>
            <span className="text-[10px] tracking-[0.15em] uppercase text-fg-muted/40">
              Self-hosted · Linux · Smart Home
            </span>
          </div>
          <h1 className="text-[clamp(2.5rem,8vw,5rem)] font-light leading-[0.9] tracking-[-0.04em] text-fg mb-6">
            homelab
          </h1>
          <p className="text-base md:text-lg text-fg-muted leading-relaxed max-w-[600px]">{t("tagline")}</p>
        </div>

        {/* ── Goal ── */}
        <section className="section-reveal mb-20">
          <h2 className="text-xs tracking-[0.2em] uppercase text-fg-muted mb-6">{t("goal")}</h2>
          <p className="text-sm md:text-base leading-relaxed text-fg/80">{t("goalText")}</p>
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
              <span className="ml-4 text-[10px] tracking-[0.15em] uppercase text-fg-muted/40">topology</span>
            </div>
            <pre className="p-4 overflow-x-auto text-xs md:text-sm leading-relaxed text-fg/80">{ARCHITECTURE}</pre>
          </div>
        </section>

        {/* ── Technical Choices ── */}
        <section className="section-reveal mb-20">
          <h2 className="text-xs tracking-[0.2em] uppercase text-fg-muted mb-8">{t("choices")}</h2>
          <div className="grid gap-8">
            {(["Network", "Isolation", "Backups", "Local"] as const).map((key) => (
              <div key={key} className="border-l-2 border-accent/20 pl-6">
                <h3 className="text-sm font-medium text-fg mb-2">{t(`choice${key}`)}</h3>
                <p className="text-sm leading-relaxed text-fg-muted">
                  <Rich text={t(`choice${key}Text`)} />
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Key Points ── */}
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

        {/* ── Stack ── */}
        <section className="section-reveal pt-10 border-t border-border">
          <h2 className="text-xs tracking-[0.2em] uppercase text-fg-muted mb-8">{t("stack")}</h2>
          <div className="grid gap-6">
            {(["Host", "Network", "Backups", "Home"] as const).map((key) => (
              <div key={key} className="border-l-2 border-accent/20 pl-6">
                <h3 className="text-sm font-medium text-fg mb-1">{t(`stack${key}`)}</h3>
                <p className="text-sm leading-relaxed text-fg-muted">{t(`stack${key}Text`)}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[10px] tracking-[0.12em] uppercase text-fg-muted/40">{t("note")}</p>
        </section>
      </div>
    </CaseStudyShell>
  );
}
