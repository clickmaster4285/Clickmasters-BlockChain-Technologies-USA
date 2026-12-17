# 05 — Cannibalization Audit

**Checked:** 3 December 2026 against the live sitemap list (521 paths) and live HTML of the pages below.

## 1. Related pages

| Page | Live title | Intent | Overlap with this page |
|---|---|---|---|
| `/services/blockchain-development-agriculture` | Blockchain for Agriculture \| Clickmasters | Service summary for agriculture | **High: duplicate.** Same three uses (traceability, parametric insurance, commodity trading), same two FAQs word for word, including "fastest and most reliable compliance path" |
| `/industries/blockchain-development-supply-chain` | Blockchain Development for Supply Chain \| Clickmasters | Multi-tier traceability, DSCSA, UFLPA, FSMA 204, EUDR | Medium: FSMA 204 and EUDR. Already links to this page for "farm records and crop programs" |
| `/services/blockchain-regenerative-agriculture` | Blockchain for Regenerative Agriculture \| Clickmasters | Organic/regenerative credentials, soil-carbon MRV | Medium: certification records |
| `/services/blockchain-development-food-safety` | Blockchain for Food and Beverage Companies \| Clickmasters | FSMA 204 at food brands | Medium: FSMA 204 |
| `/industries/blockchain-development-insurance` | (industry page, upgraded) | Parametric insurance and claims for insurers | Low–medium: parametric crop/weather. Already links here for crop programs |
| `/industries/blockchain-development-logistics` | (industry page) | Shipment tracking, freight | Low |
| `/services/commodity-tokenization` | Commodity Tokenization \| Clickmasters | Gold, carbon, RECs | Low: physical commodity tokens |
| `/case-studies/case-study-supply-chain-transparency-coffee` | Supply Chain Transparency for Premium Coffee | Illustrative case | Low; labelled illustrative |
| `/case-studies/case-study-carbon-credit-tokenization` | Carbon Credit Tokenization | Illustrative case | Low; labelled illustrative |

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | This page's role |
|---|---|---|
| blockchain development for agriculture | **This page** | Own |
| blockchain for agriculture (service phrasing) | This page, after the service page is retitled | Own; service page should target "agriculture blockchain development services" or be consolidated |
| farm-level FSMA 204 (harvest, cooling, initial packing, farm map) | **This page** | Own |
| FSMA 204 for multi-tier supply chains | Supply chain page | Summarise and link |
| FSMA 204 for food brands | Food-safety service page | Link |
| EUDR plot geolocation for farm and cooperative capture | **This page** | Own the farm/cooperative end |
| EUDR as one of several export rules for manufacturers | Supply chain page | Link |
| organic / regenerative credentials, soil carbon | Regenerative service page | Short H3 + link |
| parametric crop insurance blockchain | Shared: this page for farm/crop context; insurance page for insurer systems | Cross-link both ways (already present) |
| grain trade documents, warehouse receipts, grower prompt payment | **This page** | Own (no other page covers it) |
| livestock EID movement records | **This page** | Own |

## 3. The duplicate `/services/blockchain-development-agriculture`

- Same intent and use cases; FAQs copied from the old industry entry, including the now-removed claim that blockchain is "the fastest and most reliable compliance path" for FSMA 204, and an overview saying smart contracts "pay automatically on NOAA weather triggers" with no mention of the licensed insurer.
- Its overview still says "FDA FSMA Section 204 compliance" without the 2028 date.
- **Recommendation (not actioned; outside this task):** (a) retitle it toward service intent ("Agriculture Blockchain Development Services") and replace its two FAQs with different ones, or (b) 301 it to this page after checking Search Console for which URL earns impressions for "blockchain for agriculture". Either way, remove the "fastest and most reliable" sentence. This page links to it once ("short summary of the same services") so the relationship is explicit.

## 4. Overlap with the supply chain package

The supply chain page (`content/blockchain-development-supply-chain-seo/`) already covers FSMA 204 in depth, EUDR among other export rules, GS1 EPCIS, the Walmart/IBM Food Trust status and TradeLens. To avoid duplication, this page:

- does **not** repeat the Walmart/IBM status row, MediLedger, Tracr or TradeLens; the mango test appears only once as a sourced figure (cited to the House testimony, not the Walmart press release the supply chain page uses);
- covers FSMA 204 only from the **farm** side (harvesting, cooling, initial packing, farm map, exemptions tool) and links to the supply chain page for multi-tier links;
- keeps the data-standards section short (one paragraph) and points to EPCIS without the DSCSA detail;
- adds topics the supply chain page does not cover: USDA organic SOE, APHIS EID, crop insurance licensing, CFTC forward exclusion, US Warehouse Act electronic receipts, PACA and P&S prompt payment, Covantis, Etherisc/ACRE Africa, USDA rainfall index, AgriDigital.

## 5. Other actions suggested

- Add inbound links from the supply chain, insurance, regenerative and food-safety pages with descriptive anchors (file 09 §6).
- No new pages recommended; existing coverage is sufficient.
