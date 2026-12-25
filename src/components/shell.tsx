import { useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { BRAND_MONOGRAM, BRAND_NAME, VERIFIED_DATE } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import {
  localizePath,
  stripLocalePrefix,
  SUPPORTED_LOCALES,
  type SiteLocale,
} from "../lib/i18n-prefix-seo";

const LOCALE_LABELS: Record<SiteLocale, string> = {
  en: "English",
  zh: "简体中文",
  "zh-tw": "繁體中文",
  ja: "日本語",
  ko: "한국어",
  de: "Deutsch",
  fr: "Français",
  es: "Español",
  pt: "Português",
  it: "Italiano",
  nl: "Nederlands",
  pl: "Polski",
  ru: "Русский",
  tr: "Türkçe",
  vi: "Tiếng Việt",
  id: "Bahasa Indonesia",
};

export function SiteShell({
  locale,
  t,
  children,
}: {
  locale: SiteLocale;
  t: Messages;
  children: ReactNode;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const bare = stripLocalePrefix(pathname);
  const lp = (p: string) => localizePath(p, locale);
  const guideLoc: SiteLocale = locale === "zh" || locale === "zh-tw" ? "zh" : "en";

  const navItems = [
    { href: lp("/"), key: "/", label: t.navDirectory },
    { href: lp("/compare"), key: "/compare", label: t.navCompare },
    { href: lp("/budget"), key: "/budget", label: t.navBudget },
    { href: localizePath("/guides", guideLoc), key: "/guides", label: t.navGuides },
    { href: lp("/pricing"), key: "/pricing", label: t.navPricing },
    { href: lp("/submit"), key: "/submit", label: t.navSubmit },
  ];

  const isActive = (k: string) => (k === "/" ? bare === "/" || bare.startsWith("/tools/") : bare === k || bare.startsWith(`${k}/`));

  return (
    <>
      <header className="pt-header">
        <div className="pt-header-inner">
          <a href={lp("/")} className="pt-brand" aria-label={BRAND_NAME}>
            <span className="pt-mark" aria-hidden="true">{BRAND_MONOGRAM}</span>
            <span>{BRAND_NAME}</span>
          </a>

          <nav className="pt-nav" aria-label="Main navigation">
            {navItems.map((n) => (
              <a key={n.key} href={n.href} className={isActive(n.key) ? "is-active" : undefined}>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="pt-header-right">
            <select
              className="pt-lang-select"
              aria-label="Language"
              value={locale}
              onChange={(e) => {
                const next = e.target.value as SiteLocale;
                const targetBare = bare.startsWith("/guides") ? bare : bare;
                const mappedLoc = bare.startsWith("/guides") ? (next === "zh" || next === "zh-tw" ? "zh" : "en") : next;
                window.location.href = localizePath(targetBare, mappedLoc);
              }}
            >
              {SUPPORTED_LOCALES.map((code) => (
                <option key={code} value={code}>
                  {LOCALE_LABELS[code] || code}
                </option>
              ))}
            </select>
            <a href={lp("/account")} className="pt-account-link">{t.navAccount}</a>
          </div>
        </div>
      </header>

      <main className="pt-shell">
        {children}

        <aside className="pt-disclaimer-band" role="note" aria-label={t.disclaimerTitle}>
          <strong>{t.disclaimerTitle}: </strong>
          {t.disclaimerBody}
        </aside>
      </main>

      <footer className="pt-footer">
        <div className="pt-footer-inner">
          <div>
            <a href={lp("/")} className="pt-brand">
              <span className="pt-mark" aria-hidden="true">{BRAND_MONOGRAM}</span>
              <span>{BRAND_NAME}</span>
            </a>
            <p className="pt-footer-note">{t.footerNote}</p>
            <p className="pt-footer-note">{t.disclaimerBody}</p>
          </div>
          <div>
            <h4>{t.footerColExplore}</h4>
            <ul>
              <li><a href={lp("/")}>{t.navDirectory}</a></li>
              <li><a href={lp("/compare")}>{t.navCompare}</a></li>
              <li><a href={lp("/budget")}>{t.navBudget}</a></li>
              <li><a href={localizePath("/guides", guideLoc)}>{t.navGuides}</a></li>
            </ul>
          </div>
          <div>
            <h4>{t.footerColStack}</h4>
            <ul>
              <li><a href={lp("/pricing")}>{t.navPricing}</a></li>
              <li><a href={lp("/export")}>{t.footerExport}</a></li>
              <li><a href={lp("/submit")}>{t.navSubmit}</a></li>
              <li><a href={lp("/account")}>{t.navAccount}</a></li>
            </ul>
          </div>
          <div>
            <h4>{t.footerColLegal}</h4>
            <ul>
              <li><a href={lp("/privacy")}>{t.footerPrivacy}</a></li>
              <li><a href={lp("/terms")}>{t.footerTerms}</a></li>
              <li><a href={lp("/refund")}>{t.footerRefund}</a></li>
              <li><a href={lp("/media-credits")}>{t.footerCredits}</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-footer-bottom">
          <span>{fmt(t.footerCopyright, { date: VERIFIED_DATE })}</span>
          <span>{t.brandTagline}</span>
        </div>
      </footer>
    </>
  );
}
