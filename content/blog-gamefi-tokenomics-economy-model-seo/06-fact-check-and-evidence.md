# 06 — Fact Check and Evidence

All checks done 22 December 2026.

## External facts

| Claim in the article | Source | Verified wording |
|---|---|---|
| Sky Mavis blamed SLP inflation, with four times as much SLP created each day as burned through breeding | Decrypt, 5 Feb 2022, https://decrypt.co/92190/axie-infinity-making-big-changes-to-fix-its-ailing-play-to-earn-nft-economy | "...four times the amount of SLP created each day as opposed to burned through the Axie breeding process." |
| SLP rewards from adventure mode and daily quests went to zero | Same Decrypt article | "removing it entirely from the single-player adventure mode and cutting out rewards for daily quests." |
| CoinDesk reported a 56% cut in daily SLP supply | CoinDesk, 8 Feb 2022, https://www.coindesk.com/tech/2022/02/08/axie-infinity-reduces-slp-emissions-to-prevent-collapse | "reduces the daily SLP token supply by 56%" |
| BERRY averaged about 2% inflation per day | Naavik, 29 Feb 2024, https://naavik.co/digest/pixels-harvesting-web3/ | "The $BERRY token was averaging a 2% per day inflation rate." BlockchainGamer.biz (8 Feb 2024) says "daily inflation rate of 2%". |
| BERRY replaced by off-chain Coins; PIXEL the main token | Naavik; BlockchainGamer.biz https://www.blockchaingamer.biz/?p=30297 | "replaced by an off-chain currency called coin"; "$PIXEL becoming the sole main token" |
| Conversion at 1,000 BERRY to 7.6175 PIXEL | Naavik, BlockchainGamer.biz and Decrypt (8 Feb 2024) all agree | "1,000 BERRY exchanged for 7.6175 PIXEL" |
| EIP-712 does not include replay protection; it is the application's job | https://eips.ethereum.org/EIPS/eip-712 (Final) | Abstract: "It does not include replay protection." The replay section says implementation "is specific to the application and out of scope". |
| EIP-712 domain includes chain ID and verifying contract | Same | The domain fields are name, version, chainId, verifyingContract and salt (all optional). OpenZeppelin's EIP712 uses name, version, chainId and verifyingContract. |
| OpenZeppelin ECDSA.recover rejects malleable signatures | https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography | "rejects them by requiring the `s` value to be in the lower half order" |
| DEFAULT_ADMIN_ROLE "carries significant risk"; AccessControlDefaultAdminRules is recommended | https://docs.openzeppelin.com/contracts/5.x/access-control | Both quoted on the page |
| cadCAD and Machinations are economy and system simulation tools | https://cadcad.org/ and https://machinations.io/ | cadCAD: "An open-source Python package that assists in the processes of designing, testing and validating complex systems through simulation." Machinations: "modeling the economies and systems..." |

## Figures from our own work

Every number about Designs A, B and C comes from code/economy-model.mjs.txt, run with Node.js on 22 December 2026. The article labels every input as hypothetical, and the model uses no token price.

| Article figure | Model output |
|---|---|
| Base case: unspent tokens per active player at month 24, A 1,069, B 2,333, C 437 | Base scenario rows |
| Emitted in 24 months: 230.5M, 336.0M, 177.8M | 230,531,342; 336,000,000; 177,828,208 |
| Sinks ÷ emission averages 0.70, 0.48, 0.91; month 24 0.70, 0.42, 1.11 | Matches |
| Reward per player at month 24: 100.0, 167.8, 63.0 | Matches |
| Runway: 64.6, 22.1, 172.2 months | Matches |
| C's sinks overtake emission from month 13 | Monthly ratio 0.99 at month 12, 1.08 at month 13 |
| Acquisition halves: A 1,663; B reward 334.6, unspent 5,744, runway 17.7; C 1,013, reward 63.1 | Matches |
| Bot farm: bot share A 34.9%, B 32.8%, C 9.1%; A runway 21.7; B genuine reward month 6 falls 95.2 → 59.5; C 63.0 → 48.5 at month 24 ("almost a quarter" = 23%) | Matches |
| Content drought: A emission unchanged 230.5M, unspent 1,242; B 336.0M, unspent 2,506; C emission 164.8M, unspent 454 | Matches |
| The model is about 160 lines | 158 lines |

## Contract and test claims

- **Code blocks:** every code line in the article was checked by script against RewardController.sol and economy-model.mjs, and all lines are present.
- **Tests:** 11 pass under Hardhat 3.25.0, forge-std 1.9.7 and OpenZeppelin Contracts 5.6.1 (fuzz runs 1,000; invariant runs 256, depth 50).
- **Mutants:**
  - Removing `if (claimed[epoch] + amount > budget(epoch)) revert OverEpochBudget();` failed testFuzz_claimsNeverExceedBudget and invariant_epochBudgetHolds.
  - Removing the `LockPassed` check failed test_forfeitOnlyWhileLocked.
- **Slither 0.11.6:**
  - The first run found reentrancy-benign and reentrancy-events in `spend()`. We fixed them by writing state and emitting the event before the token calls.
  - The final run reported 4 results, all from the timestamp detector, in `claim`, `release`, `forfeit` and `executeParams`.
- **"A compromised signing key cannot pay out more than the budgets of the epochs still inside the claim window":** this follows from the budget check plus the `claimWindow` check, and test_epochAndWindowAndAccountCap covers the window.

## Claims deliberately not made

- No token prices, yields or returns.
- No search volumes, CPCs or difficulty scores.
- No client results, testimonials or author credentials.
- No claim that a given design is right for every game. The article states the trade-offs, including Design C's lower rewards and the reserve it under-uses.
