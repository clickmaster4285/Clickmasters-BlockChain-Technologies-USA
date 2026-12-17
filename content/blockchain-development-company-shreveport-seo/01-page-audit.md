# 01 — Page Audit (legacy)

**URL:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-company-shreveport
**Audited:** 10 December 2026, before the content page was registered.

## Where the legacy page came from

| Source | Location | Notes |
|---|---|---|
| `data/services.ts` | One entry, `slug: "blockchain-development-company-shreveport"` (~line 4126) | Rendered by the `/services/[slug]` template. No duplicate entry. Now shadowed by the content page; not edited |
| `data/md-services.js` | Two copies (~lines 2954 and 3710) | Mirror of the markdown source ("Willis-Knighton Health System — one of Louisiana's largest healthcare providers"); not routed |
| `md/services/04_final_enterprise_deep_dives.md`, `md/services/06_final_58.md`, `md/faq_hubs/04_final_faq_news_resources.md` (~line 37) | Same H1 and intro | Source text only |
| `md/locations/01_to_50_location_pages.md` (~line 1497) | "Louisiana cities we serve: New Orleans · Baton Rouge · Shreveport · Lafayette" | Source only; implies existing service in those cities |
| `config/title-overrides-2026.ts` | "Blockchain Development in Shreveport, LA \| Clickmasters" | Replaced |
| `config/description-overrides.ts` | No entry | Added |
| `config/content-redirects.json` | **No** `/faqs/blockchain-development-company-shreveport` redirect (unlike Fort Collins, Huntsville and Augusta) | Nothing to keep; none added |

## Legacy state

- **Title (data):** "Blockchain Development Company in Shreveport, Louisiana — Energy and Healthcare" (79 chars; the 2026 override shortened it).
- **Body:** ~750 words: five short sections (intro naming Willis-Knighton, Ochsner LSU Health Shreveport, Barksdale/Global Strike Command and Haynesville; gas royalty transparency; healthcare credentialing; "How We Work With Shreveport Teams"; simpler alternatives) and four FAQs.
- **Schema field:** `["LocalBusiness", "FAQPage", "BreadcrumbList"]` — wrong for a remote firm with no local address.
- **Images:** none of its own.

## Errors and weaknesses

| # | Issue | Type |
|---|---|---|
| 1 | Description and excerpt: "defense teams", "defense suppliers around Barksdale"; bullet "Supplier and maintenance traceability for defense contractors" | Implies defense work and cleared access; no clearance statement |
| 2 | "can arrange on-site visits for discovery sessions or field walkthroughs", "We work in Central Time", "Sprint reviews scheduled in Central Time", "On-site visits are arranged when the project calls for them" | Unapproved operational claims (travel, hours, on-site) |
| 3 | Willis-Knighton and Ochsner LSU Health Shreveport named as the economy's anchors; markdown: "one of Louisiana's largest healthcare providers" | Unsourced superlative; named private organizations with no "no relationship" statement |
| 4 | "Royalty owners, operators and purchasers often argue over volumes, deductions and payment timing" … "cutting reconciliation work and disputes" | Unsourced benefit claim; no mention of the Louisiana Mineral Code notice process |
| 5 | "Smart contracts calculate payments from those inputs" | Lets code decide royalty payments; lease, title and suspense decisions belong to people |
| 6 | "Emissions and certification data attached to specific gas volumes" | Untargeted extra (certified gas); overlaps the energy industry page |
| 7 | "Business associate agreement and HIPAA safeguards in scope from day one" | Implies HIPAA status; no rule citation or date |
| 8 | Cost FAQ: "$120,000 and $200,000, including a security audit"; "Healthcare pilots … sit toward the upper end" | Supply chain figure used for gas/healthcare; cost guide's healthcare records row ($110,000–$180,000) ignored; unlinked; "indicative" |
| 9 | No Louisiana rules: Virtual Currency Businesses Act, Act 923 of 2026 (sunset repealed), Louisiana Data Privacy Act (effective 1 January 2027), Mineral Code royalty notice | Gap |
| 10 | No local data: no BLS, EIA, Louisiana Economic Development or NLEP figures | Thin local relevance |
| 11 | `url: "/blockchain-development-company-shreveport/"`; `internalLinks` `/blockchain-development-healthcare/` (no route; canonical is `/industries/blockchain-development-healthcare`) and `/industries/blockchain-development-energy/` (trailing slash) | Wrong data / dead link |
| 12 | "Clear exit plan if the pilot does not meet agreed criteria" | Unapproved contractual promise |
| 13 | No hero CTA anchor, no "who this is for", no process, no "who does what", 4 FAQs | Structure |

What was right and kept in spirit: "We do not claim any existing local clients", PHI kept off-chain, field systems and accounting as the source of truth, and "simpler alternatives worth considering first".
