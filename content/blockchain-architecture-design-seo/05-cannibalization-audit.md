# 05 — Cannibalization Audit

**Checked:** 4 December 2026 against the sitemap list (521 paths), the generated content-page JSON and the local render (port 3000).

## 1. Related pages

| Page | Live title | Intent | Overlap with this page |
|---|---|---|---|
| `/services/blockchain-consulting` (rewritten) | Blockchain Consulting Services | Feasibility, network/platform comparison, architecture planning, vendor review; fees agreed per scope | **Medium.** Consulting owns "should we use blockchain / which platform / which vendor". This page owns the technical system design once the decision to build is made. Link both ways with that split |
| `/services/blockchain-development-services` (rewritten) | Blockchain Development Services | Full-service hub; mentions "an architecture review" as a standalone engagement | Low–medium; link here as the architecture engagement |
| `/services/dapp-development` (rewritten) | DApp Development Services | Has "DApp Architecture and Technology Stack" and "Choosing a Blockchain Network" H2s | Medium for "dapp architecture"; dApp page keeps stack-at-build depth, this page owns the design method. Link |
| `/services/smart-contract-development` (rewritten) | Smart Contract Development Services | "Deciding What Belongs On-Chain", "How We Architect a Smart Contract System" | Low–medium; contract-level architecture. Link |
| `/services/enterprise-blockchain-solutions` (rewritten) | Enterprise Blockchain Solutions | Enterprise platforms, ERP integration, privacy | Low–medium; link from the permissioned/enterprise section |
| `/services/cosmos-sdk-appchain-development` (rewritten) | Cosmos SDK Appchain Development Services | Appchain decision framework | Low; link from the chain-choice section |
| 18 industry pages and `/services/blockchain-development-startups`, `/services/defi-development-company` | "Reference Architecture: What Goes On-Chain and What Stays Off-Chain" sections | Industry-specific reference architectures | Low; this page is the general method. Four industry pages already link here; the rest should (file 09 §6) |
| `/technologies` (rewritten) | Technologies | Platform list, "How to choose a blockchain platform" | Low–medium; link |
| `/services/smart-contract-upgrade-patterns`, `/calculators/smart-contract-upgrade-patterns`, `/services/defi-protocol-upgradeability`, `/comparison/upgradeable-vs-immutable-smart-contracts` | Upgrade patterns pages (four, overlapping one another) | Proxy patterns in depth | Low; summarize upgrade policy here, link one (`/services/smart-contract-upgrade-patterns`) |
| `/comparison/layer1-vs-layer2-blockchain`, `/comparison/optimistic-rollup-vs-zk-rollup`, `/comparison/arbitrum-vs-optimism-vs-base`, `/comparison/ethereum-vs-solana`, `/comparison/public-vs-private-vs-consortium-blockchain` | Comparisons | Platform comparisons | Low; link from the chain-choice table |
| `/comparison/on-chain-vs-off-chain-storage`, `/comparison/on-chain-vs-off-chain` | Two near-duplicate data-placement comparisons | Data placement | Low–medium; link one (`/comparison/on-chain-vs-off-chain-storage`) |
| `/process/cross-chain-bridge-architecture`, `/process/blockchain-oracle-integration`, `/process/crypto-wallet-key-management`, `/process/blockchain-consensus-mechanisms`, `/process/enterprise-blockchain-governance` | Process deep dives | Sub-topics | Low; link from the matching layer |
| `/services/blockchain-vs-traditional-database` | When to Use Blockchain Over a Database | Pre-decision | Low; link once from "when you do not need this" |
| `/comparison/hardhat-vs-foundry` | Hardhat vs Foundry | Tooling | Low; optional link |

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | This page's role |
|---|---|---|
| blockchain architecture design; blockchain architecture design services; blockchain solution architecture; blockchain application architecture; blockchain system design; dapp/web3 architecture (method) | **This page** | Own |
| blockchain reference architecture (general) | **This page** | Own; industry pages own "<industry> blockchain architecture" |
| blockchain consulting; feasibility; vendor selection | `/services/blockchain-consulting` | Link |
| dapp development; dapp tech stack | `/services/dapp-development` | Link |
| upgradeable proxy patterns (UUPS, transparent, diamond) | `/services/smart-contract-upgrade-patterns` | Summary + link |
| layer 1 vs layer 2; rollup types; ethereum vs solana | Comparison pages | Summary table + links |
| on-chain vs off-chain storage | `/comparison/on-chain-vs-off-chain-storage` | Summary + link |
| oracle integration; bridges; key management | Process pages | Link |
| appchain development | `/services/cosmos-sdk-appchain-development` | Link |

## 3. Conflicts found (not actioned in this task)

| Page | Issue | Recommendation |
|---|---|---|
| `/services/blockchain-development-startups` | "Architecture and scoping sprint $8,000–$20,000 [CONFIRM]" | Any price for an architecture engagement on this page must match it, or both must be confirmed together |
| `/process/crypto-wallet-key-management` (related card on this page) | "$4.5 billion in exchange hacks trace almost entirely to key management failures" (unsourced) | Date and source it |
| `/process/cross-chain-bridge-architecture` | Description leads with 2022 losses (Ronin, Wormhole, Nomad) | Add 2025–2026 cases (file 06) |
| Upgrade patterns: four pages | Overlapping intents | Consolidate to one service page plus one comparison |
| On-chain vs off-chain: two comparisons | Near-duplicates | Merge |

## 4. Other notes

- The legacy entry in `data/process.js` also feeds `/process` listing cards and related-guide cards on other process pages; it stays, but no longer renders at this URL once the content page is registered.
- Mega-menu label "Architecture & Planning" with the description "System design, data flow and contract structure" matches the new page's scope; no change needed.
