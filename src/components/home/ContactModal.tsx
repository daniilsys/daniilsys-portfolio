"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Translate } from "@/lib/i18n";
import { LINKS } from "@/lib/site";
import { track } from "@/lib/analytics";
import { DiscordIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";

const FORMSPREE_ID = "xpqyleee";

const CONTACT_LINKS = [
  { label: "Email", value: LINKS.email, href: `mailto:${LINKS.email}`, copy: LINKS.email, Icon: MailIcon },
  { label: "LinkedIn", value: "linkedin.com/in/daniil-issaev", href: LINKS.linkedin, copy: LINKS.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", value: "github.com/daniilsys", href: LINKS.github, copy: LINKS.github, Icon: GitHubIcon },
  { label: "Discord", value: "discord.com/users/daniilsys", href: LINKS.discord, copy: LINKS.discord, Icon: DiscordIcon },
];

/** Mounted only while open; plays its exit animation before calling onClose. */
export default function ContactModal({ onClose, t }: { onClose: () => void; t: Translate }) {
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => {
    setClosing(true);
    setTimeout(onClose, 250);
  }, [onClose]);

  // Escape to close, scroll lock, focus inside the dialog
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    const previous = document.activeElement as HTMLElement | null;
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("input")?.focus();
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, [handleClose]);

  const handleCopy = useCallback(async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 2000);
    } catch {}
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormStatus("sending");
    const form = e.currentTarget;
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: new FormData(form),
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

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div
        onClick={handleClose}
        aria-hidden="true"
        className={`absolute inset-0 bg-bg/90 transition-opacity duration-250 ${closing ? "opacity-0" : "opacity-100"}`}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className={`relative w-full max-w-[480px] max-h-[90dvh] overflow-y-auto border border-border bg-bg p-6 md:p-10 transition-all duration-250 ease-out ${closing ? "opacity-0 translate-y-4 scale-[0.97]" : "animate-[fadeSlideUp_0.3s_cubic-bezier(0.16,1,0.3,1)]"}`}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-fg-muted hover:text-fg transition-colors duration-150 cursor-pointer"
          aria-label={t("close")}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <h2 id="contact-title" className="text-xs tracking-[0.2em] uppercase text-fg-muted mb-8">
          {t("contact")}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            name="email"
            required
            aria-label={t("form.email")}
            placeholder={t("form.email")}
            className="bg-surface border border-fg-muted/20 px-4 py-3 text-sm text-fg placeholder:text-fg-muted/60 focus:border-accent focus:outline-none transition-colors duration-150"
          />
          <textarea
            name="message"
            required
            rows={4}
            aria-label={t("form.message")}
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
              <span role="alert" className="text-xs text-red-400">{t("form.error")}</span>
            )}
            <span className="text-[10px] tracking-[0.1em] uppercase text-fg-muted/40 sm:ml-auto">
              {t("responseTime")}
            </span>
          </div>
        </form>

        <div className="mt-10 pt-6 border-t border-border">
          <p className="text-xs tracking-[0.15em] uppercase text-fg-muted/50 mb-5">{t("form.or")}</p>
          <div className="flex items-center gap-6">
            {CONTACT_LINKS.map(({ label, value, href, copy, Icon }, i) => (
              <div key={label} className="relative group">
                <button
                  onClick={() => {
                    track("outbound_click", { target: label.toLowerCase(), from: "contact_modal" });
                    window.open(href, "_blank", "noopener,noreferrer");
                    handleCopy(copy, i);
                  }}
                  className="text-fg-muted hover:text-accent transition-colors duration-150 cursor-pointer p-2"
                  aria-label={`${label}: ${value}`}
                >
                  <Icon className="w-5 h-5" />
                </button>

                <div className="absolute bottom-full left-0 mb-2 px-3 py-1.5 bg-surface border border-border text-[10px] tracking-[0.1em] text-fg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150">
                  {value}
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
