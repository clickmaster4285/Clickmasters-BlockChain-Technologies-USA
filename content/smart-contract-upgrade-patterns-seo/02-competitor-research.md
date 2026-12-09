# 02 — Competitor Research

**Queries checked (9 December 2026):** "smart contract upgrade patterns UUPS transparent beacon diamond", "UUPS vs transparent proxy which to use 2026", "upgradeable smart contract security timelock multisig storage collision best practices". No rank-tracking or volume tool was connected; results come from web search result sets.

## Who ranks

| Result type | Examples | Typical quality (rubric in file 10) |
|---|---|---|
| Reference docs | ethereum.org "Upgrading smart contracts"; OpenZeppelin proxy and Upgrades Plugins docs | ~60. Primary and accurate, but reference-shaped: no decision path, no governance design, no incidents, no buyer path |
| Educational vendor articles | Chainlink "Upgradable smart contracts explained" | ~45. Clear overview, little OZ 5.x detail, no compiled code |
| Academic surveys | arXiv "A Comprehensive Survey of Upgradeable Smart Contract Patterns" (2304.03405); "Immutable in Principle, Upgradeable by Design" (2407.01493); "Demystifying the Characteristics for Smart Contract Upgrades" (2406.05712) | ~45. Thorough taxonomies and data, not practical guidance |
| Comparison farms | Chainscore Labs "UUPS vs Transparent" pages (many near-duplicates) | ~30. Commercial, repetitive, unsourced gas figures (≈2,400 vs ≈2,700 gas per call differ between pages) |
| Security firm blogs | CertiK "Upgradeable proxy contract security best practices"; OWASP SCWE-005 and SC10:2026 | ~50. Good risk lists, short on code and decision-making |
| Developer blogs | DEV Community, LogRocket, Medium | ~35. Often OZ 4.x code (`ProxyAdmin` passed to the transparent proxy, `__gap` advice), undated |

## Gaps no competitor covers well

1. **OpenZeppelin 5.x specifics in one place:** `ProxyAdmin` created per transparent proxy (and the 4.x constructor mistake), ERC-7201 instead of gaps, `reinitializer`, `@custom:oz-upgrades-from` and the validator.
2. **Code that compiles on current versions**, with a storage-layout validation result shown (pass and a deliberate fail).
3. **Dated incidents tied to upgradeability** from primary reports: Parity 2017, OZ UUPS advisory 2021, Wormhole 2022, Audius 2022.
4. **Governance as design:** delay set from the exit window, announcements, emergency pause vs fast upgrade, what `address(0)` as an executor means.
5. **Freezing a proxy correctly** and the post-EIP-6780 status of `SELFDESTRUCT`.
6. **A buyer path:** who does what, release steps, cost starting points.

## Positioning that follows

The single, current reference for choosing and running an upgrade pattern: comparison table with standard statuses, a decision order, four incidents, compiled OZ 5.x sketches for UUPS, storage upgrades, beacons and the timelock, then governance, release steps, roles, process and cost.

## Sources

- https://ethereum.org/developers/docs/smart-contracts/upgrading
- https://docs.openzeppelin.com/contracts/5.x/api/proxy
- https://docs.openzeppelin.com/upgrades-plugins/
- https://chain.link/article/upgradable-smart-contracts
- https://arxiv.org/pdf/2304.03405
- https://arxiv.org/pdf/2407.01493
- https://arxiv.org/pdf/2406.05712
- https://www.chainscorelabs.com/comparisons/ (UUPS vs transparent pages)
- https://www.certik.com/blog/upgradeable-proxy-contract-security-best-practices
- https://scs.owasp.org/SCWE/SCSVS-ARCH/SCWE-005/
- https://scs.owasp.org/sctop10/SC10-ProxyAndUpgradeabilityVulnerabilities/
