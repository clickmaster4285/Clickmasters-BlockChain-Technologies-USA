/**
 * Renders a list of paths from a running build and records what search
 * engines actually see: status, <title>, <h1>, meta description, canonical,
 * robots. Used to verify the December 2026 SEO fixes on rendered HTML.
 *
 *   node scripts/seo-crawl.cjs --base http://localhost:3100 \
 *     --urls docs/seo-fix-2026-12/audit-entries.csv --out crawl.json
 *
 * --urls accepts the audit CSV (url column) or a JSON array of paths.
 */
const fs = require("fs");

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const BASE = opt("--base", "http://localhost:3000").replace(/\/$/, "");
const SRC = opt("--urls", "docs/seo-fix-2026-12/audit-entries.csv");
const OUT = opt("--out", null);

function readPaths(file) {
  const text = fs.readFileSync(file, "utf8");
  if (file.endsWith(".json")) return JSON.parse(text);
  return [
    ...new Set(
      text
        .split(/\r?\n/)
        .map((line) => line.match(/https?:\/\/[^/,]+(\/[^,]*)?,/))
        .filter(Boolean)
        .map((m) => m[1] || "/"),
    ),
  ];
}

const decode = (s) =>
  String(s ?? "")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
const pick = (html, re) => {
  const m = html.match(re);
  return m ? decode(m[1]) : null;
};

async function inspect(path) {
  const res = await fetch(`${BASE}${path}`, {
    redirect: "manual",
    signal: AbortSignal.timeout(60000),
  });
  const row = { path, status: res.status };
  if (res.status >= 300 && res.status < 400) {
    row.location = new URL(res.headers.get("location"), BASE).pathname;
    return row;
  }
  const html = await res.text();
  row.title = pick(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  row.description = pick(html, /<meta name="description" content="([^"]*)"/i);
  row.canonical = pick(html, /<link rel="canonical" href="([^"]*)"/i);
  row.robots = pick(html, /<meta name="robots" content="([^"]*)"/i);
  row.h1 = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
    decode(m[1]),
  );
  return row;
}

(async () => {
  const paths = readPaths(SRC);
  const rows = [];
  for (const path of paths) {
    try {
      rows.push(await inspect(path));
    } catch (e) {
      rows.push({ path, error: e.message });
    }
  }
  const json = JSON.stringify(rows, null, 2);
  if (OUT) fs.writeFileSync(OUT, json);
  else console.log(json);
  console.error(`${rows.length} paths crawled from ${BASE}`);
})();
