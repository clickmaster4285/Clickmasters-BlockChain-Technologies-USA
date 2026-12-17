# 01 — Page Audit (legacy)

**URL:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-company-knoxville
**Audited:** 10 December 2026, before the content page was registered.

## Where the legacy page came from

| Source | Location | Notes |
|---|---|---|
| `data/services.ts` | One entry, `slug: "blockchain-development-company-knoxville"` (~line 4402) | Rendered by the `/services/[slug]` template. No duplicate entry. Now shadowed by the content page; not edited |
| `data/md-services.js` | Two copies (~lines 2972 and 3728) | Mirror of the markdown source; not routed |
| `md/services/04_final_enterprise_deep_dives.md`, `md/services/06_final_58.md`, `md/faq_hubs/04_final_faq_news_resources.md` (~line 73) | Same H1 and intro ("Oak Ridge National Laboratory ... one of the Department of Energy's largest research facilities, with active blockchain research programs ...") | Source text only |
| `md/locations/05_us_cities_201_to_250.md` (~line 299), `md/locations/101_to_150_location_pages.md` (~line 411) | Older drafts: "America's largest science and energy laboratory", "DOE's largest energy science laboratory", "TVA power grid settlement", "University of Tennessee's emerging blockchain research program has produced several startup companies", Volkswagen and Nissan named | Source text only, not routed |
| `config/title-overrides-2026.ts` | "Blockchain Development Company in Knoxville \| Clickmasters" | Replaced |
| `config/description-overrides.ts` | No entry | Added |
| `config/content-redirects.json` | **No** `/faqs/blockchain-development-company-knoxville` redirect | Nothing to keep; none added |

## Legacy state

- **Title (data):** "Blockchain Development Company in Knoxville, Tennessee — Nuclear Energy and University Research" (91 chars; the 2026 override shortened it).
- **Body:** ~700 words: five short sections (energy and research economy; nuclear supply chain quality records; "Smart Contracts Under Tennessee Law"; "How Knoxville Engagements Are Run"; "When a Conventional System Is the Better Fit") and four FAQs.
- **Schema field:** `["LocalBusiness", "FAQPage", "BreadcrumbList"]` — wrong for a remote firm with no local address.
- **Images:** none of its own.

## Errors and weaknesses

| # | Issue | Type |
|---|---|---|
| 1 | FAQ: "We work in Eastern Time ... and can arrange on-site visits to facilities or labs when a project needs them, with travel agreed in advance"; section: "Discovery workshop over video in Eastern Time", "On-site visits to plants, labs or offices can be arranged", bullet "Sprint demos in Eastern Time" | Unapproved operational claims (hours, site visits, travel) |
| 2 | "Tennessee's commercial code includes provisions on distributed ledger technology ..."; "Tennessee was an early state to recognise blockchain records and smart contracts in statute" | Paraphrase with no citation, no year; "early state" is an unsourced ranking. Statute is Tenn. Code 47-10-201 and 47-10-202 (2018, Public Chapter 591) |
| 3 | "Signed records that qualify as electronic records under state law"; "Automated milestone payments tied to verified deliveries" | Overstates the statute's effect; payments raise money transmission questions not mentioned |
| 4 | "Oak Ridge National Laboratory about 25 miles west"; "fast-growing cluster of nuclear and advanced energy companies" | Unsourced distance and growth claim |
| 5 | Markdown: ORNL "one of the Department of Energy's largest research facilities, with active blockchain research programs for energy grid management and scientific data integrity" | Unsourced superlative (rule 18) and an unverified claim about ORNL programs; implies proximity to DOE work |
| 6 | "Energy attribute tracking for utilities and large buyers" | Owned by `/industries/blockchain-development-energy`; implies TVA-adjacent work |
| 7 | "Security review covering export control and data residency"; "Export-controlled technical data kept off-chain" | Right in spirit, but no rule named (10 CFR Part 810) and no statement that we are not an export adviser |
| 8 | No statement that ClickMasters takes no DOE or national-security work, holds no clearances, and is not a nuclear QA supplier or dedicating entity | Gap; risk of implying ORNL/Y-12 work or safety-related capability (rules 11 and 16) |
| 9 | NQA-1 named with no edition or "industry standard, not law"; no Appendix B or Part 21 references | Gap (rule 21) |
| 10 | Cost FAQ: "$120,000 and $200,000, including a security audit" "indicative" | Matches the supply chain pilot row but unlinked; integration add-ons ignored |
| 11 | No Tennessee money transmission or privacy rows (TIPA effective 1 July 2025) | Gap |
| 12 | No local data: no BLS, Chamber, ORNL or NRC figures | Thin local relevance |
| 13 | `url: "/blockchain-development-company-knoxville/"`; `internalLinks` `/industries/blockchain-development-energy/` (trailing slash) and `/blockchain-development-education-institutions/` (dead); markdown `/blockchain-energy-solutions/` | Wrong data / dead and non-canonical links |
| 14 | No hero CTA anchor, no "who this is for", no process, no "who does what", 4 FAQs | Structure |

What was right and kept in spirit: "we do not claim any local clients or past projects there", "it does not replace an NQA-1 quality program", documents stay in controlled systems with fingerprints on the ledger, and "improve existing document control first" for single-company QA.
