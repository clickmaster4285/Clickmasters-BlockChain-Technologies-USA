# 01 — Page Audit

**Audited:** 8 December 2026, from source (`data/services.ts`, `config/*`, `lib/related-links.ts` pools) and one request to the local dev server. The shared dev server on port 3011 (started by another session) returned **500** for `/services/blockchain-development-pharmaceutical` ("Jest worker encountered 2 child process exceptions, exceeding retry limit"), as it does for other `/services/*` paths. Per instructions the server was neither stopped nor restarted, so the legacy render is described from source and from the generic legacy service template (see the banks package 01 for that template's blocks).

## Before

| Item | State |
|---|---|
| Source | Legacy `slug: "blockchain-development-pharmaceutical"` entry in `data/services.ts` (~line 1971 on 8 Dec 2026), rendered by the generic service template. A **second, identical entry** sits at ~line 3002 (not rendered; first match wins). Earlier packages recorded the two copies at ~3572 and ~4980; the file has since shrunk |
| Title | Legacy title "Blockchain for Pharmaceutical Manufacturers — GMP and CMC Data Integrity"; no entry in `config/title-overrides-2026.ts`, so the rendered `<title>` falls back to the template's shortened form (earlier packages saw "Blockchain for Pharmaceutical Manufacturers \| Clickmasters") |
| Meta description | No override; falls back to the template |
| H1 | "Blockchain for Pharmaceutical Manufacturers — GMP and CMC Data Integrity" |
| Body (source) | Four short sections ("GMP Data Integrity (FDA 21 CFR Part 11)", "FDA's ALCOA+ principles", a Solidity `GMPBatchRecord` contract, "CMC Documentation") and one FAQ (LIMS); about 280 words page-specific, plus the template's generic blocks |
| DSCSA | Mentioned once ("beyond DSCSA distribution compliance") and never explained, although the supply chain hub and the healthcare hub both send DSCSA depth here |
| Images | OG falls back to the site-wide image; no diagrams |
| Sources | None linked |
| Schema | Legacy `schema: ["Service", "FAQPage", "BreadcrumbList"]` declared; the template emits Service and BreadcrumbList |
| `internalLinks` (unrendered) | `/enterprise-blockchain-pharmaceutical/` (no such page), `/enterprise-blockchain-solutions/`, `/blockchain-regulatory-compliance-us/` (no such page), all in the old URL format |
| Inbound links | Hand-written: `/industries/blockchain-development-supply-chain` (DSCSA use case H3, "blockchain for pharmaceutical manufacturers") and `/industries/blockchain-development-healthcare` (device and manufacturing quality H3). Generated: `/services` listings and related-card pools |
| Nav | No nav item |

## Errors in the legacy copy

| Legacy claim | Problem | Correct position (file 06) |
|---|---|---|
| "FDA's ALCOA+ principles … **Contemporaneous:** Blockchain timestamps are immutable and cannot be backdated" | A ledger timestamp is when the record reached the ledger, not when the activity happened; a late entry gets a correct late time | ALCOA table in "GMP Batch Records and Data Integrity": what a ledger contributes and cannot do, citing FDA's Dec 2018 data integrity guidance |
| "**Accurate:** Cryptographic hashing ensures content matches what was submitted" | Hashing proves a record is unchanged, not that it was right. FDA's guidance defines ALCOA as attributable, legible, contemporaneous, original or true copy, accurate | Same table: "a hash of a wrong value is a permanent wrong value" |
| "**Original:** Blockchain records cannot be altered after submission" | The original stays in the MES, LIMS or document system; Part 11 and 211.68 controls live there | Same section; ledger worth adding only when the record must be trusted outside the company |
| Solidity contract storing `batchDocHash // IPFS hash of full batch record` with a string status | Implies batch records on IPFS (a public content network) and a public-EVM design for confidential GMP data; no validation discussed | Permissioned ledger, fingerprints only, validation under the quality system; no code sample |
| "CMC … Version-controlled CMC documentation with cryptographic change records" | Document control systems already do this; reporting category is decided by change control under 21 CFR 314.70, not by a ledger | One sentence in the GMP section with the 314.70 citation |
| "beyond DSCSA distribution compliance" | "Compliance" framing; and the page never covers DSCSA, which the hubs delegate to it | Five DSCSA H2s (dates, requirements, EPCIS, verification and returns, investigations) |
| No dates | The 2023 enhanced requirements, 2024 stabilization, 2025 exemption ends and the 6 Aug 2026 small-dispenser extension are absent | "DSCSA Dates and Who They Apply To" (9 rows, FDA and statute citations) |
| No price, no fit test, one FAQ | Thin; no "not the right fit" | Four labelled cost-guide rows, a not-the-right-fit list, 11 FAQs |

## Decision

Distinct intent (file 05). Replace the legacy entry with a content page at the same URL (no redirect). `data/services.ts` untouched (both copies); the content-page registry takes precedence in `app/service/[...slug]`.
