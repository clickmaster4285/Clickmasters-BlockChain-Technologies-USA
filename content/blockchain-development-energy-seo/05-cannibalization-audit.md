# 05 — Cannibalization Audit

**Date:** 3 December 2026. Pages fetched live with `curl`; titles and meta descriptions as served.

## 1. Related pages

| Page | Title / H1 (live) | Overlap with this page | Intent |
|---|---|---|---|
| `/services/blockchain-development-energy` | "Energy Blockchain: RECs & Carbon Credits \| Clickmasters"; H1 "Blockchain for Energy — RECs, Carbon Credits, and Grid Management" | **High.** Same three topics plus grid management; meta lists REC tokenization, carbon trading, P2P and grid | Service (transactional) |
| `/services/blockchain-energy-solutions` | "Blockchain Development for Energy Companies \| Clickmasters"; meta "…Grid Management and REC Tokenization" | **High.** Title is nearly the industry page's primary keyword; includes REC and microgrid P2P contract code | Service |
| `/services/commodity-tokenization` | "Commodity Tokenization"; H1 covers gold, carbon credits and RECs | Medium: REC/carbon token design | Service |
| `/case-studies/case-study-carbon-credit-tokenization` | "Carbon Credit Tokenization — Voluntary Market Registry on Blockchain" | Medium: the live page's case study topic. **Labelled illustrative** ("this scenario and its reported metrics are examples only and are not verified client results"); its figures differ from the live page's | Case study |
| `/locations/blockchain-development-houston` | "Blockchain Development Company in Houston" | Low-medium: energy section on carbon credits, REC tokenization, commodity contract settlement; names ExxonMobil, Chevron, Shell as companies facing pressure (not as clients) | Local |
| `/locations/blockchain-development-denver` | "Blockchain Development Company in Denver" | Low: one energy and mining line | Local |
| `/industries/blockchain-development-agriculture`, `/services/blockchain-regenerative-agriculture` | Agriculture | Low: soil carbon | Industry/service |
| `/industries/blockchain-development-proptech` | PropTech | Low: IoT energy usage for ESG reporting | Industry |
| `/industries/blockchain-development-government` | Government | None on energy | Industry |
| `/services/asset-tokenization-platform`, `/cost/asset-tokenization-cost` | Tokenization | Low: generic issuance | Service / cost |

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | Reason |
|---|---|---|
| blockchain development for energy | **This page** | Exact slug and industry intent |
| energy blockchain development company / services | `/services/blockchain-development-energy` | Service intent; this page links to it |
| blockchain development for energy companies | **Conflict**: `/services/blockchain-energy-solutions` title. Recommend retitling that page to its service angle (e.g. "Energy Blockchain Smart Contracts: REC and Microgrid Patterns") | Near-duplicate of the industry keyword |
| carbon credit tokenization (service) | `/services/commodity-tokenization` | Token mechanics and reserves |
| REC tokenization contract code | `/services/blockchain-energy-solutions` | Code samples suit a technical service page |
| 24/7 matching, FERC Order 2222, P2P legality, registry consent | **This page** | Industry-level buyer questions; no other page covers them |
| Houston energy blockchain | Houston location page | Local intent |

## 3. Per-overlap decisions

1. **Industry page vs the two energy service pages.** Genuinely different intent only if the service pages stay focused on engagement scope and code. Today both read as general energy pages. Keep this page as the industry hub; link to both with distinct anchors ("blockchain for energy service", "blockchain development for energy companies"). Do not 301 (both have their own service intent), but retitle `/services/blockchain-energy-solutions` to avoid "Blockchain Development for Energy …" in its title. Not edited in this task.
2. **Factual problems on the service pages** (report only, not edited): `/services/blockchain-development-energy` FAQ says blockchain REC retirements count "when the underlying generation is verified by a NERC-certified issuer". NERC does not certify REC issuers; REC issuance is done by tracking systems such as M-RETS and PJM-GATS. `/services/blockchain-energy-solutions` says P2P trading "may require FERC (interstate) or state PUC approval"; retail sales between neighbours are a state matter, and most states restrict them. Its microgrid contract sample settles in USDC per kWh, a design most states would treat as a retail electricity sale.
3. **Case study.** The illustrative label is present on the case study page. The industry page no longer presents it as a result; it mentions it once with the label.
4. **Houston page.** Names ExxonMobil, Chevron and Shell Americas in a way a reader could take as clients; recommend rewording. Its "energy is one of blockchain's highest-ROI application domains" is unsourced. Not edited.
5. **Commodity tokenization.** Distinct (custody and reserves). Linked from the carbon use case.

## 4. Consolidation

No new pages recommended. No consolidation required if the service page title is changed. Inbound links from the two energy service pages and the Houston page to this industry page are listed in file 09.
