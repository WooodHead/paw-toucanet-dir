import { createFileRoute } from "@tanstack/react-router";
import { DirectoryView } from "../components/directory";
import { AccountView, ExportView, LegalView, PricingView, SubmitView } from "../components/pages";
import { SiteShell } from "../components/shell";
import { BudgetView, CompareView, GuideArticleView, GuidesIndexView, ToolDetailView } from "../components/subpages";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../data/collections";
import { getItemBySlug } from "../lib/catalog";
import { BRAND_NAME, PROD_ORIGIN } from "../lib/constants";
import { loadGuide } from "../lib/guides";
import { loadMessages } from "../lib/i18n";
import en from "../lib/i18n/en";
import { BILINGUAL_ONLY_LOCALES, extractLocaleFromPathname, stripLocalePrefix } from "../lib/i18n-prefix-seo";
import { buildNoImageSeoHead } from "../lib/seo-head";

export const Route = createFileRoute("/$")({
  loader: async ({ params }) => {
    const raw = `/${params._splat || ""}`.replace(/\/+$/, "") || "/";
    const locale = extractLocaleFromPathname(raw);
    const bare = stripLocalePrefix(raw);
    const t = await loadMessages(locale);
    const guide = bare.startsWith("/guides/") ? await loadGuide(bare.slice("/guides/".length), locale) : null;
    return { raw, locale, bare, t, guide };
  },
  head: ({ loaderData }) => {
    const locale = loaderData?.locale || "en";
    const bare = loaderData?.bare || "/";
    const t = loaderData?.t || en;
    const isZh = locale === "zh" || locale === "zh-tw";
    const isGuide = bare === "/guides" || bare.startsWith("/guides/");
    let title = t.metaTitle;
    let desc = t.metaDesc;

    if (bare.startsWith("/tools/")) {
      const it = getItemBySlug(bare.slice("/tools/".length));
      if (it) {
        title = `${it.name} Pricing (2026) | ${BRAND_NAME}`;
        desc = isZh ? it.taglineZh : it.taglineEn;
      }
    } else if (bare.startsWith("/compare/")) {
      const cp = COMPARE_PAIRS.find((p) => p.slug === bare.slice("/compare/".length));
      if (cp) {
        const a = getItemBySlug(cp.a);
        const b = getItemBySlug(cp.b);
        if (a && b) title = `${a.name} vs ${b.name} Pricing | ${BRAND_NAME}`;
      } else {
        title = `${t.compareTitle} | ${BRAND_NAME}`;
      }
    } else if (bare === "/compare") title = `${t.compareTitle} | ${BRAND_NAME}`;
    else if (bare.startsWith("/budget/")) {
      const bs = BUDGET_SCENARIOS.find((s) => s.slug === bare.slice("/budget/".length));
      title = bs ? `${isZh ? bs.labelZh : bs.labelEn} | ${BRAND_NAME}` : `${t.budgetTitle} | ${BRAND_NAME}`;
    } else if (bare === "/budget") title = `${t.budgetTitle} | ${BRAND_NAME}`;
    else if (bare.startsWith("/guides/")) {
      const loaded = loaderData?.guide;
      const g = GUIDES.find((x) => x.slug === bare.slice("/guides/".length));
      if (loaded) {
        title = loaded.metaTitle;
        desc = loaded.metaDescription;
      } else if (g) {
        title = `${isZh ? g.titleZh : g.titleEn} | ${BRAND_NAME}`;
        desc = isZh ? g.descZh : g.descEn;
      }
    } else if (bare === "/guides") title = `${t.guidesTitle} | ${BRAND_NAME}`;
    else if (bare === "/pricing") title = `${t.pricingTitle} | ${BRAND_NAME}`;
    else if (bare === "/export") title = `${t.exportTitle} | ${BRAND_NAME}`;
    else if (bare === "/submit") title = `${t.submitTitle} | ${BRAND_NAME}`;
    else if (bare === "/account") title = `${t.accountTitle} | ${BRAND_NAME}`;
    else if (bare === "/privacy") title = `${t.legalPrivacyTitle} | ${BRAND_NAME}`;
    else if (bare === "/terms") title = `${t.legalTermsTitle} | ${BRAND_NAME}`;
    else if (bare === "/refund") title = `${t.legalRefundTitle} | ${BRAND_NAME}`;
    else if (bare === "/media-credits") title = `${t.legalCreditsTitle} | ${BRAND_NAME}`;

    return buildNoImageSeoHead({
      origin: PROD_ORIGIN,
      pathname: bare,
      locale,
      title,
      description: desc,
      ogType: bare.startsWith("/guides/") ? "article" : "website",
      enabledLocales: isGuide ? BILINGUAL_ONLY_LOCALES : undefined,
    });
  },
  component: () => {
    const { locale, bare, t, guide } = Route.useLoaderData();
    let body = <DirectoryView locale={locale} t={t} />;
    if (bare.startsWith("/tools/")) {
      body = <ToolDetailView locale={locale} t={t} slug={bare.slice("/tools/".length)} />;
    } else if (bare === "/compare") {
      body = <CompareView locale={locale} t={t} />;
    } else if (bare.startsWith("/compare/")) {
      const parts = bare.slice("/compare/".length).split("-vs-");
      body = <CompareView locale={locale} t={t} initialA={parts[0]} initialB={parts[1]} />;
    } else if (bare === "/budget") {
      body = <BudgetView locale={locale} t={t} />;
    } else if (bare.startsWith("/budget/")) {
      body = <BudgetView locale={locale} t={t} slug={bare.slice("/budget/".length)} />;
    } else if (bare === "/guides") {
      body = <GuidesIndexView locale={locale} t={t} />;
    } else if (bare.startsWith("/guides/")) {
      body = guide ? <GuideArticleView locale={locale} t={t} guide={guide} /> : <GuidesIndexView locale={locale} t={t} />;
    } else if (bare === "/pricing") {
      body = <PricingView locale={locale} t={t} />;
    } else if (bare === "/export") {
      body = <ExportView locale={locale} t={t} />;
    } else if (bare === "/submit") {
      body = <SubmitView locale={locale} t={t} />;
    } else if (bare === "/account") {
      body = <AccountView locale={locale} t={t} />;
    } else if (bare === "/privacy") body = <LegalView t={t} kind="privacy" />;
    else if (bare === "/terms") body = <LegalView t={t} kind="terms" />;
    else if (bare === "/refund") body = <LegalView t={t} kind="refund" />;
    else if (bare === "/media-credits") body = <LegalView t={t} kind="credits" />;

    return <SiteShell locale={locale} t={t}>{body}</SiteShell>;
  },
});
