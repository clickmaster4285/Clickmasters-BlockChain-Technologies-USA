// Counts exact keyword mentions in the rendered page text (dev server).
// Usage: node scripts/keyword-supplements/count.mjs [path-substring ...]
// Reads keywords from data/keyword-supplements.json. Counts are case-insensitive
// and ignore punctuation differences ("solana vs. ethereum" == "solana vs ethereum").
import fs from "node:fs";

const BASE = process.env.BASE || "http://localhost:3000";
const map = JSON.parse(fs.readFileSync("data/keyword-supplements.json", "utf8"));
const only = process.argv.slice(2);

const norm = (s) =>
  ` ${s
    .toLowerCase()
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;|’/g, "'")
    .replace(/[^a-z0-9&'-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;

for (const [path, data] of Object.entries(map)) {
  if (only.length && !only.some((o) => path.includes(o))) continue;
  let html = "";
  for (let attempt = 0; attempt < 3 && !html; attempt++) {
    try {
      const r = await fetch(BASE + path, { signal: AbortSignal.timeout(240000) });
      html = await r.text();
    } catch {}
  }
  const head = (html.match(/<title>([^<]*)/) || [])[1] || "";
  const body = html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ");
  const text = norm(body);
  const words = text.trim().split(" ").length;
  console.log(`\n${path}  (~${words} words)  title: ${head}`);
  for (const k of data.keywords) {
    const n = text.split(norm(k)).length - 1;
    console.log(`  ${String(n).padStart(3)}  ${k}`);
  }
}
