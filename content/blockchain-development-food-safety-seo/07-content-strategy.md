# 07 — Content Strategy

## Positioning

The engineers who tell a food company whether a shared ledger adds anything to the ERP data, GS1 EDI or EPCIS exchange and traceability platform it already runs, and build the narrow records that do: signed shipping and receiving events, lot code links written by the company that transformed the food, one confirmed history for FDA's 24-hour spreadsheet, recall scope and supplier document fingerprints. Not a food safety consultancy, traceability platform vendor, laboratory or law firm. "Designed to support the Food Traceability Rule", never "compliant".

## Differentiation from neighbouring pages

| Neighbour | It owns | This page |
|---|---|---|
| `/industries/blockchain-development-supply-chain` (hub) | Cross-industry traceability; FSMA 204 summary next to DSCSA and UFLPA; Walmart / IBM history; recall scoping in general | FSMA 204 depth for food companies; 2026 FDA actions; links to the hub for other industries and history |
| `/industries/blockchain-development-agriculture` (hub) | Farm-side CTEs (harvesting, cooling, initial packing), farm map, organic, EUDR | Past the farm gate: shipping, receiving, transformation; one sentence on farm events with a link |
| `/industries/blockchain-development-retail` (hub) | Retailer's end of recalls, authentication, product passports, loyalty | Processor and distributor side; draft enforcement policy for retailers and restaurants stated with a link to the hub |
| `/industries/blockchain-development-logistics` | Transport cold chain | Related only |
| `/case-studies/case-study-supply-chain-transparency-coffee` | Consumer origin QR story | Not linked |
| `/services/blockchain-development-pharmaceutical` | DSCSA | Related only |

## Outline

1. Hero: definition, CTA plus jump to the status table, approved trust bullets, who / short version / what we are not.
2. What Food Safety Blockchain Covers (7 workflows with fit column; hub links).
3. Where the Food Traceability Rule Stands in December 2026 (8 dated rows; diagram).
4. Who the Rule Covers: the Food Traceability List and Exemptions.
5. Critical Tracking Events and Key Data Elements (3-row KDE table; traceability plan; diagram).
6. Traceability Lot Codes: Where They Are Assigned and Where They Break.
7. The 24-Hour Request and the Sortable Spreadsheet (thresholds, records held by others, retention).
8. GS1 Standards and EPCIS for FSMA 204 (EDI 856, EPCIS, uploads).
9. What a Shared Ledger Adds to a Traceability Platform, and Where It Doesn't (diagram).
10. Recalls and Outbreak Requests (trace back, trace forward, scope).
11. Supplier Onboarding.
12. Consumer QR Codes and Premium Claims (corrects the legacy premium claim).
13. Reference Architecture (6 rows; Fabric self-hosted; AWS AMB note; governance).
14. How an Engagement Works (four ways, six steps, mock 24-hour request).
15. Cost and Timeline (four published rows).
16. When Blockchain Is Not the Right Fit.
17. Related; FAQ (11); closing CTA "Plan Your FSMA 204 Records Project".

## Keep / change / remove from the legacy entry

- **Keep (corrected):** FSMA 204 focus; per-event records (now the real shipping, receiving and transformation KDEs from the CFR); on-chain vs off-chain split (now a six-row table, fingerprints only); the FAQ idea "blockchain is not required" (now FAQ 1 without the "preferred solution" claim).
- **Change:** "by January 2026" → dated status table through 20 July 2028 and FDA's 2026 actions; "Growing" event → harvesting/cooling/initial packing (linked to agriculture); "carrier" shipping KDE → CFR list; "GPS hash" → GLN / location description.
- **Remove:** "most defensible compliance architecture"; "<1 second" and "15 minutes, not days"; "10–20% price premium"; named grocers; "Walmart's Food Trust"; "more defensible in enforcement actions"; old-format links including the non-existent `/iot-blockchain-integration/`.

## Trust and conversion

Approved claims only; partners where they fit (Cooley, Trail of Bits, Certora); ownership statement; "not the right fit" list; written fit test before any build; mock 24-hour request before launch; two CTAs plus a hero anchor to the status table. No named methodology.
