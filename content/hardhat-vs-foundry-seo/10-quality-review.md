# 10 · Quality Review

Reviewed 11 December 2026.

## 1. What was applied

| Change | Files |
|---|---|
| Comparison route renders a registered content page before the legacy template (same hook as /listicles and /resources) | `app/comparison/[slug]/page.tsx` |
| Page entry (`schema: "article"`), built JSON, path list | `scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, `data/content-pages/comparison-hardhat-vs-foundry.json`, `data/content-pages/paths.json` |
| Images (hero, feature map, fuzz vs invariant, forge script vs Ignition, decision guide, OG) | `scripts/content-images/pages/comparison-hardhat-vs-foundry.mjs`, `public/images/comparison/hardhat-vs-foundry/` |
| Title and description overrides | `config/title-overrides-2026.ts`, `config/description-overrides.ts` |
| Hub card title, excerpt, hero fields, `dateModified` (sitemap lastmod) | `data/comparisons.js` |
| Hub decider no longer says only Foundry fuzzes | `lib/comparison-topics.ts` |

The GSC supplement (`content/gsc-keywords/comparison-hardhat-vs-foundry.md`) no longer renders on this URL (ContentPage has no KeywordSupplement). Its useful sections are merged; its company-practice and sprint claims are dropped. File left in place.

## 2. Verification

| Check | Result |
|---|---|
| `node scripts/content-pages/build.mjs` | 15 sections, 12 FAQs; no `[CONFIRM]`/`[VERIFY]`; all 10 code blocks identical to the source |
| `node scripts/seo-validate.cjs --static` | 808 passed, 0 failed, 0 warnings |
| `node scripts/check-titles.cjs` | New title 59 chars, not flagged; 5 older city titles over 561px (pre-existing) |
| `npx tsc --noEmit -p .` | Pass (`tsconfig.tsbuildinfo` restored) |
| ESLint (`app/comparison/[slug]/page.tsx`, `lib/comparison-topics.ts`) | 0 errors; 2 existing `react-refresh/only-export-components` warnings on `generateStaticParams`/`generateMetadata` |
| Tests | The repo has no test script; none run |
| `npm run build` | Exit 0 (run twice, after the mobile fix); `/comparison/[slug]` SSG |
| `next start -p 3110` render | 200; title "Hardhat vs Foundry: 2026 Solidity Comparison \| Clickmasters"; description as registered; self-canonical; robots `index, follow`; OG + Twitter title and image; one H1; one `<main>`; no `id="S:0"`; 7 images, all with alt text |
| Structured data | Organization, WebSite, **Article** (published 2025-06-23, modified 2026-12-11, Organization author), BreadcrumbList (Home › Comparisons › Hardhat vs Foundry), FAQPage (12, all visible); **no Service** |
| Sitemap | `sitemap-comparisons.xml` lists the URL with lastmod 2026-12-11 |
| Internal links | 48 unique paths, all 200 |
| External links | 29 unique official sources, all 200 (GET, redirects followed) |
| Legacy strings | "production standard", "Declining", "2025?", "Download the Framework Guide", "We write all new", "sprints" absent; "10–100" appears only where the page explains why that claim is unreliable |
| Responsive | 1440px: no overflow. 390px: first run found page width 460px from an inline remapping string; moved into a code block; re-run: page width 390px, 8 tables and 10 code blocks scroll inside their own containers; screenshots checked |
| Server cleanup | Stopped by PID after confirming CommandLine; port 3110 free |

## 3. SEO score

| Criterion | Max | Before | After | Justification |
|---|---|---|---|---|
| Search intent & coverage | 20 | 8 | 18 | All 10 brief phases covered: table, architecture, testing, fuzz/invariant, deployment, performance, ecosystem, 10-scenario matrix, migration, checklist; −2 no first-hand benchmark |
| Keyword & on-page | 15 | 7 | 14 | Primary in title, H1, answer and 3 H2s; year in title; 13 H2s; −1 no volume data |
| Depth & originality | 15 | 4 | 13 | Same-contract code in both tools, property table, deployment side by side, migration consistency and risks; −2 no original measurements |
| E-E-A-T & accuracy | 15 | 2 | 14 | Version-pinned, 29 official sources, wrong Hardhat claims corrected, vendor claim attributed, unverifiable company claims removed; −1 team byline only |
| Structure & AEO | 10 | 4 | 9 | Bold answer, glance table, TOC, 8 tables, 10 labelled code blocks, 12 standalone FAQs; −1 long table on mobile scrolls |
| Internal linking | 10 | 4 | 9 | 11 destinations, varied anchors, existing inbound links kept |
| Structured data & technical | 5 | 2 | 5 | Article + Breadcrumb + FAQPage, page OG, canonical, sitemap lastmod |
| Conversion | 5 | 3 | 4 | Brief's CTA to /contact, service link, contextual service links; −1 informational by design |
| Freshness | 5 | 1 | 5 | Hardhat 3.25.0 and Foundry 1.10.1, Hardhat 2 end-of-life date |
| **Total** | **100** | **35** | **91** | |

No ranking, impression, indexing or click change is claimed from this work.

## 4. Deviations from the brief

- **Title:** brief's title is 71 chars with brand suffix (limit 60). Used "Hardhat vs Foundry: 2026 Solidity Comparison".
- **Meta description:** brief's is 162 chars (limit 155). Same content, 149 chars.
- **Syntax highlighting:** the site's code blocks are monospace with a language label, no colouring, and no highlighter is installed. Adding one would be a new dependency and a site-wide change, which the brief rules out. Not done; owner decision.
- **FAQPage schema:** kept, because the existing system emits it for visible FAQs on every content page. Google currently shows FAQ rich results only for well-known government and health sites, so expect no rich result; the markup matches the visible FAQs exactly.

## 5. Owner to confirm

1. No commercial relationship with Nomic Foundation, the Foundry maintainers or OpenZeppelin (the page says so).
2. Whether to add syntax highlighting site-wide (new dependency).

## 6. Problems found elsewhere (not changed)

- `scripts/content-pages/build.mjs` rewrites any line made only of `[Label]` brackets into a `/contact` link, **inside code blocks too** (a TOML `[profile.default]` line became a link). Avoided here with a trailing TOML comment; no other page has such a line in a code block today. A one-line fix (skip lines inside fences) would prevent it in future.
- The comparison legacy template (`ComparisonArticle`) still serves every other comparison with FAQPage-only schema and no BreadcrumbList.
- `scripts/check-titles.cjs`: 5 city titles over 561px (pre-existing).

## 7. Re-verify cadence

- With each Hardhat or Foundry minor release, or quarterly: versions in the answer and table, defaults (fuzz runs, invariant depth), command flags.
- Before 1 June 2027: Hardhat 2 end-of-life wording (date may move earlier with Hegota).
