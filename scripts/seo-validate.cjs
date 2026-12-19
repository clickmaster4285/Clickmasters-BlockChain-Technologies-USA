/**
 * SEO validation for the December 2026 content/URL audit.
 *
 *   node scripts/seo-validate.cjs --static
 *       Data-level checks, no server needed (redirect map integrity, duplicate
 *       titles/descriptions, dates, links to redirected URLs, source links).
 *
 *   node scripts/seo-validate.cjs --base http://localhost:3000
 *       Static checks plus HTTP checks against a running build (`next start`):
 *       status codes, 301 targets, redirect chains/loops, canonical URLs,
 *       robots meta, title/description uniqueness, H1, JSON-LD validity,
 *       internal links, robots.txt and sitemaps — plus the December 2026
 *       fix checks over all 284 audit entries in
 *       docs/seo-fix-2026-12/audit-entries.csv (descriptions complete,
 *       ≤155 chars and unique; one H1; no stray year in evergreen titles;
 *       redirects and topic-cluster links resolve).
 *
 * Exit code 1 when any check fails. Warnings never fail the run.
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const PROD = "https://clickmastersblockchaintechnologies.com";
const TODAY = new Date().toISOString().slice(0, 10);

const args = process.argv.slice(2);
const baseIdx = args.indexOf("--base");
const BASE = baseIdx >= 0 ? args[baseIdx + 1].replace(/\/$/, "") : null;
const MAX_LINKS = Number(process.env.SEO_MAX_LINKS || 400);

const failures = [];
const warnings = [];
let passed = 0;
const fail = (check, detail) => failures.push(`${check}: ${detail}`);
const warn = (check, detail) => warnings.push(`${check}: ${detail}`);
const ok = () => passed++;

const readJson = (rel) =>
  JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8"));

const REDIRECTS = readJson("config/content-redirects.json").redirects;
const AUDITED = readJson("docs/seo-audit-2026-12/audited-urls.json").urls;

async function loadCollections() {
  const load = async (file, name) =>
    (
      await import(
        path
          .join(ROOT, "data", file)
          .replace(/\\/g, "/")
          .replace(/^([A-Za-z]):/, "file:///$1:")
      )
    )[name] || [];
  return {
    news: await load("news.js", "news"),
    templates: await load("templates.js", "templates"),
    resources: await load("resources.js", "resources"),
    tools: await load("tools.js", "tools"),
  };
}

/**
 * config/listing-categories.ts must list exactly the categories that have at
 * least MIN_CATEGORY_ITEMS items: smaller ones 301 to the hub, larger ones are
 * indexable landing pages.
 */
function listingCategoryChecks(cols) {
  const src = fs.readFileSync(
    path.join(ROOT, "config", "listing-categories.ts"),
    "utf8",
  );
  const min = Number(src.match(/MIN_CATEGORY_ITEMS = (\d+)/)[1]);
  const slug = (v) =>
    String(v)
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  for (const [hub, items] of [
    ["/tools", cols.tools],
    ["/templates", cols.templates],
  ]) {
    const listed =
      (src.match(new RegExp(`"${hub}": \\[([^\\]]*)\\]`))?.[1] ?? "")
        .match(/"[^"]+"/g)
        ?.map((v) => v.slice(1, -1))
        .sort() ?? [];
    const counts = {};
    for (const item of items)
      if (item.category)
        counts[slug(item.category)] = (counts[slug(item.category)] ?? 0) + 1;
    const expected = Object.keys(counts)
      .filter((c) => counts[c] >= min)
      .sort();
    if (JSON.stringify(listed) !== JSON.stringify(expected))
      fail(
        "listing-categories",
        `${hub}: config lists [${listed}], data qualifies [${expected}]`,
      );
    else ok();
  }
}

const LISTING_HUBS = new Set(["/", "/news", "/templates", "/resources"]);

/* ------------------------------------------------------------------ */
/* Static checks                                                       */
/* ------------------------------------------------------------------ */

function staticChecks(cols) {
  const livePaths = new Set(LISTING_HUBS);
  for (const [prefix, items] of Object.entries(cols)) {
    for (const item of items) livePaths.add(`/${prefix}/${item.slug}`);
  }

  // 1. Redirect map integrity.
  for (const [from, to] of Object.entries(REDIRECTS)) {
    if (from !== from.toLowerCase() || /\/$/.test(from))
      fail(
        "redirect-key-format",
        `${from} must be lowercase, no trailing slash`,
      );
    if (!/^\/[a-z0-9]/.test(to))
      fail("redirect-target-format", `${from} -> ${to} must be a site-relative path`);
    else if (from === to) fail("redirect-loop", `${from} redirects to itself`);
    else if (REDIRECTS[to])
      fail("redirect-chain", `${from} -> ${to} -> ${REDIRECTS[to]}`);
    else ok();
    if (livePaths.has(from))
      fail("redirect-shadows-page", `${from} still exists in data/`);
    else ok();
    const section = to.split("/")[1];
    if (
      ["news", "templates", "resources"].includes(section) ||
      LISTING_HUBS.has(to)
    ) {
      if (!livePaths.has(to))
        fail("redirect-target-missing", `${from} -> ${to} (no such page)`);
      else ok();
    }
  }

  // 2. Every audited URL is either a live page or a redirect source.
  for (const url of AUDITED) {
    if (livePaths.has(url) || REDIRECTS[url]) ok();
    else
      fail(
        "audited-url-unresolved",
        `${url} is neither a page nor redirected (would 404)`,
      );
  }

  // 3. Duplicate titles / descriptions / slugs across the three collections.
  const seenTitle = new Map();
  const seenDesc = new Map();
  const seenSlug = new Map();
  for (const [prefix, items] of Object.entries(cols)) {
    for (const item of items) {
      const url = `/${prefix}/${item.slug}`;
      if (item.noIndex) continue;
      const key = (s) =>
        String(s || "")
          .trim()
          .toLowerCase();
      const t = key(item.title);
      const d = key(item.excerpt || item.hero?.description);
      if (seenSlug.has(`${prefix}:${item.slug}`)) fail("duplicate-slug", url);
      seenSlug.set(`${prefix}:${item.slug}`, url);
      if (t && seenTitle.has(t))
        fail("duplicate-title", `${url} = ${seenTitle.get(t)}`);
      else ok();
      if (d && seenDesc.has(d))
        fail("duplicate-description", `${url} = ${seenDesc.get(d)}`);
      else ok();
      seenTitle.set(t, url);
      seenDesc.set(d, url);

      // 4. Dates.
      if (item.dateModified) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(item.dateModified))
          fail("date-format", `${url} dateModified=${item.dateModified}`);
        if (item.date && item.dateModified < item.date)
          fail("date-order", `${url} dateModified before date`);
        if (item.dateModified > TODAY)
          fail("date-future", `${url} dateModified ${item.dateModified}`);
        if (!item.editorialNote && prefix === "news")
          warn(
            "date-modified-without-note",
            `${url} has dateModified but no editorialNote`,
          );
      }
      if (item.date && item.date > TODAY)
        fail("date-future", `${url} date ${item.date}`);

      // 5. Sources must be absolute https links.
      for (const src of item.sources || []) {
        if (!/^https:\/\//.test(src.url))
          fail("source-url", `${url}: ${src.url}`);
        else ok();
      }

      // 6. No content links to redirected URLs.
      const text = JSON.stringify(item.content || []);
      for (const from of Object.keys(REDIRECTS)) {
        if (
          text.includes(`"${from}"`) ||
          text.includes(`${from})`) ||
          text.includes(`href=\\"${from}`)
        )
          fail("link-to-redirect", `${url} links to ${from}`);
      }
    }
  }

  // 7. Title overrides must not target redirected paths.
  const overrides = fs.readFileSync(
    path.join(ROOT, "config/title-overrides.ts"),
    "utf8",
  );
  for (const from of Object.keys(REDIRECTS)) {
    if (overrides.includes(`"${from}"`)) fail("override-for-redirect", from);
  }
}

/* ------------------------------------------------------------------ */
/* HTTP checks                                                         */
/* ------------------------------------------------------------------ */

async function get(url, redirect = "manual") {
  const res = await fetch(url, {
    redirect,
    signal: AbortSignal.timeout(60000),
  });
  const body =
    redirect === "manual" && res.status >= 300 && res.status < 400
      ? ""
      : await res.text();
  return { status: res.status, location: res.headers.get("location"), body };
}

const pick = (html, re) => (html.match(re) || [])[1];
const decode = (s) =>
  String(s || "")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

function inspectPage(pathname, html, pages) {
  const title = decode(pick(html, /<title[^>]*>([^<]*)<\/title>/i));
  const desc = decode(
    pick(html, /<meta name="description" content="([^"]*)"/i),
  );
  const canonical = pick(html, /<link rel="canonical" href="([^"]*)"/i);
  const robots = pick(html, /<meta name="robots" content="([^"]*)"/i) || "";
  const h1s = (html.match(/<h1[\s>]/gi) || []).length;

  if (!title) fail("title-missing", pathname);
  else if (title.length > 65)
    warn("title-length", `${pathname} (${title.length}): ${title}`);
  if (!desc) fail("description-missing", pathname);
  else if (desc.length > 155)
    warn("description-length", `${pathname} (${desc.length})`);

  const expected = `${PROD}${pathname === "/" ? "" : pathname}`;
  if (!canonical) fail("canonical-missing", pathname);
  else if (!/^https:\/\//.test(canonical))
    fail("canonical-relative", `${pathname}: ${canonical}`);
  else if (canonical.replace(/\/$/, "") !== expected.replace(/\/$/, ""))
    fail("canonical-mismatch", `${pathname}: ${canonical}`);
  else ok();

  if (/noindex/i.test(robots)) {
    warn("noindex", `${pathname} is noindex`);
  } else ok();

  if (h1s !== 1) fail("h1-count", `${pathname} has ${h1s} <h1>`);
  else ok();

  // JSON-LD: valid JSON, at most one Article-like node.
  const blocks = [
    ...html.matchAll(
      /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ];
  let articles = 0;
  let breadcrumbs = 0;
  for (const [, raw] of blocks) {
    try {
      const data = JSON.parse(raw);
      for (const node of Array.isArray(data) ? data : [data]) {
        const type = node && node["@type"];
        if (["Article", "NewsArticle", "BlogPosting"].includes(type)) {
          articles++;
          if (!node.datePublished) warn("article-no-datePublished", pathname);
          if (
            node.dateModified &&
            node.datePublished &&
            node.dateModified < node.datePublished
          )
            fail("article-date-order", pathname);
        }
        if (type === "BreadcrumbList") breadcrumbs++;
      }
      ok();
    } catch (e) {
      fail("jsonld-invalid", `${pathname}: ${e.message}`);
    }
  }
  if (articles > 1)
    fail("jsonld-multiple-articles", `${pathname} has ${articles}`);
  if (pathname.startsWith("/news/") && articles !== 1)
    fail("jsonld-article-missing", pathname);
  if (pathname.startsWith("/news/") && breadcrumbs !== 1)
    fail("jsonld-breadcrumb-missing", pathname);

  // Images without alt.
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const noAlt = imgs.filter((tag) => !/\balt=/.test(tag));
  if (noAlt.length)
    warn("img-alt-missing", `${pathname}: ${noAlt.length} <img> without alt`);

  pages.push({ pathname, title, desc, robots });
  return [...html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/gi)].map((m) => m[1]);
}

async function httpChecks(cols) {
  const pages = [];
  const links = new Set();
  const targets = new Set();

  // Audited URLs: redirect sources must 301 to the mapped target in one hop.
  for (const url of AUDITED) {
    const res = await get(`${BASE}${url}`);
    const to = REDIRECTS[url];
    if (to) {
      const loc = res.location ? new URL(res.location, BASE).pathname : null;
      if (res.status !== 301)
        fail("redirect-status", `${url} returned ${res.status}, expected 301`);
      else if (loc !== to)
        fail("redirect-target", `${url} -> ${loc}, expected ${to}`);
      else ok();
      targets.add(to);
      // Upper-case variant must also resolve in a single hop.
      const upper = await get(`${BASE}${url.toUpperCase()}`);
      const upLoc = upper.location
        ? new URL(upper.location, BASE).pathname
        : null;
      if (upper.status !== 301 || upLoc !== to)
        fail(
          "redirect-case-chain",
          `${url.toUpperCase()} -> ${upper.status} ${upLoc}`,
        );
      else ok();
    } else if (res.status !== 200) {
      fail("status", `${url} returned ${res.status}`);
    } else {
      ok();
      inspectPage(url, res.body, pages).forEach((l) => links.add(l));
    }
  }

  // Redirect destinations must be 200 (no chains, no 404s).
  for (const to of targets) {
    if (pages.some((p) => p.pathname === to)) continue;
    const res = await get(`${BASE}${to}`);
    if (res.status !== 200)
      fail("redirect-destination", `${to} returned ${res.status}`);
    else {
      ok();
      if (to !== "/news")
        inspectPage(to, res.body, pages).forEach((l) => links.add(l));
    }
  }

  // Every news article (catches regressions outside the audited set).
  for (const item of cols.news) {
    const url = `/news/${item.slug}`;
    if (pages.some((p) => p.pathname === url)) continue;
    const res = await get(`${BASE}${url}`);
    if (res.status !== 200) fail("status", `${url} returned ${res.status}`);
    else {
      ok();
      inspectPage(url, res.body, pages).forEach((l) => links.add(l));
    }
  }

  // Title / description uniqueness among indexable checked pages.
  const indexable = pages.filter((p) => !/noindex/i.test(p.robots));
  for (const field of ["title", "desc"]) {
    const seen = new Map();
    for (const p of indexable) {
      const v = p[field];
      if (!v) continue;
      if (seen.has(v))
        fail(`duplicate-${field}`, `${p.pathname} = ${seen.get(v)}: "${v}"`);
      else ok();
      seen.set(v, p.pathname);
    }
  }

  // Internal links found on those pages.
  const linkList = [...links]
    .filter((l) => !l.startsWith("/_next"))
    .slice(0, MAX_LINKS);
  for (const link of linkList) {
    if (REDIRECTS[link.toLowerCase().replace(/\/$/, "")]) {
      fail("internal-link-to-redirect", link);
      continue;
    }
    const res = await get(`${BASE}${link}`);
    if (res.status === 200) ok();
    else if (res.status >= 300 && res.status < 400)
      warn("internal-link-redirects", `${link} -> ${res.location}`);
    else fail("internal-link-broken", `${link} returned ${res.status}`);
  }
  if (links.size > MAX_LINKS)
    warn("internal-links-capped", `${links.size} found, checked ${MAX_LINKS}`);

  // robots.txt
  const robots = await get(`${BASE}/robots.txt`);
  if (robots.status !== 200) fail("robots-status", String(robots.status));
  else {
    if (
      !/Sitemap:\s*https:\/\/clickmastersblockchaintechnologies\.com\/sitemap\.xml/i.test(
        robots.body,
      )
    )
      fail("robots-sitemap", "Sitemap line missing or wrong domain");
    if (/^\s*Disallow:\s*\/\s*$/im.test(robots.body))
      fail("robots-blocks-all", "Disallow: /");
    if (/Disallow:\s*\/_next/i.test(robots.body))
      fail("robots-blocks-assets", "/_next blocked");
    ok();
  }

  // Sitemaps (read via the server so we test what is actually served).
  const index = await get(`${BASE}/sitemap.xml`);
  if (index.status !== 200 || !/<sitemapindex/.test(index.body)) {
    fail("sitemap-index", `status ${index.status}`);
    return;
  }
  ok();
  const childUrls = [...index.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (m) => m[1],
  );
  const allLocs = new Map();
  for (const child of childUrls) {
    if (!child.startsWith(`${PROD}/`)) fail("sitemap-domain", child);
    const res = await get(`${BASE}${new URL(child).pathname}`);
    if (res.status !== 200 || !/<urlset/.test(res.body)) {
      fail("sitemap-child", `${child} status ${res.status}`);
      continue;
    }
    for (const [, loc] of res.body.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      if (!loc.startsWith(PROD)) fail("sitemap-loc-domain", loc);
      const p = new URL(loc).pathname.replace(/\/$/, "") || "/";
      if (allLocs.has(p))
        fail("sitemap-duplicate", `${p} in ${child} and ${allLocs.get(p)}`);
      allLocs.set(p, child);
      if (REDIRECTS[p]) fail("sitemap-has-redirect", p);
    }
    for (const [, lastmod] of res.body.matchAll(
      /<lastmod>([^<]+)<\/lastmod>/g,
    )) {
      if (lastmod > TODAY)
        fail("sitemap-lastmod-future", `${child}: ${lastmod}`);
    }
    ok();
  }
  // Every news/template/resource sitemap URL must be 200 and indexable.
  for (const [p] of allLocs) {
    if (!/^\/(news|templates|resources)\//.test(p)) continue;
    const res = await get(`${BASE}${p}`);
    if (res.status !== 200)
      fail("sitemap-url-status", `${p} returned ${res.status}`);
    else if (/<meta name="robots" content="[^"]*noindex/i.test(res.body))
      fail("sitemap-url-noindex", p);
    else ok();
  }
  for (const item of cols.news.filter((n) => n.noIndex)) {
    if (allLocs.has(`/news/${item.slug}`))
      fail("sitemap-has-noindex", `/news/${item.slug}`);
  }
}

/* ------------------------------------------------------------------ */
/* December 2026 fix checks (284 audit entries)                        */
/* ------------------------------------------------------------------ */

const AUDIT_CSV = "docs/seo-fix-2026-12/audit-entries.csv";
// Year kept on purpose: dated news, annual snapshots and editions.
const HISTORICAL_YEAR_OK = new Set([
  "/news/web3-social-2025",
  "/news/ethereum-roadmap-2025",
  "/news/ethereum-l2-defi-volume",
  "/news/defi-insurance-2025",
  "/news/cftc-crypto-derivatives-2025",
  "/news/cross-chain-2025",
  "/news/crypto-mergers-acquisitions-2025",
  "/news/ethereum-staking-yields-2025",
  "/news/cftc-digital-asset-rules-2025",
  "/news/sec-enforcement-2025",
  "/listicles/blockchain-news-government-2025",
]);

function readAuditEntries() {
  const file = path.join(ROOT, AUDIT_CSV);
  if (!fs.existsSync(file)) return [];
  return fs
    .readFileSync(file, "utf8")
    .split(/\r?\n/)
    .slice(1)
    .map((line) => line.match(/^([a-z_0-9]+),https?:\/\/[^/,]+(\/[^,]*)?,/))
    .filter(Boolean)
    .map((m) => ({ issue: m[1], path: m[2] || "/" }));
}

function fix2026StaticChecks() {
  const src = fs.readFileSync(
    path.join(ROOT, "config/description-overrides.ts"),
    "utf8",
  );
  const pairs = [...src.matchAll(/"(\/[^"]*)":\s*"([^"]*)"/g)];
  const seen = new Map();
  for (const [, key, value] of pairs) {
    if (REDIRECTS[key]) fail("override-for-redirect", key);
    if (value.length > 155)
      fail("override-too-long", `${key} (${value.length})`);
    else if (/…|\.\.\.\s*$/.test(value)) fail("override-ellipsis", key);
    else if (seen.has(value))
      fail("override-duplicate", `${key} = ${seen.get(value)}`);
    else ok();
    seen.set(value, key);
  }
  const clusters = fs.readFileSync(
    path.join(ROOT, "config/topic-clusters.ts"),
    "utf8",
  );
  for (const [, href] of clusters.matchAll(/href: "([^"]+)"/g)) {
    if (REDIRECTS[href]) fail("cluster-links-redirect", href);
    else ok();
  }
}

async function fix2026HttpChecks() {
  const entries = readAuditEntries();
  const paths = [...new Set(entries.map((e) => e.path))];
  const yearFlagged = new Set(
    entries.filter((e) => e.issue === "year_in_title_or_h1").map((e) => e.path),
  );
  const titles = new Map();
  const descs = new Map();
  for (const p of paths) {
    const res = await get(`${BASE}${p}`);
    const key = p.toLowerCase().replace(/\/$/, "");
    // /service/* moved to /services/* (Dec 2026); middleware.ts issues that 301.
    const to =
      REDIRECTS[key] ||
      (key.startsWith("/service/") ? key.replace("/service/", "/services/") : null);
    if (to) {
      const loc = res.location ? new URL(res.location, BASE).pathname : null;
      if (res.status !== 301 || loc !== to)
        fail("audit-redirect", `${p} -> ${res.status} ${loc}, expected ${to}`);
      else ok();
      continue;
    }
    if (res.status !== 200) {
      fail("audit-status", `${p} returned ${res.status}`);
      continue;
    }
    const html = res.body;
    const title = decode(pick(html, /<title[^>]*>([^<]*)<\/title>/i));
    const desc = decode(
      pick(html, /<meta name="description" content="([^"]*)"/i),
    );
    const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
      decode(m[1].replace(/<[^>]+>/g, "")),
    );
    if (!desc) fail("audit-desc-missing", p);
    else if (/…|\.\.\.$/.test(desc))
      fail("audit-desc-ellipsis", `${p}: ${desc}`);
    else if (desc.length > 155)
      fail("audit-desc-length", `${p} (${desc.length})`);
    else ok();
    if (desc && descs.has(desc))
      fail("audit-desc-duplicate", `${p} = ${descs.get(desc)}`);
    if (title && titles.has(title))
      fail("audit-title-duplicate", `${p} = ${titles.get(title)}`);
    descs.set(desc, p);
    titles.set(title, p);
    if (h1s.length !== 1) fail("audit-h1-count", `${p} has ${h1s.length}`);
    else ok();
    if (yearFlagged.has(p) && !HISTORICAL_YEAR_OK.has(p)) {
      if (/\b202[0-9]\b/.test(title) || /\b202[0-9]\b/.test(h1s[0] || ""))
        fail("audit-year-in-title", `${p}: ${title} / ${h1s[0]}`);
      else ok();
    }
  }
  const clusters = fs.readFileSync(
    path.join(ROOT, "config/topic-clusters.ts"),
    "utf8",
  );
  for (const [, href] of clusters.matchAll(/href: "([^"]+)"/g)) {
    const res = await get(`${BASE}${href}`);
    if (res.status !== 200)
      fail("cluster-link-status", `${href} ${res.status}`);
    else ok();
  }
  for (const [from, to] of Object.entries(REDIRECTS)) {
    const res = await get(`${BASE}${to}`);
    if (res.status !== 200)
      fail("redirect-target-status", `${from} -> ${to} (${res.status})`);
    else ok();
  }
}

(async () => {
  const cols = await loadCollections();
  staticChecks(cols);
  listingCategoryChecks(cols);
  fix2026StaticChecks();
  if (BASE) {
    await httpChecks(cols);
    await fix2026HttpChecks();
  } else if (!args.includes("--static"))
    console.log("(no --base given: static checks only)");

  for (const w of warnings) console.log(`WARN  ${w}`);
  for (const f of failures) console.log(`FAIL  ${f}`);
  console.log(
    `\n${passed} checks passed, ${failures.length} failed, ${warnings.length} warnings${BASE ? ` (base ${BASE})` : " (static)"}`,
  );
  process.exit(failures.length ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
