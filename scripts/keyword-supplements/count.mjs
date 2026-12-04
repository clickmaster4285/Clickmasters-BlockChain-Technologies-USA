// Counts exact keyword mentions in the rendered page text (dev server).
// Usage: node scripts/keyword-supplements/count.mjs [path-substring ...]
// Reads keywords from data/keyword-supplements.json. Counts are case-insensitive
// and ignore punctuation differences ("solana vs. ethereum" == "solana vs ethereum").
import fs from "node:fs";

const BASE = process.env.BASE || "http://localhost:3000";
const map = JSON.parse(fs.readFileSync("data/keyword-supplements.json", "utf8"));
// Git Bash rewrites "/templates" to "C:/Program Files/Git/templates"; undo that.
const only = process.argv
  .slice(2)
  .map((a) => a.replace(/\\/g, "/").replace(/^[A-Za-z]:\/.*?\/Git(?=\/)/i, ""));
// Keep the event loop alive while a slow dev-server request is pending
// (otherwise Node can exit silently mid-fetch).
const keepAlive = setInterval(() => {}, 1000);

const norm = (s) =>
  ` ${s
    .toLowerCase()
    .replace(/&quot;|&#34;/g, " ")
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
    } catch (e) {
      console.error(`  fetch failed (${attempt + 1}/3): ${e.message}`);
    }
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
    // Step past each match by the keyword only (not its trailing space), so a
    // heading immediately followed by the same phrase counts twice.
    const needle = norm(k);
    let n = 0;
    for (let i = text.indexOf(needle); i !== -1; i = text.indexOf(needle, i + needle.length - 1)) n++;
    console.log(`  ${String(n).padStart(3)}  ${k}`);
  }
}
clearInterval(keepAlive);
