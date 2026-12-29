# Fact check and evidence (29 December 2026)

## Our tests
Solidity 0.8.28, OpenZeppelin Contracts 5.6.1, Hardhat local network. 21 of 21 tests pass. Code is in `code/`.

| Statement | Test |
|---|---|
| Worked market: 8,333.33 YES, 5,461.54 NO, provider 8,666.67, nothing left | trace |
| 480 random operations; collateral = YES supply = NO supply after each; at most 0.000003 left | random-a, random-b |
| 1% fee token: 198 held against 200 owed | fee-on-transfer |
| Provider returns 6,547 / 3,333 / 1,005 / 30,000 | LP outcome |
| 1,000 purchase in pools of 1,000 / 10,000 / 100,000 | price impact |
| Known result: 9,000 profit, 1,000 left | known result |
| Wrong undisputed result is final | undisputed wrong result |
| Void at 50/50: 20,000 returns 13,333; 500 returns 2,207 | no result |
| Void cannot overtake a proposal (flaw in our first draft, fixed) | void cannot overtake |
| 100 tokens owed, 1,000 taken by re-entry | ERC-1155 callback |
| LMSR maximum loss 6,931 (2 outcomes) and 23,026 (10) at b = 10,000 | LMSR loss bound |
| Gas: buy about 130,000, redeem 50,551 to 58,876 | trace |

Pool figures exclude fees. The arbiter in the example is one address standing in for a vote.

## External facts

| Fact | Source |
|---|---|
| Eight-stage workflow; first version October 2025, updated November 2026 | arXiv 2510.15612 |
| Prepare, split, merge, redeem; oracle address is in the condition ID; LGPL v3 | Gnosis docs and repository |
| Two position systems; negative risk conversion; off-chain matching; operator limits; resolution timings; last fair market price | Polymarket docs |
| 99.8% of requests resolved without the dispute vote | UMA docs (UMA's own figure) |
| Proposals limited to a whitelist from August 2025, disputes open | The Block; UMA docs. Polymarket's own page still says "anyone can propose", so the article cites the change and not current criteria |
| Mineral deal market, March 2025 | The Block. Manipulation is described as alleged |
| CFTC final rule, published 9 December 2026, effective 8 February 2027 | Federal Register |
| 24 states sued; Sixth and Ninth Circuit rulings | Front Office Sports, 15 December 2026 |
| Cost ranges | Our own cost guide and DeFi service page |

## Not claimed
No search volumes, rankings or competitor traffic. No statement that ClickMasters has built a prediction market. No legal conclusion.
