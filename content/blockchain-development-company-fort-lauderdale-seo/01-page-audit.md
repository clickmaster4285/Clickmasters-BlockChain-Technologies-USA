# 01 — Page Audit (legacy)

**URL:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-company-fort-lauderdale
**Audited:** 10 December 2026, before the content page was registered.

## Where the legacy page came from

| Source | Location | Notes |
|---|---|---|
| `data/services.ts` | One entry, `slug: "blockchain-development-company-fort-lauderdale"` (~lines 4676–4766) | Rendered by the `/services/[slug]` template. No duplicate entry. Now shadowed by the content page; not edited |
| `data/md-services.js` | Two copies of the H1 and intro (~lines 2990 and 3746) | Mirror of the markdown source; not routed |
| `md/services/04_final_enterprise_deep_dives.md`, `md/services/06_final_58.md`, `md/faq_hubs/04_final_faq_news_resources.md` (~line 109 each) | H1 "… — Marine Industry and Finance", `Schema: LocalBusiness`, internal links `/blockchain-development-finance/` and `/enterprise-blockchain-solutions/`, one-paragraph intro ("largest concentration of private yacht-related businesses in the world (the 'Yachting Capital of the World')") | Source text only, not routed |
| `config/title-overrides-2026.ts` | "Blockchain Development in Fort Lauderdale, FL \| Clickmasters" (60 chars) | **Kept**: "Fort Lauderdale Blockchain Development Company \| Clickmasters" would be 61 chars, so rule 10's fallback applies and already matches |
| `config/description-overrides.ts` | No entry | Added |
| `config/content-redirects.json` | **No** `/faqs/blockchain-development-company-fort-lauderdale` redirect | Nothing to keep; none added |

## Legacy state

- **Title (data):** "Blockchain Development Company in Fort Lauderdale, Florida — Marine Industry and Finance" (88 chars; the 2026 override shortened it).
- **Description (data):** "Blockchain development for Fort Lauderdale marine, port and fintech teams: yacht ownership and service records, cargo documents and payments."
- **Body:** ~730 words: five short sections (marine and port economy; yacht provenance, refit and service records; port logistics and Florida compliance; "How Fort Lauderdale Engagements Work"; "When You Do Not Need a Blockchain") and four FAQs (office, yacht tokenization, Florida crypto payments, pilot cost).
- **Schema field:** `["LocalBusiness", "FAQPage", "BreadcrumbList"]` — wrong for a remote firm with no local address.
- **Images:** none of its own.

## Errors and weaknesses

| # | Issue | Type |
|---|---|---|
| 1 | FAQ: "We work in Eastern Time ... and can arrange on-site visits to marinas, yards or port facilities"; section: "Discovery runs over video in Eastern Time", "On-site visits to yards, marinas or port facilities can be arranged"; bullet "Sprint demos in Eastern Time" | Unapproved operational claims (hours, site visits) — rule 2 |
| 2 | "Port Everglades is one of the world's busiest cruise homeports, a major container port and South Florida's main fuel receiving port" | Unsourced ranking (rule 18); replaced with the port's FY2026 preliminary figures |
| 3 | Markdown: "largest concentration of private yacht-related businesses in the world (the 'Yachting Capital of the World')" | Unsourced superlatives (rule 18); replaced with BLS QCEW location quotients |
| 4 | Bullet "Payment and escrow workflows for high-value transactions" | Reads as offering escrow; Florida brokers must keep transaction funds in a trust account (s. 326.005) and money services questions follow |
| 5 | Section heading "Port Logistics and Florida Compliance"; bullet "Personal data protection aligned with Florida breach-notice law" | "Compliance"/"aligned" framing and an uncited law; port logistics is owned by `/industries/blockchain-development-logistics` |
| 6 | Cost FAQ: assessment $15,000–$30,000 and "supply chain traceability pilot ... $120,000 and $200,000 ... indicative" | Unlinked; supply chain row does not fit a vessel record; replaced with labelled starting points from `/cost/enterprise-blockchain-cost` |
| 7 | Tokenization FAQ leads with yacht tokens | Owned by `/services/asset-tokenization-platform`; Miami `/locations` owns real estate tokenization; kept only as a short FAQ that points away |
| 8 | Florida money services FAQ: "Florida's money services law covers certain activities involving virtual currency" | Vague but not wrong; now dated (HB 273, 2022; HB 175 and HB 505, 2026) |
| 9 | No statement that ClickMasters is not a broker, surveyor or documentation agent, and no "no relationship" boundary with the port or the Coast Guard | Gap (rules 11 and 16) |
| 10 | No BLS, port, eCFR or statute citations | Thin local relevance; no rules table (rule 6) |
| 11 | `url: "/blockchain-development-company-fort-lauderdale/"`; `internalLinks` `/blockchain-development-finance/` and `/enterprise-blockchain-solutions/` (root paths with trailing slash, non-canonical) | Wrong data / non-canonical links |
| 12 | No hero CTA anchor, no "who this is for", no process, no "who does what", 4 FAQs | Structure |

What was right and kept in spirit: "We are a remote-first team without an office or staff in Fort Lauderdale, and we do not claim any existing local clients"; "A yacht's value depends on its ownership history, refits and maintenance, yet those records are scattered across yards, captains, brokers and surveyors"; "Survey reports hashed and linked to the vessel's record"; "Ownership and lien status references for brokers and lenders"; "If a single broker, yard or terminal operator owns the records ... a good database and a client portal are usually cheaper"; securities counsel before any yacht tokenization.
