# 10 — Quality Review

**Reviewed:** `08-recommended-page-draft.md`, `11-page-content.md`, the generated `data/content-pages/blockchain-qa-testing-strategy.json` and the local render, 4 December 2026.

## 1. What was applied to the repository

| File | Change |
|---|---|
| `scripts/content-pages/pages.mjs` | New entry `blockchain-qa-testing-strategy` (path, h1, breadcrumb, meta, hero, 9 section images) |
| `data/content-pages/index.ts` | Import and registration |
| `data/content-pages/blockchain-qa-testing-strategy.json` | Generated page (18 sections, 12 FAQs); the content page now replaces the legacy service template at this URL |
| `config/title-overrides-2026.ts` | New: "Blockchain Testing Services and QA \| Clickmasters" |
| `config/description-overrides.ts` | New description (154 chars) |
| `scripts/content-images/pages/blockchain-qa-testing-strategy.mjs`; `public/images/blockchain-qa-testing-strategy/` | 11 images (10 diagrams, 1 OG) |
| `content/blockchain-qa-testing-strategy-seo/` | Files 01–11 and README |

The legacy entry in `data/services.ts` was not edited; it may still feed listing cards, but no longer renders at this URL. No build, commit or deploy.

## 2. Verification run (4 Dec 2026)

| Check | Result |
|---|---|
| `build.mjs` | 18 sections, 12 FAQs; `[CONFIRM]` in JSON = 0 |
| `npx tsc --noEmit -p .` | 0 errors |
| Forbidden words and British spellings | 0 |
| Internal links (21 destinations) | All 200; all in the sitemap except `/service/dapp-development` |
| External citations (27 unique) | 27 of 27 return 200 to curl |
| Snippet-sourced claims spot-checked against source pages | Euler, Penpie, Resupply, QASource, EVMbench, re-evaluation, bankrun: 3 corrections made (§4) |
| Images | 11 generated and inspected; no overlaps |
| Render check (port 3000) | 200; title, meta, OG and H1 as specified; At a glance; 32 image URLs (incl. srcset); anchor `#the-prove-testing-method`; code block renders; 20 H2 / 12 H3; Service, BreadcrumbList ×2, FAQPage (12); `[CONFIRM]` = 0; legacy template blocks ("Technical deliverables", "Quick estimate") gone |
| Overrides files | CRLF preserved (0 LF-only lines) |

## 3. SEO SCORE (editorial rubric, not a tool score)

| Criterion | Max | Current page | New content | Justification |
|---|---|---|---|---|
| Search intent & coverage | 20 | 6 | 18 | Current: four visible test types, no offer. New: scope, evidence, measures, techniques, invariants, forks, wallets, Solana, audit/bounty, AI, deliverables, method, price; −2 no named client case or sample report |
| Keyword & on-page | 15 | 6 | 13 | Old meta = title; generic H1. New: keyword in title, meta, definition, H2s; −2 H1 leads with "QA" variant rather than the exact primary phrase |
| Depth & originality | 15 | 4 | 14 | ~410 → ~4,000 words incl. FAQs; incident-to-test table, technique table, working invariant example, 10 original diagrams |
| E-E-A-T & accuracy | 15 | 2 | 12 | Current: false "industry standard", shut-down product, no sources. New: CertiK, TRM, Halborn, Trail of Bits, Dedaub, BlockSec, Foundry, EF, EIPs, Immunefi, Sherlock; −3 company claims and prices pending, no named QA lead |
| Structure & AEO | 10 | 3 | 9 | Definition card, tables, deliverables list, standalone FAQs |
| Internal linking | 10 | 3 | 9 | Template cards and dead entry links → 21 contextual destinations; −1 inbound links pending |
| Structured data & technical | 5 | 2 | 4 | Page OG image; FAQPage 1 → 12; −1 duplicate BreadcrumbList |
| Conversion | 5 | 2 | 5 | Four priced offers, review CTA, next steps, fit filter |
| Freshness | 5 | 1 | 5 | H1 2026 loss data, 2026 incidents, Glamsterdam on Sepolia (Oct 2026), Defender shutdown (Jul 2026), current testnets and tools |
| **Total** | **100** | **29** | **89** | |

### Scorecard vs best competitors (file 02, same rubric)

| Criterion | Protofire QA | ethereum.org testing | New page |
|---|---|---|---|
| Intent | 17/20 | 13/20 | 18/20 |
| Keyword/on-page | 13/15 | 13/15 | 13/15 |
| Depth | 12/15 | 13/15 | 14/15 |
| E-E-A-T | 13/15 | 14/15 | 12/15 |
| Structure/AEO | 9/10 | 8/10 | 9/10 |
| Internal links | 8/10 | 9/10 | 9/10 |
| Technical | 3/5 | 4/5 | 4/5 |
| Conversion | 4/5 | 0/5 | 5/5 |
| Freshness | 5/5 | 5/5 | 5/5 |
| **Total** | **84** | **79 (75 after intent penalty)** | **89** |

Protofire keeps the edge on named clients (CoW Protocol, Chainlink) and wallet-release detail; ethereum.org on authority. This page leads on method breadth (invariants, mutation, formal-verification fit, Solana), incident evidence, audit evidence and published prices.

## 4. Fixes applied during review

1. The meta description was shortened from 169 to 154 characters and the title from 61 to 49.
2. Euler: "the change had been audited" was removed; the cited page does not say it.
3. Resupply: $9.6M → $9.8M and "10M reUSD" → "the market's funds", to match the cited Halborn page.
4. EVMbench: figures now cite the arXiv abstract (45.6% detection; no end-to-end exploit on 22 real incidents); the FAQ no longer says agents "miss most" vulnerabilities, since the re-evaluation detected up to 65%.
5. Balancer stated as "more than $100M", not $128M, because figures conflict.
6. "Your losses risk" typo corrected.

## 5. `[CONFIRM]` items for the company

1. "Building blockchain systems since 2014" and "1,000+ projects".
2. "Mutual NDA before the first call."
3. The PROVE method: its name, stages, outputs and durations.
4. Testing prices:
   - Test strategy review: $4,000–$10,000 over 1–2 weeks.
   - Audit-readiness testing sprint: $12,000–$35,000 over 2–5 weeks.
   - dApp release QA: $8,000–$20,000 to set up over 2–4 weeks, then per release.
   - Ongoing QA retainer: from $6,000 a month.

## 6. Removed or corrected claims

- "95%+ line coverage is the industry standard minimum"
- `--fuzz-runs 10000` "for thorough coverage"
- OpenZeppelin Defender integration
- "Tenderly Web3 Actions" pseudo-config
- Truncated Uniswap pool address and undefined Playwright helpers
- Template timeline, "Quick estimate" and deliverables
- Dead internal links in the legacy entry

## 7. Unresolved issues

- `/service/dapp-development` is missing from the sitemap.
- The BreadcrumbList is duplicated by the site template.
- Four site pages still call 95% line coverage a standard, and three audit-preparation checklists overlap (file 05 §3).
- `/comparison/hardhat-vs-foundry` predates Hardhat 3's stable release (May 2026); `/howto/how-to-set-up-blockchain-monitoring` still lists The Graph's hosted service.
- Inbound links from the development, architecture, DeFi and startups pages (file 09 §6).
- No named client case study or sample report; adding one would lift E-E-A-T.
- Core Web Vitals have not been measured.

## 8. Maintenance and re-verify dates

| Item | Re-verify |
|---|---|
| CertiK, TRM and Halborn 2026 full-year reports | January 2027 |
| Sepolia end-of-life status; Glamsterdam mainnet date | Each quarter |
| Foundry, Hardhat, Echidna, Medusa, Halmos, Certora releases | Every 6 months |
| Solana test tooling (LiteSVM, Mollusk, Trident) | Every 6 months |
| AI-auditing benchmarks | Every 6 months |
| Sherlock audit price reference; Immunefi payout data | Every 6 months |
| Search Console review | 8–12 weeks after deploy |
