#!/usr/bin/env node
/**
 * Per-URL <lastmod> dates for the sitemaps, taken from Git history.
 *
 * Writes data/sitemap-lastmod.generated.json ({ "/path": "YYYY-MM-DD" }), which
 * lib/sitemap.ts reads at build time. Runs as part of `prebuild`.
 *
 * How a date is found for a URL:
 *   - Content-driven pages (data/content-pages/<key>.json, listed in paths.json):
 *     the history of that JSON file, comparing only its visible text (inline
 *     text, headings, titles, descriptions, FAQ questions, alt text). Image
 *     paths, ids, links and generator-only fields are ignored.
 *   - Pages from a shared data file (data/news.js, data/hire.js, …): each Git
 *     version of the file is parsed and the entry for that slug is compared on
 *     its own, so editing one article does not re-date the other 34.
 *   - Per-path keyword supplements (data/keyword-supplements.json) count too,
 *     because that text is rendered on the page.
 *   - A change only counts if the visible content differs after normalising
 *     whitespace, quotes and trailing commas, ignoring date fields on their
 *     own, and masking site-wide company wording ("since 2014/2022",
 *     "Founded …", "1,000+ … projects", "11+ years"), so a site-wide
 *     company-fact edit does not re-date every page.
 *   - An entry's own dateModified/lastModified/updatedAt (or a content page's
 *     dates.modified) is used when Git shows no later content change.
 *   - Uncommitted content edits count, dated by the file's modification time.
 *   - Anything without a verifiable source (hub listings, pagination, category
 *     pages, the homepage and other hand-written static pages) gets no date, so
 *     the sitemap omits <lastmod> for it.
 *
 * Never uses the build or current date as a default. If Git is unavailable or
 * the clone is shallow, it writes an empty map (no <lastmod> at all) rather
 * than guessing.
 *
 * Usage: node scripts/sitemap-lastmod.cjs [--report <file.tsv>]
 */
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "data", "sitemap-lastmod.generated.json");
const CONTENT_DIR = "data/content-pages";
const SUPPLEMENTS = "data/keyword-supplements.json";
/** Slug-keyed additions merged into a section's entries at render time
 * (lib/comparison.tsx): a later change re-dates that entry's page. */
const ENTRY_ADDITIONS = {
  "data/comparison-sections-2026-12.json": "comparison",
};

/** URL section → data files that hold its entries (first match wins). */
const SECTIONS = {
  news: ["data/news.js"],
  hire: ["data/hire.js"],
  partners: ["data/partners.js"],
  howto: ["data/howtos.js"],
  listicles: ["data/listicles.js"],
  comparison: ["data/comparisons.js", "data/comparisons-2026-12.json"],
  resources: ["data/resources.js"],
  tools: ["data/tools.js"],
  locations: ["data/locations.js"],
  process: ["data/process.js"],
  faqs: ["data/faqs.js"],
  glossary: ["data/glossary.js"],
  industries: ["data/industries.js"],
  templates: ["data/templates.js"],
  cost: ["data/costs.ts"],
  calculators: ["data/calculators.js"],
  "case-studies": ["data/case-studies.js"],
  service: ["data/services.ts"],
  blogs: ["data/blogs.ts"],
  technologies: ["data/technology.js", "data/technologies.ts"],
};

// Sections whose URL slug differs from the data slug (mirrors the route's own
// normaliser, e.g. lib/calculators.ts normalizeCalculatorSlug).
const URL_SLUG = {
  calculators: (slug) =>
    slug
      .toLowerCase()
      .replace(/^\/+|\/+$/g, "")
      .replace(/^calculators\//, "")
      .replace(/^tools-/, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, ""),
};

const git = (...args) =>
  execFileSync("git", args, {
    cwd: ROOT,
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
  });

/* ---------------------------------------------------------------- */
/* Normalisation                                                     */
/* ---------------------------------------------------------------- */

const COMPANY_WORDING = [
  /\b(since|in|founded|founded in|founded:)\s*(2014|2022)\b/gi,
  /\b1,000\+\s*(blockchain\s+)?(projects|production systems)(\s+delivered)?/gi,
  /\s*—\s*11\+\s*years(\s+of\s+blockchain\s+delivery)?/gi,
  /\b(11\+?|eleven|twelve|12\+?)\s+years\b/gi,
  /building blockchain systems/gi,
];
const DATE_FIELDS =
  /["']?\b(dateModified|lastModified|updatedAt|updated|date|published|modified)["']?\s*:\s*["'`][^"'`]*["'`],?/g;

const hasCompanyWording = (str) =>
  COMPANY_WORDING.some((re) => {
    re.lastIndex = 0;
    return re.test(str);
  });

function normaliseCode(text) {
  let s = text.replace(DATE_FIELDS, "");
  // A string that states a company fact is masked as a whole, so a site-wide
  // rewording of that fact is not counted as a page update.
  s = s.replace(
    /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/g,
    (lit) => (hasCompanyWording(lit) ? '"§"' : lit),
  );
  return s
    .replace(/\\(["'`])/g, "$1") // escaped quotes: \' vs '
    .replace(/["'`]([A-Za-z_$][\w$]*)["'`]\s*:/g, "$1:") // "key": vs key:
    .replace(/['`]/g, '"')
    .replace(/\s+/g, "")
    .replace(/,([}\]])/g, "$1");
}

/** Visible text of a content-page JSON (or a keyword supplement entry). */
const IGNORED_KEYS = new Set([
  "src",
  "href",
  "id",
  "path",
  "key",
  "imageDir",
  "t",
  "lang",
  "w",
  "h",
  "text",
  "dates",
  "og",
  "ogImage",
  "schema",
  "kind",
  "level",
  "keywords",
  "file",
  "slug",
  "image",
  "breadcrumb",
]);
function visibleText(value) {
  const out = [];
  const walk = (v, key) => {
    if (IGNORED_KEYS.has(key)) return;
    if (typeof v === "string") out.push(v);
    else if (Array.isArray(v)) v.forEach((x) => walk(x, key));
    else if (v && typeof v === "object")
      for (const [k, x] of Object.entries(v)) walk(x, k);
  };
  walk(value, "");
  return out
    .map((str) => (hasCompanyWording(str) ? "§" : str))
    .join("\n")
    .replace(/\s+/g, " ")
    .trim();
}

/* ---------------------------------------------------------------- */
/* Entry extraction from JS/TS data files                            */
/* ---------------------------------------------------------------- */

/**
 * Returns Map(slug → entry source text) for the objects that carry a
 * `slug:` key at the shallowest brace depth in the file. String-, template-
 * and comment-aware brace matching (data files are plain object literals).
 */
function extractEntries(src) {
  const found = []; // { slug, depth, open }
  const stack = [];
  const closeOf = new Map();
  let i = 0;
  const n = src.length;
  while (i < n) {
    const c = src[i];
    if (c === '"' || c === "'" || c === "`") {
      const q = c;
      const start = i;
      i++;
      while (i < n && src[i] !== q) i += src[i] === "\\" ? 2 : 1;
      i++;
      // JSON-style quoted key: "slug": "…"
      if (src.slice(start + 1, i - 1) === "slug" && stack.length) {
        const m = /^\s*:\s*(["'`])((?:\\.|(?!\1).)*)\1/.exec(
          src.slice(i, i + 400),
        );
        if (m)
          found.push({
            slug: m[2],
            depth: stack.length,
            open: stack[stack.length - 1],
          });
      }
      continue;
    }
    if (c === "/" && src[i + 1] === "/") {
      while (i < n && src[i] !== "\n") i++;
      continue;
    }
    if (c === "/" && src[i + 1] === "*") {
      const end = src.indexOf("*/", i + 2);
      i = end < 0 ? n : end + 2;
      continue;
    }
    if (c === "{") stack.push(i);
    else if (c === "}") {
      const open = stack.pop();
      if (open !== undefined) closeOf.set(open, i);
    } else if (
      c === "s" &&
      src.startsWith("slug", i) &&
      !/[\w$]/.test(src[i - 1] || "") &&
      stack.length
    ) {
      const m = /^slug\s*:\s*(["'`])((?:\\.|(?!\1).)*)\1/.exec(
        src.slice(i, i + 400),
      );
      if (m)
        found.push({
          slug: m[2],
          depth: stack.length,
          open: stack[stack.length - 1],
        });
    }
    i++;
  }
  if (!found.length) return new Map();
  const minDepth = Math.min(...found.map((f) => f.depth));
  const entries = new Map();
  for (const f of found) {
    if (f.depth !== minDepth || entries.has(f.slug)) continue;
    const close = closeOf.get(f.open);
    if (close !== undefined) entries.set(f.slug, src.slice(f.open, close + 1));
  }
  return entries;
}

const explicitDate = (entryText) => {
  const m =
    /["']?\b(dateModified|lastModified|updatedAt)["']?\s*:\s*["'`](\d{4}-\d{2}-\d{2})/.exec(
      entryText,
    );
  return m ? m[2] : undefined;
};

/* ---------------------------------------------------------------- */
/* History walking                                                   */
/* ---------------------------------------------------------------- */

const today = () => new Date().toISOString().slice(0, 10);
const mtimeDate = (rel) =>
  fs.statSync(path.join(ROOT, rel)).mtime.toISOString().slice(0, 10);

/** Commits touching a file, oldest first: [{ sha, date }]. */
function commitsOf(rel) {
  const out = git("log", "--format=%H %cs", "--", rel).trim();
  if (!out) return [];
  return out
    .split("\n")
    .map((l) => {
      const [sha, date] = l.split(" ");
      return { sha, date };
    })
    .reverse();
}

const dirty = new Set(
  git("status", "--porcelain", "--", "data")
    .split("\n")
    .filter(Boolean)
    .map((l) => l.slice(3).trim().replace(/^"|"$/g, "")),
);

/**
 * For a file, returns Map(key → latest date its normalised value changed),
 * walking every committed version plus the working tree if it is modified.
 * `extract(text)` returns Map(key → comparable string).
 */
function changeDates(rel, extract) {
  const versions = commitsOf(rel).map((c) => ({
    date: c.date,
    read: () => git("show", `${c.sha}:${rel}`),
  }));
  if (dirty.has(rel) && fs.existsSync(path.join(ROOT, rel))) {
    versions.push({
      date: mtimeDate(rel),
      read: () => fs.readFileSync(path.join(ROOT, rel), "utf8"),
    });
  }
  const last = new Map(); // key → normalised value
  const dates = new Map(); // key → date of latest change
  for (const v of versions) {
    let map;
    try {
      map = extract(v.read());
    } catch {
      continue; // unparsable historical version: skip it
    }
    for (const [key, value] of map) {
      if (last.get(key) !== value) {
        last.set(key, value);
        dates.set(key, v.date);
      }
    }
  }
  return dates;
}

/* ---------------------------------------------------------------- */
/* Main                                                              */
/* ---------------------------------------------------------------- */

function main() {
  const reportIdx = process.argv.indexOf("--report");
  const reportFile = reportIdx > -1 ? process.argv[reportIdx + 1] : null;

  try {
    if (git("rev-parse", "--is-shallow-repository").trim() === "true") {
      throw new Error("shallow clone: history incomplete");
    }
  } catch (e) {
    fs.writeFileSync(OUT, "{}\n");
    console.warn(
      `[sitemap-lastmod] ${e.message.split("\n")[0]}; no <lastmod> dates written.`,
    );
    return;
  }

  const result = {}; // path → { date, source }
  const setDate = (p, date, source) => {
    if (!date) return;
    const cur = result[p];
    if (!cur || date > cur.date) result[p] = { date, source };
  };

  // 1. Content-driven pages: one JSON file per URL.
  const contentPaths = new Set();
  for (const f of fs.readdirSync(path.join(ROOT, CONTENT_DIR))) {
    if (!f.endsWith(".json") || f === "paths.json") continue;
    const rel = `${CONTENT_DIR}/${f}`;
    const current = JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8"));
    if (!current.path) continue;
    contentPaths.add(current.path);
    const dates = changeDates(
      rel,
      (text) => new Map([["page", visibleText(JSON.parse(text))]]),
    );
    let date = dates.get("page");
    let source = `${rel} (git: visible text)`;
    const field = current.dates?.modified || current.dates?.published;
    if (
      field &&
      /^\d{4}-\d{2}-\d{2}$/.test(field) &&
      (!date || field >= date) &&
      field <= today()
    ) {
      date = field;
      source = `${rel} (dates.${current.dates?.modified ? "modified" : "published"})`;
    }
    setDate(current.path, date, source);
  }

  // 2. Entries in shared data files.
  for (const [section, files] of Object.entries(SECTIONS)) {
    for (const rel of files) {
      if (!fs.existsSync(path.join(ROOT, rel))) continue;
      const currentEntries = extractEntries(
        fs.readFileSync(path.join(ROOT, rel), "utf8"),
      );
      const dates = changeDates(rel, (text) => {
        const m = new Map();
        for (const [slug, body] of extractEntries(text))
          m.set(slug, normaliseCode(body));
        return m;
      });
      for (const [slug, body] of currentEntries) {
        const p = `/${section}/${(URL_SLUG[section] ?? ((x) => x))(slug)}`;
        if (contentPaths.has(p) || result[p]) continue; // content page or an earlier file wins
        let date = dates.get(slug);
        let source = `${rel} entry "${slug}" (git)`;
        const field = explicitDate(body);
        if (field && (!date || field >= date) && field <= today()) {
          date = field;
          source = `${rel} entry "${slug}" (dateModified field)`;
        }
        setDate(p, date, source);
      }
    }
  }

  // 2b. Slug-keyed additions rendered inside an entry's page.
  for (const [rel, section] of Object.entries(ENTRY_ADDITIONS)) {
    if (!fs.existsSync(path.join(ROOT, rel))) continue;
    const dates = changeDates(rel, (text) => {
      const m = new Map();
      for (const [slug, entry] of Object.entries(JSON.parse(text)))
        m.set(slug, visibleText(entry));
      return m;
    });
    for (const [slug, date] of dates) {
      const p = `/${section}/${slug}`;
      if (result[p] && date > result[p].date) {
        result[p] = { date, source: `${rel} entry "${slug}" (git)` };
      }
    }
  }

  // 3. Keyword supplements rendered on a page: a later change re-dates it,
  //    but only for pages that already have a primary content date.
  if (fs.existsSync(path.join(ROOT, SUPPLEMENTS))) {
    const dates = changeDates(SUPPLEMENTS, (text) => {
      const m = new Map();
      for (const [p, entry] of Object.entries(JSON.parse(text)))
        m.set(p, visibleText(entry));
      return m;
    });
    for (const [p, date] of dates) {
      if (result[p] && date > result[p].date) {
        result[p] = { date, source: `${SUPPLEMENTS} entry "${p}" (git)` };
      }
    }
  }

  const sorted = Object.fromEntries(
    Object.keys(result)
      .sort()
      .map((p) => [p, result[p].date]),
  );
  fs.writeFileSync(OUT, JSON.stringify(sorted, null, 2) + "\n");
  console.log(
    `[sitemap-lastmod] ${Object.keys(sorted).length} URL dates written to ${path.relative(ROOT, OUT)}`,
  );
  if (reportFile) {
    fs.writeFileSync(
      reportFile,
      Object.keys(result)
        .sort()
        .map((p) => `${p}\t${result[p].date}\t${result[p].source}`)
        .join("\n") + "\n",
    );
  }
}

main();
