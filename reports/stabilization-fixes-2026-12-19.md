# Stabilization and SEO quality fixes: 19 Dec 2026

The 18 Dec 2026 SEO re-audit was the source of truth for this work.

Everything was verified on a **local production build** (`next build` + `next start -p 3110`). Nothing has been deployed, and no production crawl has been run. Results on the live site will not change until a deploy.

## 1. URLs, redirects, canonicals, robots and sitemaps: unchanged

A full snapshot was taken before any change and again on the final build. The baseline covered 554 sitemap URLs plus 5 test URLs, the 188 gone URLs plus 2 `/service/*` samples, all 22 sitemap files and robots.txt. The two snapshots were compared:

| Check | Result |
|---|---|
| HTTP status, `Location`, `X-Robots-Tag`, canonical, meta robots, sitemap membership (559 pages) | **0 differences** |
| Redirects / 410s (190 URLs) | **0 differences** |
| Sitemap files (22) and their URL lists | **0 URL differences**. 8 files have newer `<lastmod>` dates because `prebuild` re-reads git history, which is normal on every build. |
| robots.txt | identical |
| index/noindex | no flips |

No routes, slugs, redirects, middleware, sitemap code or robots rules were edited.

`lib/sitemap.ts` lost one helper, which moved to its own file (see section 4). Its output is unchanged.

## 2. What was fixed

### Company identity and brand (brief §2, §6)

- **Brand spelling:** "Clickmasters" became "ClickMasters" in all rendered sources: 1,061 replacements in 243 files, covering titles, descriptions, schema, data, content JSON, the content markdown used by pages, and `llms.txt`.
  - `check-titles` now requires `| ClickMasters`.
  - Result: 554/554 titles carry the brand, none is over 60 characters or 561 px, and no title on the site still uses the old spelling.
  - Exception: the noindex 410 page title in `middleware.ts`, which is off-limits (see owner item 14).
- **Founded year:** no 2014 company claim is left. 2022 and "1,000+ projects" are unchanged.
- **Legal name and address** (owner-confirmed after the first report): legal name "ClickMasters" and office "4th Floor, Paris Shopping Mall, PWD, Islamabad, Pakistan". They are in the Organization schema, the site footer, /contact and `llms.txt`.
- **Binance, OpenSea, Chainlink:** these appear only in the homepage strip "networks and protocols we build on", which makes no partner claim. They are flagged for confirmation (owner item 13).

### Structured data (brief §3)

- **One Organization per page:**
  - `provider`, `publisher` and `author` now point to `/#organization` by `@id` instead of repeating partial copies.
  - Before, pages held 4–7 Organization nodes; now all 554 pages hold exactly 4: this site, the parent, and 2 sister practices.
- **Location pages:** Service now has `areaServed` City → State → Country, plus FAQPage built from the 3 visible FAQs.
  - Before: 0 of 20 city pages had either. After: 20/20.
  - `og:type` for these pages is now `website`.
- **Case studies:** Article schema added to 20/20. Its `dateModified` is the git content date; no publish date is claimed.
- **FAQ hubs:** FAQPage schema is built from the visible question headings. Before: 2/14 pages. After: 11/14. The other 3 have no question-and-answer content.
- **`/faqs/defi-development-faq`** now has FAQPage (10 questions).
- **`/comparison/solidity-vs-vyper`** already had Article and FAQPage. Its "complete comparison for 2025" copy is fixed here and on ethereum-vs-bitcoin.
- **Service pages** (`/services/*`) now use `og:type` `website` instead of `article`.
- **Totals:**
  - `og:type`: website 171 → 222, article 383 → 332.
  - JSON-LD parse errors: 0.
  - `npm run test:seo`: 1,211/1,211.
  - Live validator: 2,734/2,734.

### Social metadata (brief §6)

- **Page-specific share images:**
  - Before: 342 pages used one generic site image.
  - After: those pages have their own 1200×630 title card, built from the page's visible H1 and section name, 35–48 KB JPEG each.
  - Result: 557/559 pages have a page-specific image, with 340 distinct cards; `twitter:image` matches `og:image` on all pages.
  - 2 Los Angeles and Las Vegas location pages still use a generic `hero-bg` image (see section 5).
- **How the cards are chosen:** `config/metadata.ts` uses a card only when a page's own image is missing or generic. Real page images always win.

### Visible dates (brief §7)

- **The problem:** 221 pages showed the placeholder "2025-06-23" as their only date. The sections were:
  - locations
  - comparison
  - glossary
  - how-to
  - listicles
  - news
  - partners
  - templates
  - tools
  - calculators
- **The fix:** they keep the published date and now also show **"Updated &lt;date&gt;"**. That date comes from the page's last git content change, the same date the sitemap uses.
- **Schema:** Article `dateModified` uses the same date.
- **Result:** 221/221 show it. Example: `/listicles/best-blockchain-for-finance` reads "Published 2025-06-23 · Updated December 15, 2026".
- **Not changed:**
  - No dates were invented.
  - No authors were added.
  - Process and some resource pages show no visible date at all and were left alone.
- **DeFi lending case study:** already "Illustrative Case" with no $48M claim in the page. The hub table keeps its "Modeled outcome" column, which is labelled as modelled.

### Images (brief §4)

On a 390 px mobile viewport at 2× DPR, 10 representative pages were scrolled fully:

- 0 downloaded images over 100 KB;
- 0 images without width and height;
- 0 lazy-loaded images above the fold.

No image changes were needed. The 18 Dec AVIF/srcset work already covers this.

### JavaScript (brief §5)

Two causes were found and fixed:

1. **Every page imported the sitemap module.**
   - `contentLastmod` lived in `lib/sitemap.ts`, which imports every page module.
   - Any page that imported it pulled every template's client components into its bundle. The case-study pages had this since earlier today; the new date helper briefly did too.
   - Fix: it moved to `lib/content-lastmod.ts`.
2. **Every inner page prefetched the homepage.**
   - The navbar logo and breadcrumb "Home" links are in the first viewport, so each inner page downloaded the homepage's section bundle (94 KB) in the background.
   - Fix: `prefetch={false}` on the 32 links to `/`. The links themselves are unchanged, and the homepage still loads normally on click.

Mobile JS, local build at 390 px, page fully scrolled. Sizes are decoded KB; "unused" is from Chrome coverage:

| Page | JS before | JS after | Unused before | Unused after |
|---|---|---|---|---|
| /case-studies/defi-lending-protocol | 1,373 | 645 | 1,174 | 463 |
| /listicles/best-blockchain-for-finance | 1,668 | 1,403 | 1,402 | 1,137 |
| /comparison/solidity-vs-vyper | 1,387 | 1,257 | 1,122 | 993 |
| /enterprise-blockchain-solutions | 1,749 | 1,349 | 1,433 | 1,034 |
| /blogs/blockchain-grant-milestone-verification | 1,276 | 1,146 | 966 | 836 |
| / (home) | 1,423 | 1,423 | 1,042 | 1,042 |
| /industries | 1,605 | 1,605 | 1,289 | 1,289 |

**Time to Interactive** was not measured: Lighthouse was not run, and the local server has no network latency. Measure TTI with PageSpeed Insights after a deploy.

## 3. Files changed

| Area | Files |
|---|---|
| **Schema** | `lib/structured-data.ts`; `app/locations/[slug]/page.tsx`; `app/case-studies/[slug]/page.tsx`; `app/faqs/[slug]/page.tsx`; `app/hire/[slug]/page.tsx`; `app/services/[...slug]/page.tsx` |
| **Dates: helpers** | `lib/reviewed-date.ts` (new); `lib/content-lastmod.ts` (new); `lib/sitemap.ts` (import only) |
| **Dates: page routes** | 12 slug pages under `app/{calculators,comparison,glossary,howto,listicles,locations,news,partners,process,resources,templates,tools}/[slug]/page.tsx` |
| **Dates: components** | `HowToSidebar`, `ListicleSidebar`, `CalculatorHero`, `GlossaryHero`, `TemplateHero`, `ToolHero`, `LocationDetailPage`, `PartnerDetailPage`, `ProcessHero` |
| **Dates: types** | `dateModified?` added in `lib/{calculators,process,location,partner,tools}.ts` |
| **Share images** | `scripts/og-cards/generate.mjs` (new); `data/og-cards.generated.json` (new); `public/og/*.jpg` (340 new); `config/metadata.ts` |
| **JavaScript** | `prefetch={false}` on links to `/` in 31 files (navbar, footer, breadcrumbs and heroes) |
| **Brand** | 243 files (see §2); `scripts/check-titles.cjs` |
| **Copy** | `data/comparisons.js` (4 "for 2025" strings) |
| **Reports** | this file; `reports/OWNER-DECISIONS.md` items 13–15 |

The user committed most of these changes during the work, in commits `298e4686` and `b6a6f9f4`. The remaining uncommitted edits are:

- the `lib/sitemap.ts` import line;
- the prettier formatting of the 2 new lib files and the og-cards script;
- the two reports.

## 4. Validation run on the final build

- `npx tsc --noEmit`: clean.
- `npm run build`: passed with no errors or warnings.
- `npm run check:titles`: 554 pages; 0 duplicates, 0 over length, 0 missing brand.
- `npm run test:seo`: 1,211 passed. `scripts/seo-validate.cjs --base http://localhost:3110`: 2,734 passed.
- Crawl of 554 pages: 0 broken internal links; 0 missing assets out of 2,145 image and share-image references.
- SSR: all checks read the server HTML (no JS). FAQ, dates, H1 and schema are present in it.
- ESLint on the new files: clean. Changed files show only the existing `react-refresh/only-export-components` warnings and the existing line-ending issues.
- Port 3110 was freed after each build.

## 5. Remaining issues

- **Owner items:**
  - confirmation of the brand spelling for the parent and sister companies;
  - OpenSea and BNB Chain logos;
  - the 410 page title;
  - 7.4 MB of unreferenced originals.

  See `reports/OWNER-DECISIONS.md` §13–15.
- **Two location pages** (Los Angeles, Las Vegas) still have the generic `/media/hero-bg.webp` share image. Adding `hero-bg` to the generic list in `config/metadata.ts` and `scripts/og-cards/generate.mjs`, then regenerating, would give them cards.
- **New pages need cards:** after a new page is added, rerun `node scripts/og-cards/generate.mjs --base http://localhost:3110` against a local build, then rebuild.
- **JavaScript still to do:**
  - Service templates (11 components) load framer-motion (~128 KB decoded) for entrance animations. Moving them to `LazyMotion`/`m`, or to CSS, is the next-largest saving. It was not done because it is a broad component rewrite.
  - Pages still prefetch `/contact` and their hub pages. That is intended.
- **Production check:** re-check on production after a deploy with PageSpeed Insights (mobile), Google's Rich Results Test (location, case-study and FAQ hub pages) and a share-preview debugger (one card per section).
