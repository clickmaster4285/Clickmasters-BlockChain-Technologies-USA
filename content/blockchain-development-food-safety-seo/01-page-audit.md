# 01 — Page Audit

**Audited:** 8 December 2026, from source (`data/services.ts`, `config/*`) and one request to the local dev server. The shared dev server on port 3011 (started by another session) did not answer `/services/blockchain-development-food-safety` within 60 seconds (HTTP 000; other sessions recorded 500 "Jest worker encountered 2 child process exceptions" on `/services/*`). Per instructions the server was neither stopped nor restarted, so the legacy render is described from source and from the generic legacy service template (see the banks package 01 for that template's blocks).

## Before

| Item | State |
|---|---|
| Source | Legacy `slug: "blockchain-development-food-safety"` entry in `data/services.ts` (slug line ~2116 on 8 Dec 2026), rendered by the generic service template. A **second, identical entry** (slug line ~2988) is not rendered; first match wins. Earlier packages recorded the copies at ~3829/~5237 and ~2116/~3255; the file has since shrunk |
| Title | Legacy title "Blockchain for Food and Beverage Companies — FSMA Traceability and Premium Positioning"; no entry in `config/title-overrides-2026.ts`, so the rendered `<title>` falls back to the template's shortened form (earlier packages saw "Blockchain for Food and Beverage Companies \| Clickmasters") |
| Meta description | No override; falls back to the template |
| H1 | "Blockchain for Food and Beverage Companies — FSMA Traceability and Premium Positioning" |
| Body (source) | Four short sections ("FSMA Section 204 Requirements", "Required records per event", "Blockchain FSMA Solution Architecture", "Premium Positioning Beyond Compliance") and one FAQ; about 330 words page-specific, plus the template's generic blocks |
| Images | OG falls back to the site-wide image; no diagrams |
| Sources | None linked |
| Schema | Legacy `schema: ["Service", "FAQPage", "BreadcrumbList"]` declared; the template emits Service and BreadcrumbList |
| `internalLinks` (unrendered) | `/blockchain-development-supply-chain/`, `/enterprise-blockchain-solutions/`, `/iot-blockchain-integration/` (old URL format; the last has no page) |
| Inbound links | Hand-written: supply chain hub (FSMA 204 use-case H3), agriculture hub (lot traceability H3 and Related), pharmaceutical page (Related). Generated: `/services` listings and related-card pools |
| Nav | No nav item |

## Errors in the legacy copy

| Legacy claim | Problem | Correct position (file 06) |
|---|---|---|
| "Section 204 requires enhanced traceability records for high-risk foods **by January 2026**" | Out of date. FDA proposed 20 July 2028 (Aug 2025) and Congress directed FDA not to enforce before 20 July 2028 (P.L. 119-37, 12 Nov 2025) | "Where the Food Traceability Rule Stands in December 2026" (8 dated rows, incl. FDA's 2026 actions) |
| "Blockchain is the most defensible compliance architecture" | Unsupported; the rule names records, not technology, and allows paper or electronic records kept by you or another party (21 CFR 1.1455) | Hero short version; FAQ 1; ledger H2 "it does not satisfy the rule by being a blockchain" |
| "**Growing** (KDE): grower ID, field/greenhouse ID, commodity, variety, harvest date" | There is no "growing" Critical Tracking Event; the farm events are harvesting, cooling and initial packing, with their own KDEs | CTE H2 (definition from 21 CFR 1.1310); farm side linked to the agriculture hub |
| "**Shipping:** carrier, destination, date" | Wrong KDE list. Shipping KDEs are lot code, quantity and unit, product description, recipient location, ship-from location, ship date, lot code source and reference document; transporters are excluded | KDE table from 21 CFR 1.1340, 1.1345, 1.1350 |
| "Location (GPS hash…)" on-chain | The rule uses location descriptions and the lot code source; GS1 GLNs are the usual identifier | Architecture table |
| "Blockchain query returns all events … **in <1 second** … FDA receives complete traceability **in 15 minutes, not days**" | Unsourced performance claims | Removed; mock 24-hour request in the engagement steps instead |
| "Brands … command premium pricing: **10–20% price premium** for 'blockchain-verified' claims" | Unsourced | Removed; "Consumer QR Codes and Premium Claims" H2 says no reliable evidence was found |
| "Whole Foods, Wegmans, and Target Fresh have explored blockchain traceability requirements" | Unsourced; names retailers | Removed |
| "Walmart's Food Trust created consumer demand" | Unsourced; conflates Walmart and IBM; IBM Food Trust's current status unconfirmed (file 06) | Removed; history left to the supply chain hub |
| FAQ: "immutable records are more defensible in enforcement actions than editable databases"; "Blockchain is the preferred solution…" | Unsupported legal claim; "compliance" framing | FAQ 1 rewritten; "designed to support" wording |
| No exemptions, no Food Traceability List, no lot code rules, no spreadsheet thresholds, no price, no fit test | Thin | Dedicated H2s, four labelled cost-guide rows, not-the-right-fit list, 11 FAQs |

## Decision

Distinct intent (file 05). Replace the legacy entry with a content page at the same URL (no redirect). `data/services.ts` untouched (both copies); the content-page registry takes precedence in `app/service/[...slug]`.
