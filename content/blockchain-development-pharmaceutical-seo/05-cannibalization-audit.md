# 05 — Cannibalization Audit

**Checked:** 8 December 2026 against `data/services.ts`, `data/industries.js`, `data/content-pages/*.json`, `scripts/content-pages/pages.mjs`, `components/landing/nav-config.ts`, `config/*`, `md/**`, a repo-wide grep for this URL, and the earlier packages `content/blockchain-development-supply-chain-seo/`, `content/blockchain-development-healthcare-seo/`, `content/healthcare-data-exchange-blockchain-seo/`, `content/case-study-supply-chain-blockchain-pharma-seo/`, `content/blockchain-development-healthcare-service-seo/` and `content/blockchain-development-supply-chain-service-seo/`. A rendered-page crawl was not possible (the shared dev server returned 500 on `/services/*`; file 01), so inbound links come from source.

## 1. Decision: distinct. Keep the URL, rebuild it as a content page

The question was whether `/services/blockchain-development-pharmaceutical` owns a buyer and query set that `/industries/blockchain-development-healthcare`, `/industries/blockchain-development-supply-chain`, `/services/healthcare-data-exchange-blockchain`, `/case-studies/case-study-supply-chain-blockchain-pharma`, `/services/blockchain-medical-device-manufacturer` and `/services/blockchain-development-food-safety` do not. It does, provided the page is the pharmaceutical depth page (DSCSA operations plus GMP release evidence) and not a third general traceability or healthcare page.

**Evidence**

1. **Both hubs already delegate here.** The supply chain hub covers DSCSA in one use-case H3 (four sentences, ending "See [blockchain for pharmaceutical manufacturers](/services/blockchain-development-pharmaceutical)"), one regulatory H3 (dates) and one FAQ. The healthcare hub covers DSCSA in one H3 and one FAQ, both of which say DSCSA is covered elsewhere, and its manufacturing-quality H3 links here "for the manufacturing detail". Neither covers 582(g)(1) item by item, verification routing, saleable returns linking, investigation workflow, 3PL status, the ALCOA limits of a ledger, trial supply records or cold chain dispositions.
2. **Ownership already assigned.** Supply chain package 03 ~32 and 05 ~30 (DSCSA depth → this URL); healthcare package 03 ~84 (GMP / CMC → this URL); healthcare data exchange 03 ~34 ("pharmaceutical blockchain" → this URL); the two lightweight service packages (healthcare service 05 ~62, supply chain service 05 ~74) also name this URL as the pharma owner. Redirecting it would orphan those assignments.
3. **Different buyer.** The hubs sell to "manufacturers, pharmaceutical companies, food brands and consumer goods makers" and to "health systems, payers, research sponsors and pharmaceutical companies". This page sells to DSCSA trading partners by role (manufacturer, repackager, wholesale distributor, dispenser, 3PL) and to quality and clinical supply teams, with role-specific dates and obligations.
4. **Different queries.** "DSCSA blockchain", "EPCIS vs blockchain", "VRS blockchain", "saleable returns verification" and "GMP data integrity blockchain" return FDA pilot reports, academic papers and vendor material, not the general "supply chain blockchain" or "healthcare blockchain" SERPs (file 02).
5. **The case study is evidence, not a service page.** `/case-studies/case-study-supply-chain-blockchain-pharma` targets "DSCSA blockchain case study" and tells one distributor story; it does not explain current obligations or fit. Low overlap if this page does not use its figures.
6. **The legacy copy was the problem, not the intent.** It promised DSCSA depth ("beyond DSCSA distribution compliance") and then overstated what a ledger does for ALCOA. The rebuild fixes both.

**Decision:** distinct. Full package, registered as a content page at the same URL. Hubs linked: supply chain (3×: workflow-table intro, EPCIS H2, Related first item) and healthcare (3×: chargebacks row, intro, Related). Head terms kept off: no title, H1 or H2 uses "supply chain blockchain", "blockchain development for supply chain", "healthcare blockchain" or "blockchain development for healthcare"; those phrases appear only as link anchors. "DSCSA" stays in the title because both hub packages expect the depth query to land here.

**Precedent check (duplicates in `data/services.ts`):** earlier service packages (real estate agents, consulting for banks, crypto payment gateway, GameFi) left duplicate legacy records untouched and noted them. The second entry (~line 3002) is **not retired**; recorded for the owner (§5). `data/services.ts` and `config/content-redirects.json` were not edited (owner handles them).

## 2. Related pages

| URL | Title / H1 (8 Dec 2026, from source) | Intent | Overlap | Decision |
|---|---|---|---|---|
| `/industries/blockchain-development-supply-chain` (registered) | "Blockchain Development for Supply Chain" / traceability and provenance | Cross-industry traceability: FSMA 204, DSCSA, UFLPA, EU rules | **Medium on DSCSA** (one use-case H3, one regulatory H3 with the same dates, one FAQ "Can blockchain help with DSCSA compliance?") | **Keep and differentiate.** Hub. This page goes deeper (582(g)(1) items, VRS, returns, investigations, 3PLs) and words its FAQ differently ("Does DSCSA require blockchain?"). Both pages now state the 27 Nov 2027 small-dispenser date |
| `/industries/blockchain-development-healthcare` (registered) | "Blockchain Development for Healthcare: Consent, Records and Trials" | Consent, access audit, clinical trial data, chargebacks | Low–medium: DSCSA H3 and FAQ (both defer elsewhere); Part 11 H3; clinical trial data integrity H3 | Keep. Linked as hub for chargebacks and trial data integrity. This page covers Part 11 only for GMP release evidence and trials only for supply logistics |
| `/services/healthcare-data-exchange-blockchain` (registered) | Healthcare data exchange (TEFCA, FHIR, consent) | Clinical data exchange | None on DSCSA | Keep; linked in Related |
| `/case-studies/case-study-supply-chain-blockchain-pharma` (registered) | "Pharmaceutical Supply Chain: DSCSA Traceability on Hyperledger Fabric and 90% Lower Audit Cost" | Case study | Low–medium (DSCSA, Fabric, distributors) | **Not linked**: it presents specific client results ($246,000, 10.7-month payback, 200 ms) while the supply chain hub calls it "illustrative" (§5.2) |
| `/case-studies/case-study-clinical-trial-blockchain` (registered) | Clinical trial case study | Trial data integrity | Low | Linked once, labelled "illustrative", as the healthcare hub does |
| `/services/blockchain-medical-device-manufacturer` (legacy, `data/services.ts` ~2677) | "Blockchain for Medical Device Manufacturers — FDA UDI, DSCSA, and Quality Systems" | Device UDI | Low (title says DSCSA; body does not cover it) | Keep; linked in Related. Title issue §5.3 |
| `/services/blockchain-development-food-safety` (legacy, ~2116; duplicate ~3255) | "Blockchain for Food and Beverage Companies — FSMA Traceability and Premium Positioning" | FSMA 204 | None | Keep; linked in Related |
| `/services/enterprise-blockchain-solutions`, `/technologies/hyperledger-development`, `/comparison/hyperledger-fabric-vs-ethereum`, `/comparison/blockchain-vs-traditional-database`, `/process/enterprise-blockchain-governance`, `/process/crypto-wallet-key-management`, `/process/smart-contract-audit-process` | — | Depth | Low | Linked |
| `/cost/enterprise-blockchain-cost` | — | Cost | Low | Four rows quoted and linked |

## 3. Inbound links to `/services/blockchain-development-pharmaceutical`

| # | Where | How it is produced | Anchor | Action |
|---|---|---|---|---|
| 1 | `/industries/blockchain-development-supply-chain`, "Drug serialization and verification under DSCSA" H3 (`content/blockchain-development-supply-chain-seo/11-page-content.md` ~76; `data/industries.js` mirror) | Hand-written | blockchain for pharmaceutical manufacturers | Keep; optionally change anchor to "pharmaceutical blockchain" (file 09 §6) |
| 2 | `/industries/blockchain-development-healthcare`, "Medical device and manufacturing quality records" H3 (~102) | Hand-written | blockchain for pharmaceutical manufacturers | Keep |
| 3 | `/services` listing pages and related-card blocks | Generated from `data/services.ts` (legacy title) | Legacy title | None needed |
| 4 | `md/**` briefs (services, industry, case studies, hire, locations) | Not rendered | — | None |

## 4. Keyword ownership (pharma within the supply chain and healthcare clusters)

| Keyword | Owner |
|---|---|
| pharmaceutical blockchain; blockchain for pharmaceutical companies/manufacturers; DSCSA blockchain (depth); EPCIS vs blockchain; VRS / saleable returns verification records; suspect product investigation records; 3PL DSCSA role; GMP data integrity / ALCOA and blockchain; clinical trial supply custody; pharmaceutical cold chain records | **This page** |
| blockchain development for supply chain; supply chain blockchain; traceability blockchain; FSMA 204; UFLPA; DSCSA summary | `/industries/blockchain-development-supply-chain` |
| blockchain development for healthcare; healthcare blockchain; clinical trial data integrity; pharmaceutical chargebacks; HIPAA | `/industries/blockchain-development-healthcare` |
| healthcare data exchange; TEFCA; FHIR consent | `/services/healthcare-data-exchange-blockchain` |
| DSCSA blockchain case study | `/case-studies/case-study-supply-chain-blockchain-pharma` |
| medical device blockchain; UDI | `/services/blockchain-medical-device-manufacturer` |
| food traceability blockchain | `/services/blockchain-development-food-safety` |

## 5. Issues found on other pages (not actioned)

1. **Duplicate legacy record:** `data/services.ts` ~3002 repeats this slug verbatim (not rendered). Left in place; owner may delete it. Same for `blockchain-development-food-safety` (~2116 and ~3255).
2. **Pharma case study framing:** `/case-studies/case-study-supply-chain-blockchain-pharma` reads as a real client result ("A US pharmaceutical distributor serving 4,200 pharmacy accounts…", "$246,000 project cost, 10.7-month payback", meta "How a US drug distributor … cut … audit cost by 90%"), and its own copy never says "illustrative", while the supply chain hub links it as "our illustrative DSCSA traceability scenario. Its figures are examples, not verified client results". Either label it illustrative on its own page (H1/meta/hero) or confirm it is a real, publishable engagement. Until then this page does not link it.
3. **Medical device title:** "Blockchain for Medical Device Manufacturers — FDA UDI, **DSCSA**, and Quality Systems". DSCSA covers prescription drugs; the device page body never mentions it. Suggest dropping "DSCSA" from that title (or explaining combination products) when it gets its package.
4. **Healthcare hub keyword map conflict:** `content/blockchain-development-healthcare-seo/03-keyword-research.md` ~82 assigns "DSCSA blockchain, pharmaceutical traceability" to the supply chain hub, while the supply chain package assigns DSCSA depth here. Resolved in file 03; suggest updating the healthcare 03 row to "DSCSA summary → supply chain hub; DSCSA depth → `/services/blockchain-development-pharmaceutical`".
5. **Supply chain hub wording:** its FAQ is titled "Can blockchain help with DSCSA **compliance**?" and its hero bullet says "FSMA 204, DSCSA and UFLPA mapped" with a "[CONFIRM]" EPCIS bullet in the source. Dates there are correct (27 Nov 2027 for small dispensers). Optional: link "DSCSA" in its regulatory H3 to this page.
6. **Research brief correction:** the brief said "small dispensers to Nov 2026". That was the July 2024 date; on 6 August 2026 FDA extended the small-dispenser exemption to **27 November 2027** (eligibility measured as of 27 November 2026) ([FDA](https://www.fda.gov/media/194424/download)). The supply chain hub and the pharma case study already show 2027.
