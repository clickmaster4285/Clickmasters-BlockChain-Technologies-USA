# Fact check and evidence (29 December 2026)

## Our tests
Solidity 0.8.28, OpenZeppelin Contracts 5.6.1, Ganache local network (Shanghai rules). 14 of 14 tests pass. Code is in `code/`. The random test runs once per `SEED` (1 to 4).

| Statement | Test |
|---|---|
| Worked pool: 601.62 after rewards, 300.81 quoted, 299.31 paid, 698.69 left | a: trace |
| Unreported 80 ETH loss: 100 and 820 against 92 and 828 | a: known loss |
| 10 ETH sent directly, 9 ETH deposit gets zero shares | a: first-depositor inflation |
| 32 ETH under attacker credentials; 1 ETH exposed with two steps | a: credential front-running |
| Quorum, daily gain limit, stale and unfunded reports refused | b: report rules |
| Report out of date after an allocation | b: report in flight |
| Operator limit; exits must free it (a flaw in our first version, fixed) | b: operator cap, exits free up |
| A 300 ETH request holds back one for 10 with 100 in the buffer | b: queue |
| Both holders get 0.315 ETH from a seven-day reward | b: reward sniping |
| 520 random operations, 49 loss reports, cash equals records, rate falls only on a loss | c: seeds 1 to 4 |

Operator exits and credential proofs are entered by an administrator in the example. A production system needs them proven.

## Our arithmetic (`code/model.mjs.txt`)
- Exits: 256 ETH × 225 epochs = 57,600 ETH a day. After EIP-8061: floor(44.5 million ÷ 32,768) = 1,358 ETH per epoch, or 305,550 a day. It uses total staked ETH as the active balance.
- Slashing: stake × (1/4096 + 3 × slashed ÷ 44.5 million). Offline penalties are left out.
- 1% discount over 26 days: 1.0101% × 365 ÷ 26 = 14.2%, before costs.

## External facts

| Fact | Source |
|---|---|
| 32 to 2,048 ETH validators; 1/4096 initial penalty; 256 ETH churn cap; second penalty halfway through 8,192 epochs | Consensus specification (Electra), EIP-7251 |
| Exits triggered by the withdrawal address | EIP-7002 |
| Beacon roots available to contracts | EIP-4788 |
| Attester slashings off from epoch 501248, 7 January 2027, until Izar; proposer slashings unaffected; Last Call | EIP-8560 |
| Exit cap lifted; quotient 32,768; scheduled for Glamsterdam | EIP-8061, EIP-7773 |
| Glamsterdam mainnet, 26 January 2027 | Nimbus v26.12.1 release notes (EIP-7773 had no mainnet date yet) |
| 1.45 million ETH queued, 26 days, 44.5 million staked, 15 December 2026 | The Block |
| Compounding validators are swept only above 2,048 ETH | ethereum.org |
| NFT requests, rate no better than at request, five of nine oracle members, bunker mode | Lido docs |
| 4 ETH bond with 28 from the pool; redemption only with enough ETH | Rocket Pool docs |
| Ticketed redemption, validators exited if needed | StakeWise docs |
| SEC staff statement, August 2025: no legal force; provider does not decide whether, when or how much to stake; operator choice is its only decision; no guaranteed rewards | Full text read at Mondo Visione (sec.gov blocks fetching) |
| Unbonding time is set per chain; Solana cooldown over epochs | Cosmos SDK and Solana documentation source |

No company experience with liquid staking is claimed.
