# Priority-based improvement roadmap

Priorities come from the evidence in this audit: commercial value of the page type, size of the gap against the live SERP, and how many pages one fix touches. **No traffic or ranking figures were available**, so the order is a judgement. Once Search Console is connected, re-rank inside each tier by impressions at positions 5–20.

Counts in the master CSV: **Critical 59 · High 278 · Medium 61 · Low 124**. Most "Critical" rows are cannibalization pairs, decided per cluster in `06-cannibalization.md`.

## Before any content work (owner, one-off)

1. **Connect Search Console** (and authorize the keyword tool). Every Critical decision below needs to know which URL Google currently shows. Then export, for the last 28 days against the previous 28: queries at positions 5–20, pages with high impressions and low CTR, and pages losing impressions.
2. **Backlink check** on the consolidation candidates in `06-cannibalization.md`. Without it, do not redirect.

## Critical: fix first

| # | Item | Pages | Why critical | Fix |
|---|---|---|---|---|
| C1 | Duplicate comparison and how-to clusters | 8 clusters, about 25 URLs (`06` items 1, 2, 8, 11 and others) | Several URLs compete for one query; the signals split and the thin duplicates drag down a section that already averages 56/100 | Decide one owner per cluster with GSC; merge, 301 and update internal links. Until then, differentiate titles and H1s |
| C2 | Claims against house rules | 10 tools pages, 5 templates pages, 1 FAQ page, `/technologies/what-is-blockchain`, `/service/crypto-exchange-customer-support` | "24/7", NDA, "compliant", inconsistent years and unsourced percentages are trust and compliance risks | Template edits (tools badge, templates NDA line) plus 3 single-page edits (see `05`) |
| C3 | Related-link anchor text bug | 388 pages (about 4,100 links) | Internal anchors read "Hire Hire …", "Service …", "Calculator … calculator"; that weakens anchor relevance site-wide | One change in `components/RelatedLinks.tsx`: label outside the link |

## High: biggest ranking opportunities

| # | Item | Pages | Evidence | Fix |
|---|---|---|---|---|
| H1 | **Big-city location pages** | 23 `/locations/*` (New York, San Francisco, Chicago, Los Angeles, Austin, Miami, Seattle, Boston…) | About 900 words and no research, while the 16 small-city pages built this month run 4,000–6,400 words. City SERPs are directories with no buying guidance | Rebuild one by one to the city-page standard: local economy, honest remote model, local rules, a "how to compare firms" section and FAQ. Start with the largest markets |
| H2 | **Hire pages** | 20 `/hire/*` | About 700 words. The SERP (Upwork, Toptal, Arc, BairesDev) leads with vetting, time to hire, trial, engagement model and interview process; 15–19 of our 19 pages miss each of these | Merge the duplicates (`06` items 12–14), then rebuild the survivors to answer the hiring questions. Publish only real process facts; no invented rates |
| H3 | **Comparison section** | 60 `/comparison/*` (42 thin, 56 with no sources) | Competitors on head terms are authority sites; the winnable edge is current, sourced and accurate (the Ethereum vs Fabric SERP is still 2017–2020) | After C1, add dated sources and "how we checked" sections, and fix outdated facts. Start with the cluster owners |
| H4 | **Short DeFi and exchange architecture service pages** | About 30 `/service/*` at 450–700 words (perpetuals, options, cold storage, MEV, flash loans, veToken, bridges, liquidation…) | Technical SERPs (AWS, QuillAudits, Trail of Bits, Gemini, Cobo) publish deep explainers | Rebuild each with the package process, or merge the narrow ones into their pillar (DeFi development, crypto exchange development) |
| H5 | **Technology pages** | 13 `/technologies/*` (~1,000 words) | Missing stack terms: Anchor/Rust/SPL for Solana; chaincode, channels, orderer and MSP for Fabric | Expand with stack-specific build, audit and cost sections; link each to its hire and cost pages |
| H6 | **Cost guides: no competitor research** | 11 `/cost/*` | The SERP pattern is a dated 2026 cost guide with hourly rates, cost-by-use-case, hidden and maintenance costs and a calculator; ScienceSoft and Clutch pricing data rank | Competitor review per cost page; add a maintenance/ongoing-cost section and link to the calculators |
| H7 | **Sourcing on editorial pages** | 167 pages with no external link | E-E-A-T; comparisons and news especially | Add primary sources and a dated "sources" block, as on the rebuilt pages |

## Medium

| # | Item | Pages | Fix |
|---|---|---|---|
| M1 | Short meta descriptions | 41 (22 service) | Rewrite to 140–160 characters stating the answer or offer |
| M2 | Keyword not in title or H1 | 21 titles, 98 H1s (`04-keyword-gap.md`) | Fix the real mismatches: `/listicles/best-blockchain-for-finance`, `/listicles/best-blockchain-development-companies`, `/listicles` hub, zkSync supplement query. Leave natural H1s alone |
| M3 | Internal links | 81 recommendations (`07-internal-linking.csv`) | Add contextual links, including to `/service/blockchain-development-sports` and `/service/blockchain-development-publishing-ebooks`, which no non-hub page links to |
| M4 | News freshness | 35 `/news/*`, many with "2025" in the slug | Add a "what changed since" update, or retire items with no search demand (use GSC) |
| M5 | Templates, tools, calculators, FAQs, glossary | 87 pages | Competitor checks per cluster (the audit-checklist cluster is done); clarify download and tool intent |
| M6 | Five city titles over 561 px | chattanooga, columbia-sc, corpus-christi, west-palm-beach, winston-salem | Shorten (owner OK needed) |
| M8 | H2 inflation (card and step titles as H2) | 158 pages, legacy templates | Template change: demote card titles to H3 or styled text |
| M9 | Structured data gaps | 82 pages with a visible FAQ and no FAQPage; 21 location pages with no Service schema | Add FAQPage where the FAQ is visible; add Service with areaServed on location pages |
| M7 | `/tools/contact` vs `/contact`; `/service/resources/blockchain-content-library` misfiled | 2 | Pick one contact page; move or redirect the content library under `/resources` (with GSC check) |

## Low

Legal pages (`/privacy-policy`, `/terms`); pages already rebuilt with research and scoring 80+ (industries, case studies, blogs, most service pillars). Re-check these only when GSC shows a query at positions 5–20 that the page does not answer.

## Suggested order of work

1. C2 and C3 (template fixes, small, site-wide). 2. GSC connection, then the C1 decisions. 3. H1 location rebuilds, largest markets first, one page at a time with the full package. 4. H2 hire merges and rebuilds. 5. H3 comparison owners. 6. H4–H6. 7. Medium items, batched by section.
