import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { I18nProvider } from "@/lib/i18n";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: SITE_TITLE.en, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION.en,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  openGraph: {
    title: SITE_TITLE.en,
    description: SITE_DESCRIPTION.en,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    type: "profile",
    firstName: "Daniil",
    lastName: "Issaev",
    username: "daniilsys",
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE.en,
    description: SITE_DESCRIPTION.en,
  },
};

// Runs before first paint: flags JS (scroll reveals only hide content when JS
// can show it again) and applies the saved language to <html lang>.
const BOOT_SCRIPT = `try{var d=document.documentElement;d.classList.add("js");var l=localStorage.getItem("locale");if(l!=="en"&&l!=="fr")l=(navigator.language||"").slice(0,2)==="fr"?"fr":"en";d.lang=l}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistMono.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#0a0a0a" />
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body className="font-[family-name:var(--font-mono)] bg-bg text-fg">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:text-xs focus:tracking-[0.15em] focus:uppercase focus:bg-accent focus:text-bg"
        >
          Skip to content
        </a>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
