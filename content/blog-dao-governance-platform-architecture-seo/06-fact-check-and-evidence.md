# Fact check and evidence (29 December 2026)

| Claim | Evidence |
|---|---|
| Timelock should hold funds and roles; four roles; wrapping a token | OpenZeppelin 5.x governance guide |
| Governor and extension behaviour | OpenZeppelin Contracts 5.6.1 source, plus tests in code/ |
| Uniswap: RFC, Snapshot check, 2-day delay, 7-day vote, 2-day timelock, Seatbelt | developers.uniswap.org governance process |
| oSnap support ended 15 Dec 2025 | docs.uma.xyz/resources/osnap ("will be deprecated on December 15th, 2025") |
| Snapshot X is fully on-chain, Safe execution | docs.snapshot.box |
| Tally wind-down, March 2026; Cactus from 17 June 2026; ScopeLift operates it | The Block; docs.tally.xyz; scopelift.co/blog/cactus-five-months |
| Beanstalk about $181m, supermajority through flash loans | Immunefi |
| Tornado Cash proposal with self-destruct | Halborn |
| Compound Proposal 289, about $24m, tokens bought on the market, withdrawn | The Block, 30 July 2024 |
| Aave v3 storage proofs, per-chain timelock, guardian | aave-governance-v3 docs/overview.md |
| Sybil limits of quadratic voting | arXiv 2605.18990 (preprint) |
| Attacks use the human side, audits focus on code | arXiv 2406.15071 (AFT 2024) |
| SELFDESTRUCT limited | EIP-6780 |
| $50,000–$110,000 suite; $20,000–$50,000 interface | /cost/smart-contract-development-cost; /howto/how-to-create-dao |

## Tests
Solidity 0.8.28, OpenZeppelin Contracts 5.6.1, Hardhat local network: 20 tests in test.mjs, 2 in view.test.mjs, 3 in extra.test.mjs. All 25 pass. Run compile.cjs first.

## Left out on purpose
- Halborn's figure of 70,000 legitimate Tornado votes: another source says 700,000.
- DAO market size and treasury totals quoted by competitors: no primary source.
