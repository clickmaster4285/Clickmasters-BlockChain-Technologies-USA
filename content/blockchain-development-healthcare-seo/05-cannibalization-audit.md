# 05 — Keyword Cannibalization Audit

**Checked:** 3 December 2026, live pages fetched with `curl`. Healthcare-related paths come from the 521-path sitemap list.

## 1. Related pages

| Page | Title / H1 | Intent | Overlap with this page |
|---|---|---|---|
| `/services/blockchain-development-healthcare` | "Blockchain for Healthcare \| Clickmasters"; H1 "Blockchain for Healthcare — Patient Data, Clinical Trials, and Pharma Supply Chain" | Commercial (service) | **High: same intent.** Same use cases (consent, trials, DSCSA, credentialing) and the **same two FAQs word for word**. Its overview claims "DSCSA compliance — 200ms query response, 90% audit cost reduction" and "FDA 21 CFR Part 11 compliant" (unsourced; the 200ms/90% figures come from the illustrative pharma case study). Generic template timeline (discovery 1–2 weeks, build 3–8 weeks) and Web3 integrations (The Graph, Alchemy) that do not fit healthcare |
| `/services/healthcare-data-exchange-blockchain` | "Healthcare Data Exchange Blockchain"; TEFCA and blockchain patient record sharing | Commercial (sub-service) | Medium: consent layer beside TEFCA. States ONC "launched TEFCA in January 2022" (the Common Agreement was published in January 2022; exchange went live 12 December 2023) |
| `/services/blockchain-development-pharmaceutical` | "Blockchain for Pharmaceutical Manufacturers — GMP and CMC Data Integrity" | Commercial (sub-service) | Low: GMP/Part 11 manufacturing records. Claims blockchain satisfies ALCOA+ attributes, which overstates (accuracy cannot come from a ledger) |
| `/services/blockchain-medical-device-manufacturer` | "FDA UDI, DSCSA, and Quality Systems" | Commercial (sub-service) | Low: device registry contract |
| `/services/healthcare-token-burn-mechanisms` | "Concentrated Liquidity Healthcare Tokenomics" | Off-intent | None for this page. Token burns for "healthcare data protocols" do not match the healthcare buyer; not linked |
| `/industries/blockchain-development-supply-chain` | Supply chain traceability (DSCSA owner) | Commercial (industry) | DSCSA: owned there. This page keeps one short H3 and one FAQ, both linking to it |
| `/industries/blockchain-development-insurance` | Claims automation, parametric products | Commercial (industry) | Claims: insurer products owned there; this page covers payer–provider status sharing only |
| `/case-studies/case-study-clinical-trial-blockchain` | "Blockchain for Clinical Trial Data Integrity — FDA 21 CFR Part 11" | Case study | Supports this page. **Labelled on the page: "Illustrative case study: this scenario and its reported metrics are examples only and are not verified client results."** Its meta description still says a CRO "implemented… resolving critical FDA findings" without the label |
| `/case-studies/case-study-supply-chain-blockchain-pharma` | Pharmaceutical supply chain (DSCSA) | Case study | Labelled illustrative; linked from the supply chain page, not here |
| `/services/enterprise-blockchain-solutions`, `/services/blockchain-consulting` | General enterprise / consulting | Commercial | Low; linked as related services |
| `/technologies/hyperledger-development`, `/services/hyperledger-fabric-network-setup` | Platform pages | Commercial (technology) | Low; platform table links to the Fabric setup page |
| `/comparison/on-chain-vs-off-chain-storage` | Comparison | Informational | Supports architecture; linked |

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | This page |
|---|---|---|
| blockchain development for healthcare; healthcare blockchain development company | **This page** | Primary |
| blockchain for healthcare (service phrasing) | This page (recommended); currently also `/services/blockchain-development-healthcare` | See decision 1 |
| HIPAA compliant blockchain; PHI on blockchain; right to amend | This page | FAQs + regulatory H3 |
| healthcare data exchange blockchain; TEFCA consent layer | `/services/healthcare-data-exchange-blockchain` | Summary + link |
| DSCSA blockchain | `/industries/blockchain-development-supply-chain` | One H3 + FAQ, linked |
| GMP / CMC data integrity | `/services/blockchain-development-pharmaceutical` | One sentence + link |
| medical device UDI | `/services/blockchain-medical-device-manufacturer` | One sentence + link |
| insurance claims blockchain | `/industries/blockchain-development-insurance` | Link from the claims H3 |
| clinical trial blockchain case study | `/case-studies/case-study-clinical-trial-blockchain` | Linked once with "illustrative" label |

## 3. Per-overlap decisions

1. **`/services/blockchain-development-healthcare` vs this page.** Genuinely the same intent ("blockchain development/solutions for healthcare"), same FAQs. This page should own the topic: it is now the deeper, sourced version. Recommended owner action: either 301 the service page to this page, or reposition it as a short "engagement and deliverables" page that links here, with its FAQs replaced and the unsourced "200ms / 90% audit cost reduction" and "Part 11 compliant" claims removed. Until then, this page links to it once from "Related Services" with the anchor "Blockchain for healthcare services". Not edited in this task.
2. **`/services/healthcare-data-exchange-blockchain`.** Different depth: a sub-service for TEFCA consent. Keep separate; this page summarises the consent layer and links to it from the consent use case. Owner action: correct "launched TEFCA in January 2022" to the December 2023 go-live.
3. **Supply chain page (DSCSA).** Different intent (multi-party traceability). DSCSA stays there; this page has a short H3 and FAQ 11 that link to it and explicitly avoid repeating dates.
4. **Insurance page.** Different buyer (insurers). This page keeps payer–provider status sharing and links out for insurer products.
5. **Clinical trial case study.** Linked once, labelled "illustrative… not verified client results" in the anchor sentence. Owner action: add the illustrative label to its meta description, which currently reads as a real result.
6. **Pharma and device service pages.** Narrow sub-services; linked from one H3. Owner action: qualify the ALCOA+ claims on the pharma page.
7. **`/services/healthcare-token-burn-mechanisms`.** Off-intent for healthcare buyers; not linked. Owner action: consider noindex or consolidation.

No new pages are recommended.

## 4. Owner actions (not done in this task)

| # | Action | Page |
|---|---|---|
| 1 | 301 to this page, or reposition and remove unsourced figures and duplicated FAQs | `/services/blockchain-development-healthcare` |
| 2 | Fix TEFCA date (go-live 12 Dec 2023) | `/services/healthcare-data-exchange-blockchain` |
| 3 | Add "illustrative" to the meta description | `/case-studies/case-study-clinical-trial-blockchain` |
| 4 | Qualify ALCOA+ and Part 11 claims | `/services/blockchain-development-pharmaceutical` |
| 5 | Review relevance (noindex or merge) | `/services/healthcare-token-burn-mechanisms` |
| 6 | Add inbound links to this page (file 09 §7) | Service, case study, supply chain, insurance pages |
