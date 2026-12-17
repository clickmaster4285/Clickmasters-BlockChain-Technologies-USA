# 03 — Competitor and Industry Research

**Date:** 17 December 2026
**Method:** Web searches on the core topics (health factor, liquidation mechanics, oracle best practices, interest-rate models, Euler and Sky mechanisms, Mango Markets). Official documentation was fetched and read as text. Agency and education pages were assessed from search results and earlier site research (`content/defi-development-company-seo/`).
**No ranking positions, traffic or performance data are claimed for any source.**

## A. Protocol documentation (reference, not direct competitors)

| # | Source | URL | What it explains well | Gap for our reader |
|---|---|---|---|---|
| 1 | Aave, Health Factor & Liquidations | https://aave.com/help/borrowing/liquidations | Clear HF formula, current close-factor rules ($2,000 / $1,000) | User-facing; no oracle validation or design reasoning |
| 2 | Aave V3 overview | https://aave.com/docs/aave-v3/overview | Two-slope IRM, E-Mode; notes V3.7 removed Isolation Mode | Product docs, not design guidance |
| 3 | Aave Oracle contract | https://aave.com/docs/aave-v3/smart-contracts/oracles | Fallback oracle; sentinel removal in V3.7 | Reference only |
| 4 | Aave risk-v3 (GitHub) | https://github.com/aave/risk-v3/blob/main/liquidity-risk/borrow-interest-rate.md | Exact kinked-rate formula | Parameter values in it are dated |
| 5 | Compound III docs | https://docs.compound.finance/ | Separate borrow vs liquidation collateral factors; absorb + buyCollateral; principal/index accounting | One design only |
| 6 | Morpho docs | https://docs.morpho.org/learn/concepts/liquidation/ | HF = LLTV/LTV, liquidation price, LIF formula, loss socialization | Morpho-specific |
| 7 | Sky developer docs | https://developers.skyeco.com/security/security-measures/security-mechanisms | One-hour OSM delay; Chronicle as feed provider | Maker-specific |
| 8 | OpenZeppelin, Euler Vault Kit audit | https://www.openzeppelin.com/news/euler-vault-kit-evk-audit | Health score, discount growing as health falls (capped), the "liquidation worsens health" edge case | Audit from 2024; Euler's own docs were unreachable from our environment (TLS error) |

## B. Oracle infrastructure providers

| # | Source | URL | Strength | Gap |
|---|---|---|---|---|
| 9 | Chainlink Data Feeds | https://docs.chain.link/data-feeds | Deviation/heartbeat model, `latestRoundData`, sequencer uptime feeds, developer responsibilities | Provider-centric; doesn't explain lending math |
| 10 | Pyth Core best practices | https://docs.pyth.network/price-feeds/core/best-practices | Confidence intervals; collateral at μ−σ and debt at μ+σ; `getPriceNoOlderThan` | Pull-model specifics |
| 11 | RedStone docs | https://docs.redstone.finance/docs/introduction | Push and pull models | Marketing-heavy intro ("no mispricing or downtime events on record"); claim not used |

## C. Regulatory / incident

| # | Source | URL | Use |
|---|---|---|---|
| 12 | CFTC press release 8647-23 | https://www.cftc.gov/PressRoom/PressReleases/8647-23 | Mango Markets oracle manipulation charge (>$110M), first CFTC "oracle manipulation" case. Used as the manipulation example. Case outcome not stated in the article |

## D. Service competitors and educational content (SERP pattern)

From search results for the brief's keywords:
- DeFi agency pages ("DeFi lending platform development company") list features (lending, borrowing, flash loans, "Chainlink integration") with no formulas, no oracle failure handling and no parameter reasoning.
- Educational posts explain LTV and health factor with Aave's numbers and often present them as universal.
- Several still describe Aave Isolation Mode and its sentinel as current. Both were removed in V3.7, per Aave's docs.

## Content opportunities taken

1. Formulas side by side **with protocol labels**, so that no single protocol's rules are presented as universal.
2. One hypothetical walk-through from borrowing to bad debt, with checked arithmetic.
3. An oracle **delivery-model** comparison focused on integration risk, not a "which is best" verdict.
4. A failure-mode table that pairs each failure with its protection, including decimals and sequencer restarts.
5. Version-current facts (Aave V3.7 changes).
6. Honest limits: multiple oracles don't automatically stop manipulation, and liquidation doesn't guarantee recovery.
