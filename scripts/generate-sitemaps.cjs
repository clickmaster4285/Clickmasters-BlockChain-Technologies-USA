const fs = require("fs");
const path = require("path");

const BASE_URL = "https://clickmastersblockchaintechnologies.com/";
// Redirected URLs must never be listed (they are not canonical).
const REDIRECTED_PATHS = new Set(
  Object.keys(require("../config/content-redirects.json").redirects),
);
const DATA_DIR = path.join(__dirname, "..", "data");
const PUBLIC_DIR = path.join(__dirname, "..", "public");

function extractData(filePath, arrayName) {
  if (!fs.existsSync(filePath)) return [];
  const content = fs.readFileSync(filePath, "utf-8");

  let marker = `export const ${arrayName}`;
  let start = content.indexOf(marker);
  if (start === -1) {
    marker = `const ${arrayName}`;
    start = content.indexOf(marker);
  }
  if (start === -1) return [];

  const arrayStart = content.indexOf("[", start);
  if (arrayStart === -1) return [];

  let depth = 0;
  let i = arrayStart;
  for (; i < content.length; i++) {
    if (content[i] === "[") depth++;
    else if (content[i] === "]") {
      depth--;
      if (depth === 0) break;
    }
  }

  const arrayStr = content.slice(arrayStart, i + 1);
  try {
    return JSON.parse(arrayStr);
  } catch {
    try {
      return new Function(`"use strict"; return (${arrayStr})`)();
    } catch (e) {
      return [];
    }
  }
}

function extractSlugs(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const content = fs.readFileSync(filePath, "utf-8");
  const slugs = [];
  const regex = /slug["']?\s*:\s*["']([^"']+)["']/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    slugs.push(match[1]);
  }
  return slugs;
}

function extractMetaUrls(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const content = fs.readFileSync(filePath, "utf-8");
  const urls = [];
  const regex = /["']url["']?\s*:\s*["']([^"']+)["']/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    urls.push(match[1]);
  }
  return urls;
}

/**
 * <lastmod> must be the date the page content last changed. The build time is
 * not that (it marks every URL as modified on every deploy, which teaches
 * Google to ignore the field), and the data's `date` field is a shared publish
 * date, not a modification date. So lastmod is emitted only when an item
 * carries an explicit modification date; otherwise it is omitted (optional in
 * the sitemap protocol).
 */
const LASTMOD_FIELDS = ["lastModified", "dateModified", "updatedAt", "updated"];

function realLastModified(entry) {
  if (!entry || typeof entry !== "object") return undefined;
  for (const field of LASTMOD_FIELDS) {
    const value = entry[field] ?? entry.meta?.[field];
    if (typeof value !== "string" || !value.trim()) continue;
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) return date.toISOString().slice(0, 10);
  }
  return undefined;
}

function generateSitemapXml(urls) {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  for (const url of urls) {
    xml += "  <url>\n";
    xml += `    <loc>${url.loc}</loc>\n`;
    if (url.lastmod) xml += `    <lastmod>${url.lastmod}</lastmod>\n`;
    if (url.changefreq)
      xml += `    <changefreq>${url.changefreq}</changefreq>\n`;
    if (url.priority) xml += `    <priority>${url.priority}</priority>\n`;
    xml += "  </url>\n";
  }
  xml += "</urlset>";
  return xml;
}

function generateSitemapIndexXml(sitemapUrls) {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  for (const sitemapUrl of sitemapUrls) {
    xml += "  <sitemap>\n";
    xml += `    <loc>${sitemapUrl}</loc>\n`;
    xml += "  </sitemap>\n";
  }
  xml += "</sitemapindex>";
  return xml;
}

function hasSpaceInUrl(loc) {
  return /%20|\s/i.test(loc);
}

function dedupeUrls(urls) {
  const seen = new Set();

  return urls.filter((url) => {
    if (seen.has(url.loc)) return false;
    seen.add(url.loc);
    return true;
  });
}

function buildUrl(pathname) {
  return `${BASE_URL}${pathname.replace(/^\//, "")}`;
}

function entryToUrl(entry) {
  if (entry.meta && entry.meta.url) {
    return entry.meta.url.replace(/\/$/, "");
  }
  if (entry.slug) {
    return "/" + entry.slug.replace(/^\//, "");
  }
  return null;
}

const CATEGORIES = [
  {
    key: "services",
    file: "services.ts",
    varName: null,
    isTs: true,
    mainPath: "/service",
    route: (slug) => `/service/${slug}`,
  },
  {
    key: "blockchain-services",
    file: "blockchain-services.ts",
    varName: null,
    isTs: true,
    mainPath: "/service",
    route: (slug) => `/service/${slug}`,
  },
  {
    key: "costs",
    file: "costs.ts",
    varName: "costs",
    isTs: false,
    mainPath: "/cost",
    route: (slug) => `/cost/${slug}`,
  },
  {
    key: "md-services",
    file: "md-services.js",
    varName: "mdServices",
    isTs: false,
    mainPath: null,
    route: (slug) => `/service/${slug}`,
  },
  {
    key: "industries",
    file: "industries.js",
    varName: "industries",
    isTs: false,
    mainPath: "/industries",
    route: (slug) => `/industries/${slug}`,
  },
  {
    key: "locations",
    file: "locations.js",
    varName: "locations",
    isTs: false,
    mainPath: "/locations",
    route: (slug) => `/locations/${slug}`,
  },
  {
    key: "case-studies",
    file: "case-studies.js",
    varName: "comparisons",
    isTs: false,
    mainPath: "/case-studies",
    route: (slug) => `/case-studies/${slug}`,
  },
  {
    key: "comparisons",
    file: "comparisons.js",
    varName: "comparisons",
    isTs: false,
    mainPath: "/comparison",
    route: (slug) => `/comparison/${slug}`,
  },
  {
    key: "faqs",
    file: "faqs.js",
    varName: "faqHubs",
    isTs: false,
    mainPath: "/faqs",
    route: (slug) => `/faqs/${slug}`,
  },
  {
    key: "glossary",
    file: "glossary.js",
    varName: "glossary",
    isTs: false,
    mainPath: "/glossary",
    route: (slug) => `/glossary/${slug}`,
  },
  {
    key: "howtos",
    file: "howtos.js",
    varName: "howTos",
    isTs: false,
    mainPath: "/howto",
    route: (slug) => `/howto/${slug}`,
  },
  {
    key: "listicles",
    file: "listicles.js",
    varName: "listicles",
    isTs: false,
    mainPath: "/listicles",
    route: (slug) => `/listicles/${slug}`,
  },
  {
    key: "news",
    file: "news.js",
    varName: "news",
    isTs: false,
    mainPath: "/news",
    route: (slug) => `/news/${slug}`,
  },
  {
    key: "hire",
    file: "hire.js",
    varName: "resources",
    isTs: false,
    mainPath: "/hire",
    route: (slug) => `/hire/${slug}`,
  },
  {
    key: "partners",
    file: "partners.js",
    varName: "partnersData",
    isTs: false,
    mainPath: "/partners",
    route: (slug) => `/partners/${slug}`,
  },
  {
    key: "process",
    file: "process.js",
    varName: "processData",
    isTs: false,
    mainPath: "/process",
    route: (slug) => `/process/${slug}`,
  },
  {
    key: "resources",
    file: "resources.js",
    varName: "resources",
    isTs: false,
    mainPath: "/resources",
    route: (slug) => `/resources/${slug}`,
  },
  {
    key: "templates",
    file: "templates.js",
    varName: "templates",
    isTs: false,
    mainPath: "/templates",
    route: (slug) => `/templates/${slug}`,
  },
  {
    key: "tools",
    file: "tools.js",
    varName: "tools",
    isTs: false,
    mainPath: "/tools",
    route: (slug) => `/tools/${slug}`,
  },
  {
    key: "calculators",
    file: "calculators.js",
    varName: "calculators",
    isTs: false,
    mainPath: "/calculators",
    route: (slug) => `/calculators/${slug.replace(/^tools-/, "")}`,
  },
  {
    key: "technology",
    file: "technology.js",
    varName: "technologies",
    isTs: false,
    mainPath: "/technologies",
    route: (slug) => `/technologies/${slug}`,
  },
];

const STATIC_PAGES = [
  { loc: `about`, changefreq: "monthly", priority: 0.6 },
  { loc: `contact`, changefreq: "monthly", priority: 0.6 },
  { loc: `solution`, changefreq: "weekly", priority: 0.7 },
];

function getPrerenderedRoutes() {
  const manifestPath = path.join(
    __dirname,
    "..",
    ".next",
    "prerender-manifest.json",
  );
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Build route manifest not found: ${manifestPath}`);
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
  return new Set(
    Object.keys(manifest.routes).map((route) =>
      route === "/" ? route : route.replace(/\/+$/, ""),
    ),
  );
}

function isPrerenderedRoute(url, routes) {
  const pathname = new URL(url).pathname;
  const normalizedPath =
    pathname === "/" ? pathname : pathname.replace(/\/+$/, "");
  return routes.has(normalizedPath);
}

function run() {
  console.log("🤖 Generating sitemaps from data/ files...");
  const prerenderedRoutes = getPrerenderedRoutes();

  if (fs.existsSync(PUBLIC_DIR)) {
    const files = fs.readdirSync(PUBLIC_DIR);
    for (const file of files) {
      if (file.startsWith("sitemap-") && file.endsWith(".xml")) {
        try {
          fs.unlinkSync(path.join(PUBLIC_DIR, file));
        } catch {}
      }
    }
  }

  const activeSitemaps = [];

  // --- Static pages ---
  const mainUrls = STATIC_PAGES.map((p) => ({
    loc: `${BASE_URL}${p.loc}`,
    changefreq: p.changefreq,
    priority: p.priority,
  }));
  mainUrls.unshift({
    // No trailing slash: matches the homepage canonical URL exactly.
    loc: BASE_URL.replace(/\/$/, ""),
    changefreq: "daily",
    priority: 1.0,
  });
  const mainFilename = "sitemap-main.xml";
  fs.writeFileSync(
    path.join(PUBLIC_DIR, mainFilename),
    generateSitemapXml(mainUrls),
  );
  activeSitemaps.push(`${BASE_URL}${mainFilename}`);

  // Several data files describe the same pages (e.g. the core services exist in
  // services.ts, blockchain-services.ts and md-services.js). Each URL must be
  // listed in exactly one sitemap, so track what has already been emitted.
  const emittedLocs = new Set(mainUrls.map((url) => url.loc));
  console.log(`✅ ${mainFilename} — ${mainUrls.length} static urls.`);

  // --- Dynamic categories from data/ ---
  for (const cat of CATEGORIES) {
    const filePath = path.join(DATA_DIR, cat.file);
    if (!fs.existsSync(filePath)) {
      console.warn(`  ⚠ Skipping: data/${cat.file} not found`);
      continue;
    }

    let entries;

    if (cat.isTs) {
      const slugs = extractSlugs(filePath);
      entries = slugs.map((s) => ({ slug: s }));
    } else if (cat.useMetaUrl) {
      entries = extractData(filePath, cat.varName);
    } else {
      entries = extractData(filePath, cat.varName);
    }

    if (!entries || entries.length === 0) {
      // Fallback: regex-based extraction for complex files
      if (cat.useMetaUrl) {
        const metaUrls = extractMetaUrls(filePath);
        entries = metaUrls.map((url) => ({ meta: { url } }));
      } else {
        const slugs = extractSlugs(filePath);
        entries = slugs.map((s) => ({ slug: s }));
      }
    }

    const urls = [];
    let skippedRoutes = 0;

    if (cat.mainPath) {
      urls.push({
        loc: `${BASE_URL}${cat.mainPath.replace(/^\//, "")}`,
        changefreq: "daily",
        priority: 0.8,
      });
    }

    for (const entry of entries) {
      if (cat.excludeSlugs && cat.excludeSlugs.includes(entry.slug)) {
        continue;
      }
      // noindex pages stay out of sitemaps.
      if (entry.noIndex) continue;

      let fullUrl = null;

      if (cat.useMetaUrl) {
        const url = entryToUrl(entry);
        if (url) fullUrl = `${BASE_URL}${url.replace(/^\//, "")}`;
      } else if (cat.route && entry.slug) {
        fullUrl = `${BASE_URL}${cat.route(entry.slug).replace(/^\//, "")}`;
      }

      if (fullUrl) {
        if (hasSpaceInUrl(fullUrl)) {
          skippedRoutes++;
          continue;
        }

        if (REDIRECTED_PATHS.has(new URL(fullUrl).pathname)) {
          skippedRoutes++;
          continue;
        }

        if (!isPrerenderedRoute(fullUrl, prerenderedRoutes)) {
          skippedRoutes++;
          continue;
        }

        urls.push({
          loc: fullUrl,
          changefreq: "weekly",
          priority: 0.6,
          ...(realLastModified(entry)
            ? { lastmod: realLastModified(entry) }
            : {}),
        });
      }
    }

    const uniqueUrls = dedupeUrls(urls).filter(
      (url) => !emittedLocs.has(url.loc),
    );
    uniqueUrls.forEach((url) => emittedLocs.add(url.loc));

    if (skippedRoutes > 0) {
      console.warn(
        `  ⚠ ${cat.key}: excluded ${skippedRoutes} URLs without generated pages`,
      );
    }

    if (uniqueUrls.length > 0) {
      const filename = `sitemap-${cat.key}.xml`;
      fs.writeFileSync(
        path.join(PUBLIC_DIR, filename),
        generateSitemapXml(uniqueUrls),
      );
      activeSitemaps.push(`${BASE_URL}${filename}`);
      console.log(
        `✅ ${filename} — ${uniqueUrls.length} urls (from ${cat.file})`,
      );
    }
  }

  // --- Sitemap Index ---
  const indexXml = generateSitemapIndexXml(activeSitemaps);
  fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap.xml"), indexXml);
  console.log(`\n✅ sitemap.xml — ${activeSitemaps.length} sitemaps indexed.`);
}

run();
