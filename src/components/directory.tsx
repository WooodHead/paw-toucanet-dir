import { useEffect, useMemo, useState } from "react";
import {
  CATEGORIES,
  estimateMonthlyUsd,
  formatUsd,
  items,
  summarizeEstimates,
  type CatalogItem,
} from "../lib/catalog";
import { DEFAULT_BOOKINGS, DEFAULT_STAFF } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { categoryLabel, modelLabel } from "../lib/labels";
import { trackEvent } from "../lib/telemetry";

const PAGE_SIZE = 18;

function safeInt(raw: string | null, fallback: number, min: number, max: number): number {
  if (raw === null || raw.trim() === "") return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

export function DirectoryView({ locale, t }: { locale: SiteLocale; t: Messages }) {
  const isZh = locale === "zh" || locale === "zh-tw";
  const lp = (p: string) => localizePath(p, locale);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [model, setModel] = useState("all");
  const [sortBy, setSortBy] = useState<"featured" | "low" | "high" | "name">("featured");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [staff, setStaff] = useState(DEFAULT_STAFF);
  const [bookings, setBookings] = useState(DEFAULT_BOOKINGS);
  const [cycle, setCycle] = useState<"annual" | "monthly">("annual");
  const [presetKey, setPresetKey] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [saveState, setSaveState] = useState<"" | "saving" | "saved" | "login" | "error">("");

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    setStaff(safeInt(sp.get("staff"), DEFAULT_STAFF, 1, 1000));
    setBookings(safeInt(sp.get("bookings"), DEFAULT_BOOKINGS, 1, 100000));
    if (sp.get("cycle") === "monthly") setCycle("monthly");
    if (sp.get("q")) setQuery(sp.get("q") || "");
    if (sp.get("cat") && (sp.get("cat") === "all" || (CATEGORIES as readonly string[]).includes(sp.get("cat") || ""))) {
      setCategory(sp.get("cat") || "all");
    }
    trackEvent("directory_visit", window.location.pathname, locale);
  }, [locale]);

  const inputs = useMemo(() => ({ staff, bookings, cycle }), [staff, bookings, cycle]);
  const summary = useMemo(() => summarizeEstimates(items, inputs), [inputs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((it) => {
      if (category !== "all" && it.category !== category) return false;
      if (model !== "all" && it.model !== model) return false;
      if (!q) return true;
      const hay = `${it.name} ${it.slug} ${it.taglineEn} ${it.taglineZh} ${it.rateNoteEn} ${it.rateNoteZh}`.toLowerCase();
      return hay.includes(q);
    });
    if (sortBy === "name") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "low") {
      return [...list].sort((a, b) => {
        const av = estimateMonthlyUsd(a, inputs);
        const bv = estimateMonthlyUsd(b, inputs);
        if (av === null && bv === null) return a.name.localeCompare(b.name);
        if (av === null) return 1;
        if (bv === null) return -1;
        return av - bv;
      });
    }
    if (sortBy === "high") {
      return [...list].sort((a, b) => {
        const av = estimateMonthlyUsd(a, inputs);
        const bv = estimateMonthlyUsd(b, inputs);
        if (av === null && bv === null) return a.name.localeCompare(b.name);
        if (av === null) return 1;
        if (bv === null) return -1;
        return bv - av;
      });
    }
    return list;
  }, [query, category, model, sortBy, inputs]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const presets: Array<{ key: string; label: string; staff: number; bookings: number }> = [
    { key: "solo", label: t.presetSolo, staff: 1, bookings: 120 },
    { key: "van", label: t.presetVan, staff: 2, bookings: 180 },
    { key: "salon", label: t.presetSalon, staff: 4, bookings: 300 },
    { key: "daycare", label: t.presetDaycare, staff: 8, bookings: 800 },
    { key: "kennel", label: t.presetKennel, staff: 12, bookings: 1200 },
    { key: "walker", label: t.presetWalker, staff: 5, bookings: 450 },
  ];

  const catOptions = [
    { id: "all", label: t.catAll },
    { id: "grooming-salon", label: t.catGrooming },
    { id: "boarding-daycare", label: t.catBoarding },
    { id: "walking-sitting", label: t.catWalking },
    { id: "waivers-pos", label: t.catWaivers },
    { id: "oss-pet-ops", label: t.catOss },
  ];

  function toggleCompare(slug: string) {
    setSelected((prev) => {
      if (prev.includes(slug)) return prev.filter((x) => x !== slug);
      trackEvent("compare_added", window.location.pathname, locale, { slug });
      return prev.length >= 2 ? [prev[1], slug] : [...prev, slug];
    });
  }

  async function savePreset() {
    setSaveState("saving");
    try {
      const res = await fetch("/api/presets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          label: `${staff} staff · ${bookings} bookings · ${cycle}`,
          staff,
          bookings,
          cycle,
        }),
      });
      if (res.status === 401) { setSaveState("login"); return; }
      setSaveState(res.ok ? "saved" : "error");
      if (res.ok) trackEvent("budget_saved", window.location.pathname, locale, { staff, bookings });
    } catch {
      setSaveState("error");
    }
  }

  function renderRow(it: CatalogItem) {
    const est = estimateMonthlyUsd(it, inputs);
    const isSel = selected.includes(it.slug);
    const modelCls = it.model === "commercial" ? "is-commercial" : it.model === "freemium" ? "is-freemium" : it.model === "oss" ? "is-oss" : "";
    return (
      <article key={it.slug} className="pt-row">
        <a href={lp(`/tools/${it.slug}`)} className="pt-thumb-link" aria-label={it.name}>
          <img src={it.preview} alt={`${it.name} interface`} className="pt-thumb" loading="lazy" width={312} height={208} />
        </a>

        <div className="pt-row-body">
          <div className="pt-row-head">
            <img src={it.logo} alt="" className="pt-logo" loading="lazy" width={24} height={24} />
            <a href={lp(`/tools/${it.slug}`)} className="pt-row-title">{it.name}</a>
          </div>
          <p className="pt-row-tagline">{isZh ? it.taglineZh : it.taglineEn}</p>
          <div className="pt-badge-row">
            <span className={`pt-pill ${modelCls}`}>{modelLabel(it.model, isZh)}</span>
            <span className="pt-pill">{categoryLabel(it.category, isZh)}</span>
            {it.license ? <span className="pt-pill">{it.license}</span> : null}
          </div>
        </div>

        <div className="pt-row-price-col">
          <div>
            <div className="pt-price-val">
              {it.pricingModel === "oss" ? "$0" : est === null ? t.quoteLabel : formatUsd(est)}
            </div>
            <div className="pt-price-unit">
              {it.pricingModel === "oss" ? t.ossFree : est === null ? modelLabel("quote", isZh) : t.perMonth}
            </div>
          </div>
          <div className="pt-row-actions">
            <button
              type="button"
              className={`pt-compare-btn${isSel ? " is-selected" : ""}`}
              onClick={() => toggleCompare(it.slug)}
            >
              {isSel ? t.compareAdded : t.compareAdd}
            </button>
            <a href={lp(`/tools/${it.slug}`)} className="pt-compare-btn">{t.detailsLink}</a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <>
      <section className="pt-intro">
        <span className="pt-kicker">{t.kicker}</span>
        <h1>{t.heroTitle}</h1>
        <p className="pt-intro-sub">{t.heroSub}</p>
        <div className="pt-kpi-strip">
          <div className="pt-kpi-item"><span className="pt-kpi-num">{summary.totalCount}</span><span className="pt-kpi-label">{t.kpiItems}</span></div>
          <div className="pt-kpi-item"><span className="pt-kpi-num">{summary.modeledUsdCount}</span><span className="pt-kpi-label">{t.kpiModeled}</span></div>
          <div className="pt-kpi-item"><span className="pt-kpi-num">{summary.ossCount}</span><span className="pt-kpi-label">{t.kpiOss}</span></div>
          <div className="pt-kpi-item"><span className="pt-kpi-num">{summary.quoteCount}</span><span className="pt-kpi-label">{t.kpiQuote}</span></div>
        </div>
      </section>

      <section className="pt-workspace">
        <div>
          <div className="pt-toolbar">
            <div className="pt-search-row">
              <input
                type="search"
                className="pt-input"
                value={query}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                onChange={(e) => { setQuery(e.target.value); setPage(1); }}
              />
              <select
                className="pt-select"
                value={model}
                aria-label={t.modelAll}
                onChange={(e) => { setModel(e.target.value); setPage(1); }}
              >
                <option value="all">{t.modelAll}</option>
                <option value="commercial">{t.modelCommercial}</option>
                <option value="freemium">{t.modelFreemium}</option>
                <option value="quote">{t.modelQuote}</option>
                <option value="oss">{t.modelOss}</option>
              </select>
              <select
                className="pt-select"
                value={sortBy}
                aria-label={t.sortFeatured}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              >
                <option value="featured">{t.sortFeatured}</option>
                <option value="low">{t.sortLowest}</option>
                <option value="high">{t.sortHighest}</option>
                <option value="name">{t.sortName}</option>
              </select>
              <div className="pt-view-toggle" role="group" aria-label="Layout mode">
                <button type="button" className={`pt-view-btn${viewMode === "list" ? " is-active" : ""}`} onClick={() => setViewMode("list")}>{t.viewList}</button>
                <button type="button" className={`pt-view-btn${viewMode === "grid" ? " is-active" : ""}`} onClick={() => setViewMode("grid")}>{t.viewGrid}</button>
              </div>
            </div>

            <div className="pt-cat-bar" role="group" aria-label="Categories">
              {catOptions.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`pt-chip${category === c.id ? " is-active" : ""}`}
                  onClick={() => { setCategory(c.id); setPage(1); }}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-result-meta">
            <span>{fmt(t.showingCount, { shown: pageItems.length, total: filtered.length })}</span>
            <span>{cycle === "annual" ? t.cycleAnnual : t.cycleMonthly} · {staff} · {bookings}</span>
          </div>

          {pageItems.length === 0 ? (
            <div className="pt-panel">
              <h3>{t.emptyTitle}</h3>
              <p>{t.emptyBody}</p>
              <button
                type="button"
                className="pt-btn-secondary"
                onClick={() => { setQuery(""); setCategory("all"); setModel("all"); setPage(1); }}
              >
                {t.resetFilters}
              </button>
            </div>
          ) : (
            <div className={`pt-list${viewMode === "grid" ? " is-grid" : ""}`}>
              {pageItems.map(renderRow)}
            </div>
          )}

          {totalPages > 1 ? (
            <div className="pt-pager">
              <button type="button" className="pt-btn-secondary" disabled={safePage <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>{t.prevPage}</button>
              <span className="pt-kpi-label">{safePage} / {totalPages}</span>
              <button type="button" className="pt-btn-secondary" disabled={safePage >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>{t.nextPage}</button>
            </div>
          ) : null}
        </div>

        <aside className="pt-rail" aria-label={t.railTitle}>
          <h2>{t.railTitle}</h2>
          <p className="pt-rail-sub">{t.railSub}</p>

          <div className="pt-cycle-toggle" role="group" aria-label="Billing cycle">
            <button type="button" className={`pt-cycle-btn${cycle === "annual" ? " is-active" : ""}`} onClick={() => setCycle("annual")}>{t.cycleAnnual}</button>
            <button type="button" className={`pt-cycle-btn${cycle === "monthly" ? " is-active" : ""}`} onClick={() => setCycle("monthly")}>{t.cycleMonthly}</button>
          </div>

          <div className="pt-field-grid">
            <div className="pt-field">
              <label htmlFor="pt-staff-input">{t.labelStaff}</label>
              <input
                id="pt-staff-input"
                type="number"
                min={1}
                max={1000}
                className="pt-input"
                value={staff}
                onChange={(e) => setStaff(safeInt(e.target.value, DEFAULT_STAFF, 1, 1000))}
              />
            </div>
            <div className="pt-field">
              <label htmlFor="pt-bookings-input">{t.labelBookings}</label>
              <input
                id="pt-bookings-input"
                type="number"
                min={1}
                max={100000}
                className="pt-input"
                value={bookings}
                onChange={(e) => setBookings(safeInt(e.target.value, DEFAULT_BOOKINGS, 1, 100000))}
              />
            </div>
          </div>

          <div className="pt-field">
            <label htmlFor="pt-preset-select">{t.labelPreset}</label>
            <select
              id="pt-preset-select"
              className="pt-select"
              value={presetKey}
              onChange={(e) => {
                const k = e.target.value;
                setPresetKey(k);
                const hit = presets.find((p) => p.key === k);
                if (hit) { setStaff(hit.staff); setBookings(hit.bookings); }
              }}
            >
              <option value="">{t.calcPresetPlaceholder}</option>
              {presets.map((p) => (
                <option key={p.key} value={p.key}>{p.label}</option>
              ))}
            </select>
          </div>

          <div className="pt-readout">
            <div className="pt-readout-row is-primary">
              <span>{t.summaryMedian}</span>
              <strong>{formatUsd(summary.medianMonthly)}</strong>
            </div>
            <div className="pt-readout-row">
              <span>{t.summaryLowest}</span>
              <strong>{formatUsd(summary.lowestMonthly)}</strong>
            </div>
            <div className="pt-readout-row">
              <span>{t.summaryOss}</span>
              <strong>$0</strong>
            </div>
          </div>

          <div className="pt-rail-actions">
            <a
              className="pt-btn-primary"
              href={`/api/export/workbook?mode=sample&staff=${staff}&bookings=${bookings}&cycle=${cycle}`}
              onClick={() => trackEvent("sample_download", window.location.pathname, locale, { staff, bookings })}
            >
              {t.btnSampleXlsx}
            </a>
            <a className="pt-btn-secondary" href={lp("/export")}>{t.btnProXlsx}</a>
            <button type="button" className="pt-btn-secondary" onClick={savePreset} disabled={saveState === "saving"}>
              {saveState === "saving" ? t.btnSaving : t.btnSavePreset}
            </button>
          </div>

          {saveState === "saved" ? <p className="pt-status-msg">{t.presetSaved}</p> : null}
          {saveState === "login" ? <p className="pt-status-msg is-error">{t.presetLoginNeeded} <a href={lp("/account")}>{t.navAccount}</a></p> : null}
          <p className="pt-rail-note">{t.railNote}</p>
        </aside>
      </section>

      {selected.length > 0 ? (
        <div className="pt-tray" role="status">
          <span>{fmt(t.compareSelected, { count: selected.length })}</span>
          {selected.length === 2 ? (
            <a href={lp(`/compare/${selected[0]}-vs-${selected[1]}?staff=${staff}&bookings=${bookings}&cycle=${cycle}`)}>
              {t.compareOpen}
            </a>
          ) : null}
          <button type="button" onClick={() => setSelected([])}>{t.compareClear}</button>
        </div>
      ) : null}
    </>
  );
}
