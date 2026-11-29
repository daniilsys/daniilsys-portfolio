"use client";

import { useEffect, useRef, useState } from "react";
import type { Translate } from "@/lib/i18n";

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
  t: Translate;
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

const TG_STACK = ["JavaScript", "Telegram Bot API", "CryptAPI"];

/** Client spotlight: the Telegram shop bot, with a static replay of its chat UI. */
export default function TelegramShowcase({
  t,
  onContact,
}: {
  t: Translate;
  onContact: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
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

  return (
    <div
      id="telegram-bot"
      ref={ref}
      className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] gap-12 lg:gap-20 items-start border-t border-border pt-8"
    >
      <div>
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <h3 className="text-2xl md:text-3xl font-light tracking-[-0.02em] text-fg">
            Telegram Auto-Shop Bot
          </h3>
          <span className="text-[10px] tracking-[0.1em] uppercase text-accent/70 border border-accent/30 px-2 py-0.5">
            {t("client")}
          </span>
          <span className="text-[10px] tracking-[0.1em] uppercase text-fg-muted/70 border border-border px-2 py-0.5">
            {t("archived")}
          </span>
        </div>

        <p className="font-[family-name:var(--font-body)] text-sm md:text-base text-fg-muted leading-relaxed max-w-[560px] mb-10">
          {t("desc.telegram-bot")}
        </p>

        <div className="grid grid-cols-2 gap-6 mb-10 border-t border-border pt-8 max-w-[560px]">
          <div>
            <div className="text-[2rem] font-light text-accent tabular-nums leading-none">50+</div>
            <div className="text-[10px] tracking-[0.12em] uppercase text-fg-muted mt-2">
              {t("telegram.clients")}
            </div>
          </div>
          <div>
            <div className="text-[2rem] font-light text-fg tabular-nums leading-none">100%</div>
            <div className="text-[10px] tracking-[0.12em] uppercase text-fg-muted mt-2">
              {t("telegram.auto")}
            </div>
          </div>
        </div>

        <ul className="flex flex-wrap gap-2 mb-10" aria-label="Stack">
          {TG_STACK.map((tech) => (
            <li
              key={tech}
              className="text-[10px] tracking-[0.1em] uppercase text-fg-muted/70 border border-border/60 px-2 py-1"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-2 w-fit">
          <button
            onClick={onContact}
            className="w-fit text-xs tracking-[0.2em] uppercase text-fg-muted border border-border px-6 py-3 hover:text-accent hover:border-accent transition-colors duration-150 cursor-pointer"
          >
            {t("telegram.cta")}
          </button>
          <p className="text-[10px] tracking-[0.12em] uppercase text-fg-muted/40">
            {t("telegram.since")}
          </p>
        </div>
      </div>

      <div className="hidden lg:block">
        <TelegramTerminal visible={visible} t={t} />
      </div>
    </div>
  );
}
