# 03 — Keyword Research

No keyword-volume tool was connected (Ubersuggest needs re-authorisation), so clusters come from SERP patterns, People Also Ask style questions, both legacy titles and the ownership in file 05. Volumes are relative, not measured.

| Keyword | Intent | Role | Placement |
|---|---|---|---|
| smart contract upgrade patterns | Informational / commercial | **Primary** | Title, H1, first sentence, meta, FAQ 1, OG, hero image |
| upgradeable smart contracts / proxy upgrade pattern solidity | Informational | Secondary | Answer paragraph, "How a Proxy Upgrade Works" |
| UUPS vs transparent proxy | Informational | Secondary | H1, comparison table, H2s, FAQ 3 |
| UUPS proxy / UUPSUpgradeable / _authorizeUpgrade | Informational | Secondary | H2 "UUPS in OpenZeppelin 5.x…", sketch |
| transparent proxy ProxyAdmin OpenZeppelin 5 | Informational | Secondary | H2 "Transparent Proxies and ProxyAdmin…" |
| beacon proxy | Informational | Secondary | H1, H2 "Beacon Proxies…", sketch |
| diamond proxy / ERC-2535 | Informational | Secondary | H1, H2 "Diamonds (ERC-2535)…" |
| storage collision upgradeable contract / storage layout upgrade | Informational | Secondary | H2 "Storage Layout…", FAQ 5 |
| ERC-7201 namespaced storage / storage gaps | Informational | Long tail | Storage H2, FAQ 6 |
| _disableInitializers / uninitialized proxy | Informational | Long tail | UUPS H2, incidents, FAQ 4 |
| upgrade timelock / TimelockController executor address(0) | Informational | Long tail | Governance H2, FAQ 7–8 |
| make upgradeable contract immutable / freeze proxy | Informational | Long tail | H2 "Immutable Contracts, Migration and Freezing…", FAQ 9 |
| OpenZeppelin upgrades validate storage layout | Informational | Long tail | Storage H2, release steps |

## Questions answered on the page

What are smart contract upgrade patterns? · Which should I use? · UUPS vs transparent? · Why `_disableInitializers`? · What is a storage collision? · Do I still need gaps? · How long should a timelock be? · What does `address(0)` as executor mean? · Can I make it immutable later? · How much does it cost?

## Must NOT target (owned elsewhere)

| Keyword | Owner |
|---|---|
| upgradeable vs immutable smart contracts (the trust trade-off comparison) | `/comparison/upgradeable-vs-immutable-smart-contracts` (linked from the decision section and Related; "immutable" appears here only as one option) |
| smart contract design patterns; solidity design patterns; checks-effects-interactions; clones | `/services/smart-contract-design-patterns` |
| smart contract security checklist; OWASP Smart Contract Top 10 mapping | `/tools/smart-contract-security-checklist` (SC10:2026 named once, linked) |
| smart contract audit process | `/process/smart-contract-audit-process` |
| smart contract development services / company | `/services/smart-contract-development` |
| smart contract development cost | `/cost/smart-contract-development-cost` (starting points repeated and linked) |
| DAO governance design | `/process/dao-governance-design` |
| DeFi protocol security | `/process/defi-protocol-security` |
| multisig vs hardware vs MPC wallet | `/comparison/multisig-vs-hardware-vs-mpc-wallet` (not linked; not needed) |

## Former owner

"smart contract upgrade patterns" was split between this URL and `/calculators/smart-contract-upgrade-patterns`. Since 9 December 2026 the calculator URL and its `tools-` alias 301 here, so this page is the single owner.
