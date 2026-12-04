# 10 — Quality Review

**Reviewed:** `08-recommended-page-draft.md`, `11-page-content.md`, the generated `data/content-pages/defi-development-company.json` and the local render, 4 December 2026.

## 1. What was applied to the repository

| File | Change |
|---|---|
| `scripts/content-pages/pages.mjs` | New entry `defi-development-company` (path, h1, breadcrumb, meta, hero, 8 section images) |
| `data/content-pages/index.ts` | Import and registration |
| `data/content-pages/defi-development-company.json` | Generated page (19 sections, 12 FAQs); the content page now replaces the legacy service template at this URL |
| `config/description-overrides.ts` | Description replaced (151 chars). Title override "DeFi Development Company \| Clickmasters" already existed and was kept |
| `scripts/content-images/pages/defi-development-company.mjs`; `public/images/defi-development-company/` | 10 images (9 diagrams, 1 OG) |
| `content/defi-development-company-seo/` | Files 01–11 and README |

The legacy entry in `data/services.ts` was not edited: it still feeds the service list, related-page cards and `generateStaticParams`, but no longer renders at this URL. No build, commit or deploy.

## 2. Verification run (4 Dec 2026)

| Check | Result |
|---|---|
| `build.mjs` | 19 sections, 12 FAQs; `[CONFIRM]` in JSON = 0; other pages' JSON unchanged except the startups JSON (rebuilt to pick up its US spelling fixes) |
| `npx tsc --noEmit -p .` | 0 errors |
| Forbidden words and British spellings | 0 |
| Internal links (24 destinations, 34 links) | All 200 and all in the sitemap |
| External citations (27 unique) | 19 return 200 to curl. One returned 404 (Immunefi Standard blog post) and was replaced with Immunefi's program page (200). Blocked to automated checks: DefiLlama ×2 (403; data taken from its API), Gauntlet on Medium (403), SEC ×2 (403), The Block ×3 (403), CoinDesk (429). The research agent read these, or the facts came from the API |
| Images | 10 generated and inspected; bar-chart caption overflow fixed on the losses chart |
| Render check (port 3000) | 200; title, meta and H1 as specified; At a glance; 19 image URLs (incl. srcset); anchor `#the-capital-delivery-method`; 21 H2 / 31 H3; Service, BreadcrumbList ×2, FAQPage (12); `[CONFIRM]` = 0; no legacy template blocks (Defender, "Technical deliverables") |
| Overrides file | CRLF preserved (289 CRLF, 0 LF-only) |

## 3. SEO SCORE (editorial rubric, not a tool score)

| Criterion | Max | Current page | New content | Justification |
|---|---|---|---|---|
| Search intent & coverage | 20 | 8 | 18 | Current: one truncated paragraph, template blocks, two FAQs. New: build/fork/integrate, protocol types, process, security, rules, costs, chain choice; −2 no named DeFi client or deployed-contract evidence |
| Keyword & on-page | 15 | 6 | 13 | Current H1 without "company", template H2s, generic description. New: keyword in title, H1, meta, definition, H2s; −2 long page, some H2s are generic ("What We Build") |
| Depth & originality | 15 | 3 | 14 | ~310 → ~4,300 words incl. FAQs; license table, incident table, loss-by-cause analysis, 9 original diagrams |
| E-E-A-T & accuracy | 15 | 2 | 12 | Current: three conflicting price sets, "Chainlink TWAP", GLP, deprecated Automation, Defender. New: DefiLlama, GitHub licenses, EIP, Trail of Bits, Pyth, OpenZeppelin, SEC, CFTC; −3 company claims pending, several sources secondary or blocked |
| Structure & AEO | 10 | 2 | 9 | Definition card, decision tables, numbered steps, standalone FAQ answers |
| Internal linking | 10 | 1 | 9 | 0 body links → 24 destinations across the DeFi cluster; −1 inbound pending |
| Structured data & technical | 5 | 2 | 4 | FAQPage had 2 questions. Now 12; −1 duplicate BreadcrumbList |
| Conversion | 5 | 2 | 5 | Strategy call, architecture review, three-step next actions, fit filter |
| Freshness | 5 | 1 | 5 | DefiLlama 4 Dec 2026, incidents through Aug 2026, SEC Apr 2026, CFTC May 2026, Storm retrial order Aug 2026, Chainlink CRE migration, Code4rena wind-down |
| **Total** | **100** | **27** | **89** | |

### Scorecard vs best competitors (file 02, same rubric)

| Criterion | SoluLab (best broad agency) | Protofire perps (best sourcing) | New page |
|---|---|---|---|
| Intent | 18/20 | 15/20 | 18/20 |
| Keyword/on-page | 13/15 | 12/15 | 13/15 |
| Depth | 12/15 | 14/15 | 14/15 |
| E-E-A-T | 10/15 | 14/15 | 12/15 |
| Structure/AEO | 9/10 | 9/10 | 9/10 |
| Internal links | 8/10 | 8/10 | 9/10 |
| Technical | 4/5 | 4/5 | 4/5 |
| Conversion | 5/5 | 3/5 | 5/5 |
| Freshness | 5/5 | 5/5 | 5/5 |
| **Total** | **84** | **84** | **89** |

SoluLab keeps the edge on a named architect and case studies. Protofire keeps the edge on E-E-A-T through its named track record. This page leads on licenses across protocol types, dated incident analysis, admin-key and launch guardrails, audit sequencing with costs, and the 2026 US position. Resolving the `[CONFIRM]` items and adding one verifiable DeFi case study with deployed contract addresses would close the E-E-A-T gap.

## 4. Fixes applied during review

1. Losses-by-cause chart: bottom caption overflowed the frame; bar spacing tightened.
2. Immunefi citation returned 404. Replaced it with Immunefi's program page, and reworded the claim to what that page supports ("commonly pay 10% of funds at risk… with a cap and a minimum").
3. The Block link normalized to `www.theblock.co`.
4. A placeholder cross-reference sentence in the services intro removed.
5. Aave license wording, the SEC 13 Apr 2026 conditions and the CFTC 29 May 2026 description corrected against primary sources; the chair's remark attributed to The Block.
6. The SEC "Innovation Exemption" removed: it covers tokenized NMS stock only, not DeFi.
7. US spelling throughout (license, modeling, favor).
8. Drift row: the "reported 2-of-5 with no timelock" detail was removed after a later fact-check found it rests on a single low-quality source.

## 5. `[CONFIRM]` items for the company

1. "Building blockchain systems since 2014" and "1,000+ projects"; no named DeFi client on the site.
2. "Mutual NDA before the first call."
3. The CAPITAL method: name, outputs and week ranges.
4. Scope and pricing of post-launch risk management (FAQ 12).
5. Cost table: company ranges from the cost guide. Confirm that they reflect current quotes.

## 6. Removed or corrected claims

Featured answer "$80,000–$180,000 single protocol; $300,000–$500,000 suite"; FAQ "$120,000–$260,000"; "Chainlink TWAP"; "Chainlink Automation" harvesting; "GLP-style multi-asset pool"; "death spiral stress test at −70%" as a standard; template "Build 3–8 weeks" and OpenZeppelin Defender; unrendered `md-services.js` case study ($14M TVL) not used.

## 7. Unresolved issues

- `/faqs/defi-development-faq` still says "$150,000–$400,000 minimum production protocol" (file 05 §3).
- `/hire/hire-defi-developer` ("$3.8B/year") and `/process/defi-protocol-security` ("$6B") carry unsourced loss figures.
- Duplicate pages: `/service/defi-stablecoin-mechanisms` vs `/service/defi-stablecoin-mechanics`, and the two "how to build a DeFi protocol" how-tos.
- Duplicate BreadcrumbList (site template).
- Tectonic's loss in the incident table has no inline citation (source in file 06, The Block, 8 Sep 2026).
- Other content pages (media, government, HR, fintech alt texts in `pages.mjs`) still use the British "licence"; site-wide consistency decision needed.
- Inbound links pending (file 09 §6); Core Web Vitals not measured.

## 8. Maintenance and re-verify dates

| Item | Re-verify |
|---|---|
| DefiLlama TVL, category and DEX figures | Quarterly (next March 2027) |
| Uniswap v4 core license change (15 June 2027) | June 2027; update the license table and FAQ 3 |
| Aave V3 MIT conversion (6 March 2027) | March 2027 |
| Roman Storm retrial (April 2027) and Rule 29 ruling | April 2027 |
| GENIUS Act effective date (18 January 2027) and agency rules | January 2027 |
| CLARITY Act reintroduction | January 2027 |
| CFTC perps policy and the CME litigation | Quarterly |
| SEC staff statements (front ends, staking) | Quarterly |
| Sherlock audit pricing reference | Every 6 months |
| Incident table (add major 2026–2027 losses) | Quarterly |
| Search Console review | 8–12 weeks after deploy |
