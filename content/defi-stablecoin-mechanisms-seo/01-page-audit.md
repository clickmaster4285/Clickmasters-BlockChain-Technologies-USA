# 01 — Page Audit

**Audited:** 8 December 2026, from source: the `data/services.ts` entry, its near-twin `defi-stablecoin-mechanics`, and the generic service template `app/service/[...slug]/page.tsx`. The live page was not fetched (no dev server used; see README).

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "defi-stablecoin-mechanisms"` in `data/services.ts` (3622–3666 on 8 Dec 2026), rendered by the generic service template. Not a registered content page |
| Duplicate entries | One for this slug (`grep -c` → 1). Its **topic twin** `slug: "defi-stablecoin-mechanics"` (8898–8982) is a different slug with different text, not a copy; same subject (see "Twin comparison") |
| Title | No override in `config/title-overrides-2026.ts`; entry title "DeFi Stablecoin Mechanisms — Algorithmic, Overcollateralized, and RWA-Backed" |
| Meta description | No override in `config/description-overrides.ts`; excerpt-derived |
| Canonical / robots | Self-canonical; indexable; in the services sitemap |
| Body | Three text sections (~600 words): Type 1 overcollateralized (MakerDAO / Liquity), Type 2 algorithmic (UST post-mortem), Type 3 RWA-backed. Plus the template's generic service blocks |
| FAQs | One: "Which stablecoin type is best for a new DeFi protocol to integrate?" |
| Sources | None |
| `internalLinks` (not rendered) | `/stablecoin-development/` (no such page exists), `/defi-development-company/`, `/blockchain-tokenomics-design/` (old URL format) |
| Inbound | Three registered pages link it (DeFi development, Web3 & Digital Assets pillar, `/solution`); see file 05 §3 |

## Claims in the legacy copy

| Legacy item | Problem | Action in a full package |
|---|---|---|
| "Blackrock's BUIDL → backs USDC via Circle" | **Inaccurate.** BUIDL is a tokenized money-market fund; Circle offered BUIDL holders a smart-contract route to swap into USDC. That does not make BUIDL USDC's backing. Verify against Circle and BlackRock announcements before any rewrite | Remove or restate with a source |
| "USDe (Ethena, delta-neutral funded rate capture)" listed under **RWA-backed** | **Miscategorised.** USDe is a synthetic dollar backed by crypto collateral and short perpetual positions, not real-world assets | Give delta-neutral designs their own type (the DeFi page already names "delta-neutral designs") |
| "USDC … regulatory clarity from Circle, proven reliability" | Puffery; USDC briefly lost its peg in March 2023 (Silicon Valley Bank reserves) | Replace with sourced reserve/attestation facts |
| "USDY (Ondo, T-bill backed)" as a DeFi integration default | USDY is a tokenized note with holder restrictions (not offered to US persons per Ondo's terms; verify). A US-primary audience needs that caveat | Add eligibility caveat or drop |
| "DAI (MakerDAO)" | MakerDAO rebranded to **Sky** in 2024 and launched USDS alongside DAI. Naming is out of date | Update naming with source |
| "$40B in value destroyed in ~72 hours" (UST/LUNA) | Unsourced figure | Cite or drop the number |
| "MakerDAO's Black Thursday 2020", "66% LTV" | Accurate in substance (150% minimum collateral ratio ≈ 66% max LTV); unsourced | Cite MakerDAO/Sky docs |
| Mechanism descriptions (minting against collateral, stability fee, liquidation, reflexive algorithmic collapse) | Accurate | Keep, rewritten |
| FAQ: "integrating one that experiences a depeg could be catastrophic" | Accurate risk framing | Keep |

No NDA, fixed-price, award, client-name or 24/7 claims. No prices on this entry (the twin has an unmarked price table; see `content/defi-stablecoin-mechanics-seo/01-page-audit.md`).

## Twin comparison (`defi-stablecoin-mechanics`)

Not a textual duplicate (no shared paragraphs), but the same page: both are "DeFi Stablecoin Mechanisms/Mechanics" articles walking through overcollateralized CDP (MakerDAO), algorithmic (UST, FRAX), and RWA-backed designs, each with one FAQ. The twin adds a worked CDP example, a FRAX fractional section, a cost table (unmarked, conflicting with the DeFi page) and an "Our Position" note. This page keeps the URL because it holds all three inbound links and its slug matches the anchor text "stablecoin mechanisms".

## Topic coverage compared with existing pages

| Topic | Where it is covered | Depth |
|---|---|---|
| Stablecoin mechanisms as a DeFi build line | `/service/defi-development-company` H3 "Stablecoin mechanisms" (source 110–112), cost row "Stablecoin protocol (collateral-backed) $220,000–$420,000, 26–38 weeks" (234), FAQ timing (282), GENIUS Act note (204) | One paragraph; explicitly hands depth to this URL (line 35, 112) |
| Stablecoin payments for business | `/service/web3-digital-assets` stablecoin H3 and FAQ | Payments angle; hands collateral-backed designs to this URL (line 69) |
| GENIUS Act / issuer rules | `/news/us-stablecoin-legislation` | Regulatory news |
| CBDC vs stablecoin | `/comparison/cbdc-vs-stablecoin`, `/comparison/cbdc-vs-stablecoin-vs-cryptocurrency` | Different query |
| Stablecoin in production | `/case-studies/case-study-stablecoin-payroll-protocol` | Case study |
| `/listicles/*` on stablecoins | None exist (`grep slug: data/listicles.js` for "stable" → none) | — |

How stablecoin designs hold a peg (collateral, liquidation, redemption, peg-defense, failure modes) has no other deep page on the site.

## Decision

**Distinct: keep as the single stablecoin-mechanisms page; rebuild with a full package.** Retire the twin (`/service/defi-stablecoin-mechanics` → 301 here). See file 05 and README.
