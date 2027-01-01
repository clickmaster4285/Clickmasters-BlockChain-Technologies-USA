// Careful service-page SEO audit.
// node svc-deep-audit.cjs <svc-urls.txt> <all-urls.txt> <repoRoot> <out.json> [base]
const fs = require("fs");
const path = require("path");
const [, , SVC, ALL, ROOT, OUT, BASE_ARG] = process.argv;
const PROD = "https://clickmastersblockchaintechnologies.com";
const BASE = (BASE_ARG || PROD).replace(/\/$/, "");
const CONC = 4;
const UA =
  "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, " ").replace(/<!-- -->/g, "").replace(/\s+/g, " ").trim();
const strip = (h) => decode(h.replace(/<!--.*?-->/gs, "").replace(/<[^>]+>/g, " "));
const metaTag = (html, attr, name) => {
  const t = html.match(new RegExp(`<meta[^>]*${attr}="${name}"[^>]*>`, "i"));
  if (!t) return null;
  const c = t[0].match(/content="([^"]*)"/i);
  return c ? decode(c[1]) : "";
};
const STOP = new Set(["and", "for", "the", "of", "in", "a", "to", "with", "on", "vs", "&"]);
const tokens = (s) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter((t) => t && !STOP.has(t));
function kwMatch(text, kw) {
  const t = (text || "").toLowerCase();
  if (!kw) return 0;
  if (t.includes(kw.toLowerCase())) return 2;
  const tt = new Set(tokens(t).map((w) => w.replace(/s$/, "")));
  return tokens(kw).every((w) => tt.has(w.replace(/s$/, ""))) ? 1 : 0;
}
// Rough Google SERP title width (Arial 20px).
function pixelWidth(s) {
  let w = 0;
  for (const ch of s) {
    if ("ijlI|.,:;'!".includes(ch)) w += 5;
    else if ("ftr()[]- ".includes(ch)) w += 6.5;
    else if ("mwMW".includes(ch)) w += 16;
    else if (/[A-Z]/.test(ch)) w += 13;
    else if (/[0-9]/.test(ch)) w += 11;
    else w += 10;
  }
  return Math.round(w);
}

function primaryKeyword(slug) {
  const dir = path.join(ROOT, "content", `${slug}-seo`);
  if (fs.existsSync(dir)) {
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
    for (const f of files) {
      const lines = fs.readFileSync(path.join(dir, f), "utf8").split(/\r?\n/);
      const h = lines.findIndex((l) => /^#{2,4}\s*(\d+\.\s*)?Primary keyword\s*$/i.test(l));
      if (h < 0) continue;
      const body = lines.slice(h + 1).filter((l) => l.trim()).slice(0, 4);
      let kw = "";
      if (body[0] && body[0].startsWith("|")) {
        const row = body.find((l, i) => i >= 2 && l.startsWith("|"));
        if (row) kw = row.split("|")[1];
      } else if (body[0]) {
        const b = body[0].match(/\*\*([^*]+)\*\*/) || body[0].match(/[`"“]([^`"”]+)[`"”]/);
        if (b) kw = b[1];
      }
      kw = (kw || "").replace(/[*`"“”]/g, "").trim().replace(/[.,;:]+$/, "");
      if (kw.length > 3 && kw.length < 80) return { kw, source: "package" };
    }
    for (const f of files) {
      const txt = fs.readFileSync(path.join(dir, f), "utf8");
      const m =
        txt.match(/\*\*Primary keyword:?\*\*:?\s*[`"“]?([^`"”\n|]+?)[`"”]?\s*(?:\(|\n|$)/i) ||
        txt.match(/primary keyword is [`"“]([^`"”]+)[`"”]/i);
      if (m && m[1].trim().length > 3 && m[1].trim().length < 80)
        return { kw: m[1].trim().replace(/[.,;:]+$/, ""), source: "package" };
    }
  }
  const base = slug.replace(/^blockchain-development-company-(.+)-[a-z]{2}$/, "blockchain-development-company-$1").split("/").pop();
  return { kw: base.replace(/-/g, " "), source: "slug" };
}

async function get(url, { redirect = "manual", method = "GET", ua = UA, body = true } = {}) {
  for (let a = 0; a < 3; a++) {
    try {
      const t0 = Date.now();
      const res = await fetch(url, { redirect, method, headers: { "User-Agent": ua, Accept: "*/*" }, signal: AbortSignal.timeout(30000) });
      const ttfb = Date.now() - t0;
      const text = body && method === "GET" && !(res.status >= 300 && res.status < 400 && redirect === "manual") ? await res.text() : "";
      return { status: res.status, location: res.headers.get("location"), len: Number(res.headers.get("content-length") || 0), type: res.headers.get("content-type") || "", body: text, ms: ttfb };
    } catch (e) {
      if (a === 2) return { status: 0, body: "", ms: 0, error: String(e) };
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
}
async function pool(items, fn, conc = CONC) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: conc }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); }
  }));
  return out;
}
const toPath = (u) => (u.replace(/^https?:\/\/[^/]+/, "") || "/").replace(/\/$/, "") || "/";
const mainOf = (html) => (html.match(/<main[\s\S]*?<\/main>/i) || [html])[0].replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "");
const linksIn = (h) => [...h.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)].map((m) => ({ href: decode(m[1]), text: strip(m[2]), aria: (m[0].match(/aria-label="([^"]*)"/) || [])[1] }));
const GENERIC = /^(click here|here|learn more|read more|more|this page|this|link|details|view|see more|find out more|continue|go)$/i;

function analyse(p, r) {
  const html = r.body;
  const slug = p.replace(/^\/services\/?/, "") || "services";
  const { kw, source } = p === "/services" ? { kw: "blockchain development services", source: "map" } : primaryKeyword(slug);
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "");
  const desc = metaTag(html, "name", "description") || "";
  const robots = metaTag(html, "name", "robots") || "";
  const canon = ((html.match(/<link[^>]*rel="canonical"[^>]*>/i) || [""])[0].match(/href="([^"]*)"/) || [])[1] || "";
  const main = mainOf(html);
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => strip(m[1]));
  const heads = [...main.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({ lvl: +m[1], text: strip(m[2]) }));
  let skipped = 0;
  for (let i = 1; i < heads.length; i++) if (heads[i].lvl > heads[i - 1].lvl + 1) skipped++;
  const h2s = heads.filter((h) => h.lvl === 2).map((h) => h.text);
  const dupH2 = h2s.length - new Set(h2s.map((h) => h.toLowerCase())).size;
  const text = strip(main);
  const words = text.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w));
  const sentences = text.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => s.split(" ").length >= 6);
  const kwLower = kw.toLowerCase();
  const kwHits = kwLower ? (text.toLowerCase().match(new RegExp(kwLower.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length : 0;
  const density = words.length ? (kwHits * tokens(kw).length * 100) / words.length : 0;
  const links = linksIn(main);
  const internal = links.filter((l) => l.href.startsWith("/") || l.href.startsWith(PROD)).map((l) => ({ ...l, path: toPath(l.href.split("#")[0].split("?")[0].replace(PROD, "")) }))
    .filter((l) => l.path !== p && !/\.(pdf|png|jpe?g|webp|avif|svg)$/i.test(l.path));
  const internalUniq = [...new Set(internal.filter((l) => !l.path.startsWith("/contact")).map((l) => l.path))];
  const genericAnchors = internal.filter((l) => GENERIC.test(l.text) && !l.aria).length;
  const external = [...new Set(links.filter((l) => /^https?:\/\//.test(l.href) && !l.href.startsWith(PROD)).map((l) => l.href))];
  const imgs = [...main.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]).filter((t) => !/logo/i.test(t));
  const imgInfo = imgs.map((t) => ({
    src: decode((t.match(/\ssrc="([^"]+)"/) || [])[1] || ""),
    alt: decode((t.match(/\balt="([^"]*)"/) || [])[1] || ""),
    dims: /\bwidth="\d+"/.test(t) && /\bheight="\d+"/.test(t),
    lazy: /loading="lazy"/.test(t),
  }));
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  let ldInvalid = 0;
  const nodes = [];
  for (const m of ldBlocks) {
    try {
      const walk = (o) => { if (Array.isArray(o)) return o.forEach(walk); if (o && typeof o === "object") { if (o["@type"]) nodes.push(o); Object.values(o).forEach(walk); } };
      walk(JSON.parse(m[1]));
    } catch { ldInvalid++; }
  }
  const ofType = (t) => nodes.filter((n) => [].concat(n["@type"]).includes(t));
  const svc = ofType("Service")[0];
  const faq = ofType("FAQPage")[0];
  const bc = ofType("BreadcrumbList")[0];
  const faqQs = faq ? [].concat(faq.mainEntity || []).map((q) => q.name || "") : [];
  const visibleLower = strip(html).toLowerCase();
  const faqMismatch = faqQs.filter((q) => !visibleLower.includes(q.toLowerCase().slice(0, 60))).length;
  const bcItems = bc ? [].concat(bc.itemListElement || []) : [];
  const bcLast = bcItems.length ? bcItems[bcItems.length - 1] : null;
  const bcLastUrl = bcLast ? (typeof bcLast.item === "string" ? bcLast.item : bcLast.item?.["@id"] || "") : "";
  const dateMod = nodes.map((n) => n.dateModified).find(Boolean) || "";
  const visibleDate = /(updated|reviewed|last updated|published)\s*(on|:)?\s*(<[^>]+>\s*)*(\w+ \d{1,2}, \d{4}|\d{1,2} \w+ \d{4}|\d{4}-\d{2}-\d{2})/i.test(main);
  const author = nodes.some((n) => n.author || n.reviewedBy) || /\b(written|reviewed) by\b/i.test(text);
  const textRatio = html.length ? strip(html).length / html.length : 0;
  // A slug-derived keyword is only a guess: all words present counts as a match.
  const km = (t) => { const v = kwMatch(t, kw); return source === "package" || source === "map" ? v : v ? 2 : 0; };
  return {
    path: p, status: r.status, ms: r.ms, bytes: html.length, kw, kwSource: source, title, titlePx: pixelWidth(title), titleLen: title.length,
    kwTitle: km(title), kwTitlePos: kwLower ? title.toLowerCase().indexOf(kwLower) : -1,
    desc, descLen: desc.length, kwDesc: km(desc), robots, canon, h1s, kwH1: km(h1s[0]),
    h2: h2s.length, h3: heads.filter((h) => h.lvl === 3).length, skipped, dupH2, kwH2: h2s.some((h) => kwMatch(h, kw) > 0),
    words: words.length, sentences, intro: words.slice(0, 100).join(" "), kwIntro: kwMatch(words.slice(0, 100).join(" "), kw), density,
    lists: (main.match(/<(ul|ol)\b/gi) || []).length, tables: (main.match(/<table\b/gi) || []).length,
    internal: internalUniq, internalAll: internal.map((l) => l.path), genericAnchors, external, imgInfo,
    types: [...new Set(nodes.flatMap((n) => [].concat(n["@type"])))], ldInvalid,
    svcFields: svc ? ["name", "description", "provider", "areaServed", "serviceType"].filter((k) => svc[k]).length : 0,
    faqQs: faqQs.length, faqMismatch, bcOk: !!bc && bcLastUrl.replace(/\/$/, "") === PROD + p,
    dateMod, visibleDate, author,
    og: ["og:title", "og:description", "og:image", "og:url"].every((k) => metaTag(html, "property", k)) && !!metaTag(html, "name", "twitter:card"),
    hidden: (html.match(/opacity:0/g) || []).length, textRatio, lang: /<html[^>]*lang="en/i.test(html), viewport: /name="viewport"/.test(html),
  };
}

(async () => {
  const svcPaths = fs.readFileSync(SVC, "utf8").split(/\r?\n/).filter(Boolean).map(toPath);
  const allPaths = [...new Set(fs.readFileSync(ALL, "utf8").split(/\r?\n/).filter(Boolean).map(toPath))];
  console.error(`crawling ${allPaths.length} site pages for inlinks…`);
  const inlinks = {};
  const svcSet = new Set(svcPaths);
  const pages = {};
  await pool(allPaths, async (p) => {
    const r = await get(BASE + p);
    if (svcSet.has(p)) pages[p] = analyse(p, r);
    const main = mainOf(r.body || "");
    const targets = new Set(linksIn(main).map((l) => l.href).filter((h) => h.startsWith("/") || h.startsWith(PROD)).map((h) => toPath(h.split("#")[0].split("?")[0].replace(PROD, ""))));
    for (const t of targets) if (t !== p) (inlinks[t] = inlinks[t] || new Set()).add(p);
  });
  for (const p of svcPaths) if (!pages[p]) pages[p] = analyse(p, await get(BASE + p));
  const P = svcPaths.map((p) => pages[p]);
  console.error("checking internal links, external links and images…");
  const allInternal = [...new Set(P.flatMap((p) => p.internal))];
  const intStatus = {};
  await pool(allInternal, async (l) => { const r = await get(BASE + l, { body: false, method: "GET" }); intStatus[l] = r.status; });
  const allExternal = [...new Set(P.flatMap((p) => p.external))];
  const extStatus = {};
  await pool(allExternal, async (u) => {
    let r = await get(u, { redirect: "follow", method: "HEAD", ua: BROWSER_UA, body: false });
    if (r.status < 200 || r.status >= 300) r = await get(u, { redirect: "follow", ua: BROWSER_UA, body: false });
    extStatus[u] = r.status;
  }, 6);
  const allImgs = [...new Set(P.flatMap((p) => p.imgInfo.map((i) => i.src)).filter((s) => s && s.startsWith("/")))];
  const imgSize = {};
  await pool(allImgs, async (s) => { const r = await get(BASE + s, { method: "HEAD", body: false }); imgSize[s] = { status: r.status, len: r.len, type: r.type }; });

  // boilerplate sentences: on 10+ service pages
  const sentCount = {};
  for (const p of P) for (const s of new Set(p.sentences.map((s) => s.toLowerCase()))) sentCount[s] = (sentCount[s] || 0) + 1;
  const shingles = {};
  for (const p of P) {
    const uniq = p.sentences.filter((s) => (sentCount[s.toLowerCase()] || 0) < 10);
    p.boilerplateShare = p.sentences.length ? 1 - uniq.length / p.sentences.length : 0;
    p.uniqueWords = uniq.join(" ").split(/\s+/).filter(Boolean).length;
    const w = tokens(uniq.join(" "));
    const set = new Set();
    for (let i = 0; i + 5 <= w.length; i++) set.add(w.slice(i, i + 5).join(" "));
    shingles[p.path] = set;
  }
  for (const p of P) {
    let best = 0, who = "";
    const a = shingles[p.path];
    if (a.size < 50) { p.maxSim = 0; continue; }
    for (const q of P) {
      if (q === p) continue;
      const b = shingles[q.path];
      if (b.size < 50) continue;
      let inter = 0;
      const [s, l] = a.size < b.size ? [a, b] : [b, a];
      for (const x of s) if (l.has(x)) inter++;
      const j = inter / (a.size + b.size - inter);
      if (j > best) { best = j; who = q.path; }
    }
    p.maxSim = best; p.simWith = who;
  }
  const count = (key) => { const c = {}; P.forEach((p) => { const v = key(p); if (v) c[v] = (c[v] || 0) + 1; }); return c; };
  const titleC = count((p) => p.title.toLowerCase()), descC = count((p) => p.desc.toLowerCase()), h1C = count((p) => (p.h1s[0] || "").toLowerCase());
  const kwC = {};
  P.forEach((p) => (kwC[p.kw.toLowerCase()] = (kwC[p.kw.toLowerCase()] || []).concat(p.path)));

  for (const p of P) {
    const issues = [];
    let s = 0;
    const add = (pts, ok, msg) => { if (ok) s += pts; else if (msg) issues.push(msg); };
    const inl = inlinks[p.path] ? inlinks[p.path].size : 0;
    p.inlinks = inl;
    // 1 Indexability & discovery 10
    add(2, p.status === 200, `status ${p.status}`);
    add(2, !/noindex/i.test(p.robots), "noindex");
    add(2, p.canon.replace(/\/$/, "") === PROD + p.path, `canonical ${p.canon}`);
    s += inl >= 10 ? 4 : inl >= 5 ? 3 : inl >= 2 ? 2 : inl >= 1 ? 1 : 0;
    if (inl < 5) issues.push(`only ${inl} in-content inlinks site-wide`);
    // 2 Title 10
    add(2, p.titleLen >= 30 && p.titleLen <= 60, `title ${p.titleLen} chars`);
    add(2, p.titlePx <= 580, `title ~${p.titlePx}px (truncates >580)`);
    s += p.kwTitle === 2 ? 3 : p.kwTitle === 1 ? 1.5 : 0;
    if (p.kwTitle < 2) issues.push(p.kwTitle ? "title has keyword words but not the phrase" : "keyword missing from title");
    add(1, p.kwTitlePos >= 0 && p.kwTitlePos <= 15, p.kwTitle === 2 ? "keyword not at the start of title" : null);
    add(1, titleC[p.title.toLowerCase()] === 1, "duplicate title");
    add(1, /clickmasters/i.test(p.title), "no brand in title");
    // 3 Meta description 6
    add(2, p.descLen >= 120 && p.descLen <= 160, `description ${p.descLen} chars`);
    add(2, p.kwDesc > 0, "keyword missing from description");
    add(1, descC[p.desc.toLowerCase()] === 1, "duplicate description");
    add(1, p.desc.toLowerCase() !== p.title.toLowerCase().replace(/ \| clickmasters$/, ""), "description repeats title");
    // 4 Headings 10
    add(2, p.h1s.length === 1, `${p.h1s.length} H1s`);
    s += p.kwH1 === 2 ? 3 : p.kwH1 === 1 ? 1.5 : 0;
    if (p.kwH1 < 2) issues.push(p.kwH1 ? "H1 has keyword words but not the phrase" : "keyword missing from H1");
    add(1, h1C[(p.h1s[0] || "").toLowerCase()] === 1 && (p.h1s[0] || "").length <= 70, "H1 duplicate or >70 chars");
    add(2, p.h2 >= 6, `${p.h2} H2s`);
    add(1, p.kwH2, "keyword in no H2");
    add(1, p.skipped === 0, `${p.skipped} skipped heading levels`);
    add(0, p.dupH2 === 0, p.dupH2 ? `${p.dupH2} repeated H2s` : null);
    // 5 Content 20
    const uw = p.uniqueWords;
    s += uw >= 2500 ? 8 : uw >= 1500 ? 6 : uw >= 800 ? 3 : uw >= 400 ? 1 : 0;
    if (uw < 1500) issues.push(`${uw} unique words (${p.words} total)`);
    s += p.maxSim < 0.1 ? 4 : p.maxSim < 0.25 ? 2 : 0;
    if (p.maxSim >= 0.1) issues.push(`${Math.round(p.maxSim * 100)}% overlap with ${p.simWith}`);
    add(3, p.kwIntro > 0, "keyword not in first 100 words");
    add(2, p.density <= 3, `keyword density ${p.density.toFixed(1)}% (stuffing)`);
    s += 1; // low density is not penalised: long pages use the phrase naturally
    add(2, p.lists + p.tables >= 3, `${p.lists} lists, ${p.tables} tables`);
    // 6 Internal links 10
    s += p.internal.length >= 10 ? 4 : p.internal.length >= 6 ? 3 : p.internal.length >= 3 ? 1 : 0;
    if (p.internal.length < 10) issues.push(`${p.internal.length} unique in-body internal links`);
    const badInt = p.internal.filter((l) => intStatus[l] !== 200);
    add(3, badInt.length === 0, badInt.length ? `internal links not 200: ${badInt.map((l) => `${l} (${intStatus[l]})`).join(", ")}` : null);
    add(2, p.genericAnchors === 0, `${p.genericAnchors} generic anchors ("learn more" etc.)`);
    add(1, p.internal.some((l) => /^\/(cost|case-studies|comparison|blogs|process|calculators)\//.test(l)), "no links to cost, case study, comparison or blog pages");
    // 7 External sources 4
    add(2, p.external.length >= 2, `${p.external.length} external source links`);
    const deadExt = p.external.filter((u) => extStatus[u] === 404 || extStatus[u] === 410);
    add(2, p.external.length > 0 && deadExt.length === 0, deadExt.length ? `broken external: ${deadExt.map((u) => `${u} (${extStatus[u]})`).join(", ")}` : null);
    // 8 Structured data 10
    add(2, p.ldInvalid === 0, "invalid JSON-LD");
    add(3, p.svcFields >= 5, p.svcFields ? `Service schema has ${p.svcFields}/5 key fields` : "no Service schema");
    add(3, p.faqQs >= 3 && p.faqMismatch === 0, p.faqQs ? (p.faqMismatch ? `${p.faqMismatch} FAQ schema questions not visible on page` : `${p.faqQs} FAQ questions`) : "no FAQPage schema");
    add(2, p.bcOk, "BreadcrumbList missing or last item not this URL");
    // 9 Images 6
    add(2, p.imgInfo.length >= 2, `${p.imgInfo.length} content images`);
    add(1, p.imgInfo.length > 0 && p.imgInfo.every((i) => i.alt.length >= 10), p.imgInfo.length ? "image alt missing or <10 chars" : null);
    add(1, p.imgInfo.length > 0 && p.imgInfo.every((i) => i.dims), p.imgInfo.length ? "image without width/height" : null);
    const heavy = p.imgInfo.filter((i) => imgSize[i.src] && imgSize[i.src].len > 200 * 1024);
    const oldFmt = p.imgInfo.filter((i) => /\.(png|jpe?g)$/i.test(i.src));
    add(1, p.imgInfo.length > 0 && heavy.length === 0, heavy.length ? `${heavy.length} images >200 KB` : null);
    add(1, p.imgInfo.length > 0 && oldFmt.length === 0, oldFmt.length ? `${oldFmt.length} PNG/JPG images` : null);
    // 10 Trust & freshness 6
    add(2, p.visibleDate, "no visible updated/reviewed date");
    add(2, !!p.dateMod, "no dateModified in schema");
    add(2, p.author, "no author/reviewer attribution");
    // 11 Technical 8
    add(1, p.og, "incomplete Open Graph/Twitter tags");
    add(1, p.lang && p.viewport, "lang/viewport missing");
    add(2, p.bytes < 300 * 1024, `HTML ${Math.round(p.bytes / 1024)} KB`);
    add(1, p.textRatio >= 0.1, `text/HTML ratio ${(p.textRatio * 100).toFixed(1)}%`);
    add(1, p.ms < 800, `response ${p.ms} ms`);
    add(2, p.hidden === 0, `${p.hidden} content blocks hidden until JS`);
    if (kwC[p.kw.toLowerCase()].length > 1) issues.push(`keyword shared with ${kwC[p.kw.toLowerCase()].filter((x) => x !== p.path).join(", ")}`);
    p.score = Math.round(s);
    p.issues = issues;
    delete p.sentences;
  }
  fs.writeFileSync(OUT, JSON.stringify({ base: BASE, date: new Date().toISOString(), pages: P, extStatus, intStatus, imgSize }, null, 1));
  const avg = P.reduce((a, p) => a + p.score, 0) / P.length;
  console.log(`pages ${P.length} avg ${avg.toFixed(1)} min ${Math.min(...P.map((p) => p.score))} max ${Math.max(...P.map((p) => p.score))} ext ${allExternal.length} imgs ${allImgs.length}`);
})();
