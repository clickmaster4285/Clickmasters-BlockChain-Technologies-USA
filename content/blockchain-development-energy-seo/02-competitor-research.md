# 02 — Competitor Research

**Date:** 3 December 2026. **Method:** US web search (search tool, not verified Google positions) for "blockchain development for energy", "energy blockchain development company", "blockchain energy trading platform development", "carbon credit tokenization platform development", "REC trading platform blockchain" and "peer-to-peer energy trading platform development"; pages fetched with `curl` and headings extracted from the HTML. No keyword or rank tool was available.

## 1. SERP make-up

- **Informational guides dominate the head term.** Appinventiv, Consensys, Toptal, IBM, RMI, CB Insights, academic reviews (Scientific Reports 2024, Frontiers 2025, arXiv 2026) and IRENA's 2019 landscape report rank for "blockchain energy" queries.
- **Vendor service pages rank for the carbon and REC long tail**: PixelPlex, SoluLab, Blocktech Brew, Antier, Nadcab, Suffescom, Octal, Blocsys, Hyperlink InfoSystem, Chainscore Labs.
- **Operators and registries appear for REC and P2P queries**: Energy Web, Powerledger, M-RETS/CleanCounts, Xpansiv, PJM-EIS.
- **Dead or redirected ranking URLs** (404 or homepage redirect on 3 Dec 2026): LeewayHertz `/blockchain-in-energy/`, PixelPlex `/blockchain-energy/`, SoluLab `/blockchain-in-energy-sector/`, Blockchain App Factory P2P energy page, ScienceSoft `/blockchain/energy`, Itransition `/blockchain/energy`, Intellectsoft blog, Aetsoft `/solutions/blockchain-energy/`; Antier `/blockchain-in-energy/` and Rejolut `/blockchain-in-energy/` now resolve to generic homepages. Many energy pages from the 2018–2021 wave have been retired, which leaves room for a current page.

## 2. Pages analysed

| # | Company / URL | Type and audience | H1 / structure | Depth (words, approx.) | Use cases | Trust signals | FAQs | Gaps |
|---|---|---|---|---|---|---|---|---|
| 1 | Appinventiv — appinventiv.com/blog/blockchain-in-energy-sector/ | Blog guide for enterprise buyers | "How is Blockchain Disrupting the Energy Sector? Benefits and Use Cases"; benefits, transparency, 10 use cases (P2P, compliance, commodity trading, grid, wholesale, oil and gas, smart meters), challenges, CTA | ~4,900 | Broad | Company stats, awards | 3 | No US regulation, no registries, no failures, no cost; generic benefits |
| 2 | PixelPlex — pixelplex.io/services/tokenization-of-carbon-credits/ | Service page, carbon start-ups and marketplaces | Services (consultation, tokenization, marketplace, investment platform, analytics); 3 success stories; 6-step framework; why us | ~2,300 | Carbon only | Named projects (Circularr, HELO) | No | No registry consent, no Verra position, no US rules |
| 3 | SoluLab — solulab.com/carbon-credit-platform-development-company/ | Service page, enterprises and marketplaces | Services; 12 features incl. multi-registry connector, serial-number binding, credit immobilisation, CCP and CORSIA flags, Article 6 tracking, dMRV; standards; 10-step roadmap | ~4,200 | Carbon, renewables | Standards list, tech stack | Yes | Best on carbon mechanics; nothing on RECs, FERC, P2P, US state law, or when not to build |
| 4 | Blocktech Brew — blocktechbrew.com/carbon-credit-platform-development-company | Service page | Stats (10+, 150+), why carbon platforms, features, process | ~5,000 | Carbon | Unsourced counters | Yes | Unsourced numbers; no regulation |
| 5 | Hyperlink InfoSystem — /case-study/blockchain-renewable-energy-certificate-rec-trading-system | Case-study style landing page | Problem, platform, components, 5-phase strategy, before/after | ~2,800 | REC trading | "80% faster" claim (unsourced) | No | No registry integration detail; unsourced outcomes |
| 6 | Chainscore Labs — /services/depin-and-iot/energy-grid-depin-solutions/cross-border-green-energy-trading-platform | Service page | Capabilities (tokenization engine, cross-chain settlement, oracles, AMM DEX), outcomes, phases, FAQs | ~2,400 | Cross-border green energy trading | "Guaranteed provenance & regulatory compliance" | Yes | Promises compliance; AMM/DEX framing ignores state utility law |
| 7 | Consensys — consensys.io/blockchain-use-cases/energy-and-sustainability | Use-case overview | Benefits; use cases | ~1,800 | P2P, grid assets, RECs | Brand | No | High level, dated |
| 8 | Toptal — "A New Frontier: Blockchain Energy Solutions" (toptal.com insights article) | Long article | ETRM, P2P, Australian market, regulation | ~4,300 | ETRM, P2P | Author | No | Australia-focused, dated |
| 9 | IBM — /think/topics/blockchain-for-renewable-energy-certificates (now redirects to "What is blockchain?") | Explainer | Generic blockchain | ~2,700 | — | Brand | No | REC content no longer served |
| 10 | Alchemy — /blockchain-for/energy (now redirects to a guides index) | — | — | — | — | — | — | Page retired |

## 3. Scorecard (same editorial rubric as file 10, /100)

| Competitor | Intent | On-page | Depth | E-E-A-T | Structure | Links | Tech | Conversion | Freshness | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| SoluLab (carbon) | 15 | 12 | 13 | 9 | 8 | 8 | 4 | 4 | 4 | **77** |
| Appinventiv | 14 | 12 | 11 | 7 | 8 | 8 | 4 | 3 | 2 | **69** |
| PixelPlex (carbon) | 13 | 12 | 10 | 9 | 7 | 8 | 4 | 4 | 3 | **70** |
| Hyperlink (REC) | 12 | 11 | 9 | 5 | 7 | 6 | 3 | 4 | 3 | **60** |
| Chainscore | 11 | 11 | 9 | 4 | 7 | 7 | 3 | 4 | 3 | **59** |

SoluLab is the strongest on carbon mechanics (it already names immobilization, serial binding, CCP and Article 6). No competitor page combines RECs, carbon credits, hourly matching and P2P with US registries and US regulation.

## 4. Gaps and opportunities

1. **US registries by name.** No vendor page explains M-RETS/CleanCounts, PJM-GATS, ERCOT, WREGIS and NAR, or that tokens must lock certificates in them.
2. **Registry consent.** Only SoluLab mentions immobilization; none cites Verra's May 2022 decision.
3. **Hourly matching.** No vendor page covers granular certificates, EnergyTag, PJM-GATS hourly issuance, the GHG Protocol consultation or Section 45V.
4. **US P2P law.** Vendors present neighbour-to-neighbour power sales as a product; none explains public utility definitions or that only 13 states and DC have residential retail choice.
5. **FERC.** None explains the bundled/unbundled REC jurisdiction line or Order 2222 dates.
6. **Failures.** No page discusses Toucan/KlimaDAO, Brooklyn Microgrid's sandbox limits, or retired energy blockchain pages.
7. **Honesty devices.** None has a "not the right fit" section, a no-build option or sourced market figures.
8. **Cost.** Few publish ranges.

## 5. Implications for the draft

Match SoluLab's carbon mechanics, add RECs, hourly matching and DER aggregation, and win on US-specific registry and regulatory accuracy, dated project status, and a fit test. Do not copy wording; no competitor sentence is reused.
