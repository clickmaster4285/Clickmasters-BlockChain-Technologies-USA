# 10 — Quality Review

**Reviewed:** `08-recommended-page-draft.md`, `11-page-content.md`, `registration.json`, the generated images and a dry-run build of the page JSON, 5 December 2026.

## 1. What was produced (no shared files edited)

| File | Content |
|---|---|
| `content/blockchain-engineering-seo/` | Files 01–11, README, `registration.json` |
| `scripts/content-images/pages/blockchain-engineering.mjs` | 10 images (hero, 8 section diagrams, OG) |
| `public/images/blockchain-engineering/` | 9 diagrams as 3840×2160 lossless WebP + `-1920` copies; OG 1200×630 |

Not edited: `scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, `config/*`, `nav-config.ts`, `app/`. No build, commit or deploy.

## 2. Verification run (5 Dec 2026)

| Check | Result |
|---|---|
| Dry-run of `build.mjs` (scratch copy with `PAGES = [registration.json]`, output to scratch dir) | **15 sections, 12 FAQs**; `[CONFIRM]` in JSON = 0; hero = lead paragraph, CTA, bullets, at-a-glance quote; Related = `related`, FAQ = `faq`, closing = `cta` |
| Image placement | All 8 `images[].heading` values matched (1 on an H3, 7 on H2s); no "no heading matches" error |
| Word count (dry-run JSON) | ~3,280 words body incl. tables and hero; ~600 words of FAQ answers |
| Internal links | 27 destinations + /contact, all 200 on port 3000; `/service/blockchain-engineering` itself 404 until registered |
| External citations | 13 links; 5 opened today, 8 re-used from the 4 Dec 2026 startups fact-check (file 06) |
| Forbidden words / British spelling | 0 in page copy and the diagram module |
| Images | 10 generated and inspected; layer-stack spacing and platform-table text alignment fixed; Holesky label corrected to "shutdown announced" |

## 3. SEO SCORE (editorial rubric, not a tool score)

"Before" scores the current state: the nav heading has no page (committed nav: no link; working tree: links to a 404). Nothing can rank for the topic.

| Criterion | Max | Before (no page) | New page | Justification |
|---|---|---|---|---|
| Search intent & coverage | 20 | 0 | 18 | Definition for the informational head term; router for nav visitors; layers, platform, lifecycle, security, operations, costs for buyers; −2 no verified case study |
| Keyword & on-page | 15 | 0 | 13 | Primary in title, H1, first sentence, CTA H2; child primaries avoided; −2 head term "blockchain engineering" is informational and hard for a service page |
| Depth & originality | 15 | 0 | 13 | Terms table, need-based router and layer-owner map are not on any competitor page; 9 original diagrams |
| E-E-A-T & accuracy | 15 | 0 | 12 | arXiv survey, LF/LF DT, CertiK, Chainalysis, Sherlock, Immunefi, EF, ethereum.org, OpenZeppelin; prices traced to site pages; −3 company claims pending [CONFIRM], no named client |
| Structure & AEO | 10 | 0 | 9 | Definition sentence, at-a-glance, five tables, numbered lifecycle, standalone FAQ answers |
| Internal linking | 10 | 1 | 9 | Nav heading is the only signal today. New: 27 destinations, each child ≥3 links; −1 inbound pending |
| Structured data & technical | 5 | 0 | 4 | Service + BreadcrumbList + FAQPage (12) expected from the template; −1 not render-checked |
| Conversion | 5 | 0 | 5 | Two CTAs, low-commitment architecture review, ownership promise, three-step close |
| Freshness | 5 | 0 | 5 | CertiK H1 2026, Sherlock Nov 2026, Glamsterdam status Dec 2026, Fusaka, Holesky, Defender |
| **Total** | **100** | **1** | **88** | |

### Scorecard vs best competitors (file 02, same rubric)

| Criterion | ScienceSoft (best agency) | Toptal | Nethermind (core) | New page |
|---|---|---|---|---|
| Intent | 15/20 | 13/20 | 12/20 | 18/20 |
| Keyword/on-page | 12/15 | 11/15 | 11/15 | 13/15 |
| Depth | 12/15 | 9/15 | 12/15 | 13/15 |
| E-E-A-T | 13/15 | 11/15 | 13/15 | 12/15 |
| Structure/AEO | 7/10 | 6/10 | 5/10 | 9/10 |
| Internal links | 9/10 | 7/10 | 4/10 | 9/10 |
| Technical | 4/5 | 4/5 | 3/5 | 4/5 |
| Conversion | 5/5 | 4/5 | 2/5 | 5/5 |
| Freshness | 3/5 | 1/5 | 2/5 | 5/5 |
| **Total** | **80** | **66** | **64** | **88** |

ScienceSoft keeps the edge on named clients, certifications and awards; this page leads on definition, need-based routing, cross-layer security data and post-launch operations.

## 4. Fixes applied during review

1. Settlement case-study link replaced by the `/case-studies` hub labeled "illustrative": individual case-study pages do not carry an illustrative label in their copy (the badge comes from the nav).
2. "Hyperledger Besu" → "Besu" with the 2024 rename stated (Linux Foundation release).
3. Testing-sprint length aligned with the QA page (2–5 weeks, was a guessed 2–4 [CONFIRM]).
4. Audit duration replaced by "set by the audit firm; book weeks ahead" (no single source).
5. [CONFIRM] added to the FAQ mention of post-launch support pricing.
6. Diagram fixes (§2).

## 5. `[CONFIRM]` items for the company

1. "Building blockchain systems since 2014" and "1,000+ projects".
2. "Mutual NDA before the first call."
3. STRATA method name (phases are the `/process` phases).
4. Post-launch support from $5,000 a month.
5. Not marked on the page but company quotes, not market data: enterprise pilot $100K–$200K (cost guide H2; style guide says $80K entry), testnet MVP $40K–$90K, single contract $10K–$40K.

## 6. Removed or avoided claims

No existing page, so nothing removed. Avoided: market-size forecasts, salary data, unverified client names, "verified" case studies, Clutch average cost (snippet only), Glamsterdam mainnet date.

## 7. Unresolved issues

- Page not registered; `/service/blockchain-engineering` is a 404 while the working-tree nav already links to it.
- Enterprise pilot price differs between style guide §5 ($80K entry) and `/cost/enterprise-blockchain-cost` ($100K–$200K); the page follows the cost guide.
- `/cost/blockchain-development-cost` shows single audited contracts at $8K entry / $20K–$60K mid, while startups and this page say $10K–$40K incl. review. Compatible but presented differently.
- Legacy `/service/complete-blockchain-services-overview` competes as a generic hub (file 05 §4).
- Sibling-pillar cross-links pending until they are live.
- No render check of the page itself (not registered); Core Web Vitals not measured.

## 8. Maintenance and re-verify dates

| Item | Re-verify |
|---|---|
| Glamsterdam mainnet date (ethereum.org) | Monthly until set |
| CertiK / Chainalysis full-year 2026 loss figures | January 2027 |
| Sherlock audit pricing reference | Every 6 months |
| Child-page prices (mobile, architecture, QA, process) | Whenever a child page changes |
| Fabric / Besu releases (LF Decentralized Trust) | Every 6 months |
| Search Console review | 8–12 weeks after deploy |
