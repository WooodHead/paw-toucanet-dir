import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../src/data/collections";
import { estimateAnnualUsd, estimateMonthlyUsd, getItemBySlug, items, pricedItems } from "../src/lib/catalog";
import { buildPetWorkbook } from "../src/lib/workbook";

test("catalog has exact 1:1 paired local media", () => {
  assert.ok(items.length >= 120, `expected >=120 items, got ${items.length}`);
  const manifest = JSON.parse(fs.readFileSync(path.resolve("src/data/media-manifest.json"), "utf8"));
  assert.equal(Object.keys(manifest).length, items.length);
  for (const it of items) {
    assert.ok(fs.existsSync(path.resolve("public", it.logo.replace(/^\//, ""))), `missing logo ${it.logo}`);
    assert.ok(fs.existsSync(path.resolve("public", it.preview.replace(/^\//, ""))), `missing preview ${it.preview}`);
  }
});

test("zero clinical or veterinary EHR entries in catalog", () => {
  for (const it of items) {
    assert.doesNotMatch(it.slug, /openemr|vet-ehr|animal-hospital/i);
  }
});

test("Time To Pet active-staff cap formula matches published rate card", () => {
  const ttp = getItemBySlug("timetopet")!;
  assert.equal(estimateMonthlyUsd(ttp, { staff: 1, bookings: 100, cycle: "annual" }), 56);
  assert.equal(estimateMonthlyUsd(ttp, { staff: 2, bookings: 100, cycle: "annual" }), 72);
  assert.equal(estimateMonthlyUsd(ttp, { staff: 4, bookings: 300, cycle: "annual" }), 104);
  assert.equal(estimateMonthlyUsd(ttp, { staff: 25, bookings: 1000, cycle: "annual" }), 440);
  assert.equal(estimateMonthlyUsd(ttp, { staff: 30, bookings: 1000, cycle: "annual" }), 465);
});

test("Precise Petcare staff brackets match 5% annual discount", () => {
  const pp = getItemBySlug("precisepetcare")!;
  assert.equal(estimateMonthlyUsd(pp, { staff: 1, bookings: 100, cycle: "monthly" }), 20);
  assert.equal(estimateMonthlyUsd(pp, { staff: 4, bookings: 300, cycle: "monthly" }), 45);
  assert.equal(estimateMonthlyUsd(pp, { staff: 4, bookings: 300, cycle: "annual" }), 42.75);
  assert.equal(estimateMonthlyUsd(pp, { staff: 12, bookings: 800, cycle: "monthly" }), 160);
  assert.equal(estimateMonthlyUsd(pp, { staff: 105, bookings: 5000, cycle: "monthly" }), 390);
});

test("DaySmart Pet, Scout, Pet Sitter Plus, and Smartwaiver formulas hold", () => {
  const ds = getItemBySlug("daysmart-pet")!;
  assert.equal(estimateMonthlyUsd(ds, { staff: 1, bookings: 100, cycle: "annual" }), 29);
  assert.equal(estimateMonthlyUsd(ds, { staff: 4, bookings: 300, cycle: "annual" }), 56);
  const sc = getItemBySlug("scout")!;
  assert.equal(estimateMonthlyUsd(sc, { staff: 4, bookings: 300, cycle: "annual" }), 93);
  assert.equal(estimateMonthlyUsd(sc, { staff: 4, bookings: 300, cycle: "monthly" }), 111);
  const psp = getItemBySlug("petsitterplus")!;
  assert.equal(estimateMonthlyUsd(psp, { staff: 2, bookings: 150, cycle: "annual" }), 50);
  const sw = getItemBySlug("smartwaiver-pt")!;
  assert.equal(estimateMonthlyUsd(sw, { staff: 2, bookings: 100, cycle: "annual" }), 17.5);
  assert.equal(estimateMonthlyUsd(sw, { staff: 4, bookings: 300, cycle: "monthly" }), 60);
});

test("OSS repos compute $0 and quote items return null", () => {
  const oss = items.filter((i) => i.model === "oss");
  assert.ok(oss.length >= 15);
  for (const r of oss) {
    assert.equal(estimateMonthlyUsd(r, { staff: 10, bookings: 500, cycle: "annual" }), 0);
    assert.equal(estimateAnnualUsd(r, { staff: 10, bookings: 500, cycle: "annual" }), 0);
  }
  const q = items.find((i) => i.model === "quote")!;
  assert.equal(estimateMonthlyUsd(q, { staff: 4, bookings: 300, cycle: "annual" }), null);
});

test("collections reference valid catalog slugs", () => {
  assert.equal(COMPARE_PAIRS.length, 30);
  assert.equal(BUDGET_SCENARIOS.length, 24);
  assert.equal(GUIDES.length, 4);
  for (const p of COMPARE_PAIRS) {
    assert.ok(getItemBySlug(p.a), `missing ${p.a}`);
    assert.ok(getItemBySlug(p.b), `missing ${p.b}`);
  }
});

test("pricedItems matches modeled commercial + freemium + OSS", () => {
  const expected = items.filter((i) => i.model !== "quote").length;
  assert.equal(pricedItems.length, expected);
  assert.ok(items.filter((i) => i.model === "commercial" || i.model === "freemium").length >= 50);
});

test("workbook builds valid XLSX zip bytes for sample and pro", () => {
  const sample = buildPetWorkbook({ mode: "sample", inputs: { staff: 4, bookings: 300, cycle: "annual" } });
  const pro = buildPetWorkbook({ mode: "pro", inputs: { staff: 12, bookings: 1200, cycle: "monthly" } });
  assert.ok(sample.byteLength > 4000 && sample[0] === 0x50 && sample[1] === 0x4b);
  assert.ok(pro.byteLength > sample.byteLength && pro[0] === 0x50 && pro[1] === 0x4b);
});
