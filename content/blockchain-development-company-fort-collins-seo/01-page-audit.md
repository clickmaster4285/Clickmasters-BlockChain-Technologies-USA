# 01 — Page Audit (legacy)

**URL:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-company-fort-collins
**Audited:** 10 December 2026, before the content page was registered.

## Where the legacy page came from

| Source | Location | Notes |
|---|---|---|
| `data/services.ts` | One entry, `slug: "blockchain-development-company-fort-collins"` (~line 3850) | Rendered by the `/services/[slug]` template. No duplicate entry in `services.ts`. Now shadowed by the content page; not edited |
| `data/md-services.js` | Two copies (~lines 2926 and 3682) | Mirror of the markdown source; not routed at this URL |
| `md/services/04_final_enterprise_deep_dives.md`, `md/services/06_final_58.md`, `md/faq_hubs/04_final_faq_news_resources.md` | Same H1 and one-paragraph intro | Source text only |
| `config/title-overrides-2026.ts` | "Blockchain Development in Fort Collins, CO \| Clickmasters" | Replaced |
| `config/description-overrides.ts` | No entry | Added |
| `config/content-redirects.json` | `/faqs/blockchain-development-company-fort-collins` → this URL | **Kept** |

## Legacy state

- **Title (data):** "Blockchain Development Company in Fort Collins, Colorado — CleanTech and AgTech" (79 chars; the 2026 override shortened it to 57).
- **Body:** ~850 words in `services.ts` including data fields: five short sections (agtech/energy/research intro, FSMA 204, carbon/water/REC records, "How Fort Collins Engagements Run", "When a Shared Database Is the Better Choice") with bullets, and four FAQs.
- **Schema field:** `["LocalBusiness", "FAQPage", "BreadcrumbList"]`. The site's templates do not emit LocalBusiness (grep of `app/`, `components/`, `lib/` finds none), but the data asks for it, and LocalBusiness with no local address is wrong for a remote firm.
- **Images:** none of its own.

## Errors and weaknesses

| # | Issue | Type |
|---|---|---|
| 1 | "manufacturers such as Woodward and a mix of clean-energy, water and geospatial firms": no source; reads as local knowledge without evidence | Unsourced |
| 2 | "We run discovery workshops … during Mountain Time business hours, and we can arrange on-site visits" and "On-site visits to labs or facilities can be arranged" | Unapproved operational claims (travel, hours) |
| 3 | FSMA 204 described with no compliance date; FDA now states 20 July 2028 and Congress directed no enforcement before then | Outdated by omission |
| 4 | No Colorado rules at all; the Digital Token Act (repealed 2024), the Money Transmission Modernization Act (2025) and the Colorado Privacy Act are absent | Gap |
| 5 | `url: "/blockchain-development-company-fort-collins/"` does not match the live path | Wrong data |
| 6 | `internalLinks` use trailing-slash, non-canonical paths (`/industries/blockchain-development-energy/`, `/industries/blockchain-development-agriculture/`); markdown source links `/blockchain-energy-solutions/` and `/blockchain-development-agriculture/`, which are not live paths | Non-canonical / dead |
| 7 | "LocalBusiness" schema requested | Wrong schema for a remote firm |
| 8 | Cost FAQ: "$15,000-$30,000" assessment and "$120,000 and $200,000" traceability pilot match `/cost/enterprise-blockchain-cost`, but the page did not link the cost page or label them as starting points | Weak sourcing |
| 9 | No local economic data: no employment, university or city figures | Thin local relevance |
| 10 | Soil carbon and REC section overlaps `/services/blockchain-regenerative-agriculture` and `/industries/blockchain-development-energy` | Cannibalization risk |
| 11 | No hero CTA anchor, no "who this is for", no process, no "who does what", 4 FAQs | Structure |

What was right and kept in spirit: "no office in Fort Collins" stated plainly, "no relationship with Colorado State University", contracting through the university's own process, and "when a shared database is the better choice".
