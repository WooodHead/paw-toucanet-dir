import type { SiteLocale } from "./i18n-prefix-seo";

export interface GuideTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideSource {
  label: string;
  url: string;
}

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: GuideTable;
}

export interface GuideArticle {
  slug: string;
  locale: "en" | "zh";
  title: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  publishedDate: string;
  readMinutes: number;
  summary: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  sources: GuideSource[];
}

const loaders: Record<string, () => Promise<{ default: GuideArticle }>> = {
  "en:pet-grooming-and-mobile-van-software-pricing-2026": () => import("../data/guides/en-pet-grooming-and-mobile-van-software-pricing-2026"),
  "zh:pet-grooming-and-mobile-van-software-pricing-2026": () => import("../data/guides/zh-pet-grooming-and-mobile-van-software-pricing-2026"),
  "en:dog-daycare-and-boarding-kennel-software-cost-2026": () => import("../data/guides/en-dog-daycare-and-boarding-kennel-software-cost-2026"),
  "zh:dog-daycare-and-boarding-kennel-software-cost-2026": () => import("../data/guides/zh-dog-daycare-and-boarding-kennel-software-cost-2026"),
  "en:pet-sitting-waiver-sms-and-pos-stack-2026": () => import("../data/guides/en-pet-sitting-waiver-sms-and-pos-stack-2026"),
  "zh:pet-sitting-waiver-sms-and-pos-stack-2026": () => import("../data/guides/zh-pet-sitting-waiver-sms-and-pos-stack-2026"),
  "en:open-source-pet-business-ops-audit-2026": () => import("../data/guides/en-open-source-pet-business-ops-audit-2026"),
  "zh:open-source-pet-business-ops-audit-2026": () => import("../data/guides/zh-open-source-pet-business-ops-audit-2026"),
};

export async function loadGuide(slug: string, locale: SiteLocale): Promise<GuideArticle | null> {
  const lang = locale === "zh" || locale === "zh-tw" ? "zh" : "en";
  const fn = loaders[`${lang}:${slug}`] || loaders[`en:${slug}`];
  if (!fn) return null;
  try {
    return (await fn()).default;
  } catch {
    return null;
  }
}
