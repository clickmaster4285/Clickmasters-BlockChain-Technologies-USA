# 07 — Content Strategy

## Positioning

A technical service page for people designing or reviewing EVM contracts. It opens with one table of eleven patterns (problem, OpenZeppelin 5.x building block, when not to use it), anchors them in three dated incidents, then gives each pattern a short section with a compiled sketch where code helps. It closes with anti-patterns, corrections to the old page, roles, process and cost.

## How this page differs from related pages

| Page | Angle |
|---|---|
| This page | The design patterns themselves: what, why, when not, current API names, compiled sketches |
| `/calculators/smart-contract-upgrade-patterns` | Choosing an upgrade mechanism in depth |
| `/comparison/upgradeable-vs-immutable-smart-contracts` | Trust trade-off of upgradeability |
| `/tools/smart-contract-security-checklist` | 60 checks to run before an audit, OWASP mapping |
| `/process/smart-contract-audit-process` | How an audit runs |
| `/services/smart-contract-development` | Hiring us to build contracts |

## Outline (as built in file 11)

1. H1 + answer paragraph + CTA (anchor to the glance table) + three proof bullets + key points (who, short version, what this page is not)
2. The Patterns at a Glance (11-row table)
3. Three Incidents Behind Today's Patterns (DAO, Parity, Harvest)
4. Access Control: Ownable2Step, Roles and a Timelocked Admin
5. Checks-Effects-Interactions, Reentrancy Guards and Pull Payments (image) + H3 RewardPool sketch
6. Pausable Contracts and Circuit Breakers
7. Upgradeability: Proxies or Immutable Contracts (image, options table) + H3 VaultV1 sketch
8. Factories and Minimal Proxy Clones (ERC-1167) + sketch
9. Oracle Patterns: Push Feeds, Staleness Checks and TWAPs (image, source table) + sketch
10. Commit-Reveal for Sealed Bids and Fair Choices + sketch
11. Token Patterns: ERC-4626 Vaults, Permit and Permit2 + sketch
12. Anti-Patterns We Remove (table)
13. Mistakes We Correct
14. Who Does What
15. How We Build It (four ways, six steps)
16. Cost
17. Related
18. FAQ (10)
19. Closing CTA

## Images

Hero (patterns grouped by the question they answer), CEI + pull vs push, upgradeability options with three proxy rules, oracle guard flow with safe mode. OG image.

## Claims policy

Approved company claims only. Named products and incidents are public examples with "no relationship" / "we were not involved". Every external fact is dated or tied to a standard's status. Code is compiled, labelled illustrative, not tested or audited, and the page says patterns do not replace an independent audit.
