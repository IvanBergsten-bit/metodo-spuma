const PIXEL_ID = "1608967560405738";
const PRODUCT_ID = "imersao-processo-lavagem-2026-12-14";
const CONTENT_NAME = "Imersão Processo de Lavagem 14/12";
const CHECKOUT_URL = "https://payfast.greenn.com.br/210625?ch_id=145320&b_id_1=s7ymtgx&b_offer_1=pqJsT2&b_id_2=vnwzn4h&b_offer_2=qBbeIv";
const CONSENT_KEY = "spuma_marketing_consent_v1";
const ATTRIBUTION_KEY = "spuma_campaign_attribution_v1";
const NOTICE_VERSION = "2026-09-21";
const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const CONSENT_REGIONS = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  "IS", "LI", "NO", "GB", "CH",
]);

type ConsentChoice = "accepted" | "rejected";
type ConsentRecord = { visitorId: string; choice: ConsentChoice; timestamp: string; noticeVersion: string; region: string };
type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string };

declare global {
  interface Window { fbq?: Fbq; _fbq?: Fbq }
}

const TEST_MODE = typeof window !== "undefined" && /[?&]teste=1/.test(window.location.search);

function readJson<T>(key: string, storage: Storage = window.localStorage): T | null {
  try { const raw = storage.getItem(key); return raw ? (JSON.parse(raw) as T) : null; } catch { return null; }
}
function getConsentHistory() { return readJson<ConsentRecord[]>(CONSENT_KEY) ?? []; }
export function getLatestConsent() { return getConsentHistory().at(-1) ?? null; }
function visitorId() { return getLatestConsent()?.visitorId ?? (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())); }
function expireMetaCookies() { for (const name of ["_fbp", "_fbc"]) document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`; }

export function saveMarketingConsent(choice: ConsentChoice, region: string) {
  const history = getConsentHistory();
  history.push({ visitorId: visitorId(), choice, timestamp: new Date().toISOString(), noticeVersion: NOTICE_VERSION, region });
  try { window.localStorage.setItem(CONSENT_KEY, JSON.stringify(history.slice(-10))); } catch { /* ignore */ }
  if (choice === "accepted") { captureAttribution(true); window.fbq?.("consent", "grant"); loadMetaPixel(); }
  else { window.fbq?.("consent", "revoke"); expireMetaCookies(); }
}

export function syncMarketingConsent() {
  const latest = getLatestConsent();
  if (latest?.choice === "accepted") loadMetaPixel();
  if (latest?.choice === "rejected") { window.fbq?.("consent", "revoke"); expireMetaCookies(); }
}

export async function resolveConsentRegion() {
  const saved = getLatestConsent();
  if (saved) { if (saved.choice === "accepted") { captureAttribution(true); loadMetaPixel(); } return { region: saved.region, needsChoice: false, strict: false, choice: saved.choice }; }
  captureAttribution(true);
  loadMetaPixel();
  return { region: "BR", needsChoice: true, strict: false, choice: null };
}

function captureAttribution(includeAdIdentifiers: boolean) {
  const current = readJson<Record<string, string>>(ATTRIBUTION_KEY, window.sessionStorage) ?? {};
  const params = new URLSearchParams(window.location.search);
  for (const key of CAMPAIGN_KEYS) { const value = params.get(key); if (value) current[key] = value; }
  if (includeAdIdentifiers) {
    const fbclid = params.get("fbclid");
    if (fbclid) { current["fbclid"] = fbclid; current["fbc"] = `fb.1.${Date.now()}.${fbclid}`; }
    const fbp = document.cookie.match(/(?:^|; )_fbp=([^;]+)/)?.[1];
    if (fbp) current["fbp"] = decodeURIComponent(fbp);
  } else { delete current["fbclid"]; delete current["fbc"]; delete current["fbp"]; }
  current["landing_page"] ||= `${window.location.origin}${window.location.pathname}`;
  current["timestamp"] ||= new Date().toISOString();
  try { window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(current)); } catch { /* ignore */ }
}

function installFbq() {
  if (window.fbq) return window.fbq;
  const fbq = function (...args: unknown[]) { if (fbq.callMethod) fbq.callMethod(...args); else fbq.queue?.push(args); } as Fbq;
  fbq.queue = []; fbq.loaded = true; fbq.version = "2.0";
  window.fbq = fbq; window._fbq = fbq;
  const script = document.createElement("script");
  script.async = true; script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  return fbq;
}

let pixelStarted = false;
export function loadMetaPixel() {
  if (pixelStarted || TEST_MODE) return;
  pixelStarted = true;
  const fbq = installFbq();
  fbq("consent", "grant");
  fbq("init", PIXEL_ID);
  fbq("track", "PageView");
  window.requestAnimationFrame(() => { fbq("track", "ViewContent", { content_name: CONTENT_NAME, content_category: "Imersão", currency: "BRL", value: 29.9 }); });
}

export function trackInitiateCheckout() {
  captureAttribution(getLatestConsent()?.choice !== "rejected");
  window.fbq?.("track", "InitiateCheckout", { content_name: CONTENT_NAME, content_ids: [PRODUCT_ID], content_type: "product", currency: "BRL", value: 29.9 });
}

export function getCheckoutUrl() {
  const url = new URL(CHECKOUT_URL);
  const attribution = readJson<Record<string, string>>(ATTRIBUTION_KEY, window.sessionStorage) ?? {};
  for (const key of CAMPAIGN_KEYS) { if (attribution[key]) url.searchParams.set(key, attribution[key]); }
  if (getLatestConsent()?.choice !== "rejected" && attribution["fbclid"]) url.searchParams.set("fbclid", attribution["fbclid"]);
  return url.toString();
}

export { CHECKOUT_URL, PIXEL_ID };
