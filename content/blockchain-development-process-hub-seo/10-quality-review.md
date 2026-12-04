# 10 — Quality Review

**Reviewed:** `11-page-content.md`, the generated `data/content-pages/blockchain-development-process-hub.json` and the local render, 4 December 2026.

## 1. What was applied to the repository

| File | Change |
|---|---|
| `app/process/page.tsx` | Renders the content page when `/process` is registered; metadata from the content page; `/process/page/N` (N > 1) → permanent redirect to `/process`. Legacy listing kept as fallback |
| `components/process/ProcessLibrary.tsx` | New: all 12 guides on one page as H3 cards; rewritten guides show their current H1 and meta description |
| `scripts/content-pages/pages.mjs` | New entry `blockchain-development-process-hub` (path `/process`, slot `library`, hero, 7 section images) |
| `data/content-pages/index.ts` | Import and registration |
| `data/content-pages/blockchain-development-process-hub.json` | Generated (17 sections, 12 FAQs) |
| `config/title-overrides-2026.ts`, `config/description-overrides.ts` | New `/process` entries (CRLF preserved) |
| `scripts/content-images/pages/blockchain-development-process-hub.mjs`; `public/images/blockchain-development-process/` | 9 images (8 diagrams, 1 OG) |
| `content/blockchain-development-process-hub-seo/` | Files 01–11 and README |

No build, commit or deploy.

## 2. Verification run (4 Dec 2026)

| Check | Result |
|---|---|
| `build.mjs` | 17 sections, 12 FAQs; `[CONFIRM]` in JSON = 0; no other JSON changed |
| `npx tsc --noEmit -p .` | 0 errors |
| Forbidden words and British spellings | 0 |
| Internal links (26 destinations + 12 cards) | All 200, all in the sitemap |
| External citations (7) | 7 of 7 return 200; The Block (403 to curl) replaced by Chainalysis |
| Figures re-checked on source pages | CertiK, TRM, Chainalysis, Sherlock (3 figures), TekRevol table: all found |
| Images | 9 generated and inspected; timeline label overflow and OG labels fixed |
| Render (port 3000) | 200; title, meta, canonical, OG as specified; 1 H1 / 19 H2 / 24 H3; FAQPage 12; 12 guide links; `/process/page/2` → 308 `/process` |
| Overrides | CRLF preserved (0 LF-only lines) |

## 3. SEO SCORE (editorial rubric, not a tool score)

| Criterion | Max | Current page | New content | Justification |
|---|---|---|---|---|
| Search intent & coverage | 20 | 5 | 18 | Current: H1 promises a process, page shows cards. New: phases, outputs, gates, timeline, cost, security, project types, library, start checklist; −2 no own delivery data |
| Keyword & on-page | 15 | 7 | 14 | Keyword in title, H1, first sentence, H2s, file names; card H2s → H3 |
| Depth & originality | 15 | 3 | 13 | ~190 → ~2,600 words + 690 FAQ words; gate model, security-by-phase table, project router, 8 original diagrams; −2 phases summarized, depth sits in guides |
| E-E-A-T & accuracy | 15 | 3 | 12 | Current: unsupported claims, stale excerpts. New: 7 dated sources, all checked; −3 company claims and prices pending, no named author |
| Structure & AEO | 10 | 3 | 10 | Definition card, summary table, timeline and cost tables, standalone FAQs |
| Internal linking | 10 | 6 | 10 | 12 cards before; now 26 contextual destinations plus cards, routed by phase and project type |
| Structured data & technical | 5 | 2 | 4 | FAQPage added, page OG image, pagination duplicate removed; −1 duplicate BreadcrumbList, no ItemList |
| Conversion | 5 | 2 | 5 | Scoped CTA, reply promise, what-to-send checklist, phase prices |
| Freshness | 5 | 1 | 5 | H1 2026 data, Defender shutdown, Glamsterdam testnet; guides marked as being updated |
| **Total** | **100** | **32** | **91** | |

### Scorecard vs best competitors (file 02, same rubric)

| Criterion | TekRevol cost guide | ScienceSoft guide | New page |
|---|---|---|---|
| Intent | 17/20 | 16/20 | 18/20 |
| Keyword/on-page | 13/15 | 13/15 | 14/15 |
| Depth | 13/15 | 12/15 | 13/15 |
| E-E-A-T | 11/15 | 11/15 | 12/15 |
| Structure/AEO | 9/10 | 8/10 | 10/10 |
| Internal links | 7/10 | 7/10 | 10/10 |
| Technical | 4/5 | 3/5 | 4/5 |
| Conversion | 4/5 | 4/5 | 5/5 |
| Freshness | 5/5 | 3/5 | 5/5 |
| **Total** | **83** | **77** | **91** |

TekRevol keeps the edge on a worked budget example; the new page leads on gates, security across phases, the project-type router and the linked guide library.

## 4. Fixes applied during review

1. The Block citation (403 to automated checks) replaced by Chainalysis's own report; the Bybit sentence now says only what the sources support.
2. arXiv 2105.05460 dropped: it reviews blockchain governance, not lifecycles.
3. Timeline diagram: last label overflowed the frame; axis narrowed.
4. OG labels changed to match the six phases.

## 5. `[CONFIRM]` items for the company

1. "Building blockchain systems since 2014".
2. "Mutual NDA before the first call".
3. Phase prices: architecture sprint $8,000–$20,000; full architecture $25,000–$60,000; testing sprint $12,000–$35,000; support from $5,000 a month (same figures as the architecture, QA and startups pages).

## 6. Removed or corrected

- Generic benefit cards and stats-card claim
- "Each guide explains … cost considerations"
- Stale card titles and excerpts for the three rewritten guides
- Nine-per-page pagination and `/process/page/2`

## 7. Unresolved issues

- **PROVE name clash:** the startups page ("PROVE Delivery Method") and the QA page ("PROVE Testing Method") use the same name for different methods. Rename one before confirming either.
- Nine legacy guides (~870–1,060 words each, dated June 2025) still carry unsourced figures such as "$6B+ in exploits"; they need the same rewrite.
- Homepage shows four steps, services page and hub six phases.
- Duplicate how-tos: how-to-build-web3-app / how-to-build-web3-application; how-to-conduct-smart-contract-audit / how-to-conduct-smart-contract-audit-process.
- Duplicate BreadcrumbList from the site template; no ItemList for the library.
- Inbound anchor changes in file 09 §6.
- Core Web Vitals not measured.

## 8. Re-verify dates

| Item | Re-verify |
|---|---|
| CertiK, TRM, Chainalysis 2026 full-year reports | January 2027 |
| Sherlock audit pricing reference | Every 6 months |
| Glamsterdam mainnet date | Each quarter |
| Phase prices and durations vs service pages | Whenever a service page changes |
| Search Console review | 8–12 weeks after deploy |
