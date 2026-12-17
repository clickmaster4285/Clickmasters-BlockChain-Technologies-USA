# 05 — Keyword Cannibalization Audit

**Date:** 3 December 2026. Pages checked against the live sitemap list (521 paths) and the repository data (`data/industries.js`, `data/services.ts`, `data/case-studies.js`). Live titles and meta descriptions fetched with curl. **No other page was edited**; actions below are recommendations for the site owner.

## 1. Related pages

| Page | Live title / meta focus | Overlap with this page |
|---|---|---|
| `/services/blockchain-development-supply-chain` | "Blockchain for Supply Chain \| Clickmasters"; meta: "We build supply chain blockchain solutions: product traceability, supplier compliance, FSMA and DSCSA compliance, and cold chain monitoring." | **High — same intent.** Same topics, same two FAQs (supplier adoption) plus an ROI FAQ with unsourced figures ("audit cost reduction of 80–90%", "reconciliation FTE reduction of 75–90%", "recall scope 3 days → 45 minutes", "payback 11–14 months") and "DSCSA … (200ms query)", "onboarding 2–4 hours" |
| `/industries/blockchain-development-logistics` | "Blockchain Development for Logistics"; shipment tracking, freight automation, carrier compliance | Medium: "traceability", cold chain, FSMA mentions |
| `/industries/blockchain-development-agriculture` | Farm-to-table traceability, crop insurance, commodity trading | Medium: "traceability", FSMA mentions |
| `/industries/blockchain-development-retail` | Product authenticity, crypto payments, NFT loyalty | Medium: anti-counterfeiting / authenticity |
| `/services/blockchain-development-food-safety` | "Blockchain for Food and Beverage Companies"; FSMA traceability | Low-medium: deeper FSMA page (good link target) |
| `/services/blockchain-development-pharmaceutical` | "Blockchain for Pharmaceutical Manufacturers"; GMP/CMC data integrity | Low-medium: deeper pharma page (good link target) |
| `/listicles/best-blockchain-use-cases-supply-chain` | Use cases ranked by maturity | Low: informational list intent |
| `/cost/enterprise-blockchain-cost` | Indicative enterprise costs incl. "Supply chain traceability" row | Low: cost intent |
| `/calculators/supply-chain-blockchain-roi-calculator` | Meta: "Based on actual results from our 12 documented supply chain deployments." | Low intent overlap; **unverified claim in its meta** |
| `/case-studies/case-study-supply-chain-blockchain-pharma` | Illustrative DSCSA scenario | Labelled illustrative; old industry page presented its (different) figures as results |
| `/case-studies/case-study-supply-chain-transparency-coffee` | Illustrative coffee origin scenario | Labelled illustrative |
| `/case-studies/case-study-manufacturing-supply-chain-blockchain` (also reached via 301 from `/faqs/…`) | "Auto Parts Supply Chain Case Study"; illustrative | Labelled illustrative |
| `/services/enterprise-blockchain-solutions`, `/services/hyperledger-fabric-network-setup` | Enterprise/platform builds | Low: technology intent |

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | This page's role |
|---|---|---|
| blockchain development for supply chain; supply chain blockchain development company/services | **This page** | Own |
| blockchain supply chain traceability / provenance (multi-party, manufacturing, pharma, food, consumer goods) | **This page** | Own |
| FSMA 204 blockchain (food-company depth) | `/services/blockchain-development-food-safety` | Summarise + link |
| DSCSA blockchain (pharma depth) | `/services/blockchain-development-pharmaceutical` | Summarise + link |
| shipment tracking, bill of lading, freight, carrier compliance, cold chain in transit | `/industries/blockchain-development-logistics` | One-line route + link |
| farm-to-table, crop, commodity | `/industries/blockchain-development-agriculture` | One-line route + link |
| retail authenticity for consumers, loyalty, crypto payments | `/industries/blockchain-development-retail` | Route; this page keeps manufacturer-side serialization |
| enterprise blockchain cost | `/cost/enterprise-blockchain-cost` | Summary table + link |
| supply chain blockchain use cases (list) | `/listicles/best-blockchain-use-cases-supply-chain` | Link |

## 3. Per-overlap decisions

1. **`/services/blockchain-development-supply-chain` (duplicate intent).**
   - Owner: this industry page (deeper, sourced, and it is the slug the nav and industry index link).
   - Different intent? No. Both target "blockchain for supply chain" commercial searches with the same scope.
   - Recommendation: **301 the service URL to this page**, or reposition it to a narrow service (e.g. "supply chain traceability pilot / EPCIS integration service") with a distinct title. In either case **remove its unsourced ROI FAQ figures and the "200ms" / "2–4 hours" claims**, which are not supported by any verified client result. The new industry page does not link to it.
2. **Logistics page.** Different intent (shipment operations). Keep; this page routes shipment tracking there (intro, cold chain use case, FAQ 12). Owner should make the logistics page link back with an anchor like "multi-party product traceability" (file 09 §6).
3. **Agriculture page.** Different intent (farm-level). Keep; routed in the intro and FAQ 12.
4. **Retail page.** Partly different (consumer-facing). This page keeps serialization and anti-counterfeiting from the manufacturer side; retail keeps consumer-facing authentication, loyalty and payments.
5. **Food-safety and pharmaceutical service pages.** Complementary depth; linked from the matching use cases.
6. **ROI calculator.** Not linked from this page because its meta states "Based on actual results from our 12 documented supply chain deployments", which could not be verified (company to confirm or rewrite).
7. **Illustrative case studies.** The pharma scenario is linked once with an explicit "illustrative, not verified client results" label. The coffee and auto-parts scenarios are not linked (not needed for this page's scope).

## 4. Owner actions (not done in this task)

| # | Action | Priority |
|---|---|---|
| 1 | Decide 301 vs reposition for `/services/blockchain-development-supply-chain`; remove its unsourced ROI figures | High |
| 2 | Rewrite or confirm the ROI calculator meta ("12 documented supply chain deployments") | High |
| 3 | Add inbound links from logistics, agriculture, retail, food-safety and pharmaceutical pages (file 09 §6) | Medium |
| 4 | Remove "since 2022" supply-chain-specific claims and unsourced statistics on logistics/agriculture/retail excerpts when those slugs are upgraded | Medium (handled per slug by other tasks) |

No new pages are recommended: every keyword in file 03 already has an owner.
