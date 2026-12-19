#!/usr/bin/env node
// scripts/content-images/avif-backfill.mjs
// Create AVIF copies (see avif.mjs) for every existing content diagram: each
// public/images/**/<base>.webp that has a <base>-1920.webp sibling. Idempotent:
// files already newer than their master are skipped. Pass --force to redo all.
//
//   node scripts/content-images/avif-backfill.mjs [--force] [--concurrency 4]
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { writeAvifVariants, writeWebpFallback } from "./avif.mjs";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
);
const imagesDir = path.join(root, "public", "images");
const args = process.argv.slice(2);
const force = args.includes("--force");
const ci = args.indexOf("--concurrency");
const concurrency = Math.max(1, Number(ci >= 0 ? args[ci + 1] : 4) || 4);

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const files = await walk(imagesDir);
const set = new Set(files);
const masters = files.filter(
  (f) =>
    f.endsWith(".webp") &&
    // Only the generated widths are variants: masters can end in a year
    // ("...-rules-2026.webp"), which the old /-\d+\.webp$/ test skipped.
    !/-(1280|1920)\.webp$/.test(f) &&
    set.has(f.replace(/\.webp$/, "-1920.webp")),
);

let i = 0,
  written = 0,
  webpWritten = 0;
await Promise.all(
  Array.from({ length: concurrency }, async () => {
    while (i < masters.length) {
      const m = masters[i++];
      const n = await writeAvifVariants(m, { force });
      written += n;
      webpWritten += await writeWebpFallback(m, { force });
    }
  }),
);
console.log(
  `${masters.length} diagrams checked, ${written} AVIF and ${webpWritten} WebP fallback files written`,
);
