# 02 — Competitor Research

**Queries checked (9 December 2026):** "smart contract design patterns", "solidity design patterns best practices 2026", "smart contract security design patterns pull over push checks-effects-interactions access control". No rank-tracking tool was connected; results come from web search result sets.

## Who ranks

| Result type | Examples | Typical quality (rubric in file 10) |
|---|---|---|
| Academic catalogues and reviews | Springer *Empirical Software Engineering* systematic review (144 patterns, 2025); CSIRO blockchain patterns catalogue; arXiv "Micro-Patterns in Solidity Code"; Chalmers DCR-graph paper | ~45. Thorough taxonomies, little current code, no OpenZeppelin 5.x, no incidents tied to patterns, no buyer path |
| Reference pages | ethereum.org "Smart contract security"; Hedera "Smart contract design patterns"; Solidity docs security considerations | ~55. Accurate and primary, but short on upgradeability, oracles and token patterns; no commercial path |
| GitHub pattern repos | fravoll/solidity-patterns; maxwoe/solidity_patterns; KITcii smart-contract-dev-support | ~45. Good explanations, many examples written for Solidity 0.4–0.6 and pre-5.x OpenZeppelin |
| Developer blogs | LogRocket "Developer's guide to Solidity design patterns"; DEV Community posts; Medium (Coinmonks, personal) | ~35. Undated or old, code that often does not compile on current versions, no sources |
| Training / certification sites | Blockchain Council "Solidity design patterns: access control, pausability, modular architecture" | ~35. Generic, sales-led, no code verification |
| Style guides | Community Solidity style guides | Not competitors for intent; style rather than security |

## Gaps no competitor covers well

1. **OpenZeppelin 5.x names** (`Ownable2Step`, `AccessControlDefaultAdminRules`, `ReentrancyGuardTransient`, ERC-7201 storage, `ProxyAdmin` per transparent proxy) — most results show 4.x or older APIs.
2. **Post-2024 protocol changes** that affect patterns: EIP-6780 (`SELFDESTRUCT`, Dencun, March 2024), EIP-1153 transient storage, and EIP-7702 (Pectra, May 2025) breaking `tx.origin == msg.sender` guards.
3. **Dated incidents tied to patterns** with primary sources (DAO 2016, Parity 2017, Harvest 2020).
4. **Oracle guards** in code (staleness against heartbeat, sequencer feed, safe mode).
5. **Token patterns** (ERC-4626 inflation defence via decimals offset, EIP-2612 front-running note, Permit2).
6. **Compiled samples** with a stated compiler and library version.
7. A **buyer path**: who does what, how an engagement runs, cost starting points.

## Positioning that follows

A practical reference for engineers and technical founders: every pattern with the problem it solves, the current OpenZeppelin building block, when not to use it, a short compiled sketch, and the incident that made it standard; then how we apply them and what it costs.

## Sources

- https://link.springer.com/article/10.1007/s10664-025-10646-w
- https://research.csiro.au/blockchainpatterns/general-patterns/contract-structural-patterns
- https://arxiv.org/html/2505.01282v1
- https://ethereum.org/en/developers/docs/security/
- https://hedera.com/learning/smart-contracts/smart-contract-design-patterns
- https://github.com/maxwoe/solidity_patterns
- https://github.com/KITcii/smart-contract-dev-support/blob/main/patterns
- https://blog.logrocket.com/developers-guide-solidity-design-patterns
- https://www.blockchain-council.org/solidity/solidity-design-patterns-access-control-pausability-modular-architecture-web3-apps/
