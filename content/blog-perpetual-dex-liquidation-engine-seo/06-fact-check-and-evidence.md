# Fact Check and Evidence

Every protocol fact in 11-page-content.md, with its source. Sources were read on 22 December 2026. Anything not documented by a protocol is written in the article as our recommendation.

## Hyperliquid (hyperliquid.gitbook.io/hyperliquid-docs/trading/…)

| Claim | Source text (short) | Page |
|---|---|---|
| Maintenance margin = half of initial at max leverage; 3x–40x markets; 16.7% to 1.25% | "The maintenance margin is half of the initial margin at max leverage, which varies from 3-40x" | liquidations |
| Cross liquidation rule | "Cross positions are liquidated when the account value (including unrealized pnl) is less than the maintenance margin times the total open notional position" | margining |
| Isolated: liquidations do not affect other positions | "Liquidations in that asset do not affect other isolated positions or cross positions" | margining |
| Unrealized PnL usable as initial margin (cross); extra margin (isolated); withdrawal limit | "Unrealized pnl for cross margin positions will automatically be available as initial margin for new positions…" | margining |
| Positions first closed entirely via market orders to the book | "the positions are first attempted to be entirely closed by sending market orders to the book" | liquidations |
| >100k USDC: 20% sent; 30-second cooldown | "only 20% of the position will be sent as a market liquidation order"; "cooldown period of 30 seconds" | liquidations |
| Backstop below 2/3 of maintenance | "If the account equity drops below 2/3 of the maintenance margin without successful liquidation through the book, a backstop liquidation happens through the liquidator vault" | liquidations |
| No clearance fee; liquidator vault PnL to community via HLP | "Unlike CEXs there is no clearance fee on liquidations" | liquidations |
| Mark price = median of three inputs (oracle + 150s EMA of mid−oracle; median of bid/ask/last; weighted median of 5 CEX perp mids) | "Mark price is the median of the following prices" | robust-price-indices |
| Oracle independent of Hyperliquid data; used for funding | "does not depend on hyperliquid's market data at all" | robust-price-indices |
| ADL: ranked by unrealized PnL and leverage; closed at previous mark price | "ranked by unrealized pnl and leverage used"; "closed at the previous mark price" | auto-deleveraging |
| Funding hourly; premium sampled every 5 s; oracle price for notional | "paid every hour"; "sampled every 5 seconds"; "the spot oracle price is used to convert the position size to notional value" | funding |

## dYdX v4 (docs.dydx.xyz/concepts/trading/…; github.com/dydxprotocol/v4-chain)

| Claim | Source |
|---|---|
| IMR = abs(S × P × I), MMR = abs(S × P × M); free collateral; cannot open if account value would fall below total IMR | margin |
| Effective IMF rises linearly between open-interest lower and upper caps, up to 100% | margin |
| Oracle price used to value positions | liquidations |
| Liquidation orders use a calculated "Fillable Price" as limit against resting orders | liquidations |
| Liquidation P&L taken on by insurance fund; max liquidation penalty 1.5% default, governance-adjustable; fund initially funded by governance from community treasury | liquidations |
| Isolated positions = subaccounts >127 with ≤1 position; parent subaccounts cross-margined; types enforced by front end, not protocol | isolated-positions |
| Deleveraging when subaccount TNC is negative, at bankruptcy price; iterate opposing positions from a random subaccount; withdrawals gated while a negative-TNC subaccount exists | protocol/x/clob/keeper/deleveraging.go (`CanDeleverageSubaccount`, `OffsetSubaccountPerpetualPosition` "Start from a random subaccount", `GateWithdrawalsIfNegativeTncSubaccountSeen`) |
| Insurance fund delta invalid if fund balance would go negative | deleveraging.go `IsValidInsuranceFundDelta` |

## GMX v2 (github.com/gmx-io/gmx-synthetics)

| Claim | Source |
|---|---|
| Two-step execution "to avoid front-running issues"; keepers execute with prices after creation timestamp | README, Oracle System and Technical Overview |
| Order keepers "could potentially extract value through transaction ordering, delayed transaction execution, ADL execution" | README, Known Issues / Roles |
| Reserve factor definition; max open interest per market | README, Parameters |
| Funding: larger-OI side pays smaller-OI side | README, Funding Fees |
| Liquidation check: collateral + PnL + price impact − closing costs vs min collateral factor × size; PnL counted so a profitable position is not liquidated; negative price impact capped for liquidations "to prevent cascading liquidations" | contracts/position/PositionUtils.sol `isPositionLiquidatable` |
| ADL enabled when pnlToPoolFactor exceeds MAX_PNL_FACTOR_FOR_ADL; any order keeper can disable it when prices move back | contracts/adl/AdlUtils.sol `updateAdlState` comments |

## Synthetix (docs.synthetix.io)

| Claim | Source |
|---|---|
| ADL score = PnL ratio × effective leverage; five percentile buckets; reduced at the failing account's bankruptcy price | trading/adl (last updated 24 Feb 2026) |
| Liquidation uses mark price | trading/liquidations (last updated 28 Aug 2026) |

## Other sources

| Claim | Source |
|---|---|
| Off-chain margin check "exists for user experience"; "the on-chain check cannot be bypassed" | AWS Web3 Blog, Component 7 |
| Cumulative funding index realized when a position is touched | AWS, Component 4 |
| Oracle aggregator: drop sources >10 s old, median, reject >1% outliers, 70/30 oracle/book mark blend (AWS's example values) | AWS, Component 3 |
| Separate queues for liquidation vs settlement | AWS, Component 6 |
| Pyth `verifyUpdate` does not check age; integrators must enforce freshness; submitters choose which update; confidence/price pause threshold; delayed settlement and commit-reveal | docs.pyth.network/pro/best-practices |
| Chainlink: "Implement a grace period to prevent mass liquidations" after sequencer downtime | docs.chain.link/data-feeds/l2-sequencer-feeds |
| Flashbots Protect: private mempool "hidden from frontrunning and sandwich bots"; only included if not reverting | docs.flashbots.net/flashbots-protect/overview |
| Foundry runs random call sequences and checks invariants after each call | getfoundry.sh/forge/invariant-testing |

## Worked example

All numbers in "A Worked Example" and the account-health chart come from code/risk-engine-example.mjs.txt (run with node). Parameters are illustrative assumptions and are labelled as such in the article.

## Deliberately not claimed

- No market size, volume, TVL or loss statistics.
- No exploit narratives (secondary-source loss figures for 2025–2026 incidents could not be confirmed from primary post-mortems).
- No Hyperliquid funding cap figure (sources disagreed).
- No claim that any design eliminates MEV or guarantees liquidation outcomes.
- No client work, case study or performance claim for ClickMasters.
