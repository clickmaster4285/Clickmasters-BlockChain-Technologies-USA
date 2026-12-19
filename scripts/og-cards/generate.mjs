// Page-specific social share cards (og:image / twitter:image), 1200x630 JPEG.
//
// Pages that have no image of their own fall back to one generic site image
// (/media/hero.webp etc.), so every share preview looked the same. This script
// gives each such page a branded title card built from its own visible H1.
//
// Usage (needs a local production server; it does not touch any URL):
//   node scripts/og-cards/generate.mjs --base http://localhost:3110
//
// Writes public/og/<path>.jpg and data/og-cards.generated.json
// ({ "/page/path": "/og/page-path.jpg" }). config/metadata.ts uses a card only
// when the page's own image is missing or generic. Rebuild after running.
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { C, FONT, esc, wrap } from "../content-images/lib.mjs";

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const OUT_DIR = path.join(ROOT, "public", "og");
const MANIFEST = path.join(ROOT, "data", "og-cards.generated.json");
const base = (
  process.argv[process.argv.indexOf("--base") + 1] || "http://localhost:3110"
).replace(/\/$/, "");

// Same list as GENERIC_SHARE_IMAGES in config/metadata.ts.
const GENERIC = [
  /\/media\/hero\.(webp|jpe?g|png)$/,
  /\/media\/cta-bg\./,
  /\/media\/services-bg\./,
];

const SECTION = {
  services: "Service",
  industries: "Industry",
  solution: "Solution",
  technologies: "Technology",
  hire: "Hire developers",
  comparison: "Comparison",
  glossary: "Glossary",
  howto: "How-to guide",
  listicles: "Guide",
  news: "News",
  resources: "Resource",
  templates: "Template",
  tools: "Tool",
  calculators: "Calculator",
  cost: "Cost guide",
  locations: "Location",
  partners: "Partner",
  process: "Process",
  faqs: "FAQ",
  "case-studies": "Illustrative case study",
  blogs: "Blog",
  about: "About",
  contact: "Contact",
  insights: "Insights",
};

const decode = (s) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const fileFor = (p) =>
  (p === "/"
    ? "home"
    : p
        .replace(/^\/|\/$/g, "")
        .replace(/[^a-z0-9]+/gi, "-")
        .toLowerCase()) + ".jpg";

function card(title, kicker) {
  let size = 64,
    lines = wrap(title, 930, size);
  while (lines.length > 3 && size > 44) {
    size -= 4;
    lines = wrap(title, 930, size);
  }
  if (lines.length > 4)
    lines = [...lines.slice(0, 3), lines[3].replace(/\s*\S*$/, "") + "…"];
  const lh = Math.round(size * 1.18);
  const top = 250 - ((lines.length - 1) * lh) / 2 + size / 2;
  const tspans = lines
    .map((l, i) => `<tspan x="80" y="${top + i * lh}">${esc(l)}</tspan>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.bg2}"/><stop offset="1" stop-color="${C.bg1}"/></linearGradient>
<radialGradient id="r" cx="0.85" cy="0.1" r="0.7"><stop offset="0" stop-color="${C.amber}" stop-opacity="0.22"/><stop offset="1" stop-color="${C.amber}" stop-opacity="0"/></radialGradient>
<pattern id="p" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity="0.04"/></pattern></defs>
<rect width="1200" height="630" fill="url(#g)"/><rect width="1200" height="630" fill="url(#p)"/><rect width="1200" height="630" fill="url(#r)"/>
<rect width="1200" height="8" fill="${C.amber}"/>
<text x="80" y="104" font-family="${FONT}" font-size="22" font-weight="700" letter-spacing="4" fill="${C.amber}">${esc(kicker.toUpperCase())}</text>
<text font-family="${FONT}" font-size="${size}" font-weight="800" fill="${C.text}">${tspans}</text>
<rect x="80" y="520" width="56" height="4" rx="2" fill="${C.amber}"/>
<rect x="80" y="548" width="18" height="18" rx="4" fill="${C.amber}"/>
<text x="110" y="565" font-family="${FONT}" font-size="26" font-weight="800" fill="${C.text}">ClickMasters</text>
<text x="282" y="565" font-family="${FONT}" font-size="26" fill="${C.muted}">Blockchain Technologies</text>
</svg>`;
}

async function main() {
  const index = await (await fetch(`${base}/sitemap.xml`)).text();
  const maps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const urls = new Set();
  for (const sm of maps) {
    const xml = sm.endsWith(".xml")
      ? await (await fetch(sm.replace(/^https?:\/\/[^/]+/, base))).text()
      : "";
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g))
      urls.add(new URL(m[1]).pathname);
  }
  if (!urls.size) for (const u of maps) urls.add(new URL(u).pathname);

  let manifest = {};
  try {
    manifest = JSON.parse(await fs.readFile(MANIFEST, "utf8"));
  } catch {}
  await fs.mkdir(OUT_DIR, { recursive: true });
  const next = {};
  let made = 0;
  for (const p of [...urls].sort()) {
    const res = await fetch(base + p, { redirect: "manual" });
    if (res.status !== 200) continue;
    const html = await res.text();
    const og =
      (html.match(/<meta property="og:image" content="([^"]+)"/) || [])[1] ||
      "";
    const ogPath = og ? new URL(og, base).pathname : "";
    const generic =
      !og ||
      GENERIC.some((r) => r.test(ogPath)) ||
      (manifest[p] && ogPath === manifest[p]);
    if (!generic) continue;
    const h1 = decode((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "");
    const title =
      h1 ||
      decode((html.match(/<title>([^<]+)<\/title>/) || [])[1] || "").replace(
        /\s*\|.*$/,
        "",
      );
    if (!title) continue;
    const seg = p.split("/")[1] || "";
    const kicker =
      p === "/"
        ? "Blockchain development company"
        : SECTION[seg] || "ClickMasters Blockchain";
    const file = fileFor(p);
    await sharp(Buffer.from(card(title, kicker)))
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(path.join(OUT_DIR, file));
    next[p] = `/og/${file}`;
    made++;
  }
  await fs.writeFile(MANIFEST, JSON.stringify(next, null, 2) + "\n");
  console.log(`cards: ${made}  manifest: ${path.relative(ROOT, MANIFEST)}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
