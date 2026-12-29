# Fact check and evidence (29 December 2026)

## Our tests
Solidity 0.8.28, OpenZeppelin Contracts 5.6.1, Ganache local network (Shanghai rules), Node 24. 18 of 18 pass. Code is in `code/`. The random test runs once per `SEED` (1 to 4). The lending contract follows Aave V3's published limits but is simplified: one collateral, one debt, no interest.

| Statement | Test |
|---|---|
| Health 1.0375 and 0.9856; $2,620 left; health 1.10 after; gas 263,310 | exec: trace |
| Losing bot reverts, about 120,000 gas, no funds lost | exec: race |
| Oracle $1,900 against pool $1,800: every size tested loses | exec: oracle ahead |
| $1,500 on a $2,100 loan refused, full repayment works | exec: dust rule |
| $5,000 taken through an open callback; ours refuses | exec: callback |
| Sizing table; contract matches the model within $1 | size: four depths |
| 64 random cases (44 executed, 20 refused), no loss, no leftovers | random: seeds 1 to 4 |
| 20,000 loans, 300 updates: 41,480 of 6,000,000 calculations, 1,076 found, 0 missed | watch |
| Cost breakdown; break-even win rates; 99.6% missed by a 33-hour lookback | watch |

The lookback figure assumes loans opened evenly over a year. The model ignores interest.

## External facts

| Fact | Source |
|---|---|
| 50% of total debt, 100% at 0.95 or under $2,000, $1,000 left over | Aave help page and LiquidationLogic.sol |
| Target health factor, rising bonus, settings stored per position | Aave V4 docs, governance post 23531 |
| Bonus formula, 4.4% at 86%, full or partial | Morpho docs |
| absorb and buyCollateral are separate; caller of absorb gets no collateral | Compound III docs and source |
| Falling-price auction, fee for starting | Sky/Maker clip.sol |
| $429 million, about 12,500 transactions, 31 January to 5 February 2026; $16 million from $675 million | Aave blog |
| 11,809.04 USDT repaid, 5.0502 WETH received, 0.21622 ETH left after the sale, 0.21549 ETH to the builder, 0.00073 ETH back to the sending address, gas 892,923 at 0.3217 gwei (0.00029 ETH). Dollar values use the thread's ETH price of about $2,460 | Read on-chain from a public node, block 25832630 (`code/chain.mjs.txt`); first reported in Aave forum thread 25565 |
| About 19,000 positions checked in milliseconds; day-to-day profit "practically impossible" | Aave forum thread 25565, one operator's account |

No company experience with liquidation bots is claimed.
