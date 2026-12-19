# 04 — Technical Research and Verification

**Date:** 17 December 2026. Pages were fetched with curl, stripped to text, and the claims were matched against that text.

Status keys:
- **Opened:** the claim was matched in the fetched text.
- **Search:** confirmed by search results from the official domain.
- **Derived:** our own calculation.

## Collateral, health and liquidation

| Claim (as used in 06) | Source | Status |
|---|---|---|
| Aave HF = collateral value × weighted avg liquidation threshold ÷ borrow value; liquidation below 1; "no universally safe health factor" | aave.com/help/borrowing/liquidations | Opened |
| Aave close factor: up to 50% when HF > 0.95 and collateral and debt ≥ $2,000; 100% if HF ≤ 0.95 or either < $2,000; partial liquidations must leave ≥ $1,000 of each | same | Opened (verbatim rules) |
| Aave V3 two-slope IRM; V3.7 removed Isolation Mode | aave.com/docs/aave-v3/overview | Opened |
| Aave IRM formula: R = R0 + R_slope1 + (U − U_opt)/(1 − U_opt) × R_slope2 above optimal | github.com/aave/risk-v3 | Opened |
| Aave fallback oracle; V3.7 removed PriceOracleSentinel; V3.6 instances may still use it; POOL_REVISION 10 vs 11 | aave.com/docs/aave-v3/smart-contracts/oracles | Opened |
| Compound III `borrowCollateralFactor` (example: 85% WBTC); separate, higher liquidation collateral factors; governance can lower borrow factors without liquidating | docs.compound.finance/collateral-and-borrowing, /liquidation | Opened |
| Compound III `absorb` callable by anyone; `buyCollateral` at a governance-set discount from the price feed | docs.compound.finance/liquidation | Opened |
| Compound III principal × index accounting; separate supply/borrow kinked models | /collateral-and-borrowing, /interest-rates | Opened |
| Morpho markets: one loan + one collateral asset, oracle, IRM, LLTV; isolated and immutable; LLTV/IRM from governance-approved sets | docs.morpho.org/learn/concepts/blue | Opened |
| Morpho HF = collateral × LLTV ÷ debt = LLTV/LTV; liquidation price = debt ÷ (collateral × LLTV) | docs.morpho.org/learn/concepts/liquidation | Opened |
| Morpho LIF = min(1.15, 1/(0.3·LLTV + 0.7)); ≈4.4% at 86% LLTV; no protocol fee | same | Opened; LIF at 0.86 = 1.0438 (derived) |
| Morpho Vault V2 socializes losses through share price | same | Opened |
| Euler v2: health score < 1 is liquidatable; discount grows as health falls (capped at 80% at audit time); a bonus larger than the over-collateralization lowers health after liquidation | OpenZeppelin EVK audit (May 2024) | Opened. **Euler docs unreachable** (TLS `SEC_E_UNSUPPORTED_FUNCTION` from this machine). Euler is therefore **excluded from the comparison table** and mentioned in one sentence only |
| Sky OSM delays collateral price updates by one hour; Chronicle feed provider; freeze mechanism | developers.skyeco.com security mechanisms + /protocol/core/osm | Opened |
| Sky Liquidations 2.0 uses Dutch auctions (Clipper) | Search (ChainSecurity audit, Sky docs mention) | Search; used generically ("sells collateral through Dutch auctions") |

## Oracles

| Claim | Source | Status |
|---|---|---|
| Chainlink aggregators update when the deviation threshold or heartbeat triggers, whichever comes first | docs.chain.link/architecture-overview/architecture-decentralized-model | Opened |
| `latestRoundData()` returns roundId, answer, startedAt, updatedAt, answeredInRound; some functions deprecated | docs.chain.link/data-feeds/api-reference | Opened |
| Users are responsible for data-quality checks, circuit breakers and contingency logic | docs.chain.link/data-feeds/developer-responsibilities | Opened |
| Sequencer uptime feed: answer 0 = up, 1 = down; grace period after recovery (example 3600 s) | docs.chain.link/data-feeds/l2-sequencer-feeds | Opened |
| Pyth Core: `getPriceNoOlderThan()` reverts in Solidity when stale; confidence intervals; value collateral at μ−σ and debt at μ+σ; pause when σ/μ is too wide | docs.pyth.network/price-feeds/core/best-practices + search | Opened (staleness) + search (μ±σ guidance) |
| Pyth Pro/pull: submitter can choose among valid updates; the contract must enforce ordering and staleness | docs.pyth.network/price-feeds/best-practices | Opened |
| RedStone offers push and pull feeds | docs.redstone.finance/docs/introduction | Opened. Its "no mispricing" marketing claim was **not** used |

## Incidents

| Claim | Source | Status |
|---|---|---|
| CFTC (9 Jan 2023) charged a trader with manipulating the price feeding Mango Markets' oracle, taking over $110M; CFTC's first "oracle manipulation" case | cftc.gov press release 8647-23 | Opened. The article doesn't name the individual or state the case outcome (not verified) |

## Hypothetical calculations (Derived, all checked with Python)

- **HF:** 30,000 × 0.8 / 18,000 = 1.333. At $2,500: 1.111. At $2,250: 1.000. At $2,100: 0.933. Liquidation price: 18,000 / (10 × 0.8) = $2,250.
- **Liquidation at $2,100:** repay $9,000; seize $9,450 = 4.5 ETH. After: 5.5 ETH = $11,550 and debt $9,000. HF = 1.027.
- **Gap to $1,700:** 17,000 / 1.05 = $16,190.48 repaid, leaving $1,809.52 of debt uncovered.
- **IRM** (base 0, slope 1 = 4% to 80%, slope 2 = 60%, reserve factor 10%): 50% → 2.5% / 1.12%; 80% → 4.0% / 2.88%; 95% → 49.0% / 41.89%.

## Facts deliberately avoided

- No live parameter values for any protocol (they change through governance), apart from Aave's documented close-factor rules and Morpho's LIF constants.
- No TVL, market share or "largest protocol" claims.
- No claim that any oracle provider is better overall.

## Re-check before publishing

Aave close-factor thresholds; Aave version (V3.7 vs. later, or V4 launch status); Morpho LIF constants; Pyth docs restructure (Core vs. Pro paths).
