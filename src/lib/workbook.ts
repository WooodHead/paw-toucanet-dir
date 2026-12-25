import { CATEGORIES, estimateMonthlyUsd, items, type CatalogItem, type EstimateInputs } from "./catalog";
import { BRAND_NAME, PROD_ORIGIN, VERIFIED_DATE } from "./constants";
import { buildXlsxBytes, type Cell, type Sheet } from "./xlsx";

const DISCLAIMER =
  "Informational software pricing reference only. Not veterinary medical advice, animal vaccination or health certification, kennel licensing or zoning legal advice, boarding liability waiver legal advice, insurance underwriting, or PCI-DSS sign-off.";

function bracketFormula(
  inputRef: string,
  cycleRef: string,
  brackets: NonNullable<CatalogItem["brackets"]>,
): string {
  const last = brackets[brackets.length - 1];
  let expr = `IF(${cycleRef}="annual",${last.annualUsd},${last.monthlyUsd})`;
  for (let i = brackets.length - 2; i >= 0; i--) {
    const b = brackets[i];
    expr = `IF(${inputRef}<=${b.max},IF(${cycleRef}="annual",${b.annualUsd},${b.monthlyUsd}),${expr})`;
  }
  return `=${expr}`;
}

function monthlyFormula(it: CatalogItem, cycleRef: string, staffRef: string, bookingsRef: string): string | null {
  if (it.pricingModel === "oss") return "=0";
  if (it.pricingModel === "quote") return null;
  if (it.pricingModel === "flat_tier") return `=IF(${cycleRef}="annual",${it.annualUsd ?? 0},${it.monthlyUsd ?? 0})`;
  if (it.pricingModel === "per_user") return `=IF(${cycleRef}="annual",${it.annualUsd ?? 0},${it.monthlyUsd ?? 0})*${staffRef}`;
  if (it.pricingModel === "tier_plus_user") {
    const incl = it.includedStaff ?? 0;
    const base = `IF(${cycleRef}="annual",${it.annualUsd ?? 0},${it.monthlyUsd ?? 0})`;
    const e1 = `IF(${cycleRef}="annual",${it.extraStaffAnn ?? 0},${it.extraStaffMo ?? 0})`;
    if (it.extraStaffCap !== undefined && it.extraStaffAfterCapAnn !== undefined) {
      const span = Math.max(0, it.extraStaffCap - incl);
      const e2 = `IF(${cycleRef}="annual",${it.extraStaffAfterCapAnn},${it.extraStaffAfterCapMo ?? it.extraStaffAfterCapAnn})`;
      return `=${base}+MIN(MAX(0,${staffRef}-${incl}),${span})*${e1}+MAX(0,${staffRef}-${it.extraStaffCap})*${e2}`;
    }
    return `=${base}+MAX(0,${staffRef}-${incl})*${e1}`;
  }
  if (it.pricingModel === "staff_tier" && it.brackets?.length) return bracketFormula(staffRef, cycleRef, it.brackets);
  if (it.pricingModel === "booking_tier" && it.brackets?.length) return bracketFormula(bookingsRef, cycleRef, it.brackets);
  return null;
}

export function buildPetWorkbook(opts: { mode: "sample" | "pro"; inputs: EstimateInputs }): Uint8Array {
  const { mode, inputs } = opts;
  const modeled = items.filter((i) => i.pricingModel !== "quote");
  const list = mode === "pro" ? items : modeled.slice(0, 12);
  const pricedRows = list.filter((i) => i.pricingModel !== "quote");
  const lastRow = 2 + pricedRows.length;

  const summaryRows: Cell[][] = [
    [{ v: `${BRAND_NAME} 2026 Pet Business Software Cost Model (${mode.toUpperCase()})`, s: 1 }, { v: "", s: 1 }, { v: "", s: 1 }],
    [{ v: "Disclaimer", s: 2 }, { v: DISCLAIMER, s: 0 }, { v: "", s: 0 }],
    [{ v: "Source URL", s: 2 }, { v: PROD_ORIGIN, s: 0 }, { v: `Verified ${VERIFIED_DATE}`, s: 0 }],
    [{ v: "Parameter", s: 1 }, { v: "Value", s: 1 }, { v: "Notes", s: 1 }],
    [{ v: "Active Staff", s: 0 }, { v: inputs.staff, s: 0 }, { v: "Groomers, attendants, sitters, or admin users", s: 0 }],
    [{ v: "Monthly Bookings", s: 0 }, { v: inputs.bookings, s: 0 }, { v: "Appointments, daycare check-ins, or signed waivers/mo", s: 0 }],
    [{ v: "Billing Cycle", s: 0 }, { v: inputs.cycle, s: 0 }, { v: "annual or monthly", s: 0 }],
    [{ v: "Catalog Rows Included", s: 0 }, { v: list.length, s: 0 }, { v: mode === "pro" ? "Full verified catalog" : "Free sample (first 12 modeled vendors)", s: 0 }],
    [{ v: "Lowest Paid USD / mo", s: 2 }, { f: `=SMALL(Estimator!F3:F${lastRow},COUNTIF(Estimator!F3:F${lastRow},0)+1)`, s: 4 }, { v: "Excludes $0 open-source license rows", s: 0 }],
    [{ v: "Median Modeled USD / mo", s: 2 }, { f: `=MEDIAN(Estimator!F3:F${lastRow})`, s: 4 }, { v: "Includes modeled rate cards + $0 OSS rows", s: 0 }],
    [{ v: "Average Paid USD / mo", s: 2 }, { f: `=AVERAGEIFS(Estimator!F3:F${lastRow},Estimator!F3:F${lastRow},">0")`, s: 4 }, { v: "Commercial & freemium paid tiers only", s: 0 }],
    [{ v: "Max Modeled USD / yr", s: 2 }, { f: `=MAX(Estimator!G3:G${lastRow})`, s: 4 }, { v: "12 x monthly modeled spend", s: 0 }],
  ];

  const estRows: Cell[][] = [
    [{ v: "Vendor", s: 1 }, { v: "Category", s: 1 }, { v: "Model", s: 1 }, { v: "Formula Type", s: 1 }, { v: "License / Rate Note", s: 1 }, { v: "Est. Monthly (USD)", s: 1 }, { v: "Est. Annual (USD)", s: 1 }],
    [{ v: "Inputs Ref ->", s: 2 }, { v: "Staff:", s: 2 }, { f: "=Summary!B5", s: 2 }, { v: "Bookings:", s: 2 }, { f: "=Summary!B6", s: 2 }, { f: "=Summary!B7", s: 2 }, { v: "USD", s: 2 }],
  ];
  pricedRows.forEach((it, idx) => {
    const r = 3 + idx;
    const f = monthlyFormula(it, "$F$2", "$C$2", "$E$2");
    const estVal = estimateMonthlyUsd(it, inputs) ?? 0;
    estRows.push([
      { v: it.name, s: 0 },
      { v: it.category, s: 0 },
      { v: it.model, s: 0 },
      { v: it.pricingModel, s: 0 },
      { v: it.rateNoteEn.slice(0, 120), s: 0 },
      f ? { f, v: estVal, s: 3 } : { v: 0, s: 3 },
      { f: `=F${r}*12`, v: Math.round(estVal * 1200) / 100, s: 3 },
    ]);
  });

  const sheets: Sheet[] = [
    { name: "Summary", widths: [28, 22, 48], rows: summaryRows },
    { name: "Estimator", widths: [26, 18, 12, 16, 46, 18, 18], rows: estRows },
  ];

  if (mode === "pro") {
    const catRows: Cell[][] = [
      [{ v: "Category", s: 1 }, { v: "Total Items", s: 1 }, { v: "Modeled USD", s: 1 }, { v: "OSS ($0)", s: 1 }, { v: "Quote Only", s: 1 }],
    ];
    for (const cat of CATEGORIES) {
      const sub = items.filter((i) => i.category === cat);
      catRows.push([
        { v: cat, s: 0 },
        { v: sub.length, s: 0 },
        { v: sub.filter((i) => i.pricingModel !== "quote" && i.pricingModel !== "oss").length, s: 0 },
        { v: sub.filter((i) => i.pricingModel === "oss").length, s: 0 },
        { v: sub.filter((i) => i.pricingModel === "quote").length, s: 0 },
      ]);
    }
    sheets.push({ name: "Categories", widths: [24, 14, 14, 12, 14], rows: catRows });

    const allRows: Cell[][] = [
      [{ v: "Slug", s: 1 }, { v: "Name", s: 1 }, { v: "Category", s: 1 }, { v: "Model", s: 1 }, { v: "Pricing URL", s: 1 }, { v: "Verified", s: 1 }, { v: "Note", s: 1 }],
      ...items.map((it): Cell[] => [
        { v: it.slug, s: 0 },
        { v: it.name, s: 0 },
        { v: it.category, s: 0 },
        { v: it.model, s: 0 },
        { v: it.pricingUrl, s: 0 },
        { v: it.verifiedDate, s: 0 },
        { v: it.rateNoteEn.slice(0, 140), s: 0 },
      ]),
    ];
    sheets.push({ name: "Full Catalog", widths: [24, 24, 18, 12, 42, 12, 46], rows: allRows });

    const ossRows: Cell[][] = [
      [{ v: "Repository", s: 1 }, { v: "License (SPDX)", s: 1 }, { v: "GitHub Stars", s: 1 }, { v: "Last Push", s: 1 }, { v: "URL", s: 1 }],
      ...items
        .filter((i) => i.pricingModel === "oss")
        .map((it): Cell[] => [
          { v: it.name, s: 0 },
          { v: it.license || "—", s: 0 },
          { v: it.stars || 0, s: 0 },
          { v: it.lastPush || "—", s: 0 },
          { v: it.pricingUrl, s: 0 },
        ]),
    ];
    sheets.push({ name: "OSS Audit", widths: [28, 16, 14, 14, 48], rows: ossRows });
  }

  return buildXlsxBytes(sheets);
}
