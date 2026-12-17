# 01 — Page Audit

**Audited:** 8 December 2026, from source: the `data/services.ts` entry as rendered by the generic service template (`app/service/[...slug]/page.tsx`). The live page was not fetched for this package; render notes below describe what the template does with this entry.

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `id: 20, slug: "blockchain-development-agriculture"` in `data/services.ts` (~line 2170–2276). Only one entry for this slug. Not a registered content page |
| Title | "Blockchain for Agriculture \| Clickmasters" pattern (no entry in `config/title-overrides-2026.ts`) |
| Meta description | Excerpt-derived: "We build agricultural blockchain solutions: farm-to-table traceability, parametric crop insurance, and commodity trading automation." |
| Canonical / robots | Self-canonical `/services/blockchain-development-agriculture`; indexable; listed in `sitemap-services.xml` |
| H1 | "Blockchain for Agriculture — Traceability, Crop Insurance, and Commodities" |
| Body | Featured answer, four H3 groups (Farm-to-Table Traceability, Parametric Crop Insurance, Agricultural Commodity Trading, Sustainability Certification) with bullets, plus the template's generic deliverables / integrations / timeline / quick-estimate blocks. Roughly 300 words of page-specific text |
| Credibility tags | "Farm-to-table traceability", "Parametric crop insurance", "Commodity trading", "FSMA compliance" |
| FAQs | "How do farmers participate in a blockchain traceability system?"; "Does FDA FSMA Section 204 require blockchain?" (both asked and answered better on the industry page) |
| Dated | "2025-06-23", byline "ClickMasters Team", "5 min read" |
| Sources | None |
| CTA | "Ready to Build Agricultural Blockchain?" / "Explore Our Agriculture Services" |

## Claims in the legacy copy

| Legacy claim | Problem | Position on the industry page |
|---|---|---|
| "FDA FSMA Section 204 compliance" (featured answer, list); credibility tag "FSMA compliance" | "Compliant" as a software property. A record system does not make a farm compliant | Regulatory H3 and FAQ frame FSMA 204 as record duties, with the 20 July 2028 compliance date |
| "FDA FSMA Section 204 compliance (24-hour response)" | The 24-hour production duty is real, but no compliance date is given and the original January 2026 date no longer applies | FSMA 204 H3 and FAQ, dated |
| "Consumer QR code verification (3 seconds)" | Unsourced figure | Not used |
| "Regulator traceback query: 10 days → minutes" | Unsourced before/after metric presented as a result | Industry page uses only the attributed Walmart mango test (House Science Committee testimony, 2018) and says it does not prove fraud prevention |
| "No claims adjustment (no fraud, zero processing cost)" | Absolute and false: index insurance still has basis risk, data disputes and a licensed insurer's controls | Index insurance H3 and FAQ name basis risk and licensing |
| "Payout in hours vs 60–90 days" | Unsourced | Not used |
| "Smart contract pays automatically on NOAA weather trigger" | Overstates: payment passes through the insurer's controls; data source is whatever the filed policy names | "The insurer then pays through its normal controls" |
| "Eliminates 30–60 day payment cycle" | Misstates payment law: PACA already requires produce payment within 10 days unless agreed otherwise in writing; livestock next business day. A ledger does not remove credit risk | Grower payments H3 and FAQ, with the PACA and livestock rules |
| "Organic certification verification (USDA-compliant)" | "Compliant" as a property; only an accredited certifier certifies | Certification H3 and FAQ "Can blockchain prove a crop is organic?" (No) |
| "Carbon sequestration tracking for ESG reporting" | Vague; credits are issued by registries | Sustainability and carbon H3 |
| FAQ: blockchain "provides the fastest and most reliable compliance path" | Unsupported superlative | FAQ answers "No" and says a ledger is one way to share records |
| "We build for the Central Valley, Midwest, and global agricultural supply chains" | Implied regional track record; no agriculture client on the site | Not used |
| Template "Build 3-8 weeks" / "Small module 2–4 weeks" | Contradicts the industry page's cost and timeline table | Industry page "Cost and Timeline Ranges" |
| Template integrations "OpenZeppelin Defender" | OpenZeppelin retired hosted Defender on 1 July 2026; irrelevant to farm traceability | Not relevant |

## Topic coverage compared with the industry page

| Legacy topic | Industry page section (`content/blockchain-development-agriculture-seo/11-page-content.md`) |
|---|---|
| Farm-to-table custody transfers | "Lot-level traceability from field to first receiver", "How a Farm Lot Record Moves from Field to Buyer"; multi-tier links handed to the supply chain page |
| FSMA 204 | Lot-level H3, "FSMA 204: the FDA Food Traceability Rule" H3, FAQ |
| Consumer QR verification | Not covered by design (no sourced value); fit section |
| Parametric crop insurance / weather triggers | "Index-based crop and weather insurance" H3, regulatory H3, FAQ |
| Commodity contracts, settlement on delivery | "Grain and commodity trade documents", "Warehouse receipts and inventory finance", "Grower payments and settlement", FAQs |
| Organic / fair trade certification | "Organic, regenerative and other certification records" H3, USDA SOE H3, FAQ |
| Carbon / ESG | "Sustainability and carbon claims" H3 |
| Farmer participation (FAQ) | FAQ "How do farmers take part without blockchain knowledge or good connectivity?" (adds offline capture and key handling) |
| FSMA requires blockchain? (FAQ) | FAQ "Does FSMA 204 require blockchain, and what must farms record?" |

Every legacy topic is covered on the industry page in more depth and with sources. Nothing on the legacy page is unique except unsourced figures and "compliant" claims.

## Decision

Not distinct (see file 05). 301 to `/industries/blockchain-development-agriculture`. No file outside this folder was edited.
