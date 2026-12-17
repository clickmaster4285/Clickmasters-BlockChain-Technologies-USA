# 03 — Keyword Research

No keyword-volume tool was connected (Ubersuggest needs re-authorisation), so clusters come from SERP patterns, People Also Ask style questions, the legacy title and the ownership in file 05. Volumes are relative, not measured.

| Keyword | Intent | Role | Placement |
|---|---|---|---|
| smart contract design patterns | Informational / commercial | **Primary** | Title, H1, first sentence, meta, FAQ 1, OG, inbound anchors (`/solution` hub) |
| solidity design patterns | Informational | Secondary | Title ("for Solidity"), meta, answer paragraph |
| solidity security patterns | Informational | Secondary | Glance table, H2s |
| checks-effects-interactions pattern | Informational | Secondary | H1 ("Reentrancy"), H2, FAQ 2–3 |
| reentrancy guard | Informational | Supporting | H2, FAQ 3 |
| pull over push payments | Informational | Secondary | H2, FAQ 4 |
| access control pattern solidity / Ownable2Step | Informational | Secondary | H1, H2 "Access Control: Ownable2Step, Roles and a Timelocked Admin" |
| circuit breaker / pausable pattern | Informational | Supporting | H2 "Pausable Contracts and Circuit Breakers" |
| proxy pattern solidity (intro level only) | Informational | Supporting | H2 "Upgradeability: Proxies or Immutable Contracts", FAQ 5–6; depth linked out |
| ERC-7201 namespaced storage | Informational | Long tail | Upgradeability H2, FAQ 7 |
| minimal proxy / clone factory / ERC-1167 | Informational | Secondary | H2 "Factories and Minimal Proxy Clones (ERC-1167)" |
| oracle design pattern / chainlink stale price check | Informational | Secondary | H2 oracle, FAQ 8 |
| commit-reveal scheme | Informational | Long tail | H2 commit-reveal |
| ERC-4626 inflation attack, permit, Permit2 | Informational | Long tail | Token patterns H2 |
| smart contract anti-patterns / tx.origin | Informational | Secondary | H2 "Anti-Patterns We Remove", FAQ 9 |

## Questions answered on the page

What are smart contract design patterns? · What is checks-effects-interactions? · Do I still need a reentrancy guard? · What is pull over push? · Should my contract be upgradeable? · UUPS vs transparent? · What is ERC-7201? · How should a contract read prices safely? · Why not tx.origin? · How much does it cost?

## Must NOT target (owned elsewhere)

| Keyword | Owner |
|---|---|
| smart contract upgrade patterns; UUPS vs transparent vs diamond decision; upgrade timelock set-up | `/calculators/smart-contract-upgrade-patterns` (also the legacy `/services/smart-contract-upgrade-patterns`, see file 10 §6) |
| upgradeable vs immutable smart contracts | `/comparison/upgradeable-vs-immutable-smart-contracts` |
| smart contract security checklist; smart contract audit checklist; OWASP Smart Contract Top 10 mapping | `/tools/smart-contract-security-checklist` |
| smart contract audit process; how audits run | `/process/smart-contract-audit-process` |
| smart contract development services / company | `/services/smart-contract-development` |
| smart contract development cost | `/cost/smart-contract-development-cost` (starting points repeated and linked) |
| DeFi protocol security | `/process/defi-protocol-security` |
| smart contract vulnerabilities (list) | `/comparison/smart-contract-vulnerabilities` |
| biggest smart contract exploits | `/listicles/biggest-smart-contract-exploits` (not linked; see file 10 §6) |
| hire Solidity developer | `/hire/hire-solidity-developer` |
| smart contract templates | `/templates/smart-contract-templates` |

The page mentions UUPS, transparent, beacon and diamond only as far as a design-patterns reader needs, and sends "upgrade patterns" depth to the calculator page with that anchor. OWASP is named only in the Related link to the checklist.
