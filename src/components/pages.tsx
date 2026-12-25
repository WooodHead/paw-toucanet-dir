import { useEffect, useState } from "react";
import { CATEGORIES, items } from "../lib/catalog";
import { BRAND_NAME, FEATURED_PRICE_USD, PRO_PRICE_USD, PROD_ORIGIN, PRODUCT_ID } from "../lib/constants";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { categoryLabel } from "../lib/labels";
import { createWindseedAccountHook } from "../lib/shared-kit/directory-account-client";

const useWindseedAccount = createWindseedAccountHook(PRODUCT_ID, PROD_ORIGIN);

export function PricingView({ locale, t }: { locale: SiteLocale; t: Messages }) {
  const { startCheckout } = useWindseedAccount();
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState("");

  async function buy(plan: "pro" | "featured") {
    setBusy(plan);
    setMsg("");
    try {
      const res = await startCheckout(plan);
      if (!res.ok && res.error) setMsg(res.error);
    } catch {
      setMsg("Checkout unavailable right now.");
    } finally {
      setBusy("");
    }
  }

  return (
    <>
      <div className="pt-page-head">
        <h1>{t.pricingTitle}</h1>
        <p>{t.pricingSub}</p>
      </div>
      {msg ? <p className="pt-status-msg is-error" style={{ marginBottom: 18 }}>{msg}</p> : null}
      <div className="pt-three-col">
        <div className="pt-panel">
          <h3>{t.pricingFreeTitle}</h3>
          <p className="pt-price-val" style={{ margin: "12px 0" }}>$0</p>
          <p style={{ color: "var(--pt-muted)" }}>{t.pricingFreeDesc}</p>
          <a className="pt-btn-secondary" href="/api/export/workbook?mode=sample">{t.pricingSampleBtn}</a>
        </div>
        <div className="pt-panel">
          <h3>{t.pricingProTitle}</h3>
          <p className="pt-price-val" style={{ margin: "12px 0" }}>${PRO_PRICE_USD}</p>
          <p style={{ color: "var(--pt-muted)" }}>{t.pricingProDesc}</p>
          <button type="button" className="pt-btn-primary" disabled={busy === "pro"} onClick={() => buy("pro")}>{t.pricingStartBtn}</button>
        </div>
        <div className="pt-panel">
          <h3>{t.pricingFeaturedTitle}</h3>
          <p className="pt-price-val" style={{ margin: "12px 0" }}>${FEATURED_PRICE_USD}</p>
          <p style={{ color: "var(--pt-muted)" }}>{t.pricingFeaturedDesc}</p>
          <button type="button" className="pt-btn-secondary" disabled={busy === "featured"} onClick={() => buy("featured")}>{t.pricingStartBtn}</button>
        </div>
      </div>
    </>
  );
}

export function ExportView({ locale, t }: { locale: SiteLocale; t: Messages }) {
  const lp = (p: string) => localizePath(p, locale);
  const { account } = useWindseedAccount();

  return (
    <>
      <div className="pt-page-head">
        <h1>{t.exportTitle}</h1>
        <p>{t.exportSub}</p>
      </div>
      <div className="pt-two-col">
        <div className="pt-panel">
          <h2>{t.exportSampleCard}</h2>
          <p style={{ color: "var(--pt-muted)" }}>{t.exportSampleBody}</p>
          <a className="pt-btn-secondary" href="/api/export/workbook?mode=sample">{t.exportDownloadSample}</a>
        </div>
        <div className="pt-panel">
          <h2>{t.exportProCard}</h2>
          <p style={{ color: "var(--pt-muted)" }}>{t.exportProBody}</p>
          {account.active ? (
            <a className="pt-btn-primary" href="/api/export/workbook?mode=pro">{t.exportDownloadPro}</a>
          ) : (
            <a className="pt-btn-primary" href={lp("/pricing")}>{account.loggedIn ? t.pricingStartBtn : t.exportLoginFirst}</a>
          )}
        </div>
      </div>
    </>
  );
}

export function SubmitView({ locale, t }: { locale: SiteLocale; t: Messages }) {
  const isZh = locale === "zh" || locale === "zh-tw";
  const [toolName, setToolName] = useState("");
  const [website, setWebsite] = useState("");
  const [category, setCategory] = useState<string>("grooming-salon");
  const [pricingModel, setPricingModel] = useState("commercial");
  const [startingPrice, setStartingPrice] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [summary, setSummary] = useState("");
  const [tier, setTier] = useState<"free" | "featured">("free");
  const [state, setState] = useState<"" | "ok" | "err">("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("");
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toolName, website, category, pricingModel, startingPrice, contactEmail, summary, tier }),
      });
      setState(res.ok ? "ok" : "err");
      if (res.ok) { setToolName(""); setWebsite(""); setSummary(""); setStartingPrice(""); }
    } catch {
      setState("err");
    }
  }

  return (
    <>
      <div className="pt-page-head">
        <h1>{t.submitTitle}</h1>
        <p>{t.submitSub}</p>
      </div>
      <form className="pt-panel pt-form-stack" onSubmit={onSubmit}>
        <div className="pt-field"><label htmlFor="sub-name">{t.submitName}</label><input id="sub-name" className="pt-input" required value={toolName} onChange={(e) => setToolName(e.target.value)} /></div>
        <div className="pt-field"><label htmlFor="sub-url">{t.submitWebsite}</label><input id="sub-url" type="url" className="pt-input" required placeholder="https://..." value={website} onChange={(e) => setWebsite(e.target.value)} /></div>
        <div className="pt-field-grid">
          <div className="pt-field">
            <label htmlFor="sub-cat">{t.submitCategory}</label>
            <select id="sub-cat" className="pt-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((c) => <option key={c} value={c}>{categoryLabel(c, isZh)}</option>)}
            </select>
          </div>
          <div className="pt-field">
            <label htmlFor="sub-model">{t.submitModel}</label>
            <select id="sub-model" className="pt-select" value={pricingModel} onChange={(e) => setPricingModel(e.target.value)}>
              <option value="commercial">{t.modelCommercial}</option>
              <option value="freemium">{t.modelFreemium}</option>
              <option value="oss">{t.modelOss}</option>
              <option value="quote">{t.modelQuote}</option>
            </select>
          </div>
        </div>
        <div className="pt-field-grid">
          <div className="pt-field"><label htmlFor="sub-price">{t.submitPrice}</label><input id="sub-price" className="pt-input" value={startingPrice} onChange={(e) => setStartingPrice(e.target.value)} /></div>
          <div className="pt-field"><label htmlFor="sub-email">{t.submitEmail}</label><input id="sub-email" type="email" className="pt-input" required value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} /></div>
        </div>
        <div className="pt-field"><label htmlFor="sub-sum">{t.submitSummary}</label><textarea id="sub-sum" className="pt-textarea" required minLength={10} value={summary} onChange={(e) => setSummary(e.target.value)} /></div>
        <div className="pt-field">
          <label htmlFor="sub-tier">{t.submitTier}</label>
          <select id="sub-tier" className="pt-select" value={tier} onChange={(e) => setTier(e.target.value as "free" | "featured")}>
            <option value="free">{t.submitTierFree}</option>
            <option value="featured">{t.submitTierFeatured}</option>
          </select>
        </div>
        <p className="pt-rail-note">{t.submitNonClinical}</p>
        <button type="submit" className="pt-btn-primary">{t.submitBtn}</button>
        {state === "ok" ? <p className="pt-status-msg">{t.submitOk}</p> : null}
        {state === "err" ? <p className="pt-status-msg is-error">{t.submitErr}</p> : null}
      </form>
    </>
  );
}

export function AccountView({ locale, t }: { locale: SiteLocale; t: Messages }) {
  const { account, startGoogleSignIn, signOut } = useWindseedAccount();
  const [presets, setPresets] = useState<Array<{ id: string; label: string; staff: number; bookings: number; cycle: string }>>([]);

  useEffect(() => {
    fetch("/api/presets", { credentials: "include" })
      .then((r) => r.json())
      .then((d) => setPresets(((d as { presets?: typeof presets })?.presets) || []))
      .catch(() => {});
  }, [account.loggedIn]);

  return (
    <>
      <div className="pt-page-head">
        <h1>{t.accountTitle}</h1>
        <p>{t.accountSub}</p>
      </div>
      <div className="pt-two-col">
        <div className="pt-panel">
          <h2>{t.accountStatus}</h2>
          {account.loggedIn ? (
            <>
              <p><strong>{account.email || account.accountId}</strong> · {account.active ? t.accountActive : t.accountFree}</p>
              <button type="button" className="pt-btn-secondary" onClick={() => signOut()}>{t.accountLogoutBtn}</button>
            </>
          ) : (
            <>
              <p style={{ color: "var(--pt-muted)" }}>{t.accountNotLoggedIn}</p>
              <button type="button" className="pt-btn-primary" onClick={() => startGoogleSignIn()}>{t.accountLoginBtn}</button>
            </>
          )}
        </div>
        <div className="pt-panel">
          <h2>{t.accountPresetsTitle}</h2>
          {presets.length === 0 ? (
            <p style={{ color: "var(--pt-muted)" }}>{t.accountPresetsEmpty}</p>
          ) : (
            <ul>
              {presets.map((p) => (
                <li key={p.id}>
                  <a href={`${localizePath("/", locale)}?staff=${p.staff}&bookings=${p.bookings}&cycle=${p.cycle}`}>{p.label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}

export function LegalView({ t, kind }: { t: Messages; kind: "privacy" | "terms" | "refund" | "credits" }) {
  const titleMap = { privacy: t.legalPrivacyTitle, terms: t.legalTermsTitle, refund: t.legalRefundTitle, credits: t.legalCreditsTitle };
  return (
    <>
      <div className="pt-page-head">
        <h1>{titleMap[kind]}</h1>
        <p>{BRAND_NAME} · {t.brandTagline}</p>
      </div>
      <div className="pt-panel pt-guide-article">
        {kind === "credits" ? (
          <>
            <p>All {items.length} local logos and live interface previews are stored locally and attributed to their respective software vendors and open-source maintainers.</p>
            <ul>
              {items.slice(0, 40).map((it) => (
                <li key={it.slug}><a href={it.websiteUrl} target="_blank" rel="noopener noreferrer">{it.name}</a></li>
              ))}
            </ul>
          </>
        ) : kind === "refund" ? (
          <p>One-time workbook purchases ($12) and featured submission review fees ($29) are handled via Dodo Payments through Windseed. Contact support within 14 days if a file fails to open or an order cannot be fulfilled.</p>
        ) : kind === "privacy" ? (
          <p>We store minimal anonymous usage events, optional vendor submissions, and signed-in budget presets linked to your Windseed account. We do not sell email addresses or collect veterinary patient records.</p>
        ) : (
          <p>{t.disclaimerBody}</p>
        )}
      </div>
    </>
  );
}
