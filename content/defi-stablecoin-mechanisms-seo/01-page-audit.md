# 01 — Page Audit

**Audited:** 9 December 2026 (updates the lightweight audit of 8 December 2026), from source: the `data/services.ts` entry, `md/services/` and `data/md-services.js` copies, and the generic service template `app/service/[...slug]/page.tsx`.

## Before (legacy state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "defi-stablecoin-mechanisms"` in `data/services.ts` (line 3528 on 9 Dec 2026), rendered by the generic service template. Not a registered content page |
| Duplicate entries | One (`grep -c` → 1). The twin `defi-stablecoin-mechanics` is no longer in `data/services.ts`; `config/content-redirects.json` line 78 already 301s `/services/defi-stablecoin-mechanics` here |
| Other copies of the text | `md/services/05_nonprofit_organic_p2p_reit_game_royalty_stablecoin.md` (from line 269), `md/services/03_stablecoin_mechanisms.md`, `data/md-services.js`. Not rendered at this URL |
| Title | "DeFi Stablecoin Mechanisms — Algorithmic, Overcollateralized, and RWA-Backed" (76 chars, no override) |
| Meta description | None; excerpt-derived |
| Body | Three text sections (~600 words): Type 1 overcollateralized, Type 2 algorithmic, Type 3 RWA-backed. No sources, no images, no code |
| FAQs | One |
| `internalLinks` (not rendered, old format) | `/stablecoin-development/` (**dead: no such page**), `/defi-development-company/`, `/blockchain-tokenomics-design/` (old URL format) |
| Inbound | `/services/defi-development-company` (twice), `/services/web3-digital-assets`, `/solution` |

## Errors in the legacy copy

| Legacy item | Problem | Action |
|---|---|---|
| "Blackrock's BUIDL → backs USDC via Circle" | Wrong. Circle says most USDC reserves are in the Circle Reserve Fund (USDXX), a BlackRock-managed registered government money market fund; BUIDL is a different, tokenized fund | Replaced with Circle's own reserve description, dated |
| USDe listed under "RWA-backed" | Miscategorised. Ethena describes USDe as a synthetic dollar: crypto hedged with short futures plus some stablecoins | Own section (delta-neutral) |
| "USDC … regulatory clarity, proven reliability" | Puffery; USDC traded as low as about $0.88 in March 2023 | Replaced with the dated SVB event |
| "USDY (Ondo, T-bill backed)" as a DeFi default | Tokenized notes and fund shares are generally securities with holder restrictions; GENIUS Act excludes securities from "payment stablecoin" | Covered generically as "tokenized fund or note"; no product named |
| "DAI (MakerDAO)" | Naming out of date: Sky runs DAI and USDS, convertible 1:1 | Updated, sourced to Sky docs |
| "$40B in value destroyed in ~72 hours" | Unsourced; "72 hours" unverified | Replaced by the SEC's wording ("wiped out $40 billion in market value nearly overnight") |
| "66% for ETH on MakerDAO" LTV | Unsourced and parameter-specific | Replaced with an illustrative worked example labelled as such |
| "MakerDAO's Black Thursday 2020" | Accurate, unsourced | Kept with date and source |
| Peg arbitrage, stability fee, liquidation, reflexive collapse | Accurate in substance | Kept, rewritten |
| FAQ "USDC is the practical default …" | Recommends specific tokens; no risk framing | Replaced by per-coin risk limits and design questions |

No NDA, fixed-price, award, client-name or 24/7 claims. No code, so nothing to compile. No prices on the legacy entry.

## After

Registered content page at the same URL (16 sections, 10 FAQs), ~4,900 words incl. a compiled code sketch, 4 images and 20 distinct dated external sources. See 10-quality-review.
