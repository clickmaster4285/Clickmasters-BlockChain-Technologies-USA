/**
 * Checks <title> tags of every prerendered page in the last build
 * (.next/server/app/**\/*.html) and reports:
 *   - duplicate titles (two URLs sharing one title)  → exit code 1
 *   - missing or empty titles                        → exit code 1
 *   - titles longer than 60 characters               → exit code 1
 *   - titles wider than 561px (Arial 20px estimate)  → exit code 1
 *     (what SEO crawlers report as "title too long")
 *   - titles without the " | ClickMasters" brand     → exit code 1
 *   - titles cut with an ellipsis                    → warning
 *
 * Usage: npm run build && npm run check:titles
 * Fix a collision or an over-long title by adding the path to
 * config/title-overrides.ts.
 */
const fs = require("fs");
const path = require("path");

const APP_DIR = path.join(__dirname, "..", ".next", "server", "app");
/** Must match TITLE_MAX in config/metadata.ts. */
const MAX_LENGTH = 60;
/** Search results truncate titles wider than ~561px (Arial 20px). */
const MAX_PIXELS = 561;
const BRAND = /\| ClickMasters$/;
/** Exact titles the owner chose without the brand (29 Dec 2026). */
const BRANDLESS_OK = new Map([
  [
    "/blogs/ethereum-validator-disaster-recovery",
    "Ethereum Validator Disaster Recovery Without Slashing",
  ],
  [
    "/blogs/medical-device-traceability-data-validation",
    "Medical Device Traceability: UDI Data Validation Guide",
  ],
]);

// Arial glyph widths (1/1000 em) used to estimate rendered title width.
const GLYPH = {
  " ": 278,
  "!": 278,
  '"': 355,
  "#": 556,
  $: 556,
  "%": 889,
  "&": 667,
  "'": 191,
  "(": 333,
  ")": 333,
  "*": 389,
  "+": 584,
  ",": 278,
  "-": 333,
  ".": 278,
  "/": 278,
  ":": 278,
  ";": 278,
  "?": 556,
  "@": 1015,
  "|": 260,
  "—": 1000,
  "–": 556,
  "’": 222,
  "“": 333,
  "”": 333,
};
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const UPPER_W = [
  667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778,
  667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611,
];
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const LOWER_W = [
  556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556,
  556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500,
];
[...UPPER].forEach((c, i) => (GLYPH[c] = UPPER_W[i]));
[...LOWER].forEach((c, i) => (GLYPH[c] = LOWER_W[i]));
const titlePixels = (text) =>
  Math.round(
    ([...text].reduce(
      (sum, c) => sum + (GLYPH[c] ?? (/[0-9]/.test(c) ? 556 : 600)),
      0,
    ) *
      20) /
      1000,
  );

if (!fs.existsSync(APP_DIR)) {
  console.error("No build output found. Run `npm run build` first.");
  process.exit(2);
}

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith(".html") ? [full] : [];
  });
}

const decode = (text) =>
  text
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const byTitle = new Map();
const tooLong = [];
const ellipsis = [];
const tooWide = [];
const noBrand = [];
const missing = [];

for (const file of htmlFiles(APP_DIR)) {
  const route =
    "/" +
    path
      .relative(APP_DIR, file)
      .replace(/\\/g, "/")
      .replace(/\.html$/, "");
  if (/^\/(_not-found|_global-error|404|500)$/.test(route)) continue;
  const html = fs.readFileSync(file, "utf8");
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue;
  const url = route === "/index" ? "/" : route;
  // Alias pages that canonicalize to another URL are not indexed themselves.
  const canonical = html.match(
    /<link rel="canonical" href="https?:\/\/[^/"]+([^"]*)"/,
  );
  if (canonical && (canonical[1].replace(/\/$/, "") || "/") !== url) continue;
  const match = html.match(/<title>([^<]*)<\/title>/);
  const title = match ? decode(match[1]).trim() : "";
  if (!title) {
    missing.push(url);
    continue;
  }
  if (!byTitle.has(title)) byTitle.set(title, []);
  byTitle.get(title).push(url);
  if (title.length > MAX_LENGTH)
    tooLong.push(`${title.length}  ${title}  (${url})`);
  if (title.includes("…")) ellipsis.push(`${title}  (${url})`);
  const pixels = titlePixels(title);
  if (pixels > MAX_PIXELS) tooWide.push(`${pixels}px  ${title}  (${url})`);
  if (!BRAND.test(title) && BRANDLESS_OK.get(url) !== title)
    noBrand.push(`${title}  (${url})`);
}

const duplicates = [...byTitle].filter(([, urls]) => urls.length > 1);
const pages =
  [...byTitle.values()].reduce((sum, urls) => sum + urls.length, 0) +
  missing.length;

console.log(`Checked ${pages} prerendered, indexable pages.`);
for (const [title, urls] of duplicates)
  console.log(
    `DUPLICATE  "${title}"\n           ${urls.join("\n           ")}`,
  );
for (const url of missing) console.log(`MISSING    ${url}`);
for (const line of tooLong) console.log(`LONG       ${line}`);
for (const line of ellipsis) console.log(`ELLIPSIS   ${line}`);
for (const line of tooWide) console.log(`WIDE       ${line}`);
for (const line of noBrand) console.log(`NO BRAND   ${line}`);
console.log(
  `${duplicates.length} duplicate title(s), ${missing.length} missing, ` +
    `${tooLong.length} over ${MAX_LENGTH} chars, ${tooWide.length} over ${MAX_PIXELS}px, ` +
    `${noBrand.length} without the brand, ${ellipsis.length} with an ellipsis.`,
);

const failures =
  duplicates.length +
  missing.length +
  tooLong.length +
  tooWide.length +
  noBrand.length;
process.exit(failures > 0 ? 1 : 0);
