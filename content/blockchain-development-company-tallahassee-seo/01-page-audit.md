# 01 — Page Audit (legacy)

**URL:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-company-tallahassee
**Audited:** 10 December 2026, before the content page was registered.

## Where the legacy page came from

| Source | Location | Notes |
|---|---|---|
| `data/services.ts` | One entry, `slug: "blockchain-development-company-tallahassee"` (~lines 4583–4680) | Rendered by the `/services/[slug]` template. No duplicate entry. Now shadowed by the content page; not edited |
| `data/md-services.js` | Two copies of the H1 (~lines 2984 and 3740) | Mirror of the markdown source; not routed |
| `md/services/04_final_enterprise_deep_dives.md`, `md/services/06_final_58.md`, `md/faq_hubs/04_final_faq_news_resources.md` (~line 97 each) | H1 "… — Government and University", `Schema: LocalBusiness`, internal links `/blockchain-government-solutions/` and `/blockchain-development-education-institutions/`, one-paragraph intro ("public records, licensing, and procurement blockchain opportunities") | Source text only, not routed |
| `config/title-overrides-2026.ts` | "Blockchain Development in Tallahassee, FL \| Clickmasters" | Replaced |
| `config/description-overrides.ts` | No entry | Added |
| `config/content-redirects.json` | **No** `/faqs/blockchain-development-company-tallahassee` redirect | Nothing to keep; none added |

## Legacy state

- **Title (data):** "Blockchain Development Company in Tallahassee, Florida — Government and University" (81 chars; the 2026 override shortened it).
- **Description (data):** "Blockchain development for Tallahassee agencies, universities and research groups: verifiable credentials, records integrity and audited ledgers."
- **Body:** ~560 words: five short sections (agencies and universities; verifiable credentials for licences and diplomas; Florida public records considerations; "How We Work With Tallahassee Teams"; "When an Agency Does Not Need Blockchain") and four FAQs.
- **Schema field:** `["LocalBusiness", "FAQPage", "BreadcrumbList"]` — wrong for a remote firm with no local address.
- **Images:** none of its own.

## Errors and weaknesses

| # | Issue | Type |
|---|---|---|
| 1 | FAQ: "We work in Eastern Time ... and can arrange on-site sessions for discovery or stakeholder reviews"; section: "Discovery runs over video in Eastern Time", "on-site sessions can be arranged"; bullet "Sprint demos in Eastern Time" | Unapproved operational claims (hours, site visits) — rule 2 |
| 2 | "For public bodies, any engagement follows your normal procurement rules"; "For public bodies we follow your procurement process"; "Documentation suited to state procurement and security review" | Pitches agencies directly and reads as an offer to bid; implies a procurement relationship the page cannot support |
| 3 | Lead use case: verifiable credentials for licences, permits and diplomas; FAQ on blockchain-verifiable diplomas | Owned by `/industries/blockchain-development-education` (diplomas, transcripts, learner records) and `/industries/blockchain-development-government` (credential trust lists) |
| 4 | Bullet "Research data provenance for shared instruments and datasets" (MagLab angle) | Fort Collins owns research provenance (rule 24) |
| 5 | "Employers verify it instantly"; "check it instantly without calling the issuer" | Outcome promise |
| 6 | "The National High Magnetic Field Laboratory, headquartered at FSU, anchors a strong research base" | Unsourced at the time; now sourced to NSF (headquarters on FSU's Southwest Campus) without the evaluative wording |
| 7 | "Tallahassee Community College" | Renamed Tallahassee State College on 1 July 2024 (SB 522, ch. 2024-43) |
| 8 | Public records FAQ: "ledger entries created by an agency are likely public records" | Kept in spirit and now cited (s. 119.011); legacy text cited no statute and ignored contractors (s. 119.0701) |
| 9 | Cost FAQ: "$100,000-$200,000 including a security audit" "indicative" | Unlinked; replaced with labelled starting points from `/cost/enterprise-blockchain-cost` |
| 10 | No statement that ClickMasters is not a records custodian or request service, and no explicit "no government contract" boundary | Gap (rules 11 and 16) |
| 11 | No BLS, OEV, FSU or statute citations | Thin local relevance; no state rules table (rule 6) |
| 12 | `url: "/blockchain-development-company-tallahassee/"`; `internalLinks` `/industries/blockchain-development-government/` (trailing slash, non-canonical) and `/blockchain-development-education-institutions/` (dead) | Wrong data / dead and non-canonical links |
| 13 | No hero CTA anchor, no "who this is for", no process, no "who does what", 4 FAQs | Structure |

What was right and kept in spirit: "we do not claim any existing state agency or university clients", "exempt or confidential data stored off-chain, never on a ledger", "export tools that support public records requests", "Most agency records problems are solved with a well-run database, digital signatures and good audit logs".
