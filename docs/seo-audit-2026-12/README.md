# SEO, content and URL architecture audit: December 2026

**Branch:** `seo-content-architecture-audit`, created from `seo-keywords`. The uncommitted keyword work already on `seo-keywords` (`config/keywords.ts`, `config/metadata.ts`) was carried over untouched.

**Status:** implemented and validated locally against a production build. **Not deployed, not committed, not pushed.**

| Document | Contents |
|---|---|
| [url-audit.md](url-audit.md) | Per-URL audit of the 31 URLs (status, page type, topic, duplicate group, canonical, indexability, problems, action), plus site-wide findings |
| [redirect-map.md](redirect-map.md) | Duplicate URL mapping and the 15 redirects, with the reason for each and the pages deliberately *not* redirected |
| [content-update-report.md](content-update-report.md) | Content updates, the sources used, and pages needing human editorial review |
| [audited-urls.json](audited-urls.json) | The audited URL list, read by the validator |

## Summary

| Metric | Count |
|---|---|
| URLs audited | **31**. The brief's "30-URL list" was not attached; this is every URL it named plus every `/news/*2025*` URL and every misfiled `blockchain-news-*` URL. |
| Issues found | **61** problems itemised across the 31 URLs in [url-audit.md](url-audit.md), plus **6** site-wide issues (table at the end of that file) |
| Critical issues | 2 found. 1 fixed in code; 1 is infrastructure (C1) |
| High-priority issues | 6 found, 6 fixed in code |
| Duplicate pages consolidated | **10** URLs merged into 6 surviving articles |
| Pages moved to the correct section | **5** (four news articles, plus the "news hub" sent to `/news`) |
| Redirects implemented | **14 new** 301s, plus 1 existing one moved into the same map |
| Articles with substantive content updates | **19** |
| Pages flagged for human editorial review | **20** (see the content report) |

### Critical

- **C1. Production availability (not fixable in the repo).** About half of production requests timed out at 21 s during the audit, including `/robots.txt` and `/sitemap.xml`. Responding pages took 1.8–17 s.
  - If robots.txt is unreachable, Google pauses crawling of the whole site, so this outweighs every on-page issue.
  - **Reproduced locally:** while `next start` serves, ISR rewrites `.next/server/app/*.html`. A second build or server sharing that directory produces stale or mixed HTML. During this audit an orphaned server rewrote pages from the freshly built `.next` with its old code.
  - **Fix the deploy procedure:** stop the server, build, then start; or build into a separate directory and switch. Check PM2/Nginx logs and server load for the timeouts.
- **C2. Irrelevant related-content graph.** `getRelatedNews` returned the same first four articles on every news page, so every article linked to the same four pages. **Fixed** with topic-ranked related articles.

### High

1. **Three duplicate clusters split ranking signals.** Groups A, B and C, plus the institutional-DeFi pair and the MiCA pair. Consolidated with 301s.
2. **Ten news articles filed under `/templates` and `/resources`.** They appeared beside real templates and were rendered as templates. Moved to `/news`.
3. **Factual errors:**
   - validator cap stated as "1 ETH" (it was 32 ETH);
   - "Compound v4 (Comet)" (it is Compound III) and "Compound is a Coinbase Labs product" (false);
   - McKinsey "$10T" misattribution;
   - NFT volume figures;
   - RWA "$5B" (about $24.3B);
   - tokenized Treasuries "$5B" (about $7.4B);
   - Solana DEX-volume overstatement.

   All corrected and sourced.
4. **Outdated regulatory and protocol content.** Covered FIT21 "pending", GENIUS Act "would", Pectra "scheduled", Lens "on Polygon", and the end of the MiCA transitional period. Updated with sources.
5. **`dateModified` always equal to `datePublished`** in Article JSON-LD. It now reflects real editorial changes.
6. **Developer schema snippets published as news** (`/news/schema-organization`, `/news/location-pages-schema`), including unverified company claims. Now noindex and removed from listings, related links and sitemaps.

## Technical SEO changes

| Area | Change | Files |
|---|---|---|
| Redirects | One 301 map, applied in middleware as a single hop. Lower-casing and content redirects are resolved together, query strings are dropped on moved URLs, and the validator rejects chains and loops. Next's `permanent: true` would send 308, which is why middleware handles these. | `config/content-redirects.json`, `middleware.ts` |
| Sitemap | Excludes `noIndex` items and any redirect source. `<lastmod>` is emitted only for genuinely edited items (now 19 news URLs, dated 2026-12-01). The pre-existing hard-coded exclusion was replaced by the redirect map. | `scripts/generate-sitemaps.cjs` |
| Metadata | News pages now pass the OG image, `publishedTime` and `noIndex`. New optional `seoDescription` (≤155 chars) is used for 16 rewritten articles whose excerpts were too long, so their descriptions are no longer cut off with "…". Removed 4 title overrides for redirected paths. | `app/news/[slug]/page.tsx`, `config/title-overrides.ts`, `lib/content-types.ts` |
| Structured data | `NewsArticle.dateModified` now uses the real modification date. **Not** duplicated: the site-wide `BreadcrumbJsonLd` already emits BreadcrumbList; a per-page version was added, then removed after the validator showed it would duplicate. No FAQPage was added where there were no real FAQs. No ratings, reviews or authors were fabricated. | `app/news/[slug]/page.tsx` |
| Content model | New optional fields: `dateModified`, `noIndex`, `sources`, `editorialNote`, `seoDescription`, and an `update` block type. | `lib/content-types.ts` |
| News UI | Shows Published and Updated dates as `<time>`. Adds a Sources list (`rel="noopener noreferrer"`), an editorial note, an "Update" callout block, `subheading` blocks rendered as `<h3>`, and `aria-label="Breadcrumb"`. | `components/news/*` |
| Internal linking | Topic-ranked related news. `noIndex` items excluded from the site-wide related-links graph and from the news listing. Moved articles now get News-section related links automatically. | `lib/news.ts`, `lib/related-links.ts` |
| Robots | Reviewed: `Allow: /`, sitemap at the production domain, nothing blocks CSS, JS or images. **No change needed.** | `app/robots.ts` |
| Canonicals | Reviewed: absolute, self-referencing, production domain. Listing filter pages are already noindex. **No change needed.** Redirected URLs no longer render, so they cannot be canonical. | `config/metadata.ts` |

## Performance and accessibility (Phase 8)

**Done:**
- Semantic `<time>` elements and the breadcrumb `aria-label`.
- The sources list is a real `<ol>` under its own `<h2>`.
- No `<img>` without `alt` on any checked page (the validator checks this).

**Recommended, not implemented:**
- **Fonts.** The layout loads 3 Google Font families (11 weights) through a render-blocking cross-origin `<link>`. Switching to built-in `next/font/google` would self-host them, remove the blocking request, and add size-adjusted fallbacks that reduce CLS. It adds no dependency.

  Implementation sketch:
  1. In `app/layout.tsx`, create `Inter`, `Space_Grotesk` and `JetBrains_Mono` with `variable: "--font-inter"` (and so on).
  2. Add the variables to `<html className>`.
  3. In `app/styles.css`, change `--font-sans: var(--font-inter), …`.
  4. Remove the `<link>`.

  It was not done in this change because it alters text rendering site-wide and needs a visual review, and the build server must be able to reach Google Fonts at build time.
- **Server response time** (C1) is the dominant LCP factor. On-page optimisation cannot compensate for 2–17 s TTFB.
- **Field data.** Measure Core Web Vitals (LCP, INP, CLS) in Search Console or CrUX once C1 is fixed. No field data was available for this audit, and lab numbers taken during the timeouts would be misleading.

## Validation

Run these with `npm run test:seo` (static) and `npm run test:seo:http` (against `next start` on port 3000), or `node scripts/seo-validate.cjs --base <url>`.

Checks covered:
- status codes of all 31 audited URLs and all 35 news articles;
- 301 status and exact target for every redirect, including the upper-case single-hop variant;
- no redirect chains or loops;
- redirect destinations return 200;
- canonical is absolute and self-referencing on the production domain;
- robots meta and noindex/sitemap conflicts;
- title and description present and unique;
- exactly one `<h1>`;
- JSON-LD parses, with at most one Article per page and exactly one BreadcrumbList on news pages;
- `img` alt attributes;
- internal links on the audited pages (broken links and links to redirected URLs);
- robots.txt reachable and correct;
- sitemap index and child sitemaps valid, on the production domain, free of duplicates, redirects, noindex URLs and future `lastmod`;
- every news, template and resource sitemap URL returns 200;
- data-level checks: duplicate titles and descriptions, date sanity, https source links, and no title overrides for redirected paths.

### Results (actually executed, 1 Dec 2026)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npm run build` (includes the sitemap postbuild) | Pass. ERP API timeouts and 429s were logged during the build; this is known behaviour with a safe fallback. |
| `npm run test:seo` (static) | **301 passed, 0 failed, 0 warnings** |
| `node scripts/seo-validate.cjs --base http://localhost:3100` against `next start` on a clean build | **981 passed, 0 failed, 2 warnings.** The warnings are the two intentionally noindexed schema-snippet pages. |
| `npm run check:titles` (existing) | 493 indexable pages: 0 duplicate, 0 missing, 0 over 60 chars, 0 ellipsis |
| `npm run lint` | 33 errors, all Prettier formatting, all in 4 files this change does not touch (`app/glossary/page.tsx`, `data/comparisons.js`, `data/listicles.js`, `next.config.mjs`). 0 errors in changed files. |
| Automated unit tests | None exist in the project. |
| Production (live) checks | Pre-change audit only (see C1). **Nothing was deployed**, so the redirects and updates are not yet live. |

**Caveats:**
- The final `eslint --fix` re-wrapped long lines in `data/news.js` after the last HTTP run. It was a formatting-only change, and the static validation was re-run afterwards (pass).
- **Before validating any build, make sure no other `next start` process is serving the same `.next` directory**, for the reason given in C1.

## Remaining issues

- C1, production timeouts: server and deployment side.
- `next/font` migration: recommended, needs a visual check.
- 20 pages need editorial review (see the content report).
- Taxonomy follow-up for the glossary, FAQ and case-study items still under `/news`.
- Real author and reviewer profiles for E-E-A-T.
- ERP/CMS: any SEO overrides stored for the 14 old paths no longer apply. Re-enter them on the destination paths if they were customised.
- After deployment:
  - resubmit `sitemap.xml` in Search Console;
  - spot-check the redirects on production;
  - run `node scripts/seo-validate.cjs --base https://clickmastersblockchaintechnologies.com`.

## Files modified

**Code**
- `middleware.ts`
- `app/news/[slug]/page.tsx`
- `components/news/NewsContent.tsx`, `NewsHero.tsx`, `NewsSidebar.tsx`
- `lib/news.ts`, `lib/content-types.ts`, `lib/related-links.ts`
- `scripts/generate-sitemaps.cjs`
- `config/title-overrides.ts`
- `package.json` (scripts only)

**Data**
- `data/news.js`
- `data/templates.js` (8 entries removed after being moved or merged)
- `data/resources.js` (2 entries removed after being merged)

**New**
- `config/content-redirects.json`
- `scripts/seo-validate.cjs`
- `docs/seo-audit-2026-12/*`

**Pre-existing uncommitted changes, left untouched**
- `config/metadata.ts`
- `config/keywords.ts`
- `tsconfig.tsbuildinfo`
