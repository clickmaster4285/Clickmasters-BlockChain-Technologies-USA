# 06 Fact-check and evidence

Checked 23 December 2026. Every factual claim on the page has a source below or is our own measurement (`code/`).

## Sources read directly

| Claim | Source | Status |
|---|---|---|
| "A simple implementation would iterate over all active stake deposits … such a loop requires more gas per contract call as more deposits are created … A more efficient implementation is possible, in O(1) time" | Batog, Boca, Johnson, *Scalable Reward Distribution on the Ethereum Blockchain* (2018), https://batog.info PDF, text extracted | Verified (quoted) |
| Synthetix StakingRewards: `rewardPerToken` scaled by `1e18`; `rewardRate = reward / rewardsDuration`; `notifyRewardAmount` checks `rewardRate <= balance / rewardsDuration` ("Provided reward too high"); default duration 7 days | `synthetix@2.102.1` npm package, `contracts/StakingRewards.sol` (the Synthetixio GitHub repository returned 404 on 23 Dec 2026) | Verified |
| MasterChef: `accSushiPerShare` "times 1e12"; `sushiPerBlock` and `allocPoint` per pool; `sushi.mint` mints rewards; `migrator` comment "It has a lot of power. Can only be set through governance (owner)"; `migrate` "Can be called by anyone" | github.com/sushiswap/masterchef `contracts/MasterChef.sol` | Verified (quoted) |
| Uniswap MerkleDistributor tracks claims in `claimedBitMap` and verifies with OpenZeppelin MerkleProof | github.com/Uniswap/merkle-distributor `contracts/MerkleDistributor.sol` | Verified |
| OpenZeppelin StandardMerkleTree double-hashes leaves "to prevent second preimage attacks" | OpenZeppelin merkle-tree README | Verified |
| Curve VotingEscrow `MAXTIME = 4 * 365 * 86400` (4 years) | curvefi/curve-dao-contracts `VotingEscrow.vy` | Verified |
| IRS Revenue Ruling 2023-14: proof-of-stake validation rewards are included in a cash-method taxpayer's gross income in the year they obtain "dominion and control" | irs.gov/pub/irs-drop/rr-23-14.pdf, text extracted | Verified (quoted; scope stated as validation rewards only) |
| Cost: single-asset staking contract $25,000–$50,000 including audit, 8–12 weeks; multi-asset $40,000–$83,000, 10–16 weeks | `data/costs.ts`, defi-development-cost (line "DeFi Protocol Cost by Project Type") | Copied, labelled a starting point |

## Our measurements

Environment: Hardhat 2.26.3 in-process network, Solidity 0.8.28, optimizer 200 runs, Cancun EVM, OpenZeppelin Contracts 5.4.0, viem 2.58.15, `@openzeppelin/merkle-tree` 1.0.8. The suite is `code/staking.test.mjs.txt`: 7 tests, all passing. Raw results are in `code/gas-results.json`.

| Result | Value |
|---|---|
| Time-weighted split (1,000 tokens over 1,000 s; A stakes 100 at 0 s, B stakes 300 at 500 s) | A 625, B 375, exact |
| Accumulator gas, 100 and 1,000 stakers | stake 120,561; claim 92,309; withdraw 96,651 (identical) |
| Accumulator gas, 1 staker (first-time storage writes) | stake 137,661; claim 105,989; withdraw 113,751 |
| Push loop, one payout | 10 stakers 337,829; 100 stakers 2,910,796; 500 stakers 13,570,945 (about 26,650 per added staker) |
| Merkle claim, 16 / 1,024 / 16,384 recipients | 84,651 / 89,197 / 92,193 gas (proof length 4 / 10 / 14) |
| 1e18 accumulator, 1B staked 18-dec tokens, 1,000 USDC over 7 days, one update per 12-s block for 1,300 s | Staker earned 0 |
| Same with 1e36 accumulator and 1e18-scaled rate | 2,149,470 units = exactly `rewardRateX18 × 1,300 s / 1e18` |
| `1,000,000,000 / 604,800` remainder | rate 1,653/s; 265,600 units (0.2656 USDC) stranded per period |
| Empty-pool interval | 400 of 1,000 tokens accrued with nobody staked; re-used next period; staker received all 1,000 |
| Fee-on-transfer token (1%) | 100 staked, 99 credited; pool balance equals total staked; full withdrawal succeeds |
| Funding guard | Period larger than balance minus owed rewards reverts with `RewardTooHigh` |
| Cumulative Merkle | claim 10, replay refused, forged amount refused, next epoch pays 15 (not 35) |

## Claims deliberately not made

- No exploit losses or incident figures. None was needed, and none was verified for this page.
- No "audited" claim for the reference code (it is tested, not audited).
- No statement that DeFi reward programs are or are not securities, or how they are taxed.
- No block gas limit figure for a specific chain.
