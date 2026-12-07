#!/usr/bin/env node
// scripts/warm-cache.mjs
// Warm the Next.js page cache after a deploy or restart.
//
// Why: after `next start` (or a PM2 reload) each route's server bundle is
// loaded on its first request, and large data modules (data/listicles.js,
// data/industries.js, ...) make that first hit slow: 0.57 s locally for
// /listicles/top-smart-contract-auditors versus 8 ms once warm, and several
// seconds on the shared production server (Dec 2026 audit BCT-01 / PF-05).
// Requesting every sitemap URL once, gently, moves that cost off real
// visitors and crawlers.
//
// Usage:
//   node scripts/warm-cache.mjs                       # http://localhost:3000
//   node scripts/warm-cache.mjs http://localhost:3000 --concurrency 2
//
// Point it at the app server directly (not the public domain), so it does not
// count as external traffic. It only sends GET requests and changes nothing.
// URLs in the sitemap are rewritten onto the given base.

const args = process.argv.slice(2);
const base = (
  args.find((a) => /^https?:\/\//.test(a)) ?? "http://localhost:3000"
).replace(/\/+$/, "");
const ci = args.indexOf("--concurrency");
const concurrency = Math.max(
  1,
  Math.min(8, Number(ci >= 0 ? args[ci + 1] : 2) || 2),
);

async function text(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "clickmasters-cache-warmer" },
  });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.text();
}

const locs = (xml) =>
  [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
const onBase = (u) => {
  const { pathname, search } = new URL(u);
  return `${base}${pathname}${search}`;
};

async function collectUrls() {
  const index = await text(`${base}/sitemap.xml`);
  const entries = locs(index);
  if (!index.includes("<sitemapindex")) return entries.map(onBase);
  const out = [];
  for (const sm of entries)
    out.push(...locs(await text(onBase(sm))).map(onBase));
  return [...new Set(out)];
}

const urls = await collectUrls();
console.log(
  `Warming ${urls.length} URLs on ${base} (concurrency ${concurrency})`,
);

const results = [];
let next = 0;
async function worker() {
  while (next < urls.length) {
    const url = urls[next++];
    const t0 = performance.now();
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "clickmasters-cache-warmer" },
      });
      await res.arrayBuffer();
      results.push({ url, status: res.status, ms: performance.now() - t0 });
    } catch (error) {
      results.push({
        url,
        status: 0,
        ms: performance.now() - t0,
        error: String(error),
      });
    }
  }
}
await Promise.all(Array.from({ length: concurrency }, worker));

const failed = results.filter((r) => r.status !== 200);
const slow = [...results].sort((a, b) => b.ms - a.ms).slice(0, 10);
console.log(
  `Done: ${results.length - failed.length} OK, ${failed.length} not 200`,
);
console.log("Slowest first hits:");
for (const r of slow)
  console.log(`  ${r.ms.toFixed(0).padStart(6)} ms  ${r.status}  ${r.url}`);
for (const r of failed)
  console.log(`  FAILED ${r.status} ${r.url} ${r.error ?? ""}`);
process.exitCode = failed.length ? 1 : 0;
