# 07 — Content Strategy

## Positioning

The single page on the site for choosing and running a smart contract upgrade pattern. It opens with a comparison table (where the upgrade logic lives, OZ 5.x building blocks, fit, main risk, standard status), explains how a proxy works in two paragraphs, gives a decision order, anchors the rules in four dated incidents, then shows compiled OpenZeppelin 5.x sketches for UUPS, a storage-safe V2, a beacon factory and a timelock. It closes with governance, freezing, release steps, mistakes, roles, process and cost.

## How this page differs from related pages

| Page | Angle |
|---|---|
| This page | Which upgrade pattern, how to implement it on OZ 5.x, how to upgrade safely, how to govern and freeze it |
| `/services/smart-contract-design-patterns` | All design patterns; upgradeability in brief, links here |
| `/comparison/upgradeable-vs-immutable-smart-contracts` | Whether to be upgradeable at all (trust trade-off) |
| `/tools/smart-contract-security-checklist` | Pre-audit checks, OWASP mapping |
| `/process/smart-contract-audit-process` | How an audit runs |
| `/process/dao-governance-design` | Voting and proposal design |
| `/services/smart-contract-development` | Hiring us to build |

## Outline (as built in file 11)

1. H1 + answer paragraph + CTA (anchor to the comparison table) + three proof bullets + key points
2. The Upgrade Patterns Compared (table + OZ quotes)
3. How a Proxy Upgrade Works
4. Choosing a Pattern: Immutable, UUPS, Transparent, Beacon or Diamond (image, 5-step decision order)
5. Four Incidents That Shaped Upgrade Safety (Parity 2017, OZ UUPS 2021, Wormhole 2022, Audius 2022)
6. UUPS in OpenZeppelin 5.x: A Locked, Namespaced Implementation (FeeVaultV1)
7. Storage Layout: Why Upgrades Corrupt State and How ERC-7201 Prevents It (image, FeeVaultV2, validator results)
8. Transparent Proxies and ProxyAdmin in OpenZeppelin 5.x
9. Beacon Proxies for Many Identical Instances (PoolBeaconFactory)
10. Diamonds (ERC-2535): When One Contract Is Not Enough
11. Upgrade Governance: Multisig, Timelock and an Exit Window (image, UpgradeTimelock, 48h and `address(0)` explained)
12. Immutable Contracts, Migration and Freezing an Upgradeable Contract
13. Before Every Upgrade: The Release Steps
14. Mistakes We Correct
15. Who Does What
16. How We Build It (four ways, six steps)
17. Cost
18. Related
19. FAQ (10)
20. Closing CTA "Plan Your Upgrade Strategy"

## Images

Hero (patterns side by side), decision path, storage layout (sequential insert vs ERC-7201 namespaces), governance flow (propose → announce → wait → execute, plus the two settings). OG image.

## Claims policy

Approved company claims only. Named products and incidents are public examples with "we were not involved". Every external fact is dated or tied to a standard's status. Code is compiled and validated, labelled illustrative, not tested or audited. Prices are labelled starting points from the cost guide.
