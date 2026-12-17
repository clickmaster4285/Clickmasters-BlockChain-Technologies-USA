# 01 — Page Audit (legacy)

**URL:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-company-huntsville
**Audited:** 10 December 2026, before the content page was registered.

## Where the legacy page came from

| Source | Location | Notes |
|---|---|---|
| `data/services.ts` | One entry, `slug: "blockchain-development-company-huntsville"` (~line 3942) | Rendered by the `/services/[slug]` template. No duplicate entry. Now shadowed by the content page; not edited |
| `data/md-services.js` | Two copies (~lines 2942 and 3698) | Mirror of the markdown source; not routed |
| `md/services/04_final_enterprise_deep_dives.md`, `md/services/06_final_58.md`, `md/faq_hubs/04_final_faq_news_resources.md` | Same H1 and intro, including "ITAR-compliant supply chain traceability" | Source text only |
| `md/locations/05_us_cities_201_to_250.md` (~line 281) | A second, older draft "NASA and Defense Blockchain" naming ULA, Boeing, Aerojet Rocketdyne, Lockheed Martin and "DARPA's Huntsville connections" | Source text only; never routed |
| `config/title-overrides-2026.ts` | "Blockchain Development in Huntsville, AL \| Clickmasters" | Replaced |
| `config/description-overrides.ts` | No entry | Added |
| `config/content-redirects.json` | `/faqs/blockchain-development-company-huntsville` → this URL | **Kept** |

## Legacy state

- **Title (data):** "Blockchain Development Company in Huntsville, Alabama — Defense and Aerospace" (77 chars; the 2026 override shortened it).
- **Body:** ~800 words: five short sections (aerospace and defense intro, counterfeit parts, "Designing Around ITAR and CMMC Requirements", "How Huntsville Engagements Work", "When Not to Use Blockchain") and four FAQs.
- **Schema field:** `["LocalBusiness", "FAQPage", "BreadcrumbList"]` — wrong for a remote firm with no local address.
- **Images:** none of its own.

## Errors and weaknesses

| # | Issue | Type |
|---|---|---|
| 1 | Markdown source: "ITAR-compliant supply chain traceability and CMMC-aligned cybersecurity" | Forbidden "-compliant" claim; implies export-control status |
| 2 | Markdown source: "the highest concentration of defense contractors outside of Northern Virginia" | Unsourced superlative |
| 3 | "Cummings Research Park, one of the largest research parks in the US" and "US Space Command headquarters relocating to Redstone" | Unsourced on the page; Space Command not needed and politically time-sensitive |
| 4 | "can travel for workshops by arrangement", "Central Time-friendly hours", "Sprint demos scheduled in Central Time", "we can arrange on-site sessions or work inside your environment under your security rules" | Unapproved operational claims (travel, hours, on-site, implies cleared access) |
| 5 | "we follow your program's personnel and access requirements" | Implies the team can meet cleared-personnel requirements |
| 6 | FAQ "Can a blockchain system be CMMC compliant?" answered "A permissioned ledger can sit inside a compliant environment" | Uses "compliant"; no rule citation or date |
| 7 | "DFARS requires covered contractors to detect and avoid them" | Right in substance but no clause cited (252.246-7007/7008) and no date |
| 8 | "map access controls to NIST SP 800-171, the basis of CMMC Level 2" | Unsourced; 32 CFR 170.14 says Level 2 requirements are identical to NIST SP 800-171 R2 |
| 9 | "Hosting in a government cloud region" as a cost driver; "government-approved cloud regions" | Implies government hosting experience |
| 10 | No Alabama rules (Monetary Transmission Act, 2026 stablecoin act, 2026 Personal Data Protection Act) | Gap |
| 11 | No local economic data: no BLS, City, Chamber or UAH figures | Thin local relevance |
| 12 | `url: "/blockchain-development-company-huntsville/"`; `internalLinks` `/blockchain-aerospace-defense-manufacturing/` (no such page) and `/enterprise-blockchain-solutions/` (non-canonical) | Wrong data / dead link |
| 13 | Cost FAQ ($15,000–$30,000; $120,000–$200,000) matches `/cost/enterprise-blockchain-cost` but is unlinked and called "indicative" | Weak sourcing |
| 14 | No hero CTA anchor, no "who this is for", no process, no "who does what", 4 FAQs | Structure |

What was right and kept in spirit: no Huntsville office stated, "we do not claim facility clearances", CUI and technical data kept off-chain, permissioned platforms over public chains, and "when not to use blockchain".
