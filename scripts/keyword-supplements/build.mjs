// Builds the Search Console keyword supplements.
// Usage: node scripts/keyword-supplements/build.mjs
// Source: content/gsc-keywords/*.md — one file per URL:
//
//   ---
//   path: /comparison/hardhat-vs-foundry
//   keywords: hardhat vs foundry | foundry vs hardhat
//   ---
//   ## Section heading
//   body…
//   ## FAQ
//   ### Question?
//   answer…
//
// Output: data/keyword-supplements.json, keyed by path. Each entry holds extra
// H2 sections (rendered by components/keyword-supplement) and extra FAQs that
// the route merges into its FAQ list and FAQPage schema.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseBlocks, inline, plain, slugify } from "../content-pages/build.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const srcDir = path.join(root, "content", "gsc-keywords");
const out = path.join(root, "data", "keyword-supplements.json");

const textOf = (blocks) =>
  blocks
    .map((b) => {
      if (b.t === "p" || b.t === "h") return plain(b.c);
      if (b.t === "ul" || b.t === "ol") return b.items.map((it) => plain(it.c)).join(" ");
      if (b.t === "table") return b.rows.map((r) => r.map(plain).join(" ")).join(" ");
      return "";
    })
    .filter(Boolean)
    .join(" ");

const result = {};
let ok = true;
for (const file of fs.readdirSync(srcDir).filter((f) => f.endsWith(".md")).sort()) {
  const raw = fs.readFileSync(path.join(srcDir, file), "utf8").replace(/\r\n/g, "\n");
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) {
    console.error(`${file}: missing front matter`);
    ok = false;
    continue;
  }
  const meta = Object.fromEntries(
    fm[1].split("\n").map((l) => {
      const i = l.indexOf(":");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    }),
  );
  const body = raw.slice(fm[0].length);

  // Split on H2s.
  const parts = body.split(/^## /m).slice(1);
  const sections = [];
  let faqs = [];
  for (const part of parts) {
    const nl = part.indexOf("\n");
    const title = part.slice(0, nl === -1 ? undefined : nl).trim();
    const rest = nl === -1 ? "" : part.slice(nl + 1);
    if (/^(FAQ|FAQs|Frequently asked questions)$/i.test(title)) {
      faqs = rest
        .split(/^### /m)
        .slice(1)
        .map((q) => {
          const i = q.indexOf("\n");
          const a = parseBlocks(q.slice(i + 1).trim());
          return { q: q.slice(0, i).trim(), a, text: textOf(a) };
        });
      continue;
    }
    const c = inline(title);
    sections.push({ id: slugify(plain(c)), title: c, blocks: parseBlocks(rest.trim()) });
  }

  if (!meta.path) {
    console.error(`${file}: missing path`);
    ok = false;
    continue;
  }
  if (result[meta.path]) {
    console.error(`${file}: duplicate path ${meta.path}`);
    ok = false;
  }
  result[meta.path] = {
    keywords: (meta.keywords || "").split("|").map((k) => k.trim()).filter(Boolean),
    label: meta.label || "In depth",
    sections,
    faqs,
  };
  const words = (textOf(sections.flatMap((s) => s.blocks)) + " " + faqs.map((f) => f.q + " " + f.text).join(" "))
    .split(/\s+/).length;
  console.log(`${meta.path}: ${sections.length} sections, ${faqs.length} FAQs, ~${words} words`);
}

fs.writeFileSync(out, JSON.stringify(result));
if (!ok) process.exit(1);
