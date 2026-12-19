/**
 * Sitemap source of truth. Served by:
 *   app/sitemap.xml/route.ts        → /sitemap.xml          (sitemap index)
 *   app/sitemaps/[name]/route.ts    → /sitemap-<name>.xml   (one per section, via a rewrite in next.config.mjs)
 *
 * Pages map themselves:
 *   - Dynamic pages come from each route's own `generateStaticParams`, so a new
 *     service, guide or comparison in /data appears automatically.
 *   - Static pages (about, contact, section index pages, any new page.tsx) are
 *     found by scanning /app at build time.
 *
 * The only manual step is when a NEW dynamic route folder (e.g. app/blog/[slug])
 * is created: add one line to ROUTES below. The build logs an error naming any
 * dynamic route that isn't listed, so it can't be forgotten silently.
 *
 * Excluded: redirected paths (config/content-redirects.json), entries marked
 * `noIndex`, and URLs containing spaces. <lastmod> is emitted only from a real
 * modification date (never the build time): first the per-URL content dates in
 * data/sitemap-lastmod.generated.json (written by scripts/sitemap-lastmod.cjs
 * from git history at prebuild), then a dateModified-style field on the item.
 * A URL with neither gets no <lastmod>.
 */
import fs from "node:fs";
import path from "node:path";

import { siteConfig } from "@/config/site";
import contentRedirects from "@/config/content-redirects.json";

import * as calculatorPage from "@/app/calculators/[slug]/page";
import * as caseStudyPage from "@/app/case-studies/[slug]/page";
import * as comparisonPage from "@/app/comparison/[slug]/page";
import * as costPage from "@/app/cost/[slug]/page";
import * as faqPage from "@/app/faqs/[slug]/page";
import * as glossaryPage from "@/app/glossary/[slug]/page";
import * as hirePage from "@/app/hire/[slug]/page";
import * as howtoPage from "@/app/howto/[slug]/page";
import * as industryPage from "@/app/industries/[slug]/page";
import * as listiclePage from "@/app/listicles/[slug]/page";
import * as locationPage from "@/app/locations/[slug]/page";
import * as newsPage from "@/app/news/[slug]/page";
import * as partnerPage from "@/app/partners/[slug]/page";
import * as processPage from "@/app/process/[slug]/page";
import * as resourcePage from "@/app/resources/[slug]/page";
import * as servicePage from "@/app/services/[...slug]/page";
import * as technologyPage from "@/app/technologies/[slug]/page";
import * as templatePage from "@/app/templates/[slug]/page";
import * as toolPage from "@/app/tools/[slug]/page";
import * as blogPage from "@/app/blogs/[slug]/page";

import { getComparisonArticleBySlug } from "@/lib/comparison";
import { getHowToBySlug } from "@/lib/howto";
import { getListicleBySlug } from "@/lib/listicles";
import { getNewsBySlug } from "@/lib/news";
import { getPartnerBySlug } from "@/lib/partner";
import { getResourceBySlug } from "@/lib/resources";
import { getToolBySlug } from "@/lib/tools";
import { getServiceBySlug } from "@/data/services";
import { getBlogBySlug } from "@/data/blogs";
import { INDEXABLE_LISTING_CATEGORIES } from "@/config/listing-categories";
import { getListingPagePaths } from "@/lib/listing-pagination";

export const SITE_URL = siteConfig.url.replace(/\/$/, "");

type Params = Record<string, string | string[]>;
type PageModule = { generateStaticParams?: () => Params[] | Promise<Params[]> };
type Item = Record<string, unknown> | undefined | null;

type RouteDef = {
  /** Child sitemap name → /sitemap-<name>.xml */
  name: string;
  /** Route pattern exactly as the folder path under /app. */
  pattern: string;
  page: PageModule;
  /** Optional data lookup, used for real lastmod dates and noIndex flags. */
  lookup?: (slug: string) => unknown;
};

/** One line per dynamic route. Order = order in the sitemap index. */
const ROUTES: RouteDef[] = [
  {
    name: "services",
    pattern: "/services/[...slug]",
    page: servicePage,
    lookup: getServiceBySlug,
  },
  { name: "costs", pattern: "/cost/[slug]", page: costPage },
  { name: "industries", pattern: "/industries/[slug]", page: industryPage },
  { name: "locations", pattern: "/locations/[slug]", page: locationPage },
  {
    name: "case-studies",
    pattern: "/case-studies/[slug]",
    page: caseStudyPage,
  },
  {
    name: "comparisons",
    pattern: "/comparison/[slug]",
    page: comparisonPage,
    lookup: getComparisonArticleBySlug,
  },
  { name: "faqs", pattern: "/faqs/[slug]", page: faqPage },
  { name: "glossary", pattern: "/glossary/[slug]", page: glossaryPage },
  {
    name: "howtos",
    pattern: "/howto/[slug]",
    page: howtoPage,
    lookup: getHowToBySlug,
  },
  {
    name: "listicles",
    pattern: "/listicles/[slug]",
    page: listiclePage,
    lookup: getListicleBySlug,
  },
  {
    name: "news",
    pattern: "/news/[slug]",
    page: newsPage,
    lookup: getNewsBySlug,
  },
  { name: "hire", pattern: "/hire/[slug]", page: hirePage },
  {
    name: "partners",
    pattern: "/partners/[slug]",
    page: partnerPage,
    lookup: getPartnerBySlug,
  },
  { name: "process", pattern: "/process/[slug]", page: processPage },
  {
    name: "resources",
    pattern: "/resources/[slug]",
    page: resourcePage,
    lookup: getResourceBySlug,
  },
  { name: "templates", pattern: "/templates/[slug]", page: templatePage },
  {
    name: "tools",
    pattern: "/tools/[slug]",
    page: toolPage,
    lookup: getToolBySlug,
  },
  {
    name: "blogs",
    pattern: "/blogs/[slug]",
    page: blogPage,
    lookup: getBlogBySlug,
  },
  { name: "calculators", pattern: "/calculators/[slug]", page: calculatorPage },
  { name: "technology", pattern: "/technologies/[slug]", page: technologyPage },
];

/** Dynamic routes deliberately left out of the sitemap. */
const IGNORED_ROUTES = new Set([
  // ERP/CMS catch-all: pages live in the CMS, not in code.
  "/[...slug]",
  // Static listing pages 2..N and category landing pages. They are listed by
  // getListingPagePaths() and INDEXABLE_LISTING_CATEGORIES below, not by
  // generateStaticParams, so they are not ROUTES entries.
  ...[
    "calculators",
    "case-studies",
    "comparison",
    "faqs",
    "glossary",
    "hire",
    "howto",
    "industries",
    "listicles",
    "locations",
    "news",
    "partners",
    "process",
    "resources",
    "services",
    "templates",
    "tools",
  ].map((hub) => `/${hub}/page/[n]`),
  ...["templates", "tools"].flatMap((hub) => [
    `/${hub}/category/[category]`,
    `/${hub}/category/[category]/page/[n]`,
  ]),
  // Letter/search filter views: reachable only through the middleware
  // rewrite (x-listing-path-rewrite), 404 when requested directly.
  ...["glossary", "resources", "templates", "tools"].map(
    (hub) => `/${hub}/filter`,
  ),
]);

/** Static pages with non-default settings. Everything else: monthly, 0.6. */
const STATIC_OVERRIDES: Record<
  string,
  Pick<SitemapUrl, "changefreq" | "priority">
> = {
  "/": { changefreq: "daily", priority: 1.0 },
  "/solution": { changefreq: "weekly", priority: 0.7 },
};

export type SitemapUrl = {
  loc: string;
  lastmod?: string;
  changefreq?: "daily" | "weekly" | "monthly";
  priority?: number;
};

const REDIRECTED = new Set(Object.keys(contentRedirects.redirects));
const LASTMOD_FIELDS = ["lastModified", "dateModified", "updatedAt", "updated"];

function lastModified(item: Item): string | undefined {
  if (!item || typeof item !== "object") return undefined;
  const meta = (item.meta ?? {}) as Record<string, unknown>;
  for (const field of LASTMOD_FIELDS) {
    const value = item[field] ?? meta[field];
    if (typeof value !== "string" || !value.trim()) continue;
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) return date.toISOString().slice(0, 10);
  }
  return undefined;
}

/** Per-URL content dates ("/path" → "YYYY-MM-DD"); empty if not generated. */
let cachedContentDates: Record<string, string> | null = null;
function contentDates(): Record<string, string> {
  if (cachedContentDates) return cachedContentDates;
  try {
    const file = path.join(
      process.cwd(),
      "data",
      "sitemap-lastmod.generated.json",
    );
    const parsed: unknown = JSON.parse(fs.readFileSync(file, "utf8"));
    cachedContentDates =
      parsed && typeof parsed === "object"
        ? (parsed as Record<string, string>)
        : {};
  } catch {
    cachedContentDates = {};
  }
  return cachedContentDates;
}

/** The page's last verified content change (same source as <lastmod>), or
 * undefined. Never the build date. Used for visible "Updated" lines. */
export function contentLastmod(pathname: string): string | undefined {
  const date = contentDates()[pathname];
  return typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? date
    : undefined;
}

function lastmodFor(pathname: string, item?: Item): string | undefined {
  const date = contentDates()[pathname];
  if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  return item ? lastModified(item) : undefined;
}

const withLastmod = (pathname: string, item?: Item) => {
  const lastmod = lastmodFor(pathname, item);
  return lastmod ? { lastmod } : {};
};

const isNoIndex = (item: Item) =>
  !!item &&
  typeof item === "object" &&
  (item.noIndex === true || item.noindex === true);

const listable = (pathname: string) =>
  !/%20|\s/i.test(pathname) &&
  !REDIRECTED.has(pathname) &&
  !IGNORED_ROUTES.has(pathname);

const toLoc = (pathname: string) =>
  pathname === "/" ? SITE_URL : `${SITE_URL}${pathname}`;

/** "/services/[...slug]" + { slug: ["a","b"] } → "/services/a/b" */
function fillPattern(pattern: string, params: Params): string {
  return pattern.replace(/\[(?:\.\.\.)?([^\]]+)\]/g, (_, key: string) => {
    const v = params[key];
    return Array.isArray(v) ? v.join("/") : String(v);
  });
}

/* ------------------------------------------------------------------ */
/* Route discovery (runs at build time; the routes are force-static)   */
/* ------------------------------------------------------------------ */

type FoundRoutes = { staticPaths: string[]; dynamicPatterns: string[] };

function scanAppDir(): FoundRoutes {
  const appDir = path.join(process.cwd(), "app");
  const staticPaths: string[] = [];
  const dynamicPatterns: string[] = [];

  const walk = (dir: string, segments: string[]) => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    if (
      entries.some((e) => e.isFile() && /^page\.(tsx|ts|jsx|js)$/.test(e.name))
    ) {
      const pattern = "/" + segments.join("/");
      (segments.some((s) => s.startsWith("["))
        ? dynamicPatterns
        : staticPaths
      ).push(pattern === "/" ? "/" : pattern);
    }
    for (const e of entries) {
      if (!e.isDirectory()) continue;
      // Private folders, parallel-route slots and API routes aren't pages.
      if (e.name.startsWith("_") || e.name.startsWith("@") || e.name === "api")
        continue;
      // Route groups "(marketing)" don't appear in the URL.
      const next = /^\(.*\)$/.test(e.name) ? segments : [...segments, e.name];
      walk(path.join(dir, e.name), next);
    }
  };
  walk(appDir, []);
  return { staticPaths, dynamicPatterns };
}

let cachedScan: FoundRoutes | null = null;
function scan(): FoundRoutes {
  if (cachedScan) return cachedScan;
  cachedScan = scanAppDir();
  const known = new Set(ROUTES.map((r) => r.pattern));
  const missing = cachedScan.dynamicPatterns.filter(
    (p) => !known.has(p) && !IGNORED_ROUTES.has(p),
  );
  if (missing.length) {
    console.error(
      `[sitemap] Dynamic route(s) not in the sitemap: ${missing.join(", ")}. ` +
        "Add them to ROUTES in lib/sitemap.ts (or IGNORED_ROUTES).",
    );
  }
  return cachedScan;
}

/* ------------------------------------------------------------------ */
/* Sitemap contents                                                    */
/* ------------------------------------------------------------------ */

/** Child sitemap names in index order: "main" first, then one per route. */
export const SITEMAP_NAMES = ["main", ...ROUTES.map((r) => r.name)];

/** Section a static page belongs to, e.g. "/services" → "services"; else "main". */
function sectionOf(staticPath: string): string {
  const base = ROUTES.find(
    (r) => r.pattern.slice(0, r.pattern.indexOf("/[")) === staticPath,
  );
  return base ? base.name : "main";
}

export async function getSitemapUrls(
  name: string,
): Promise<SitemapUrl[] | null> {
  if (!SITEMAP_NAMES.includes(name)) return null;
  const urls: SitemapUrl[] = [];

  // Static pages: the homepage and one-off pages go in "main"; section index
  // pages (/service, /comparison, …) go at the top of their own section.
  for (const p of scan().staticPaths.sort()) {
    if (sectionOf(p) !== name || !listable(p)) continue;
    const isSectionIndex = name !== "main";
    urls.push({
      loc: toLoc(p),
      ...withLastmod(p),
      ...(STATIC_OVERRIDES[p] ??
        (isSectionIndex
          ? { changefreq: "daily" as const, priority: 0.8 }
          : { changefreq: "monthly" as const, priority: 0.6 })),
    });
  }
  // Pages 2..N of paginated listings (/news/page/2, …) are indexable and
  // self-canonical, so they belong in their section after the index page.
  // /services is not paginated (all services on one page).
  for (const { section, path: p } of getListingPagePaths()) {
    if (sectionOf(`/${section}`) !== name || !listable(p)) continue;
    urls.push({
      loc: toLoc(p),
      ...withLastmod(p),
      changefreq: "weekly",
      priority: 0.4,
    });
  }
  // Category landing pages (/templates/category/development, …) that are
  // indexable and self-canonical; thinner categories 301 to the hub instead.
  for (const [hub, slugs] of Object.entries(INDEXABLE_LISTING_CATEGORIES)) {
    if (sectionOf(hub) !== name) continue;
    for (const slug of slugs) {
      const p = `${hub}/category/${slug}`;
      if (!listable(p)) continue;
      urls.push({
        loc: toLoc(p),
        ...withLastmod(p),
        changefreq: "weekly",
        priority: 0.5,
      });
    }
  }
  if (name === "main") {
    // Homepage first.
    urls.sort((a, b) => (a.loc === SITE_URL ? -1 : b.loc === SITE_URL ? 1 : 0));
    return urls;
  }

  const route = ROUTES.find((r) => r.name === name)!;
  const params = (await route.page.generateStaticParams?.()) ?? [];
  const seen = new Set(urls.map((u) => u.loc));
  for (const p of params) {
    const pathname = fillPattern(route.pattern, p);
    if (!listable(pathname)) continue;
    const slug = pathname.slice(route.pattern.indexOf("/[") + 1);
    const item = route.lookup?.(slug) as Item;
    if (isNoIndex(item)) continue;
    const loc = toLoc(pathname);
    if (seen.has(loc)) continue;
    seen.add(loc);
    const lastmod = lastmodFor(pathname, item);
    urls.push({
      loc,
      changefreq: "weekly",
      priority: 0.6,
      ...(lastmod ? { lastmod } : {}),
    });
  }
  return urls;
}

/* ------------------------------------------------------------------ */
/* XML                                                                 */
/* ------------------------------------------------------------------ */

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function urlsetXml(urls: SitemapUrl[]): string {
  const body = urls
    .map(
      (u) =>
        "  <url>\n" +
        `    <loc>${esc(u.loc)}</loc>\n` +
        (u.lastmod ? `    <lastmod>${u.lastmod}</lastmod>\n` : "") +
        (u.changefreq ? `    <changefreq>${u.changefreq}</changefreq>\n` : "") +
        (u.priority !== undefined
          ? `    <priority>${u.priority.toFixed(1)}</priority>\n`
          : "") +
        "  </url>\n",
    )
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}</urlset>`;
}

export function sitemapIndexXml(names: string[]): string {
  const body = names
    .map(
      (n) =>
        `  <sitemap>\n    <loc>${SITE_URL}/sitemap-${n}.xml</loc>\n  </sitemap>\n`,
    )
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}</sitemapindex>`;
}

export const xmlResponse = (xml: string) =>
  new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
