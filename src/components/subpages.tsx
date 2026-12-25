import { useEffect, useState } from "react";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../data/collections";
import { estimateAnnualUsd, estimateMonthlyUsd, formatUsd, getItemBySlug, items } from "../lib/catalog";
import { DEFAULT_BOOKINGS, DEFAULT_STAFF, VERIFIED_DATE } from "../lib/constants";
import type { GuideArticle } from "../lib/guides";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { categoryLabel, modelLabel } from "../lib/labels";

function safeNum(raw: string | null, fb: number, min: number, max: number) {
  if (raw === null || raw.trim() === "") return fb;
  const n = Number(raw);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : fb;
}

export function ToolDetailView({ locale, t, slug }: { locale: SiteLocale; t: Messages; slug: string }) {
  const isZh = locale === "zh" || locale === "zh-tw";
  const lp = (p: string) => localizePath(p, locale);
  const it = getItemBySlug(slug);
  const [staff, setStaff] = useState(DEFAULT_STAFF);
  const [bookings, setBookings] = useState(DEFAULT_BOOKINGS);
  const [cycle, setCycle] = useState<"annual" | "monthly">("annual");

  if (!it) {
    return (
      <section className="pt-panel">
        <h1>404</h1>
        <a href={lp("/")} className="pt-btn-primary">{t.toolBack}</a>
      </section>
    );
  }

  const inputs = { staff, bookings, cycle };
  const mo = estimateMonthlyUsd(it, inputs);
  const yr = estimateAnnualUsd(it, inputs);
  const related = items.filter((x) => x.category === it.category && x.slug !== it.slug).slice(0, 6);

  return (
    <>
      <div className="pt-page-head">
        <a href={lp("/")}>← {t.toolBack}</a>
        <div className="pt-row-head" style={{ marginTop: 12 }}>
          <img src={it.logo} alt="" className="pt-logo" width={36} height={36} style={{ width: 36, height: 36 }} />
          <h1>{it.name}</h1>
        </div>
        <p>{isZh ? it.taglineZh : it.taglineEn}</p>
      </div>

      <section className="pt-detail-grid">
        <div>
          <img src={it.preview} alt={`${it.name} interface preview`} className="pt-detail-preview" />
          <div className="pt-panel" style={{ marginTop: 20 }}>
            <h2>{t.compareMetricNote}</h2>
            <p>{isZh ? it.rateNoteZh : it.rateNoteEn}</p>
            <div className="pt-table-wrap">
              <table className="pt-table">
                <tbody>
                  <tr><th>{t.compareMetricModel}</th><td>{modelLabel(it.model, isZh)}</td></tr>
                  <tr><th>{t.compareMetricCategory}</th><td>{categoryLabel(it.category, isZh)}</td></tr>
                  <tr><th>{t.toolFormula}</th><td>{it.pricingModel}</td></tr>
                  {it.license ? <tr><th>{t.toolLicense}</th><td>{it.license}</td></tr> : null}
                  {it.stars !== undefined ? <tr><th>{t.toolStars}</th><td className="num">{it.stars.toLocaleString()}</td></tr> : null}
                  {it.lastPush ? <tr><th>{t.toolLastPush}</th><td>{it.lastPush}</td></tr> : null}
                  <tr><th>{t.compareMetricLink}</th><td><a href={it.pricingUrl} target="_blank" rel="noopener noreferrer">{it.pricingUrl}</a></td></tr>
                </tbody>
              </table>
            </div>
            <p className="pt-rail-note">{fmt(t.toolVerified, { date: it.verifiedDate || VERIFIED_DATE })}</p>
          </div>
        </div>

        <aside className="pt-rail" style={{ position: "static" }}>
          <h2>{t.toolEstimateTitle}</h2>
          <div className="pt-cycle-toggle">
            <button type="button" className={`pt-cycle-btn${cycle === "annual" ? " is-active" : ""}`} onClick={() => setCycle("annual")}>{t.cycleAnnual}</button>
            <button type="button" className={`pt-cycle-btn${cycle === "monthly" ? " is-active" : ""}`} onClick={() => setCycle("monthly")}>{t.cycleMonthly}</button>
          </div>
          <div className="pt-field-grid">
            <div className="pt-field">
              <label htmlFor="dt-staff">{t.labelStaff}</label>
              <input id="dt-staff" type="number" min={1} max={1000} className="pt-input" value={staff} onChange={(e) => setStaff(safeNum(e.target.value, DEFAULT_STAFF, 1, 1000))} />
            </div>
            <div className="pt-field">
              <label htmlFor="dt-book">{t.labelBookings}</label>
              <input id="dt-book" type="number" min={1} max={100000} className="pt-input" value={bookings} onChange={(e) => setBookings(safeNum(e.target.value, DEFAULT_BOOKINGS, 1, 100000))} />
            </div>
          </div>
          <div className="pt-readout">
            <div className="pt-readout-row is-primary">
              <span>{t.compareMetricMonth}</span>
              <strong>{it.pricingModel === "oss" ? "$0" : mo === null ? t.quoteLabel : formatUsd(mo)}</strong>
            </div>
            <div className="pt-readout-row">
              <span>{t.compareMetricYear}</span>
              <strong>{it.pricingModel === "oss" ? "$0" : yr === null ? t.quoteLabel : formatUsd(yr)}</strong>
            </div>
          </div>
          <div className="pt-rail-actions">
            <a className="pt-btn-primary" href={it.pricingUrl} target="_blank" rel="noopener noreferrer">{t.viewPricing}</a>
            <a className="pt-btn-secondary" href={it.websiteUrl} target="_blank" rel="noopener noreferrer">{t.visitSite}</a>
            {related[0] ? (
              <a className="pt-btn-secondary" href={lp(`/compare/${it.slug}-vs-${related[0].slug}`)}>
                {t.toolCompareWith} {related[0].name}
              </a>
            ) : null}
          </div>
        </aside>
      </section>

      <section style={{ marginTop: 32 }}>
        <h2 style={{ marginBottom: 14 }}>{t.toolRelatedTitle}</h2>
        <div className="pt-three-col">
          {related.map((r) => (
            <a key={r.slug} href={lp(`/tools/${r.slug}`)} className="pt-card-link">
              <h3>{r.name}</h3>
              <p>{isZh ? r.taglineZh : r.taglineEn}</p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}

export function CompareView({
  locale,
  t,
  initialA,
  initialB,
}: {
  locale: SiteLocale;
  t: Messages;
  initialA?: string;
  initialB?: string;
}) {
  const isZh = locale === "zh" || locale === "zh-tw";
  const lp = (p: string) => localizePath(p, locale);
  const [slugA, setSlugA] = useState(initialA || "timetopet");
  const [slugB, setSlugB] = useState(initialB || "precisepetcare");
  const [staff, setStaff] = useState(DEFAULT_STAFF);
  const [bookings, setBookings] = useState(DEFAULT_BOOKINGS);
  const [cycle, setCycle] = useState<"annual" | "monthly">("annual");

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    setStaff(safeNum(sp.get("staff"), DEFAULT_STAFF, 1, 1000));
    setBookings(safeNum(sp.get("bookings"), DEFAULT_BOOKINGS, 1, 100000));
    if (sp.get("cycle") === "monthly") setCycle("monthly");
  }, []);

  const itemA = getItemBySlug(slugA) || items[0];
  const itemB = getItemBySlug(slugB) || items[1];
  const inputs = { staff, bookings, cycle };

  return (
    <>
      <div className="pt-page-head">
        <h1>{itemA && itemB && initialA ? `${itemA.name} vs ${itemB.name}` : t.compareTitle}</h1>
        <p>{t.compareSub}</p>
      </div>

      <section className="pt-panel">
        <div className="pt-two-col">
          <div className="pt-field">
            <label htmlFor="cmp-a">{t.comparePickA}</label>
            <select id="cmp-a" className="pt-select" value={slugA} onChange={(e) => setSlugA(e.target.value)}>
              {items.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
            </select>
          </div>
          <div className="pt-field">
            <label htmlFor="cmp-b">{t.comparePickB}</label>
            <select id="cmp-b" className="pt-select" value={slugB} onChange={(e) => setSlugB(e.target.value)}>
              {items.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
            </select>
          </div>
        </div>
        <div className="pt-field-grid" style={{ marginTop: 14, maxWidth: 480 }}>
          <div className="pt-field">
            <label htmlFor="cmp-s">{t.labelStaff}</label>
            <input id="cmp-s" type="number" min={1} max={1000} className="pt-input" value={staff} onChange={(e) => setStaff(safeNum(e.target.value, DEFAULT_STAFF, 1, 1000))} />
          </div>
          <div className="pt-field">
            <label htmlFor="cmp-bk">{t.labelBookings}</label>
            <input id="cmp-bk" type="number" min={1} max={100000} className="pt-input" value={bookings} onChange={(e) => setBookings(safeNum(e.target.value, DEFAULT_BOOKINGS, 1, 100000))} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
          <button type="button" className="pt-btn-secondary" onClick={() => { setSlugA(slugB); setSlugB(slugA); }}>{t.compareSwap}</button>
          <button type="button" className={cycle === "annual" ? "pt-btn-primary" : "pt-btn-secondary"} onClick={() => setCycle("annual")}>{t.cycleAnnual}</button>
          <button type="button" className={cycle === "monthly" ? "pt-btn-primary" : "pt-btn-secondary"} onClick={() => setCycle("monthly")}>{t.cycleMonthly}</button>
        </div>
        <p className="pt-rail-note" style={{ marginTop: 12 }}>
          {fmt(t.compareDynamicNote, { staff, bookings, cycle: cycle === "annual" ? t.cycleAnnual : t.cycleMonthly })}
        </p>

        <div className="pt-table-wrap">
          <table className="pt-table">
            <thead>
              <tr>
                <th>Metric</th>
                <th><a href={lp(`/tools/${itemA.slug}`)}>{itemA.name}</a></th>
                <th><a href={lp(`/tools/${itemB.slug}`)}>{itemB.name}</a></th>
              </tr>
            </thead>
            <tbody>
              <tr><th>{t.compareMetricModel}</th><td>{modelLabel(itemA.model, isZh)}</td><td>{modelLabel(itemB.model, isZh)}</td></tr>
              <tr><th>{t.compareMetricCategory}</th><td>{categoryLabel(itemA.category, isZh)}</td><td>{categoryLabel(itemB.category, isZh)}</td></tr>
              <tr><th>{t.compareMetricMonth}</th><td className="num">{formatUsd(estimateMonthlyUsd(itemA, inputs))}</td><td className="num">{formatUsd(estimateMonthlyUsd(itemB, inputs))}</td></tr>
              <tr><th>{t.compareMetricYear}</th><td className="num">{formatUsd(estimateAnnualUsd(itemA, inputs))}</td><td className="num">{formatUsd(estimateAnnualUsd(itemB, inputs))}</td></tr>
              <tr><th>{t.compareMetricNote}</th><td>{isZh ? itemA.rateNoteZh : itemA.rateNoteEn}</td><td>{isZh ? itemB.rateNoteZh : itemB.rateNoteEn}</td></tr>
              <tr><th>{t.compareMetricLink}</th><td><a href={itemA.pricingUrl} target="_blank" rel="noopener noreferrer">{t.viewPricing}</a></td><td><a href={itemB.pricingUrl} target="_blank" rel="noopener noreferrer">{t.viewPricing}</a></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <h2 style={{ margin: "28px 0 14px" }}>{t.compareCuratedTitle}</h2>
      <div className="pt-three-col">
        {COMPARE_PAIRS.map((p) => {
          const a = getItemBySlug(p.a);
          const b = getItemBySlug(p.b);
          if (!a || !b) return null;
          return (
            <a key={p.slug} href={lp(`/compare/${p.slug}`)} className="pt-card-link">
              <h3>{a.name} vs {b.name}</h3>
              <p>{categoryLabel(a.category, isZh)}</p>
            </a>
          );
        })}
      </div>
    </>
  );
}

export function BudgetView({ locale, t, slug }: { locale: SiteLocale; t: Messages; slug?: string }) {
  const isZh = locale === "zh" || locale === "zh-tw";
  const lp = (p: string) => localizePath(p, locale);
  const scenario = slug ? BUDGET_SCENARIOS.find((s) => s.slug === slug) : undefined;

  if (!scenario) {
    return (
      <>
        <div className="pt-page-head">
          <h1>{t.budgetTitle}</h1>
          <p>{t.budgetSub}</p>
        </div>
        <h2 style={{ marginBottom: 14 }}>{t.budgetAllTitle}</h2>
        <div className="pt-three-col">
          {BUDGET_SCENARIOS.map((s) => (
            <a key={s.slug} href={lp(`/budget/${s.slug}`)} className="pt-card-link">
              <h3>{isZh ? s.labelZh : s.labelEn}</h3>
              <p>{s.staff} · {s.bookings} · {s.cycle === "annual" ? t.cycleAnnual : t.cycleMonthly}</p>
            </a>
          ))}
        </div>
      </>
    );
  }

  const inputs = { staff: scenario.staff, bookings: scenario.bookings, cycle: scenario.cycle };
  const ranked = items
    .filter((i) => i.pricingModel !== "quote")
    .sort((a, b) => (estimateMonthlyUsd(a, inputs) ?? 999999) - (estimateMonthlyUsd(b, inputs) ?? 999999));

  return (
    <>
      <div className="pt-page-head">
        <a href={lp("/budget")}>← {t.budgetBack}</a>
        <h1 style={{ marginTop: 10 }}>{isZh ? scenario.labelZh : scenario.labelEn}</h1>
        <p>{t.budgetSub}</p>
      </div>
      <div style={{ marginBottom: 18 }}>
        <a className="pt-btn-primary" href={`/api/export/workbook?mode=sample&staff=${scenario.staff}&bookings=${scenario.bookings}&cycle=${scenario.cycle}`}>
          {t.btnSampleXlsx}
        </a>
      </div>
      <div className="pt-panel">
        <h2>{t.budgetTopTitle}</h2>
        <div className="pt-table-wrap">
          <table className="pt-table">
            <thead>
              <tr><th>Platform</th><th>{t.compareMetricCategory}</th><th>{t.compareMetricModel}</th><th className="num">{t.compareMetricMonth}</th><th className="num">{t.compareMetricYear}</th></tr>
            </thead>
            <tbody>
              {ranked.map((r) => (
                <tr key={r.slug}>
                  <td><a href={lp(`/tools/${r.slug}`)}>{r.name}</a></td>
                  <td>{categoryLabel(r.category, isZh)}</td>
                  <td>{modelLabel(r.model, isZh)}</td>
                  <td className="num">{formatUsd(estimateMonthlyUsd(r, inputs))}</td>
                  <td className="num">{formatUsd(estimateAnnualUsd(r, inputs))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export function GuidesIndexView({ locale, t }: { locale: SiteLocale; t: Messages }) {
  const isZh = locale === "zh" || locale === "zh-tw";
  const guideLoc: SiteLocale = isZh ? "zh" : "en";
  return (
    <>
      <div className="pt-page-head">
        <h1>{t.guidesTitle}</h1>
        <p>{t.guidesSub}</p>
        <p className="pt-rail-note" style={{ marginTop: 6 }}>{t.guidesBilingualNote}</p>
      </div>
      <div className="pt-two-col">
        {GUIDES.map((g) => (
          <a key={g.slug} href={localizePath(`/guides/${g.slug}`, guideLoc)} className="pt-card-link">
            <h3>{isZh ? g.titleZh : g.titleEn}</h3>
            <p>{isZh ? g.descZh : g.descEn}</p>
            <p style={{ marginTop: 10, fontWeight: 700, color: "var(--pt-emerald)" }}>{t.guideReadMore} →</p>
          </a>
        ))}
      </div>
    </>
  );
}

export function GuideArticleView({ locale, t, guide }: { locale: SiteLocale; t: Messages; guide: GuideArticle }) {
  const guideLoc: SiteLocale = locale === "zh" || locale === "zh-tw" ? "zh" : "en";
  return (
    <article className="pt-guide-article">
      <a href={localizePath("/guides", guideLoc)}>← {t.guideBack}</a>
      <div style={{ marginTop: 14, marginBottom: 24 }}>
        <span className="pt-kicker">{guide.kicker}</span>
        <h1 style={{ fontSize: "clamp(26px, 3vw, 38px)", lineHeight: 1.16, marginBottom: 10 }}>{guide.title}</h1>
        <p className="pt-rail-note">
          {fmt(t.guidePublished, { date: guide.publishedDate })} · {fmt(t.guideMinutes, { minutes: guide.readMinutes })}
        </p>
        <p style={{ fontSize: 17, color: "var(--pt-muted)", marginTop: 12 }}>{guide.summary}</p>
      </div>

      {guide.sections.map((s) => (
        <section key={s.id} id={s.id}>
          <h2>{s.heading}</h2>
          {s.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
          {s.bullets && s.bullets.length > 0 ? (
            <ul>{s.bullets.map((b, idx) => <li key={idx}>{b}</li>)}</ul>
          ) : null}
          {s.table ? (
            <div className="pt-table-wrap">
              <table className="pt-table">
                <caption>{s.table.caption}</caption>
                <thead><tr>{s.table.headers.map((h, hi) => <th key={hi}>{h}</th>)}</tr></thead>
                <tbody>
                  {s.table.rows.map((r, ri) => (
                    <tr key={ri}>{r.map((cell, ci) => <td key={ci}>{cell}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </section>
      ))}

      <section style={{ marginTop: 36 }}>
        <h2>{t.guideFaqTitle}</h2>
        {guide.faqs.map((f, idx) => (
          <div key={idx} className="pt-faq-item">
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>

      <section style={{ marginTop: 32 }}>
        <h2>{t.guideSourcesTitle}</h2>
        <ul>
          {guide.sources.map((src, idx) => (
            <li key={idx}><a href={src.url} target="_blank" rel="noopener noreferrer">{src.label}</a></li>
          ))}
        </ul>
      </section>
    </article>
  );
}
