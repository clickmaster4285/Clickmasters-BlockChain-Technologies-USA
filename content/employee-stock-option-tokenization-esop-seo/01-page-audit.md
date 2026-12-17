# 01 — Page Audit (legacy)

**URL:** https://clickmastersblockchaintechnologies.com/services/employee-stock-option-tokenization-esop
**Audited:** 9 December 2026

## Where the legacy page came from

| Source | Finding |
|---|---|
| `data/services.ts` (line ~3168) | One entry, `slug: "employee-stock-option-tokenization-esop"`. Title "Smart Contract for Employee Stock Option Plans — ESOP Tokenization"; 1 text section (2 sentences), 1 Solidity block, 1 FAQ. No `description` or `excerpt`. No duplicate entries |
| `md/services/05_design_patterns_database_nft_art_esop_publishing.md` (line ~340) | Same text as markdown source |
| `data/md-services.js` (slug `design_patterns_database_nft_art_esop_publishing`, line ~2135) | Same H1, intro and FAQ |
| `config/title-overrides-2026.ts` | Existing override "ESOP Tokenization Smart Contracts \| Clickmasters" (replaced) |
| `config/description-overrides.ts` | None (added) |
| Inbound | `/services/asset-tokenization-platform` (pillar) links here with the anchor "ESOP tokenization" |

Approximate length: ~230 words of prose plus ~70 lines of code.

## Errors

| # | Problem | Type |
|---|---|---|
| 1 | `TokenizedESOPGrant` **does not compile**: `IERC20` is never imported (DeclarationError) and the `onlyHRAdmin` modifier is never defined. Checked with solc 0.8.28 | Broken code |
| 2 | Vesting counts months as `30 days`, so vesting drifts from the calendar dates in a grant agreement | Logic error |
| 3 | `getVestedOptions` returns vested minus exercised under a name that says "vested"; no way to cancel unvested options when employment ends; no post-termination exercise window | Logic gaps |
| 4 | Strike price, option count and employee address are stored in public contract storage: compensation data published to anyone | Privacy |
| 5 | `usdc.transferFrom` and `companyEquityToken.transfer` return values are unchecked (no SafeERC20) | Code quality |
| 6 | Hard-coded 10-year expiry from `block.timestamp`; no Rule 701, 409A, ISO or transfer restriction logic at all | Missing rules |
| 7 | Intro promises "secondary liquidity" for tokenized equity; Rule 701 shares are restricted securities (Rule 701(g)) and ISOs are non-transferable (IRC 422(b)(5)) | Misleading claim |
| 8 | FAQ says Rule 701 applies "provided the company meets size thresholds". The limits are on the amount sold in 12 months ($1M / 15% of assets / 15% of class), not on company size | Inaccurate |
| 9 | "ESOP" used for an option plan without noting that in US law ESOP means an ERISA employee stock ownership plan (IRC 4975(e)(7)) | Ambiguity |
| 10 | "Startup employee stock options are notoriously opaque and difficult to value" — unsourced generalisation | Unsourced |
| 11 | `internalLinks`: `/token-vesting-lockup-contracts/` (no such page: **dead**), `/asset-tokenization-platform/` and `/industries/blockchain-development-hr/` (old-style paths without `/services/`; live equivalents exist) | Dead / legacy links |
| 12 | Title 66 chars before the brand suffix; no meta description | On-page |
| 13 | Schema list claims FAQPage with only one question; no images; no CTA beyond a generic button | Thin |

What was right: equity tokens representing shares are securities; Rule 701 is the usual exemption; above $10 million in 12 months extra disclosure applies; "work with securities counsel".
