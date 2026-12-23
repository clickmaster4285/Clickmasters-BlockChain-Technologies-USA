# 02 Competitor research

Searches run 23 December 2026 (US web search):

- "staking smart contract reward distribution rewardPerToken Solidity explained";
- "defi staking platform development company".

Each page was fetched the same day; word counts are approximate.

## Technical explainers (informational intent)

| URL | Status | Words | Covers | Gap |
|---|---|---|---|---|
| https://www.rareskills.io/post/staking-algorithm | 200 | about 3,100 | The MasterChef and Synthetix algorithm, why loops are expensive, the accumulator maths | No precision or dust analysis, no gas measurements, no Merkle comparison, no service |
| https://dev.to/heymarkkop/understanding-sushiswaps-masterchef-staking-rewards-1m6f | 200 | about 3,300 | MasterChef walkthrough, rewardDebt, the 1e12 factor | Single implementation; no pitfalls beyond the 1e12 factor; no measurements |
| https://solidity-by-example.org/defi/staking-rewards/ | 200 (JS-rendered) | n/a | Minimal StakingRewards code | Code only |

## Commercial pages ("DeFi staking platform development company")

| URL | Status | Words | Covers | Gap |
|---|---|---|---|---|
| https://pixelplex.io/blog/defi-staking-platform-development/ | 200 | about 4,900 | Features, chains, wallets, security, tech stack, costs | Generic; no reward-accounting detail |
| https://scand.com/company/blog/defi-staking-platform-development/ | 200 | about 3,400 | Staking explained, features, step-by-step build process | Generic process |
| https://www.toptal.com/services/other-services/defi-staking-platform-development-services | 200 | about 1,600 | Service list (pools, reward engines, liquid and delegated staking) | Talent-marketplace service page; no technical depth |
| https://appinventiv.com/blog/how-to-build-a-defi-staking-platform/ | 200 | about 4,400 | Types, features, steps, tokenomics | Generic |
| https://www.nadcab.com/defi-staking-platform-development | 404 | — | — | Not reviewed |
| https://www.suffescom.com/product/defi-staking-platform-development | 403 (bot block) | — | — | Not reviewed |

## Gap

No reviewed page does any of the following:

- **measures** gas for the accumulator, Merkle and push designs as stakers grow;
- tests the accounting bugs: precision loss with low-decimal rewards, the remainder stranded by `reward / duration`, rewards during empty periods, fee-on-transfer tokens, owed-but-unclaimed funds;
- explains admin-power risk using the MasterChef `migrator` as a dated, sourced example;
- combines the engineering with a service offer, an audited launch process and published price ranges.

Typical competitor quality, on the same editorial rubric as file 10: about 45 for the commercial pages and about 60 for the best explainer (RareSkills).
