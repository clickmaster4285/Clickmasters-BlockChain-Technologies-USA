/**
 * Whole-site SEO audit against a running build (`next start`).
 *
 *   node scripts/seo-site-audit.cjs --base http://localhost:3100 [--out audit.json] [--concurrency 6]
 *
 * Reads every URL from /sitemap.xml (index + section sitemaps), renders each
 * page and scores it out of 100 on: status, title, meta description, one H1,
 * self canonical, indexable, valid JSON-LD, Open Graph, image alt text, body
 * length, H2 structure, and site-wide title/description uniqueness. Then checks
 * every internal link found on those pages (status + redirect).
 *
 * Prints a summary (average score, issue counts, worst pages) and writes the
 * full per-page result to --out when given.
 */
const fs = require("fs");

const args = process.argv.slice(2);
const opt = (n, d) => {
  const i = args.indexOf(n);
  return i >= 0 ? args[i + 1] : d;
};
const BASE = opt("--base", "http://localhost:3100").replace(/\/$/, "");
const OUT = opt("--out", null);
const CONC = Number(opt("--concurrency", 6));
const PROD = "https://clickmastersblockchaintechnologies.com";

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const strip = (h) => decode(h.replace(/<[^>]+>/g, " "));
const meta = (html, attr, name) => {
  const re = new RegExp(
    `<meta[^>]*${attr}="${name}"[^>]*>`,
    "i",
  );
  const tag = html.match(re);
  if (!tag) return null;
  const c = tag[0].match(/content="([^"]*)"/i);
  return c ? decode(c[1]) : "";
};

async function get(path, redirect = "manual") {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(BASE + path, {
        redirect,
        signal: AbortSignal.timeout(60000),
      });
      const body = redirect === "manual" && res.status >= 300 && res.status < 400 ? "" : await res.text();
      return { status: res.status, location: res.headers.get("location"), body };
    } catch (e) {
      if (attempt === 2) return { status: 0, error: String(e), body: "" };
    }
  }
}

async function pool(items, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: CONC }, async () => {
      while (i < items.length) {
        const k = i++;
        out[k] = await fn(items[k], k);
      }
    }),
  );
  return out;
}

const toPath = (u) => u.replace(PROD, "").replace(/^https?:\/\/[^/]+/, "") || "/";

async function sitemapPaths() {
  const idx = await get("/sitemap.xml");
  const locs = [...idx.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const paths = new Set();
  for (const loc of locs) {
    const sm = await get(toPath(loc));
    for (const m of sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)) paths.add(toPath(m[1]));
  }
  return [...paths];
}

function analyse(path, res) {
  const html = res.body;
  const issues = [];
  let score = 0;
  const add = (pts, okCond, issue) => {
    if (okCond) score += pts;
    else issues.push(issue);
  };
  if (res.status !== 200) {
    return { path, status: res.status, location: res.location, score: 0, issues: [`status ${res.status}${res.location ? " -> " + res.location : ""}`] };
  }
  const titleM = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleM ? decode(titleM[1]) : "";
  const desc = meta(html, "name", "description");
  const robots = meta(html, "name", "robots") || "";
  const canonM = html.match(/<link[^>]*rel="canonical"[^>]*>/i);
  const canonical = canonM ? (canonM[0].match(/href="([^"]*)"/i) || [])[1] : null;
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => strip(m[1]));
  const h2n = (html.match(/<h2[\s>]/gi) || []).length;
  const ogTitle = meta(html, "property", "og:title");
  const ogImage = meta(html, "property", "og:image");
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const noAlt = imgs.filter((t) => !/\balt="/i.test(t)).length;
  const ld = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  let ldBad = 0;
  const ldTypes = [];
  for (const m of ld) {
    try {
      const j = JSON.parse(m[1]);
      const walk = (o) => {
        if (Array.isArray(o)) o.forEach(walk);
        else if (o && typeof o === "object") {
          if (o["@type"]) ldTypes.push([].concat(o["@type"]).join("/"));
          if (o["@graph"]) walk(o["@graph"]);
        }
      };
      walk(j);
    } catch {
      ldBad++;
    }
  }
  // Streaming can emit a loading-skeleton <main> first; measure the one that holds the H1.
  const mains = [...html.matchAll(/<main[\s\S]*?<\/main>/gi)].map((m) => m[0]);
  const hiddenStream = /<div hidden id="S:\d+"/.test(html);
  const main = (mains.find((m) => /<h1[\s>]/i.test(m)) || mains.sort((a, b) => b.length - a.length)[0] || html)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ");
  const words = strip(main).split(" ").filter(Boolean).length;
  const links = [
    ...new Set(
      [...html.matchAll(/<a\b[^>]*href="([^"#?]*)[^"]*"/gi)]
        .map((m) => m[1])
        .filter((h) => h.startsWith("/") && !h.startsWith("//"))
        .map((h) => h.replace(/\/$/, "") || "/"),
    ),
  ];

  add(10, !!title, "missing <title>");
  add(10, title.length >= 25 && title.length <= 65, `title length ${title.length}`);
  add(10, !!desc, "missing meta description");
  add(5, desc && desc.length >= 70 && desc.length <= 160, `description length ${desc ? desc.length : 0}`);
  add(10, h1s.length === 1, `H1 count ${h1s.length}`);
  const selfCanon = PROD + (path === "/" ? "" : path);
  add(10, canonical === selfCanon || canonical === selfCanon + "/", `canonical ${canonical || "missing"}`);
  add(0, !/noindex/i.test(robots), "noindex but in sitemap");
  if (/noindex/i.test(robots)) score = Math.max(0, score - 20);
  add(10, ld.length > 0 && ldBad === 0, ld.length ? `${ldBad} invalid JSON-LD block(s)` : "no JSON-LD");
  add(5, !!ogTitle && !!ogImage, `Open Graph ${!ogTitle ? "title " : ""}${!ogImage ? "image" : ""}missing`);
  add(5, noAlt === 0, `${noAlt} <img> without alt`);
  add(10, words >= 300, `thin content (${words} words)`);
  add(5, h2n >= 2, `${h2n} H2s`);
  if (mains.length > 1) issues.push(`${mains.length} <main> elements`);
  if (hiddenStream) issues.push("content streamed into hidden div (loading.tsx skeleton shown first)");
  return { path, status: 200, title, desc, canonical, h1: h1s[0] || "", h1n: h1s.length, h2n, words, ldTypes, noAlt, score, issues, links };
}

(async () => {
  const t0 = Date.now();
  const paths = await sitemapPaths();
  console.log(`sitemap URLs: ${paths.length}`);
  const pages = await pool(paths, async (p, k) => {
    const r = analyse(p, await get(p));
    if (k % 100 === 0) console.log(`  ${k}/${paths.length}`);
    return r;
  });

  // site-wide uniqueness (10 pts: 5 title, 5 description)
  const byTitle = new Map();
  const byDesc = new Map();
  for (const p of pages) {
    if (p.status !== 200) continue;
    byTitle.set(p.title, [...(byTitle.get(p.title) || []), p.path]);
    if (p.desc) byDesc.set(p.desc, [...(byDesc.get(p.desc) || []), p.path]);
  }
  for (const p of pages) {
    if (p.status !== 200) continue;
    const dt = byTitle.get(p.title).length > 1;
    const dd = p.desc && byDesc.get(p.desc).length > 1;
    if (!dt) p.score += 5; else p.issues.push(`duplicate title (${byTitle.get(p.title).length} pages)`);
    if (p.desc && !dd) p.score += 5; else if (dd) p.issues.push(`duplicate description (${byDesc.get(p.desc).length} pages)`);
  }

  // internal links
  const linkSet = new Map();
  for (const p of pages) for (const l of p.links || []) linkSet.set(l, [...(linkSet.get(l) || []), p.path].slice(0, 5));
  const sitemapSet = new Set(paths.map((p) => p.replace(/\/$/, "") || "/"));
  const toCheck = [...linkSet.keys()].filter((l) => !sitemapSet.has(l) && !/\.(webp|png|jpg|svg|pdf|xml|txt|avif)$/i.test(l));
  console.log(`internal links: ${linkSet.size} unique, ${toCheck.length} not in sitemap → checking`);
  const linkRes = await pool(toCheck, async (l) => {
    const r = await get(l);
    return { link: l, status: r.status, location: r.location, from: linkSet.get(l) };
  });
  const brokenLinks = linkRes.filter((r) => r.status >= 400 || r.status === 0);
  const redirectedLinks = linkRes.filter((r) => r.status >= 300 && r.status < 400);
  const okOutside = linkRes.filter((r) => r.status === 200);

  const ok = pages.filter((p) => p.status === 200);
  const avg = ok.reduce((s, p) => s + p.score, 0) / (ok.length || 1);
  const issueCounts = {};
  for (const p of pages)
    for (const i of p.issues) {
      const k = i.replace(/\d+/g, "N").replace(/\(.*\)/, "").trim();
      issueCounts[k] = (issueCounts[k] || 0) + 1;
    }
  const summary = {
    base: BASE,
    seconds: Math.round((Date.now() - t0) / 1000),
    sitemapUrls: paths.length,
    non200: pages.filter((p) => p.status !== 200).map((p) => `${p.path} ${p.status} ${p.location || ""}`),
    averageScore: Math.round(avg * 10) / 10,
    pagesAt100: ok.filter((p) => p.score >= 100).length,
    pagesBelow80: ok.filter((p) => p.score < 80).length,
    issueCounts: Object.fromEntries(Object.entries(issueCounts).sort((a, b) => b[1] - a[1])),
    brokenLinks: brokenLinks.length,
    redirectedLinks: redirectedLinks.length,
    linkedButNotInSitemap: okOutside.length,
  };
  console.log(JSON.stringify(summary, null, 2));
  console.log("worst pages:");
  for (const p of [...ok].sort((a, b) => a.score - b.score).slice(0, 25)) console.log(`  ${p.score}  ${p.path}  — ${p.issues.join("; ")}`);
  if (OUT)
    fs.writeFileSync(
      OUT,
      JSON.stringify({ summary, pages: pages.map(({ links, ...r }) => r), brokenLinks, redirectedLinks, okOutside }, null, 1),
    );
})();
