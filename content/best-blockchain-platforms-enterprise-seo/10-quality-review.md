# 10 · Quality Review

Reviewed 11 December 2026.

## 1. What was applied

| Change | Files |
|---|---|
| Content page registered at the listicle path; route renders it before the legacy template (same pattern as /tools, /howto) | `app/listicles/[slug]/page.tsx` |
| Opt-in `schema: "article"` flag: no Service schema for editorial content pages; default unchanged for every other page | `scripts/content-pages/build.mjs`, `data/content-pages/index.ts` (type), `components/content-page/ContentPage.tsx` |
| Page entry, images, built JSON | `scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, `data/content-pages/listicle-best-blockchain-platforms-enterprise.json`, `data/content-pages/paths.json`, `scripts/content-images/pages/listicle-best-blockchain-platforms-enterprise.mjs`, `public/images/listicles/best-blockchain-platforms-enterprise/` |
| Title and description overrides | `config/title-overrides-2026.ts`, `config/description-overrides.ts` |
| Hub card title, excerpt, hero fields, `dateModified` (sitemap lastmod) | `data/listicles.js` |

## 2. Verification

| Check | Result |
|---|---|
| `node scripts/content-pages/build.mjs` | 19 sections, 10 FAQs; 0 `[CONFIRM]`/`[VERIFY]` in the JSON |
| `node scripts/seo-validate.cjs --static` | 808 passed, 0 failed, 0 warnings |
| `node scripts/check-titles.cjs` | New title 56 chars, not flagged; tool still exits non-zero for 5 older city titles over 561px (pre-existing) |
| `npx tsc --noEmit -p .` | Pass (`tsconfig.tsbuildinfo` restored) |
| ESLint on changed TS/TSX | 0 errors; 2 existing `react-refresh/only-export-components` warnings on the route's `generateStaticParams`/`generateMetadata` exports (same as /tools) |
| Tests | The repo has no test script; none run |
| `npm run build` (production) | Exit 0; `/listicles/[slug]` SSG, revalidate 5m |
| `next start -p 3110` render | 200; title, description, canonical (self), robots `index, follow`; OG + Twitter image = new OG; one H1; one `<main>`; no `id="S:0"`; H2 order as file 11 |
| Structured data | Organization, WebSite, **Article** (headline, datePublished 2026-11-28, dateModified 2026-12-11, image, Organization author), BreadcrumbList (Home › Listicles › Best Enterprise Blockchain Platforms), FAQPage (10, all visible); **no Service** |
| Internal links | 55 unique paths on the rendered page, all 200 |
| External links | All source links 200 (GET, redirects followed) |
| Responsive | 390px and 1440px: no page-level horizontal overflow; all 5 tables in scrollable wrappers; screenshots checked |
| Legacy strings | "Quorum is associated", "24/7", "fixed pilot", "enterprise blockchain service", "Curated List" absent |
| Server cleanup | Stopped by PID after confirming CommandLine; port 3110 free |

## 3. SEO score

| Criterion | Max | Before | After | Justification |
|---|---|---|---|---|
| Search intent & coverage | 20 | 9 | 18 | Shortlist, types, method, matrix, five profiles, Fabric vs Besu, industries, status changes, stack, cost, vendors; −2 no head-to-head depth on Ethereum vs Fabric or Fabric vs Corda (owned by comparison pages) |
| Keyword & on-page | 15 | 6 | 13 | Primary in title, H1, answer, alt; stuffing removed; one H1, 19 H2s (from 48); −2 no volume data, "2026" needs yearly refresh |
| Depth & originality | 15 | 5 | 13 | "What kind of thing" framing, status-change section, privacy-model diagram; −2 no original testing (stated honestly) |
| E-E-A-T & accuracy | 15 | 3 | 13 | 22 primary-source links, dated; method stated; forbidden and experience claims removed; −2 team byline only, Corda detail limited by R3 docs access |
| Structure & AEO | 10 | 4 | 9 | Bold answer, shortlist near top, TOC, 6 tables, 10 standalone FAQs; −1 long matrix on mobile (scrolls) |
| Internal linking | 10 | 2 | 9 | 19 contextual destinations with varied anchors; −1 inbound links recommended, not added |
| Structured data & technical | 5 | 3 | 5 | Article + Breadcrumb + FAQPage valid, no Service, page OG, canonical, sitemap lastmod |
| Conversion | 5 | 3 | 4 | Two CTAs, cost link, consulting link; −1 informational by design |
| Freshness | 5 | 1 | 5 | Every status checked 11 Dec 2026 |
| **Total** | **100** | **36** | **89** | |

Typical competitor (file 02): about 25–30.

## 4. Fixes made during review

- Canton Coin "pays network fees" softened to "utility token" (not stated on pages read).
- Corda commercial-edition wording reduced to "R3 is its commercial steward; confirm terms with R3".
- Rollup fee-drop causal claim removed; capacity increase stated instead.
- Vendor disclaimer names vendors explicitly and excludes AWS (a listed partner).

## 5. Owner to confirm

1. No commercial relationship with LF Decentralized Trust, R3, Digital Asset, the Canton Foundation, Consensys, DTCC, Oracle or Kaleido.
2. Cost rows still match /cost/enterprise-blockchain-cost.
3. Keep the team byline; add a named author or reviewer only with a real profile.
4. "Best for" judgments are acceptable as editorial opinion.

## 6. Problems on other pages (not changed)

- Three near-duplicate comparison pages: /comparison/ethereum-vs-hyperledger, /ethereum-vs-hyperledger-fabric-enterprise, /hyperledger-fabric-vs-ethereum (consolidation candidate).
- `data/listicles.js` id 11 still holds the old `content`/`faqs` arrays (no longer rendered; contain the retired claims). Remove when convenient.
- `content/gsc-keywords/listicles-best-blockchain-platforms-enterprise.md` and its `data/keyword-supplements.json` entry are no longer rendered at this path (content pages do not render supplements); its claims ("client projects", "fixed-scope engagement") remain in the source file.
- /cost/enterprise-blockchain-cost names SAP/Oracle/Dynamics integration prices without stating basis (flagged in earlier packages).
- Any page still recommending GoQuorum or Besu+Tessera privacy is out of date (e.g. legacy md comparison files).
- Content-page images use `loading="lazy"` for the hero too (shared component); worth checking LCP sitewide.

## 7. Re-verify

Quarterly: Fabric and Besu releases, Canton release and foundation wording, ETHBEAT stages, Amazon Managed Blockchain end-of-support (29/30 Sept 2027), R3 product lines. Update "2026" in title and H1 in January 2027.
