# 01 — Page Audit

**Audited:** 8 December 2026, local dev server, before registration. The configured address (http://192.168.88.38:3000) was serving an unrelated Vite app ("ERP") on port 3000, so the site was started with `next dev -p 3011` and audited at http://localhost:3011/service/blockchain-consulting-banks.

## Before

| Item | State |
|---|---|
| Source | Legacy `slug: "blockchain-consulting-banks"` entry in `data/services.ts` (~line 1853), rendered by the generic service template. A **second, identical entry** with the same slug sits at ~line 3105 (not rendered; first match wins). A third draft in `data/md-services.js` (~326, old `/blockchain-consulting-banks/` URL) |
| Title | "Blockchain Consulting for Banks \| Clickmasters" (46 chars; no override, derived from the legacy title) |
| Meta description | The legacy title repeated: "Blockchain Consulting for Banks — Digital Asset Strategy and Implementation" (no description written) |
| H1 | "Blockchain Consulting for Banks" plus subtitle "Digital Asset Strategy and Implementation" |
| Body (rendered) | Five short sections (engagement model, three phases with week ranges, use-case prioritisation), template blocks "Technical deliverables", "Integrations: The Graph, Alchemy/Infura, OpenZeppelin Defender…", "Timeline: Discovery 1-2 weeks / Build 3-8 weeks / Launch 1-2 weeks", "Quick estimate: Small module 2–4 weeks · Medium 6–10 weeks · Large 10+ weeks", one FAQ, related cards. **672 words** on the rendered page including navigation and footer; about 330 words page-specific |
| Images | OG falls back to the site-wide `/media/hero.webp`; no diagrams |
| Sources | None linked |
| Schema | Service, BreadcrumbList, Organization; **no FAQPage** although one FAQ renders |
| Related cards | Blockchain Consulting, Enterprise Blockchain for Banking, Financial Services industry (relevant); Blockchain QA Testing, Concentrated Liquidity Market Making (off-topic); guides: Supply Chain ROI calculator, supply-chain listicle, case study template, multi-chain deploy how-to (off-topic) |
| Inbound links | `/industries/blockchain-development-finance` (×2: Related Services list and the fintech FAQ), `/services/blockchain-consulting` (banking callout), `/solution` (×2), `data/industries.js` legacy finance copy, `/services` listing and auto-generated related cards (file 05 §3) |
| Nav | No nav item. Nav "Finance" points to the industry page, which links here |

## Errors in the legacy copy

| Legacy claim | Problem | Correct position (file 06) |
|---|---|---|
| FAQ: "OCC Interpretive Letter 1170 (2020) allows national banks to provide crypto custody services" | Out of date. IL 1179 (Nov 2021) added a supervisory non-objection requirement; IL 1183 (7 Mar 2025) rescinded that requirement and reaffirmed custody, stablecoin and node activities | IL 1183 and IL 1184, dated, with OCC links |
| "OCC 2021 guidance confirmed banks can use stablecoins for payment activities" | Superseded framing: dollar-token activity at state member banks needed Fed non-objection (SR 23-8) until 24 Apr 2025; payment stablecoin issuance is now governed by the GENIUS Act (insured banks only through an approved subsidiary) | GENIUS Act sec. 2 and 5; OCC final rule 21 Oct 2026 |
| "Federal Reserve, FDIC, and OCC issued joint guidance in 2023 on crypto-asset risks" (presented as current) | Both 2023 joint statements were withdrawn on 24 Apr 2025 | "What Changed" table |
| No mention of FIL-7-2025, the Fed's April and August 2025 withdrawals, IL 1186/1188, the July 2025 safekeeping statement, the GENIUS Act, or the 2026 FDIC/Fed/NCUA proposals | The page described the 2021–2023 regime, which no longer applies | Dated 17-row table and charter-by-charter "Permission Is Not the Same as Readiness" |
| "Regulatory compliance across multiple frameworks" / "regulatory approval pathway" / "Regulatory filing support" | Implies we deliver legal compliance and file with regulators | "We are not a law firm… do not file applications"; counsel decides; Cooley LLP introduction offered |
| "Highest ROI (12–18 month payback)… Medium ROI (24–36 month payback)" | Unsourced payback periods presented as facts | Not used; business case built per bank with stated assumptions |
| Phase weeks (1–6, 7–16, 17–40+) vs template "Build 3-8 weeks" and "Quick estimate 2–4 weeks" | Three conflicting timelines on one page | Only the published enterprise cost-guide rows, labelled indicative |
| "CBDC preparation", "retail digital dollar program" | No US CBDC is being developed; the January 2025 executive order on digital financial technology prohibits agencies from establishing a US CBDC (not cited on the page; not needed) | Not used |
| "DeFi yield access for wealth management clients" | Implies returns; yield on payment stablecoins is prohibited for issuers under GENIUS | Not used; "When We Will Tell You Not to Proceed" covers yield |
| "OpenZeppelin Defender" in integrations | Hosted Defender retired 1 Jul 2026 | Cited as a vendor-exit example in the vendor section |
| "Mortgage tokenization", "syndicated loan blockchain" as standard pilots | Unsupported as typical bank pilots; tokenized securities belong to the asset tokenization and finance pages | Instrument decision and custody first; tokenization linked out |
| Meta description = title | No description | New 154-character description |

## Decision

Distinct intent (file 05). Replace the legacy entry with a content page at the same URL (no redirect). `data/services.ts` untouched (both copies); the content-page registry takes precedence in `app/service/[...slug]`.
