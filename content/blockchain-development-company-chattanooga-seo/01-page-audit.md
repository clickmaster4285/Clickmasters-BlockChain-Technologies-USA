# 01 — Page Audit (legacy)

**URL:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-company-chattanooga
**Audited:** 10 December 2026, before the content page was registered.

## Where the legacy page came from

| Source | Location | Notes |
|---|---|---|
| `data/services.ts` | One entry, `slug: "blockchain-development-company-chattanooga"` (~lines 4491–4590) | Rendered by the `/services/[slug]` template. No duplicate entry. Now shadowed by the content page; not edited |
| `data/md-services.js` | Two copies (~lines 2978 and 3734) | Mirror of the markdown source ("Smart Grid Pioneer" H1 and EPB intro); not routed |
| `md/services/04_final_enterprise_deep_dives.md` (~line 85), `md/services/06_final_58.md` (~line 85) | Same H1 and intro: "Chattanooga's EPB (Electric Power Board) operates one of the most advanced municipal electric grids in the US ... a natural testbed for blockchain-enabled peer-to-peer energy trading" | Source text only |
| `md/locations/06_us_cities_251_to_300.md` (line 1), `md/locations/101_to_150_location_pages.md` (~line 556), `md/locations/05_us_cities_201_to_250.md` (~line 309), `md/locations/01_to_50_location_pages.md` (~line 1155), `md/faq_hubs/04_final_faq_news_resources.md` | Older drafts: "first US citywide gigabit internet", "the most sophisticated smart grid in the US", "EU Battery Passport compliance", VW ID.4 and Nissan named, "Tennessee cities we serve" | Source text only, not routed; unsourced superlatives and a "compliance" claim |
| `config/title-overrides-2026.ts` | "Blockchain Development in Chattanooga, TN \| Clickmasters" | Replaced |
| `config/description-overrides.ts` | No entry | Added |
| `config/content-redirects.json` | **No** `/faqs/blockchain-development-company-chattanooga` redirect | Nothing to keep; none added |

## Legacy state

- **Title (data):** "Blockchain Development Company in Chattanooga, Tennessee — Smart Grid Pioneer" (77 chars; the 2026 override shortened it).
- **Description (data):** "Blockchain development for Chattanooga logistics, automotive and insurance teams: freight records, supplier traceability and audited smart contracts."
- **Body:** ~650 words: five short sections (freight, auto, insurance economy; freight records and double brokering; automotive supplier traceability and the EU battery passport; "How Chattanooga Projects Are Delivered"; "When Blockchain Is Not Worth It") and four FAQs.
- **Schema field:** `["LocalBusiness", "FAQPage", "BreadcrumbList"]` — wrong for a remote firm with no local address.
- **Images:** none of its own.

## Errors and weaknesses

| # | Issue | Type |
|---|---|---|
| 1 | Title "— Smart Grid Pioneer"; markdown "EPB ... operates one of the most advanced municipal electric grids in the US", "a natural testbed for ... peer-to-peer energy trading" | Unsourced superlative (rule 18); energy trading belongs to `/industries/blockchain-development-energy`; the title promises a page the body does not deliver |
| 2 | FAQ: "We work in Eastern Time ... and can arrange on-site visits to terminals, plants or offices ... Travel is agreed and scoped in advance"; section: "Discovery runs over video in Eastern Time", "On-site visits ... are arranged when they add value", bullet "Sprint demos in Eastern Time" | Unapproved operational claims (hours, site visits, travel) |
| 3 | "home to carriers such as Covenant Logistics, and to Volkswagen's only US assembly plant" | Unsourced; "only" is a ranking that can change; Covenant is not on the Chamber's 2026 list we read |
| 4 | "Insurers Unum and BlueCross BlueShield of Tennessee are headquartered here, and EPB runs a city-wide fiber network and a commercial quantum network" | Unsourced at the time; now replaced with the Chamber list and City/ORNL sources, no headquarters claim |
| 5 | "Freight fraud ... costs shippers and brokers heavily"; "speeds up payment disputes"; "Faster detention and accessorial dispute resolution" | Unsourced cost claim and outcome promises |
| 6 | Double brokering and carrier identity as the lead | Overlaps `/industries/blockchain-development-logistics` (carrier vetting against FMCSA data, which that page says is the authoritative source) |
| 7 | Automotive "part and material provenance", tier-two lot traceability | Overlaps the Huntsville (part traceability) and Knoxville (supplier quality records) city pages (rule 24) |
| 8 | EU battery passport FAQ and bullet | Not verified for this package; no Chattanooga fact shows EU-bound batteries; removed rather than re-sourced |
| 9 | Cost FAQ: "$120,000 and $200,000, including a security audit" "indicative" | Unlinked; replaced with labelled starting points from `/cost/enterprise-blockchain-cost` |
| 10 | No statement that ClickMasters is not a carrier, broker, adjuster or insurance producer | Gap (rule 16) |
| 11 | No federal or Tennessee rules; no BLS or Chamber data | Thin local relevance; no state rules table (rule 6) |
| 12 | `url: "/blockchain-development-company-chattanooga/"`; `internalLinks` `/blockchain-development-utilities/` (dead) and `/enterprise-blockchain-solutions/` (non-canonical) | Wrong data / dead and non-canonical links |
| 13 | No hero CTA anchor, no "who this is for", no process, no "who does what", 4 FAQs | Structure |

What was right and kept in spirit: "we do not claim any local clients", "If your freight partners already exchange data through EDI or a load board that everyone trusts, better integration may solve the problem for less", "Multi-party disputes ... where ledgers add value".
