# 01 — Page Audit

**Audited:** 8 December 2026, from source (`data/services.ts`, `config/*`, `lib/related-links.ts` pools) and a first request to the local dev server. The configured address (http://192.168.88.38:3000) serves an unrelated app. A Next.js dev server for this repo was already running on port 3011 (PID 25332, started 15:34 by another session); Next 16 refuses a second dev server in the same directory, so ports 3011 and 3012 could not be started by this package. The first request to `/services/blockchain-development-real-estate-agents` on 3011 returned 200 (body not kept); every later `/services/*` and `/industries/*` request returned 500 ("Failed to generate static paths … Jest worker encountered 2 child process exceptions"; the process held about 10 GB). The legacy render below is therefore described from source and from the legacy template that every unregistered service page uses (see the banks package 01 for that template's blocks).

## Before

| Item | State |
|---|---|
| Source | Legacy `slug: "blockchain-development-real-estate-agents"` entry in `data/services.ts` (~line 1909), rendered by the generic service template. A **second, identical entry** with the same slug sits at ~line 3106 (not rendered; first match wins). Older briefs: `md/services/02_banking_realestate_insurance_smb_hire.md` ~41 (`/blockchain-development-real-estate-agents/`) and `md/services/02_hire_consulting_technical_guides.md` ~617 (`/blockchain-real-estate-agents/`) |
| Title | "Blockchain for Real Estate Agents \| Clickmasters" (48 chars, 433px; override in `config/title-overrides-2026.ts` ~465, set by the 2026 title fix) |
| Meta description | No override; falls back to the legacy title/intro (no written description) |
| H1 | "Blockchain Development for Real Estate Agents and Brokerages" |
| Body (source) | Six short sections (services, smart contract escrow, title verification portal, fractional investment listing, NFT listing packages, technology requirements with prices) and one FAQ, about 330 words page-specific, plus the template's generic blocks |
| Images | OG falls back to the site-wide image; no diagrams |
| Sources | None linked |
| Schema | Legacy `schema: ["Service", "FAQPage", "BreadcrumbList"]` declared; the legacy template emits Service and BreadcrumbList (banks package 01 found no FAQPage on the same template) |
| `internalLinks` (unrendered) | `/real-estate-tokenization-platform/`, `/blockchain-real-estate-title/` (no such page), `/enterprise-blockchain-solutions/`, all in the old URL format |
| Inbound links | No hand-written link from any registered page. Generated only: `/services` listing pages and related-card pools in `lib/related-links.ts` (the real estate industry package 01 ~63 recorded this URL among the template links on the old real estate page) |
| Nav | No nav item |

## Errors in the legacy copy

| Legacy claim | Problem | Correct position (file 06) |
|---|---|---|
| "Earnest money deposited into a smart contract. Released automatically when closing conditions are met… No escrow company disputes about fund release" | State license law decides who holds deposits and how fast (CA B&P §10145 and 10 CCR §2832: three business days; Fla. Admin. Code 61J2-14.008: end of the third business day). A contract cannot hold dollars in a trust account; disputes follow state procedure and the contract | "Earnest Money: What a Smart Contract Can and Cannot Do": ledger records receipt, delivery, deposit and release signatures; funds stay with the licensed holder |
| "Integration with county recorder blockchain (or our own title blockchain layer) enabling instant, cryptographic title verification rather than 3–5 day manual title search" | No general US county recorder blockchain exists to integrate with; a ledger does not replace a title search or the recorded deed (real estate hub, "Why the county record stays authoritative"); "3–5 day" is unsourced | Title records are left to the hub page; this page links there |
| "Offer your commercial clients the ability to tokenize… sell fractional interests to accredited investors. You earn commission… plus ongoing referral from the tokenization operator" | Interests sold to passive investors are securities; transaction-based pay for selling them is a key sign of broker-dealer activity (SEC guide); a real estate licence does not cover it | "Tokenized Property and NFT Listings: Where Agents Fit" |
| "Full tokenization platform with SEC compliance" | "Compliance" as a software property (owner's rules prohibit) | Not used |
| "Some forward-thinking agencies are issuing limited NFT packages… tradeable rights to scheduling priority, or exclusive access to unlisted properties" | Unsourced; selling priority or access raises license, fair-dealing and advertising questions | Removed; explained in the same H2 |
| "10–14 weeks. $35,000–$55,000" (escrow) and "24–36 weeks. $150,000–$300,000" (tokenization) | Unlabelled prices that match no `/cost/*` page | Three labelled starting points from `/cost/enterprise-blockchain-cost` and `/cost/smart-contract-development-cost` |
| "Transaction management system (Dotloop, DocuSign, Skyslope)" | Acceptable as named systems a brokerage uses; not a claim of integration experience | Kept as examples only; owner to confirm integration experience (file 10 §5) |
| FAQ "Can real estate agents in all US states offer blockchain escrow?" | Broadly right (state escrow rules vary) but unsourced | Expanded with CA and FL citations; FAQ "Can earnest money be held in a smart contract?" |
| No mention of the NAR settlement (Aug 2024), Multiple Listing Options for Sellers (Mar 2025), wire fraud, RESPA Section 8, agents paid only through their broker, FinCEN RRE rule status | The page ignored the rules that actually shape brokerage software | "Brokerage Rules That Shape the Design" and the commission, MLS and wire-fraud H2s |

## Decision

Distinct intent (file 05). Replace the legacy entry with a content page at the same URL (no redirect). `data/services.ts` untouched (both copies); the content-page registry takes precedence in `app/service/[...slug]`.
