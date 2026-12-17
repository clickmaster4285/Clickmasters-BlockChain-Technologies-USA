# 10 — Internal Linking and Cannibalization Map

**Verification:** every ClickMasters URL below returned **HTTP 200** on 2 Dec 2026, checked with curl. All 35 unique URLs in the file 08 draft were rechecked after drafting. The external source defillama.com returns 403 to automated requests and should be checked in a browser. Non-existent ClickMasters paths return 404, so a 200 confirms that a page exists.

**Proposed new pages are labelled "PROPOSED — not existing".**

---

## 1. Outbound links from `/technologies`

| Hub section / technology | Destination URL | Anchor text | Placement | Intent owned by destination | Overlap / concern |
|---|---|---|---|---|---|
| Ethereum | /technologies/ethereum-blockchain-development | Ethereum development guide | Ethereum card | Ethereum development | Guide title "Ethereum Development Services" reads as service intent. Guide contains the impossible "since 2014" claim |
| Ethereum | /comparison/ethereum-vs-solana | Ethereum vs Solana | Ethereum and Solana cards; compare list | Ethereum vs Solana | **Duplicate** /comparison/ethereum-vs-solana-dapp |
| Ethereum / Fabric | /comparison/hyperledger-fabric-vs-ethereum | Ethereum vs Hyperledger Fabric | Ethereum card; compare list | Fabric vs Ethereum | **Duplicates** /comparison/ethereum-vs-hyperledger, /comparison/ethereum-vs-hyperledger-fabric-enterprise, /tools/ethereum-vs-hyperledger-fabric |
| Base | /technologies/base-blockchain-development | Base development guide | Base card | Base development | Guide thin (~600 words); empty section |
| Base / Arbitrum | /comparison/arbitrum-vs-optimism-vs-base | Arbitrum vs Optimism vs Base | Base card; compare list | L2 comparison | Title says "2025"; refresh |
| Arbitrum | /technologies/arbitrum-development | Arbitrum development guide | Arbitrum card | Arbitrum development | Guide claims "largest L2" and cites Radiant Capital; fix |
| Arbitrum | /comparison/zksync-vs-arbitrum-vs-optimism | zkSync vs Arbitrum vs Optimism | Arbitrum card; compare list | L2 comparison | Title says "2025" |
| Arbitrum | /comparison/optimistic-rollup-vs-zk-rollup | Optimistic vs ZK rollups | Arbitrum card; compare list | Rollup types | — |
| Solana | /technologies/solana-development | Solana development guide | Solana card | Solana development | Guide claims "50,000+ TPS" |
| Solana | /comparison/hedera-vs-solana-vs-avalanche | Hedera vs Solana vs Avalanche | Solana and Avalanche cards; compare list | 3-way comparison | — |
| Solana | /comparison/solidity-vs-rust-smart-contracts | Solidity vs Rust | Solana card; compare list | Languages | — |
| BNB Chain | /technologies/bnb-chain-development | BNB Chain development guide | BNB card | BNB Chain development | Guide's TVL rank and fees outdated |
| BNB Chain | /comparison/solidity-vs-vyper | Solidity vs Vyper | BNB card | Languages | — |
| Polygon PoS | /technologies/polygon-blockchain-development | Polygon development guide | Polygon card | Polygon development | **Guide recommends the shut-down Polygon zkEVM**; fix first |
| Polygon PoS | /comparison/layer1-vs-layer2-blockchain | Layer 1 vs layer 2 | Polygon card; compare list | L1 vs L2 | — |
| Immutable (conditional) | /technologies/immutable-x-development | Immutable development guide | Immutable card | Immutable X development (retired product) | **Guide describes a retired product.** Retarget to Immutable zkEVM (**PROPOSED** URL change with 301) or remove |
| Cosmos SDK | /technologies/cosmos-blockchain-development | Cosmos SDK development guide | Cosmos card | Cosmos SDK development | Guide's hire link points to Polkadot |
| Cosmos SDK | /services/cosmos-sdk-appchain-development | Cosmos SDK appchain development service | Cosmos card | Cosmos appchain service | **Overlaps the guide.** Differentiate: guide = overview, service = engagement |
| Avalanche | /technologies/avalanche-blockchain-development | Avalanche development guide | Avalanche card | Avalanche development | Guide uses "subnets"; update |
| Polkadot | /technologies/polkadot-development | Polkadot development guide | Polkadot card | Polkadot development | Guide outdated (auctions, XCM v3) |
| Hyperledger Fabric | /technologies/hyperledger-development | Hyperledger Fabric development guide | Fabric card | Fabric development | "Since 2022" impossible |
| Hyperledger Fabric | /services/hyperledger-fabric-network-setup | Fabric network setup service | Fabric card | Fabric deployment service | Overlaps the guide; differentiate |
| Hyperledger Fabric | /comparison/hyperledger-vs-corda | Hyperledger Fabric vs Corda | Fabric card; compare list | Fabric vs Corda | — |
| Permissioned | /comparison/public-vs-private-vs-consortium-blockchain | Public, private and consortium blockchains | Fabric card; compare list | Network types | Duplicates: /comparison/public-vs-private-blockchain, …-enterprise |
| How to choose | /comparison/blockchain-vs-traditional-database | blockchain vs traditional database | Step 1 | Blockchain vs database | Duplicates (3 URLs) |
| How to choose | /services/blockchain-consulting | Get help shortlisting platforms | After the steps | Blockchain consulting services | — |
| How to choose | /process/blockchain-architecture-design | Blockchain architecture design | After the steps | Architecture | — |
| Compare | /comparison/hardhat-vs-foundry | Hardhat vs Foundry | Compare list | Tooling | — |
| Compare | /comparison | See all comparisons | Compare list | Comparison directory | — |
| New to blockchain | /technologies/what-is-blockchain | what blockchain is and how it works | New-to-blockchain section | What is blockchain | Guide has empty explainer sections; fix |
| New to blockchain | /solution | blockchain solutions by business need | New-to-blockchain section | Blockchain solutions | — |
| CTA | /contact | Discuss your requirements | Intro; closing | Contact | — |
| CTA | /services/blockchain-development-services | explore our blockchain development services | Closing | Blockchain development services | The /services directory also targets this term |

**Optional (not in draft):**

| Destination | Anchor | Use |
|---|---|---|
| /hire/hire-solana-developer | Hire Solana developers | Solana card, if a hiring route is desired |
| /hire/hire-solidity-developer | Hire Solidity developers | EVM cards |
| /hire/hire-polkadot-developer | Hire Polkadot developers | Polkadot card |
| /hire/hire-hyperledger-fabric-developer | Hire Hyperledger Fabric developers | Fabric card (duplicate /hire/hire-hyperledger-developer; and /services/hire-solidity-developer duplicates the Solidity hire page) |
| /process/cross-chain-bridge-architecture | Cross-chain bridge architecture | How-to-choose, under interoperability |

## 2. Inbound links to `/technologies` (recommended)

| Source | Anchor | Placement |
|---|---|---|
| Each of the 12 guides | Compare blockchain platforms | Top of the "Explore connected technologies" block |
| /services/blockchain-development-services | choosing a blockchain platform | Architecture section |
| /services/blockchain-consulting | blockchain platforms compared | Platform-selection section |
| /solution | technologies we work with | Footer link (already present) |
| /comparison (hub) | all blockchain platforms | Intro |
| /comparison/layer1-vs-layer2-blockchain and the L2 comparisons | blockchain platform overview | Conclusion |
| /process/blockchain-architecture-design | how to choose a blockchain platform | Platform step |

## 3. Anchor rules

- "Blockchain platforms" points only to `/technologies`.
- "[Platform] development guide" points to each guide. Don't use "[platform] development services" from the hub, which is the guides' current title wording and reads as service intent.
- Use comparison titles as anchors for comparison pages.

## 4. Cannibalization summary and owner actions

| Conflict | Pages | Action |
|---|---|---|
| "Blockchain technologies" / "what is blockchain" | /technologies vs /technologies/what-is-blockchain | Hub moves to "blockchain platforms". The education page owns "what is blockchain" |
| Guide vs technology service | Cosmos guide vs /services/cosmos-sdk-appchain-development; Fabric guide vs /services/hyperledger-fabric-network-setup | Guides: overview and selection. Services: engagement scope. Retitle the guides away from "Development Services" |
| Ethereum vs Solana | 2 comparison URLs | One canonical |
| Ethereum vs Fabric | 3 comparison URLs + 1 tool | One canonical |
| Public vs private | 3 comparison URLs | One canonical |
| Solidity hiring | /services/hire-solidity-developer vs /hire/hire-solidity-developer | One canonical |
| Hyperledger hiring | /hire/hire-hyperledger-developer vs /hire/hire-hyperledger-fabric-developer | Differentiate or merge |
| Immutable | /technologies/immutable-x-development (retired product) | **PROPOSED:** retarget to Immutable zkEVM with a 301, or retire |
| Dated comparisons | L2 comparison titles "2025" | Refresh content and titles |
