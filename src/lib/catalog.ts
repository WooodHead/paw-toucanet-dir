import rawCatalog from "../data/catalog.json";
import { VERIFIED_DATE } from "./constants";

export type PricingModel =
  | "flat_tier"
  | "per_user"
  | "tier_plus_user"
  | "staff_tier"
  | "booking_tier"
  | "oss"
  | "quote";

export interface PricingBracket {
  max: number;
  annualUsd: number;
  monthlyUsd: number;
}

export interface CatalogItem {
  slug: string;
  name: string;
  category: string;
  model: "commercial" | "freemium" | "oss" | "quote";
  pricingModel: PricingModel;
  annualUsd: number | null;
  monthlyUsd: number | null;
  includedStaff?: number;
  extraStaffAnn?: number;
  extraStaffMo?: number;
  extraStaffCap?: number;
  extraStaffAfterCapAnn?: number;
  extraStaffAfterCapMo?: number;
  brackets?: PricingBracket[];
  websiteUrl: string;
  pricingUrl: string;
  logo: string;
  preview: string;
  taglineEn: string;
  taglineZh: string;
  rateNoteEn: string;
  rateNoteZh: string;
  verifiedDate: string;
  stars?: number;
  license?: string;
  lastPush?: string;
}

const CAT_TAG_EN: Record<string, string> = {
  "grooming-salon": "Pet grooming salon & mobile van scheduling software.",
  "boarding-daycare": "Dog daycare and boarding kennel management software.",
  "walking-sitting": "Pet sitting, dog walking, and mobile route software.",
  "waivers-pos": "Non-clinical waivers, SMS alerts, POS, staff rosters, and back-office tools.",
  "oss-pet-ops": "Open-source self-hosted operations software with clean SPDX license.",
};

const CAT_TAG_ZH: Record<string, string> = {
  "grooming-salon": "宠物美容门店与上门洗护车预约排班软件。",
  "boarding-daycare": "犬只日托与寄养犬舍预约及入住管理软件。",
  "walking-sitting": "遛狗排班、上门照护与外勤路线软件。",
  "waivers-pos": "非临床免责书签署、短信提醒、收银与排班配套工具。",
  "oss-pet-ops": "许可证清晰的开源自托管门店运营工具。",
};

const QUOTE_NOTE_EN = "Custom or demo-gated pricing; no public USD rate table verified on 2026-12-25.";
const QUOTE_NOTE_ZH = "需联系厂商报价或预约演示；截至 2026-12-25 未见公开美元价目表。";

export const CATEGORIES = [
  "grooming-salon",
  "boarding-daycare",
  "walking-sitting",
  "waivers-pos",
  "oss-pet-ops",
] as const;

type RawItem = Partial<CatalogItem> & {
  slug: string;
  name: string;
  category: string;
  model: CatalogItem["model"];
  pricingModel: PricingModel;
  websiteUrl: string;
};

export const items: CatalogItem[] = (rawCatalog as RawItem[]).map((r) => {
  const isOss = r.pricingModel === "oss";
  const isQuote = r.pricingModel === "quote";
  const starStr = r.stars !== undefined ? r.stars.toLocaleString("en-US") : "";
  return {
    ...r,
    annualUsd: r.annualUsd !== undefined ? r.annualUsd : isOss ? 0 : isQuote ? null : null,
    monthlyUsd: r.monthlyUsd !== undefined ? r.monthlyUsd : isOss ? 0 : isQuote ? null : null,
    pricingUrl: r.pricingUrl || r.websiteUrl,
    logo: r.logo || `/media/items/logos/${r.slug}.png`,
    preview: r.preview || `/media/items/previews/${r.slug}.jpg`,
    taglineEn: r.taglineEn || CAT_TAG_EN[r.category] || "",
    taglineZh: r.taglineZh || (isOss && r.license && r.stars !== undefined ? `开源自托管运营项目（${r.license}，GitHub ${starStr} 星），软件许可费 $0。` : CAT_TAG_ZH[r.category] || ""),
    rateNoteEn:
      r.rateNoteEn ||
      (isOss && r.license && r.stars !== undefined
        ? `Self-hosted ${r.license} license ($0 software fee). ${starStr} GitHub stars, last push ${r.lastPush || VERIFIED_DATE}.`
        : QUOTE_NOTE_EN),
    rateNoteZh:
      r.rateNoteZh ||
      (isOss && r.license && r.stars !== undefined
        ? `自托管开源许可 ${r.license}（软件许可费 $0）。GitHub ${starStr} 星，最近更新 ${r.lastPush || VERIFIED_DATE}。`
        : QUOTE_NOTE_ZH),
    verifiedDate: r.verifiedDate || VERIFIED_DATE,
  };
});

export const pricedItems: CatalogItem[] = items.filter((it) => it.pricingModel !== "quote");

export function getItemBySlug(slug: string): CatalogItem | undefined {
  return items.find((it) => it.slug === slug);
}

export interface EstimateInputs {
  staff: number;
  bookings: number;
  cycle: "annual" | "monthly";
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function estimateMonthlyUsd(item: CatalogItem, inputs: EstimateInputs): number | null {
  const staff = Math.max(1, Math.min(1000, Math.round(inputs.staff)));
  const bookings = Math.max(1, Math.min(100000, Math.round(inputs.bookings)));
  const isAnn = inputs.cycle === "annual";

  if (item.pricingModel === "oss") return 0;
  if (item.pricingModel === "quote") return null;

  if (item.pricingModel === "flat_tier") {
    const val = isAnn ? item.annualUsd : item.monthlyUsd;
    return val === null ? null : round2(val);
  }
  if (item.pricingModel === "per_user") {
    const val = isAnn ? item.annualUsd : item.monthlyUsd;
    return val === null ? null : round2(val * staff);
  }
  if (item.pricingModel === "tier_plus_user") {
    const base = isAnn ? item.annualUsd : item.monthlyUsd;
    if (base === null) return null;
    const incl = item.includedStaff ?? 0;
    const extraRate = isAnn ? (item.extraStaffAnn ?? 0) : (item.extraStaffMo ?? 0);
    const over = Math.max(0, staff - incl);
    if (item.extraStaffCap !== undefined && item.extraStaffAfterCapAnn !== undefined) {
      const band1Span = Math.max(0, item.extraStaffCap - incl);
      const band1 = Math.min(over, band1Span);
      const band2 = Math.max(0, staff - item.extraStaffCap);
      const rate2 = isAnn ? item.extraStaffAfterCapAnn : (item.extraStaffAfterCapMo ?? item.extraStaffAfterCapAnn);
      return round2(base + band1 * extraRate + band2 * rate2);
    }
    return round2(base + over * extraRate);
  }
  if (item.pricingModel === "staff_tier" || item.pricingModel === "booking_tier") {
    const list = item.brackets || [];
    if (list.length === 0) return null;
    const target = item.pricingModel === "staff_tier" ? staff : bookings;
    const hit = list.find((b) => target <= b.max) || list[list.length - 1];
    return round2(isAnn ? hit.annualUsd : hit.monthlyUsd);
  }
  return null;
}

export function estimateAnnualUsd(item: CatalogItem, inputs: EstimateInputs): number | null {
  const mo = estimateMonthlyUsd(item, inputs);
  return mo === null ? null : round2(mo * 12);
}

export function formatUsd(v: number | null): string {
  if (v === null) return "Quote";
  if (v === 0) return "$0";
  return `$${v.toLocaleString("en-US", { minimumFractionDigits: v % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 })}`;
}

export function summarizeEstimates(list: CatalogItem[], inputs: EstimateInputs) {
  const paid = list
    .filter((i) => i.pricingModel !== "oss" && i.pricingModel !== "quote")
    .map((i) => estimateMonthlyUsd(i, inputs))
    .filter((v): v is number => v !== null && v > 0)
    .sort((a, b) => a - b);
  const median = paid.length
    ? paid.length % 2 === 1
      ? paid[(paid.length - 1) / 2]
      : round2((paid[paid.length / 2 - 1] + paid[paid.length / 2]) / 2)
    : 0;
  return {
    totalCount: list.length,
    modeledUsdCount: paid.length,
    ossCount: list.filter((i) => i.pricingModel === "oss").length,
    quoteCount: list.filter((i) => i.pricingModel === "quote").length,
    medianMonthly: median,
    lowestMonthly: paid[0] ?? 0,
  };
}
