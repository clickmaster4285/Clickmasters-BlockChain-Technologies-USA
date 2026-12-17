# 01 — Page Audit

**Audited:** 8 December 2026, from source: the `data/services.ts` entry, its twin `defi-stablecoin-mechanisms`, and the generic service template `app/service/[...slug]/page.tsx`. The live page was not fetched (no dev server used; see README).

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "defi-stablecoin-mechanics"` in `data/services.ts` (8898–8982 on 8 Dec 2026), rendered by the generic service template. Not a registered content page |
| Duplicate entries | One for this slug (`grep -c` → 1). Topic twin `defi-stablecoin-mechanisms` (3622–3666): different slug and text, same subject |
| Title | No override; entry title "DeFi Stablecoin Mechanics — CDP, Algorithmic, and RWA-Backed Designs Compared" |
| Meta description | No override; excerpt-derived |
| Canonical / robots | Self-canonical; indexable; in the services sitemap |
| Body | Five sections (~700 words incl. code blocks): CDP (MakerDAO) worked example with PSM, fractional-algorithmic (FRAX), RWA-backed, a cost table, "Our Position" |
| FAQs | One: "Has any pure algorithmic stablecoin maintained its peg long-term?" |
| Sources | None |
| `internalLinks` (not rendered) | `/defi-development-company/`, `/lending-protocol-development/`, `/blockchain-tokenomics-design/` |
| Inbound | **None** (file 05 §3) |

## Claims in the legacy copy

| Legacy item | Problem |
|---|---|
| Cost table: RWA-backed "$80,000–$150,000" + audit "$30,000–$60,000", "6–10 months"; CDP "$200,000–$400,000" + "$80,000–$160,000", "12–18 months"; fractional "$300,000–$500,000" + "$100,000–$200,000", "18–24 months" | **Unmarked, unsourced prices**, and they **conflict** with `/services/defi-development-company` ("Stablecoin protocol (collateral-backed) $220,000–$420,000, 26–38 weeks", source line 234) |
| "Stability Fee … 5% annually" | Presented as current; it is a governance parameter that changes. Unsourced |
| "FRAX maintained its peg through the UST collapse … algorithmic component was only 10–20%" | Unsourced; and stale: Frax governance later moved FRAX to 100% collateral backing (2023). Verify before any reuse |
| "Ondo Finance USDY: 5%+ APY"; "Franklin Templeton BENJI: SEC-registered, 5%+ APY"; "Hold and earn ~4.5-5% APY" | Unsourced, dated yields presented as current. BENJI represents shares of a registered money-market fund, not a stablecoin |
| "Mountain Protocol USDM: Carries yield automatically" | Status to verify: the issuer was reported to be winding USDM down in 2025. Do not reuse without a current source |
| "USDC is an e-money token (no yield, 1:1 reserve)" | "E-money token" is the EU MiCA category; for a US-primary audience the relevant rule is the GENIUS Act (issuers may not pay yield to payment-stablecoin holders). Needs reframing and a source |
| "(held by regulated custodian — e.g., BNY Mellon)" | Named institution in an illustrative example; reads as a claim. Drop |
| "The entire category has failed in production without exception"; FAQ failure list (UST, IRON, Basis Cash) | Broadly accurate history; unsourced. "Without exception" is a sweeping claim |
| "We do not build pure algorithmic stablecoins without significant collateral backing" | A position, fine to keep (reworded) |
| CDP worked example (1.5 ETH, 150% minimum CR, max mint), PSM 1:1 USDC↔DAI | Accurate in substance; MakerDAO is now Sky |

No NDA, fixed-price, award, client-name or 24/7 claims.

## Topic coverage compared with existing pages

| Topic | Where covered |
|---|---|
| Same subject, same three designs | `/services/defi-stablecoin-mechanisms` (survivor; to be rebuilt with a full package that merges this page's accurate parts) |
| Stablecoin protocol build and price | `/services/defi-development-company` H3 and cost row |
| GENIUS Act | `/news/us-stablecoin-legislation` |

## Decision

Not distinct (file 05). 301 to `/services/defi-stablecoin-mechanisms`. Remove the `data/services.ts` entry. Owner applies; nothing outside this folder edited.
