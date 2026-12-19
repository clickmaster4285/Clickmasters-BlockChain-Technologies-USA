// lib/cms/config.ts
// Shared server-side configuration + fetch helper for the ERP / Nexus CMS
// public API. Everything comes from env (CMS_API_URL, CMS_SITE_DOMAIN); when
// CMS_API_URL is missing the whole integration is simply switched off.
import { createHash } from "node:crypto";

export const CMS_API_URL =
  process.env.CMS_API_URL?.trim().replace(/\/+$/, "") || "";
export const CMS_SITE_DOMAIN = process.env.CMS_SITE_DOMAIN?.trim() || "";
export const CMS_ENABLED = Boolean(CMS_API_URL && CMS_SITE_DOMAIN);

/**
 * Seconds cached ERP responses are reused for before a time-based refresh.
 *
 * Every page's metadata reads the ERP edits overlay through this cache, so
 * this value is also each page's ISR interval. At 60s almost every crawler or
 * visitor hit found the page STALE and triggered a background re-render plus
 * ERP calls (measured locally: ~3.4x the server CPU of a cache hit), which
 * slowed responses on the shared production server (Dec 2026 audit BCT-01).
 *
 * At 300s (7 Dec) a crawl still found 515 of 552 pages STALE (18 Dec audit,
 * PF-05): a crawler visits each page less often than every 5 minutes, so
 * every crawler hit still paid for a background re-render. The default is now
 * one day.
 *
 * Edits still appear immediately: /api/cms-live compares the fresh ERP
 * snapshot with the cached one and calls revalidateTag on any change, so this
 * interval is only the fallback for pages nobody has opened since a publish.
 * ERP navigation (getCmsSite) has no live check and follows this interval.
 * Override with CMS_REVALIDATE_SECONDS (min 30).
 */
export const CMS_REVALIDATE_SECONDS = (() => {
  const v = Number(process.env.CMS_REVALIDATE_SECONDS);
  return Number.isFinite(v) && v >= 30 ? Math.floor(v) : 86_400;
})();

/**
 * Cache interval for pages *created* in the ERP and the created-page list.
 * Kept short because a lookup that found nothing is cached too: a new page
 * must not stay a 404 for a day. Only the catch-all CMS route reads these.
 * Override with CMS_PAGE_REVALIDATE_SECONDS (min 30).
 */
export const CMS_PAGE_REVALIDATE_SECONDS = (() => {
  const v = Number(process.env.CMS_PAGE_REVALIDATE_SECONDS);
  return Number.isFinite(v) && v >= 30 ? Math.floor(v) : 300;
})();
export const CMS_TIMEOUT_MS = 4000;

export const isDev = process.env.NODE_ENV === "development";

/** Dev-only warning. Production stays silent when the ERP is down. */
export function cmsWarn(...args: unknown[]) {
  if (isDev) console.warn("[cms]", ...args);
}

export const cmsBase = () =>
  `${CMS_API_URL}/public/${encodeURIComponent(CMS_SITE_DOMAIN)}`;

const IS_BUILD = process.env.NEXT_PHASE === "phase-production-build";
const buildRequests = new Map<string, Promise<unknown | null>>();

/**
 * GET JSON from the ERP. Returns null on 404 ("not found" / site not
 * registered). Throws on network errors, timeouts and other statuses so
 * unstable_cache never stores an outage.
 */
export function cmsGetJson(path: string): Promise<unknown | null> {
  const url = `${cmsBase()}${path}`;
  if (!IS_BUILD) return fetchCmsJson(url);
  // `next build` renders hundreds of pages per worker and each one asks for
  // the same few ERP URLs, which trips the ERP rate limit (HTTP 429). Reuse
  // one request per URL for the whole build; pages still refresh from the ERP
  // at runtime through the normal revalidation (CMS_REVALIDATE_SECONDS).
  let pending = buildRequests.get(url);
  if (!pending) {
    pending = fetchCmsJson(url);
    buildRequests.set(url, pending);
  }
  return pending;
}

async function fetchCmsJson(url: string): Promise<unknown | null> {
  const res = await fetch(url, {
    cache: "no-store",
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(CMS_TIMEOUT_MS),
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${url} responded ${res.status}`);
  return res.json();
}

/** Short stable fingerprint of a JSON value, used to detect ERP publishes. */
export function contentHash(value: unknown): string {
  return createHash("sha1")
    .update(JSON.stringify(value ?? null))
    .digest("hex")
    .slice(0, 16);
}

export const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
export const obj = (v: unknown): Record<string, unknown> =>
  v && typeof v === "object" && !Array.isArray(v)
    ? (v as Record<string, unknown>)
    : {};

/** Absolute URL on this site for a path, or the URL itself when already absolute http(s). */
export function absoluteSiteUrl(pathOrUrl: string, siteUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return new URL(path, siteUrl).toString();
}
