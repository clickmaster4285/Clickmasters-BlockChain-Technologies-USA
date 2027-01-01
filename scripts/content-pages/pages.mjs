// Page definitions for the "What We Do → Blockchain Engineering" and
// "Web3 & Digital Assets" pages.
// SEO titles / descriptions come from each page's on-page SEO brief in /content.
// `heading` = start of the H2/H3 the image is placed under (case-insensitive).

export const PAGES = [
  {
    key: "blockchain-development-services",
    source:
      "blockchain-development-services/new-blockchain-development-content.md",
    h1: "Blockchain Development Services",
    path: "/services/blockchain-development-services",
    navLabel: "Blockchain Development Services",
    kicker: "Blockchain Engineering",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Development Services",
      description:
        "Blockchain development services: smart contracts, dApps, enterprise networks, backend integrations and secure infrastructure, from architecture to launch.",
    },
    imageDir: "blockchain-development-services",
    hero: {
      file: "blockchain-application-architecture.webp",
      alt: "Layered architecture of a blockchain application built through end-to-end blockchain development services: user app, backend and indexer, smart contracts and the network",
    },
    images: [
      {
        heading: "Our Blockchain Development Services",
        file: "blockchain-development-services-map.webp",
        alt: "Map of ClickMasters blockchain development services grouped into on-chain work, application development, and enterprise and integration work",
      },
      {
        heading: "Choosing the Right Blockchain Network",
        file: "blockchain-network-comparison.webp",
        alt: "Comparison of public, Layer 2 and permissioned blockchain networks by openness and privacy",
      },
      {
        heading: "How We Build",
        file: "blockchain-development-process.webp",
        alt: "Six-phase blockchain development process: discovery and feasibility, architecture, proof of concept, iterative build, security review and launch, operate and evolve, with a deliverable at each phase",
        w: 1600,
        h: 650,
      },
      {
        heading: "Security, Testing and Quality Assurance",
        file: "smart-contract-security-layers.webp",
        alt: "Smart contract security layers: secure design, coding, testing, audit and monitoring",
      },
      {
        heading: "Blockchain Applications by Industry",
        file: "blockchain-industry-use-cases.webp",
        alt: "Blockchain use cases across finance, real estate, supply chain, healthcare, gaming and retail",
      },
    ],
  },
  {
    key: "cosmos-sdk-appchain-development",
    source: "cosmos-sdk-appchain-seo/05-new-cosmos-appchain-content.md",
    h1: "Cosmos SDK Appchain Development Services",
    path: "/services/cosmos-sdk-appchain-development",
    navLabel: "Cosmos SDK Appchain Development",
    kicker: "Custom Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Cosmos SDK Appchain Development Company",
      description:
        "Cosmos SDK appchain development: custom Go modules, CometBFT consensus, IBC integration, tokenomics and secure mainnet launch. Book an architecture review.",
    },
    imageDir: "cosmos-sdk-appchain",
    og: "cosmos-sdk-appchain-development-og.webp",
    hero: {
      file: "cosmos-sdk-appchain-architecture-overview.webp",
      alt: "Cosmos SDK appchain architecture showing custom modules, CometBFT consensus and IBC connections",
    },
    images: [
      {
        heading: "Do You Need a Cosmos Appchain",
        file: "appchain-vs-smart-contract-vs-rollup-decision-tree.webp",
        alt: "Decision tree comparing smart contracts, rollups and Cosmos appchains",
      },
      {
        heading: "Cosmos SDK, CometBFT, IBC and the Cosmos Hub",
        file: "abci-2-cometbft-cosmos-sdk-block-flow.webp",
        alt: "ABCI 2.0 block flow between CometBFT and a Cosmos SDK application",
      },
      {
        heading: "Custom Cosmos Blockchain Development",
        file: "cosmos-sdk-custom-module-anatomy.webp",
        alt: "Anatomy of a custom Cosmos SDK module with keeper, message server and store",
      },
      {
        heading: "How IBC works",
        file: "ibc-light-clients-connections-channels-packets.webp",
        alt: "How IBC works: light clients, connections, channels and packets relayed between two chains",
      },
      {
        heading: "IBC v2",
        file: "ibc-v2-cosmos-ethereum-connection.webp",
        alt: "IBC v2 connection between a Cosmos appchain and Ethereum",
      },
      {
        heading: "Validator and Node Infrastructure",
        file: "cosmos-validator-sentry-node-architecture.webp",
        alt: "Cosmos validator infrastructure with sentry nodes, remote signer and monitoring",
      },
      {
        heading: "From Testnet to Mainnet",
        file: "cosmos-appchain-testnet-to-mainnet-launch-timeline.webp",
        alt: "Cosmos appchain launch timeline from devnet to mainnet genesis",
        w: 1600,
        h: 640,
      },
      {
        heading: "After Mainnet",
        file: "cosmos-chain-upgrade-cosmovisor-flow.webp",
        alt: "Cosmos SDK chain upgrade flow using governance and Cosmovisor",
        w: 1600,
        h: 680,
      },
    ],
  },
  {
    key: "web3-mobile-app-development",
    source: "web3-mobile-app-seo/05-new-web3-mobile-app-content.md",
    h1: "Web3 Mobile App Development Services",
    path: "/services/web3-mobile-app-development",
    navLabel: "Web3 Mobile App Development",
    kicker: "Blockchain App Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Web3 Mobile App Development Company",
      description:
        "Web3 mobile app development for iOS and Android: wallet integration, smart contracts, multi-chain support and clear transaction signing. Book a free call.",
    },
    imageDir: "web3-mobile-app",
    og: "og-web3-mobile-app-development.webp",
    hero: {
      file: "web3-mobile-app-development-ios-android.webp",
      alt: "Web3 mobile app development: iOS and Android app screens showing wallet connection and a transaction preview",
    },
    images: [
      {
        heading: "What Web3 Mobile App Development Actually Involves",
        file: "web3-mobile-app-architecture-layers.webp",
        alt: "Diagram of Web3 mobile app architecture: mobile client, wallet and signing layer, backend and indexer, blockchain network",
      },
      {
        heading: "External Wallet Connection",
        file: "walletconnect-mobile-deep-link-flow.webp",
        alt: "Mobile wallet connection flow using WalletConnect deep links between a dApp and a wallet app",
      },
      {
        heading: "Which Wallet Model Fits",
        file: "embedded-wallet-vs-external-wallet-onboarding.webp",
        alt: "Comparison of embedded wallet onboarding with email or passkey versus connecting an external crypto wallet",
      },
      {
        heading: "Transaction Signing Users Can Understand",
        file: "readable-transaction-signing-mobile-ui.webp",
        alt: "Mobile transaction signing screen showing readable approval details, network fee in dollars and confirmation status",
      },
      {
        heading: "Private Key Protection",
        file: "mobile-wallet-private-key-protection-secure-enclave.webp",
        alt: "How a mobile wallet protects private keys: encryption with a Secure Enclave or Android Keystore key and biometric unlock",
      },
      {
        heading: "Native vs Cross-Platform",
        file: "react-native-flutter-native-web3-comparison.webp",
        alt: "Comparison of React Native, Flutter and native Swift/Kotlin for Web3 mobile app development",
      },
      {
        heading: "Our Web3 Mobile App Development Process",
        file: "web3-mobile-app-development-process.webp",
        alt: "Six-step Web3 mobile app development process from discovery to store launch and support",
        w: 1600,
        h: 650,
      },
    ],
  },
  {
    key: "smart-contract-development",
    source:
      "smart-contract-development-seo/05-new-smart-contract-development-content.md",
    h1: "Smart Contract Development Company: Secure Contracts for Real Value",
    path: "/services/smart-contract-development",
    navLabel: "Smart Contract Development",
    kicker: "Smart Contract Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Smart Contract Development Services",
      description:
        "Smart contract development services for Ethereum, EVM chains and Solana: Solidity and Rust engineering, fuzz and invariant testing, audit-ready delivery.",
    },
    imageDir: "smart-contract-development",
    og: "smart-contract-development-services-lifecycle-og.webp",
    hero: {
      file: "smart-contract-development-services-lifecycle.webp",
      alt: "Smart contract development services lifecycle from specification to post-launch monitoring",
    },
    images: [
      {
        heading: "Before Writing Code",
        file: "on-chain-vs-off-chain-smart-contract-design.webp",
        alt: "Diagram showing which product components belong in a smart contract and which stay off-chain",
      },
      {
        heading: "Solidity, Rust and Go: Smart Contract Languages and Networks",
        file: "smart-contract-languages-by-blockchain.webp",
        alt: "Smart contract programming languages mapped to the blockchain networks they run on",
      },
      {
        heading: "Access Control and Admin Key Design",
        file: "smart-contract-access-control-multisig-timelock.webp",
        alt: "Smart contract admin roles held by a multisig and executed through a timelock",
      },
      {
        heading: "Upgradeable or Immutable",
        file: "upgradeable-smart-contract-proxy-architecture.webp",
        alt: "Upgradeable smart contract proxy architecture separating storage from logic",
      },
      {
        heading: "Our Smart Contract Testing Layers",
        file: "smart-contract-testing-layers.webp",
        alt: "Smart contract testing layers including fuzz, invariant and mainnet fork tests",
      },
      {
        heading: "Development Testing vs. an Independent",
        file: "smart-contract-testing-vs-independent-audit.webp",
        alt: "Comparison of internal smart contract testing and an independent security audit",
      },
      {
        heading: "Our Smart Contract Development Process",
        file: "smart-contract-development-process.webp",
        alt: "Seven-step smart contract development process with deliverables at each stage",
        w: 1600,
        h: 650,
      },
    ],
  },
  {
    key: "enterprise-blockchain-solutions",
    source:
      "enterprise-blockchain-solutions-seo/05-new-enterprise-blockchain-content.md",
    h1: "Enterprise Blockchain Solutions",
    path: "/services/enterprise-blockchain-solutions",
    navLabel: "Enterprise Blockchain Solutions",
    kicker: "Enterprise Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Enterprise Blockchain Solutions & Development",
      description:
        "Enterprise blockchain solutions for multi-company processes: Fabric and Besu networks, governance, ERP integration, security, delivery and costs.",
    },
    imageDir: "enterprise-blockchain-solutions",
    og: "enterprise-blockchain-solutions-og.webp",
    hero: {
      file: "enterprise-blockchain-shared-ledger.webp",
      alt: "Four organizations sharing one permissioned blockchain ledger, each running its own node",
    },
    images: [
      {
        heading: "Public, Private, Permissioned and Consortium",
        file: "blockchain-network-types-comparison.webp",
        alt: "Comparison of public, private, permissioned and consortium blockchain networks",
      },
      {
        heading: "Is Blockchain the Right Choice",
        file: "do-you-need-blockchain-decision-flow.webp",
        alt: "Decision flowchart for deciding whether a business needs blockchain or a database",
      },
      {
        heading: "Enterprise Blockchain Platforms",
        file: "hyperledger-fabric-vs-besu-data-visibility.webp",
        alt: "How data visibility differs between Hyperledger Fabric channels and a Hyperledger Besu network",
      },
      {
        heading: "How a Production Enterprise Network Is Built",
        file: "enterprise-blockchain-architecture-layers.webp",
        alt: "Layers of a production enterprise blockchain architecture, from nodes to applications",
      },
      {
        heading: "Integrating Blockchain with ERP",
        file: "blockchain-erp-integration-pattern.webp",
        alt: "Event-driven integration between an ERP system and an enterprise blockchain network",
      },
      {
        heading: "How We Deliver Enterprise Blockchain Projects",
        file: "enterprise-blockchain-delivery-process.webp",
        alt: "Nine stages of enterprise blockchain delivery, from discovery to ongoing maintenance",
        w: 1600,
        h: 760,
      },
    ],
  },
  {
    key: "blockchain-oracle-integration",
    source:
      "blockchain-oracle-integration-seo/05-new-blockchain-oracle-integration-content.md",
    h1: "Blockchain Oracle Integration for Smart Contracts and Real-World Data",
    path: "/process/blockchain-oracle-integration",
    navLabel: "Blockchain Integration",
    kicker: "Blockchain Integration",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Development Process", path: "/process" },
    ],
    meta: {
      title: "Blockchain Oracle Integration Services",
      description:
        "Blockchain oracle integration for DeFi, tokenization, insurance and enterprise apps. We connect Chainlink, Pyth and custom oracles with stale-data checks.",
    },
    imageDir: "blockchain-oracle-integration",
    hero: {
      file: "blockchain-oracle-integration-hero.webp",
      alt: "Diagram of off-chain data flowing through an oracle into a smart contract",
    },
    images: [
      {
        heading: "How an Oracle Integration Works",
        file: "oracle-integration-data-flow.webp",
        alt: "Seven-step flow of data from an external source through oracle nodes and aggregation to a consumer smart contract",
      },
      {
        heading: "Types of Oracle Integration",
        file: "push-vs-pull-oracle-models.webp",
        alt: "Comparison of push-based and pull-based oracle data delivery",
      },
      {
        heading: "Connecting External APIs",
        file: "api-to-smart-contract-oracle-workflow.webp",
        alt: "Oracle workflow querying two flight-data APIs and paying an insurance claim on-chain",
      },
      {
        heading: "Oracle Security and Data Reliability",
        file: "oracle-failure-handling-flow.webp",
        alt: "Decision flow showing how a contract handles stale, invalid or conflicting oracle data",
      },
      {
        heading: "Our Blockchain Oracle Integration Process",
        file: "oracle-integration-process.webp",
        alt: "Eight-phase blockchain oracle integration process from assessment to monitoring",
        w: 1600,
        h: 760,
      },
    ],
  },
  // ---- What We Do → Web3 & Digital Assets ----
  {
    key: "web3-development-company",
    source:
      "web3-development-company-seo/05-new-web3-development-company-content.md",
    h1: "Web3 Development Company for Products",
    path: "/services/web3-development-company",
    navLabel: "Web3 Development",
    kicker: "Web3 Development",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Full-Stack Web3 Development Company",
      description:
        "Web3 development company building full-stack dApps: smart contracts, wallet integration, indexing and post-launch support. Book a free strategy call.",
    },
    imageDir: "web3-development-company",
    og: "og-web3-development-company.webp",
    hero: {
      file: "web3-development-company-hero.webp",
      alt: "Layers of a Web3 application, from user interface and wallet to smart contracts and the blockchain network",
    },
    images: [
      {
        heading: "Web2 vs Web3",
        file: "web2-vs-web3-application-comparison.webp",
        alt: "Table comparing Web2 and Web3 apps on source of truth, identity, asset custody, rule changes, fees, data and interoperability",
      },
      {
        heading: "Web3 Development Services",
        file: "web3-development-services-overview.webp",
        alt: "Grid of 12 Web3 development services, from custom dApp builds and smart contracts to wallets, DeFi, NFTs, DAOs and consulting",
      },
      {
        heading: "How a Full-Stack Web3 Application",
        file: "full-stack-web3-application-architecture.webp",
        alt: "Full-stack Web3 architecture: frontend, wallet, RPC, smart contracts, indexer, backend, storage, oracles and monitoring",
      },
      {
        heading: "Smart Contract Interaction and Transaction States",
        file: "web3-transaction-lifecycle.webp",
        alt: "Web3 transaction lifecycle: simulate, request signature, pending, confirmed, with a failed or rejected branch",
      },
      {
        heading: "Choosing a Blockchain Network",
        file: "choosing-a-blockchain-network.webp",
        alt: "Matrix matching Web3 priorities to networks: Ethereum, Arbitrum, OP Mainnet, Base, Polygon PoS, BNB Chain, Solana, app-chains",
      },
      {
        heading: "Our Web3 Development Process",
        file: "web3-development-process.webp",
        alt: "Eight-step Web3 development process from discovery and chain selection to deployment and monitoring",
      },
      {
        heading: "Web3 Security and Quality Assurance",
        file: "web3-security-and-quality-assurance-layers.webp",
        alt: "Seven Web3 security layers: secure design, vulnerability testing, test depth, audits, wallet safety, infrastructure, monitoring",
      },
      {
        heading: "Is Web3 the Right Fit",
        file: "is-web3-right-fit-for-your-product.webp",
        alt: "When Web3 fits, when a conventional architecture is better, and the hybrid design with a small on-chain core",
      },
    ],
  },
  {
    key: "dapp-development",
    source: "dapp-development-seo/06-new-dapp-development-content.md",
    h1: "DApp Development Services",
    path: "/services/dapp-development",
    navLabel: "DApp Development",
    kicker: "DApp Development",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "DApp Development Services | Production-Grade UX",
      description:
        "DApp development from smart contracts to wallet onboarding. ClickMasters builds decentralized apps with clear transactions, fast data and production-grade UX.",
    },
    imageDir: "dapp-development",
    og: "og-dapp-development-services.webp",
    hero: {
      file: "dapp-development-services-production-grade-ux.webp",
      alt: "DApp development: a decentralized app showing a transaction moving from wallet confirmation to confirmed",
    },
    images: [
      {
        heading: "How a DApp works",
        file: "how-a-dapp-works-transaction-flow.webp",
        alt: "Five-step DApp flow: connect wallet, read data, sign an action, network processes it, interface shows the result",
      },
      {
        heading: "DApp vs traditional application",
        file: "dapp-vs-traditional-application-comparison.webp",
        alt: "Comparison of a DApp and a traditional application: logic, identity, rule changes, data, fees, speed and bug fixes",
      },
      {
        heading: "1. Wallet Onboarding",
        file: "dapp-wallet-onboarding-options.webp",
        alt: "DApp wallet onboarding: browse read-only, then connect a browser, mobile or embedded wallet, sign in and start gasless",
      },
      {
        heading: "2. Transactions Users Can Follow",
        file: "dapp-transaction-states-preview-to-confirmed.webp",
        alt: "DApp transaction states: simulate, preview, awaiting signature, pending, confirmed, plus cancelled, slow and failed",
      },
      {
        heading: "DApp Architecture and Technology Stack",
        file: "dapp-architecture-technology-stack.webp",
        alt: "DApp architecture: frontend and wallet layer, RPC access, on-chain contracts and network, off-chain indexing and backend",
      },
      {
        heading: "Choosing a Blockchain Network for Your DApp",
        file: "dapp-blockchain-network-comparison.webp",
        alt: "Comparison of blockchain networks for DApps: Ethereum, Layer 2s, Polygon, BNB, Avalanche, Solana, Cosmos, Fabric",
      },
      {
        heading: "DApp Security and Quality Assurance",
        file: "dapp-security-testing-layers.webp",
        alt: "Layered DApp security: contract risks, testing layers, app and wallet security, reviews and audits, monitoring",
      },
      {
        heading: "Our DApp Development Process",
        file: "dapp-development-process-nine-stages.webp",
        alt: "Nine-stage DApp development process from discovery and UX planning to deployment, monitoring and maintenance",
      },
    ],
  },
  {
    key: "nft-development-company",
    source:
      "nft-development-company-seo/06-new-nft-development-company-content.md",
    h1: "NFT Development Company for Tokens",
    path: "/services/nft-development-company",
    navLabel: "NFT Development",
    kicker: "NFT Development",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "NFT Development Company | Custom NFT Services",
      description:
        "NFT development company building ERC-721/1155 contracts, minting sites, marketplaces and utility NFTs for tickets, loyalty and games. Book a free call.",
    },
    imageDir: "nft-development-company",
    og: "og-nft-development-company.webp",
    hero: {
      file: "nft-development-company-hero.webp",
      alt: "NFT development use cases: one smart contract powering an event ticket, membership card, game item and artwork",
    },
    images: [
      {
        heading: "What Is NFT Development",
        after: "How it works in practice",
        file: "how-nft-works-contract-mint-metadata-transfer.webp",
        alt: "How an NFT works in five steps: deploy contract, mint, attach metadata, transfer, and apps read ownership",
        w: 1600,
        h: 700,
      },
      {
        heading: "Choosing the Right NFT Standard",
        file: "nft-token-standards-erc721-erc1155-erc2981-comparison.webp",
        alt: "Comparison of NFT standards ERC-721, ERC-721A, ERC-1155, ERC-2981 and soulbound ERC-5192 with best uses",
      },
      {
        heading: "Royalties: What Code Can",
        file: "nft-royalties-erc2981-vs-enforced-royalty-models.webp",
        alt: "NFT royalty models compared: ERC-2981 signal only, transfer-restricting contracts, and your own marketplace",
      },
      {
        heading: "NFT Minting and Collection Development",
        after: "Delayed reveal",
        file: "nft-generative-collection-minting-delayed-reveal-pipeline.webp",
        alt: "Generative NFT collection pipeline from layered artwork and rarity report to allowlist mint and verifiable reveal",
      },
      {
        heading: "NFT Marketplace Development",
        file: "nft-marketplace-architecture.webp",
        alt: "NFT marketplace architecture with wallet, frontend, API, order book, indexer, smart contracts, cache, search and admin",
      },
      {
        heading: "NFT Metadata and Storage",
        file: "nft-metadata-storage-flow-ipfs-arweave.webp",
        alt: "How NFT metadata links from the smart contract to JSON and media, with IPFS, Arweave, on-chain and server storage",
      },
      {
        heading: "NFT User Experience",
        file: "nft-onboarding-email-login-gasless-minting.webp",
        alt: "NFT onboarding compared: wallet, seed phrase and ETH versus email login, embedded wallet and gasless minting",
      },
      {
        heading: "Our NFT Development Process",
        file: "nft-development-process.webp",
        alt: "Ten-step NFT development process from discovery and token-standard selection to deployment and maintenance",
        w: 1600,
        h: 760,
      },
    ],
  },
  {
    key: "crypto-wallet-development",
    source:
      "crypto-wallet-development-seo/06-new-crypto-wallet-development-content.md",
    h1: "Crypto Wallet Development",
    path: "/services/crypto-wallet-development",
    navLabel: "Crypto Wallet Development",
    kicker: "Crypto Wallet Development",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Crypto Wallet Development | Secure Multi-Chain",
      description:
        "Crypto wallet development for non-custodial, custodial, MPC and smart account wallets, with secure key management, multi-chain support and clear UX.",
    },
    imageDir: "crypto-wallet-development",
    og: "crypto-wallet-development-og.webp",
    hero: {
      file: "crypto-wallet-development-hero.webp",
      alt: "Crypto wallet development: wallet types by key control, plus a transaction preview with recipient, network and fee",
    },
    images: [
      {
        heading: "What Is Crypto Wallet Development",
        file: "crypto-wallet-architecture-layers.webp",
        alt: "The three layers of a crypto wallet: wallet interface, key management and blockchain connectivity",
      },
      {
        heading: "Which model fits your product",
        file: "crypto-wallet-custody-models-comparison.webp",
        alt: "Comparison of who controls the keys in non-custodial, custodial, MPC and smart account crypto wallets",
      },
      {
        heading: "MPC vs multisig",
        file: "mpc-vs-multisig-wallet-signing.webp",
        alt: "How 2-of-3 MPC threshold signing differs from a 2-of-3 on-chain multisig wallet",
      },
      {
        heading: "How ERC-4337 works",
        file: "erc-4337-smart-account-wallet-flow.webp",
        alt: "ERC-4337 flow: wallet UserOperation to bundler, EntryPoint and smart account, with paymaster and account factory",
      },
      {
        heading: "Multi-Chain Crypto Wallet Development",
        file: "multi-chain-wallet-key-derivation.webp",
        alt: "One BIP-39 recovery phrase deriving keys for Ethereum, Bitcoin and Solana, with each chain's path, signatures and fees",
      },
      {
        heading: "Matching controls to risks",
        file: "crypto-wallet-security-controls-vs-risks.webp",
        alt: "Nine crypto wallet security controls, each showing the threat it protects against and what it doesn't do alone",
      },
      {
        heading: "Transaction infrastructure that keeps working",
        file: "crypto-wallet-transaction-lifecycle.webp",
        alt: "Nine-step crypto wallet transaction pipeline: build, simulate, estimate fees, nonces, sign, broadcast, track, recover, reconcile",
      },
      {
        heading: "Our Wallet Development Process",
        file: "crypto-wallet-development-process.webp",
        alt: "Eleven-stage crypto wallet development process from discovery to monitoring, with the deliverables of each stage",
      },
    ],
  },
  {
    key: "how-to-launch-a-token",
    source: "how-to-launch-a-token-seo/07-new-how-to-launch-a-token-article.md",
    h1: "How to Launch a Token",
    path: "/howto/how-to-launch-a-token",
    // Real history: first committed 2026-12-01, H1 revised 2026-12-07.
    dates: { published: "2026-12-01", modified: "2026-12-07" },
    navLabel: "Token Development",
    kicker: "Token Development",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "How-To Guides",
        path: "/howto",
      },
    ],
    meta: {
      title: "How to Launch a Token: Step-by-Step Guide",
      description:
        "How to launch a crypto token step by step: purpose, blockchain, tokenomics, vesting, legal review, smart contracts, audits, TGE, liquidity and post-launch.",
    },
    imageDir: "how-to-launch-a-token",
    og: "how-to-launch-a-token-guide-og.webp",
    hero: {
      file: "how-to-launch-a-token-14-step-roadmap.webp",
      alt: "Token launch roadmap in 14 steps, from deciding if you need a token to TGE, DEX liquidity and post-launch operations",
    },
    images: [
      {
        heading: "What launching a token actually involves",
        file: "token-launch-five-workstreams-dependencies.webp",
        alt: "Five token launch workstreams (product, economics, legal, engineering, market) and how they depend on each other",
      },
      {
        heading: "A hypothetical allocation",
        file: "hypothetical-token-allocation-and-fdv.webp",
        alt: "Hypothetical token allocation donut: community 38%, treasury 20%, team 18%, investors 16%, liquidity 5%, advisors 3%",
      },
      {
        heading: "Vesting terms",
        file: "token-vesting-cliff-vs-delayed-linear-schedule.webp",
        alt: "Two vesting schedules compared: nothing for 12 months then linear, vs 48-month linear with a 12-month cliff releasing 25%",
      },
      {
        heading: "Hypothetical vesting schedule",
        file: "hypothetical-token-unlock-calendar-circulating-supply.webp",
        alt: "Hypothetical circulating token supply over 48 months: about 9% at TGE, 18.5% at month 12 and 43% at month 24",
      },
      {
        heading: "8. Test, audit and harden",
        file: "token-smart-contract-security-layers.webp",
        alt: "Seven token security layers, from unit tests and fuzzing to an independent audit, bug bounty and monitoring",
      },
      {
        heading: "10. Prepare the token generation event",
        file: "token-generation-event-allocation-flow-runbook.webp",
        alt: "Token generation event: tokens created on-chain and moved to vesting, treasury multisig, DEX liquidity and claim contracts",
      },
      {
        heading: "Worked example: price impact",
        file: "constant-product-amm-token-price-impact-example.webp",
        alt: "Constant-product AMM curve: a 1,000 USDC buy moves the token price about 2%, a 10,000 USDC buy about 21%",
      },
      {
        heading: "How long does a token launch take",
        file: "token-launch-timeline-phases-dependencies.webp",
        alt: "Token launch phases from foundation, design, build and audit to TGE and operations, with what each phase depends on",
        w: 1600,
        h: 800,
      },
    ],
  },
  {
    key: "crypto-exchange-development",
    source:
      "crypto-exchange-development-seo/07-new-crypto-exchange-development-content.md",
    h1: "Crypto Exchange Development Company for Secure Trading Platforms",
    path: "/services/crypto-exchange-development",
    navLabel: "Crypto Exchange Development",
    kicker: "Crypto Exchange Development",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Crypto Exchange Development Company | CEX, DEX & Hybrid",
      description:
        "Build a custom crypto exchange with matching engines, secure wallet infrastructure, trading APIs and web or mobile apps, for CEX, DEX and hybrid models.",
    },
    imageDir: "crypto-exchange-development",
    og: "crypto-exchange-development-og.webp",
    hero: {
      file: "crypto-exchange-development-hero.webp",
      alt: "Crypto exchange platform architecture from trading interface to matching engine, ledger and wallets",
    },
    images: [
      {
        heading: "Comparing Exchange Models",
        file: "cex-dex-hybrid-exchange-comparison.webp",
        alt: "Comparison of centralized, decentralized, hybrid and P2P crypto exchange models by custody, execution, speed and risk",
      },
      {
        heading: "How a Crypto Exchange Is Put Together",
        file: "crypto-exchange-architecture.webp",
        alt: "Crypto exchange architecture diagram: API gateway, risk check, matching engine, ledger, wallets and compliance systems",
      },
      {
        heading: "How Orders Are Matched",
        file: "crypto-exchange-order-matching-price-time-priority.webp",
        alt: "Order book matching by price-time priority: a buy order fills the best ask first, earliest order first, then rests",
      },
      {
        heading: "The Exchange Ledger",
        file: "crypto-exchange-ledger-available-held-balances.webp",
        alt: "Exchange ledger flow: placing an order moves funds from available to held, then a fill pays the counterparty and fees",
      },
      {
        heading: "Hot, Warm and Cold Wallets",
        file: "hot-warm-cold-wallet-tiers.webp",
        alt: "Hot, warm and cold wallet tiers in a crypto exchange custody design, with MPC, HSM and multisig key protection",
      },
      {
        heading: "The Withdrawal Pipeline",
        file: "crypto-exchange-withdrawal-pipeline.webp",
        alt: "Crypto exchange withdrawal pipeline from request and risk checks to approval, signing and settlement",
      },
      {
        heading: "Software Supports Compliance",
        file: "crypto-exchange-compliance-responsibilities.webp",
        alt: "Table of crypto exchange compliance duties split between the software developer and the exchange operator",
      },
      {
        heading: "Our Crypto Exchange Development Process",
        file: "crypto-exchange-development-process.webp",
        alt: "Eight-stage crypto exchange development process from discovery to handover",
        w: 1600,
        h: 800,
      },
    ],
  },
  {
    key: "asset-tokenization-platform",
    source:
      "asset-tokenization-platform-seo/08-new-asset-tokenization-platform-content.md",
    h1: "Asset Tokenization Platform Development Company",
    path: "/services/asset-tokenization-platform",
    navLabel: "Asset Tokenization",
    kicker: "Asset Tokenization",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Asset Tokenization Platform Development Company",
      description:
        "Asset tokenization platform development for real estate, funds, private credit and other RWAs: ERC-3643 tokens, investor onboarding, registers and payouts.",
    },
    imageDir: "asset-tokenization-platform",
    og: "og-asset-tokenization-platform-development.webp",
    hero: {
      file: "asset-tokenization-platform-development-hero.webp",
      alt: "Asset tokenization platform linking legal structure, verified investors, compliance rules, ownership register and cash flows",
    },
    images: [
      {
        heading: "What an Asset Tokenization Platform Actually Does",
        file: "asset-tokenization-platform-architecture.webp",
        alt: "Seven-layer asset tokenization platform architecture from legal structure and identity to contracts, registers and APIs",
      },
      {
        heading: "What Lives On-Chain",
        file: "tokenization-on-chain-off-chain-data.webp",
        alt: "Tokenization data map: personal data and legal documents stay off-chain; claims, hashes and balances go on-chain",
      },
      {
        heading: "The Tokenized Asset Lifecycle",
        file: "tokenized-asset-lifecycle.webp",
        alt: "Nine-stage tokenized asset lifecycle from asset onboarding and issuance to distributions and redemption",
      },
      {
        heading: "Token Issuance Architecture",
        file: "erc-3643-token-issuance-architecture.webp",
        alt: "ERC-3643 issuance: factory deploys token, identity registry, trusted issuers, claim topics and modular compliance",
      },
      {
        heading: "Choosing a Token Standard",
        file: "security-token-standards-erc-3643-erc-1400-comparison.webp",
        alt: "Security token standards compared: ERC-3643, ERC-1400, ERC-20, ERC-7943, ERC-7540 and ERC-721/1155 status and best fit",
      },
      {
        heading: "Permissioned Transfers and Compliance Rules",
        file: "erc-3643-permissioned-transfer-flow.webp",
        alt: "ERC-3643 permissioned transfer: token checks isVerified and canTransfer before balances update, or the transfer reverts",
      },
      {
        heading: "Distributions",
        file: "tokenized-asset-distribution-payment-flow.webp",
        alt: "Tokenized asset distributions: record-date snapshot, off-chain calculation, approval, then push, claim, reinvest or fiat",
      },
      {
        heading: "Who does what",
        file: "tokenization-regulatory-roles-who-does-what.webp",
        alt: "Who does what in a tokenization project: counsel, broker-dealer, transfer agent, custodian, venue and the software builder",
      },
    ],
  },
  {
    key: "hire-blockchain-developers",
    source: "hire-page-seo/07-new-hire-page-content.md",
    h1: "Hire Blockchain Developers for Your Team or Project",
    path: "/hire",
    navLabel: "Hire Blockchain Developers",
    kicker: "Hire Blockchain Developers",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
    ],
    meta: {
      title: "Hire Blockchain Developers & Dedicated Teams",
      description:
        "Hire blockchain developers through a dedicated team or a scoped project. See the roles we cover, how engagements work and what to send to get started.",
    },
    imageDir: "hire-blockchain-developers",
    og: "og-hire-blockchain-developers.webp",
    hero: {
      file: "hire-blockchain-developers-engagement-models.webp",
      alt: "Three ways to hire blockchain developers through ClickMasters: dedicated developer, dedicated team, scoped project",
    },
    slots: {
      library: "Existing library grid",
    },
    images: [
      {
        heading: "Roles and expertise",
        file: "blockchain-developer-roles-and-expertise-map.webp",
        alt: "Map of blockchain developer roles: smart contracts, Web3 apps, Solana, Polkadot, Fabric, exchanges, startups, security",
      },
      {
        heading: "How hiring with ClickMasters works",
        file: "how-hiring-blockchain-developers-works-four-steps.webp",
        alt: "Four steps to hire blockchain developers: share requirements, receive a recommendation, review before committing, start work",
      },
      {
        heading: "In-house hire, freelancers or a delivery partner?",
        file: "in-house-vs-freelancer-vs-blockchain-delivery-partner.webp",
        alt: "Comparison of an in-house blockchain hire, a freelancer and a delivery partner: when each works well and what to watch for",
      },
    ],
  },
  {
    key: "blockchain-consulting",
    source:
      "blockchain-consulting-seo/08-new-blockchain-consulting-page-content.md",
    h1: "Blockchain Consulting Services for Feasibility",
    path: "/services/blockchain-consulting",
    navLabel: "Blockchain Consulting",
    kicker: "Blockchain Consulting",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Blockchain Consulting Services: Feasibility, Platform & Vendor",
      description:
        "Blockchain consulting services for feasibility, platform selection, architecture and vendor evaluation, with written deliverables your team can act on.",
    },
    imageDir: "blockchain-consulting",
    og: "blockchain-consulting-services-og.webp",
    hero: {
      file: "blockchain-consulting-services-hero.webp",
      alt: "Blockchain consulting: feasibility, platform and vendor questions leading to a written recommendation",
    },
    faqHeading: "Questions before engaging",
    ctaLinks: {
      "View the sample assessment":
        "#sample-feasibility-assessment-shared-supplier-traceability-records",
    },
    slots: {
      form: "Existing form",
    },
    images: [
      {
        heading: "Which decision are you facing?",
        file: "blockchain-consulting-decision-map.webp",
        alt: "Decision map pairing five blockchain questions with the consulting deliverable that answers each one",
      },
      {
        heading: "Feasibility assessment",
        file: "blockchain-feasibility-assessment-checks.webp",
        alt: "Feasibility checks on participants, intermediaries, data integrity, alternatives and adoption leading to a recommendation",
      },
      {
        heading:
          "Sample feasibility assessment: shared supplier traceability records",
        file: "sample-feasibility-assessment-supplier-traceability.webp",
        alt: "Fictional supplier traceability assessment comparing central database, permissioned blockchain and hybrid options",
      },
      {
        heading: "How an engagement works",
        file: "blockchain-consulting-engagement-process.webp",
        alt: "Four-step consulting engagement: requirements discussion, agreed scope and terms, assessment, findings review",
      },
      {
        heading: "Consulting, implementation and specialist advice",
        file: "consulting-vs-development-vs-specialist-advice.webp",
        alt: "Boundaries of blockchain consulting, separate development work, and legal, tax and independent audit specialists",
      },
    ],
  },
  {
    key: "blockchain-solutions",
    source:
      "blockchain-solutions-hub-seo/08-new-blockchain-solutions-hub-content.md",
    h1: "Blockchain Solutions by Use Case",
    path: "/solution",
    navLabel: "Blockchain Solutions",
    kicker: "Blockchain Solutions",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
    ],
    meta: {
      title: "Blockchain Solutions by Use Case & Industry",
      description:
        "Find the blockchain solution that fits your business need, industry or project stage, from smart contracts to tokenization, and see when blockchain isn't needed.",
    },
    imageDir: "blockchain-solutions",
    og: "og-blockchain-solutions-by-use-case-industry.webp",
    hero: {
      file: "blockchain-solutions-by-need-industry-and-stage.webp",
      alt: "Blockchain solutions hub: start from your problem, then browse by business need, industry or project stage",
    },
    images: [
      {
        heading: "Find a solution by business need",
        file: "blockchain-solutions-by-business-need-map.webp",
        alt: "Nine blockchain solution areas by business need, from deciding whether blockchain fits to secure launch",
      },
      {
        heading: "Find a solution by industry",
        file: "blockchain-solutions-by-industry.webp",
        alt: "Blockchain use cases by industry: finance, banks, supply chain, healthcare, real estate, insurance, energy, more",
      },
      {
        heading: "Find a solution by project stage",
        file: "blockchain-solutions-by-project-stage-timeline.webp",
        alt: "Five project stages for blockchain solutions: still deciding, planning, ready to build, launch and production",
      },
      {
        heading: "When blockchain isn't the right tool",
        file: "when-blockchain-isnt-the-right-tool-decision-flow.webp",
        alt: "Decision flow: four checks showing when a conventional database fits better than a blockchain",
      },
    ],
  },
  {
    key: "blockchain-technologies",
    source:
      "blockchain-technologies-hub-seo/08-new-blockchain-technologies-hub-content.md",
    h1: "Blockchain Platforms: Compare",
    path: "/technologies",
    navLabel: "Technologies We Work With",
    kicker: "Blockchain Platforms",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
    ],
    meta: {
      title: "Blockchain Platforms Compared: How to Choose",
      description:
        "Compare Ethereum, layer 2s, Solana, appchain frameworks and Hyperledger Fabric on security, finality, fees and tooling, and learn how to choose for your project.",
    },
    imageDir: "blockchain-technologies",
    og: "og-blockchain-platforms-compared.webp",
    hero: {
      file: "blockchain-platform-types-overview.webp",
      alt: "Four blockchain platform types: Ethereum and layer 2s, other public networks, appchain frameworks, permissioned ledgers",
    },
    images: [
      {
        heading: "Ethereum and Ethereum layer 2s",
        file: "ethereum-layer-2-rollup-settlement-finality.webp",
        alt: "Base and Arbitrum rollups post data and proofs to Ethereum: soft confirmations, Ethereum finality and withdrawal delays",
      },
      {
        heading: "Application-specific chain frameworks",
        file: "appchain-frameworks-cosmos-avalanche-polkadot.webp",
        alt: "Appchain frameworks compared: Cosmos SDK, Avalanche L1s and Polkadot SDK on security source, languages and finality",
      },
      {
        heading: "How to choose a blockchain platform",
        file: "how-to-choose-a-blockchain-platform-seven-steps.webp",
        alt: "Seven steps to choose a blockchain platform, from confirming you need one to prototyping and planning an exit",
      },
      {
        heading: "How to read throughput, fee and finality claims",
        file: "reading-blockchain-throughput-fee-finality-claims.webp",
        alt: "How to read blockchain claims: advertised TPS, fee quotes, block time, value locked and platform status vs what to check",
      },
    ],
  },
  {
    key: "smart-contract-audit-process",
    source:
      "smart-contract-audit-process-seo/08-new-smart-contract-audit-process-content.md",
    h1: "Smart Contract Audit Process",
    path: "/process/smart-contract-audit-process",
    navLabel: "Blockchain Security Audits",
    kicker: "Smart Contract Audits",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Development Process",
        path: "/process",
      },
    ],
    meta: {
      title: "Smart Contract Audit Process: Steps, Findings & Launch",
      description:
        "How the smart contract audit process works, from scope and preparation to manual review, findings, fix review and launch readiness — and what an audit cannot guarantee.",
    },
    imageDir: "smart-contract-audit-process",
    og: "og-smart-contract-audit-process.webp",
    hero: {
      file: "smart-contract-audit-process-ten-stages.webp",
      alt: "Ten stages of the smart contract audit process, from scope definition and preparation to the final report and launch",
    },
    dropLines: ["^[*]Process guide · Last reviewed"],
    images: [
      {
        heading: "3. Defining the audit scope",
        file: "smart-contract-audit-scope-boundaries.webp",
        alt: "Audit scope boundaries: reviewed contracts at a fixed commit, trusted dependencies assumed, off-chain systems not covered",
      },
      {
        heading: "8. Automated and tool-assisted analysis",
        file: "smart-contract-audit-analysis-techniques-limits.webp",
        alt: "Smart contract analysis techniques compared: static analysis, fuzzing, invariant testing, symbolic execution and more",
      },
      {
        heading: "Factors that determine severity",
        file: "smart-contract-audit-finding-severity-factors.webp",
        alt: "Factors that set audit finding severity: impact, likelihood, privileges, preconditions, funds at risk and reversibility",
      },
      {
        heading: "12. Remediation",
        file: "smart-contract-audit-remediation-finding-status-flow.webp",
        alt: "Audit finding flow: triage, then fix, mitigate, accept or dispute; fixes are regression-tested and verified in fix review",
      },
      {
        heading: "15. Launch readiness: what must be true before deployment",
        file: "smart-contract-launch-readiness-checks.webp",
        alt: "Smart contract launch readiness checks beyond the audit: code identity, configuration, keys, multisig, monitoring, response",
      },
    ],
  },
  {
    key: "blockchain-development-finance",
    source: "blockchain-development-finance-seo/11-page-content.md",
    h1: "Blockchain Development for Financial Services",
    path: "/industries/blockchain-development-finance",
    navLabel: "Financial Services",
    kicker: "Financial Services Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for Financial Services",
      description:
        "Blockchain development for banks, asset managers and capital markets: tokenized funds, deposit tokens, repo and settlement systems built to US compliance rules.",
    },
    imageDir: "blockchain-development-finance",
    og: "og-blockchain-development-financial-services.webp",
    hero: {
      file: "blockchain-development-financial-services-architecture.webp",
      alt: "Financial services blockchain stack: core banking and treasury, integration layer, ledger and smart contracts, compliance controls, counterparties",
    },
    images: [
      {
        heading: "Where Banks and Asset Managers Use Blockchain in Production",
        file: "financial-blockchain-deployments-production-pilot-closed.webp",
        alt: "Financial blockchain deployments grouped as production, pilot and closed, from Kinexys and repo ledgers to shut-down trade finance networks",
      },
      {
        heading: "Three Failure Modes That Sink Financial Blockchain Projects",
        file: "financial-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of financial blockchain projects: unfunded consortia, copying legacy systems onto a ledger, and late compliance",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "financial-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "Reference architecture for financial blockchain: what goes on-chain and what stays off-chain for assets, identity, rules, keys, integration and monitoring",
      },
      {
        heading: "Choosing a Platform",
        file: "permissioned-vs-public-blockchain-for-banks.webp",
        alt: "Permissioned, hybrid and public blockchain options for banks compared by examples, good fit and watch-outs",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "us-financial-blockchain-compliance-controls.webp",
        alt: "US obligations mapped to blockchain build controls: securities transfer restrictions, freeze roles, Travel Rule, sanctions, records and custody",
      },
      {
        heading: "The LEDGER Delivery Method",
        file: "financial-blockchain-six-stage-delivery-method.webp",
        alt: "Six-stage financial blockchain delivery: regulatory map, economics and fit, design, governance, engineering and integration, audit and run",
      },
    ],
  },
  {
    key: "blockchain-development-supply-chain",
    source: "blockchain-development-supply-chain-seo/11-page-content.md",
    h1: "Blockchain Development for Supply Chain Traceability and Provenance",
    path: "/industries/blockchain-development-supply-chain",
    navLabel: "Supply Chain",
    kicker: "Supply Chain Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for Supply Chain",
      description:
        "Blockchain development for supply chain traceability and provenance: shared FSMA 204, DSCSA and UFLPA records across suppliers, plants and brand owners.",
    },
    imageDir: "blockchain-development-supply-chain",
    og: "og-blockchain-development-supply-chain.webp",
    hero: {
      file: "blockchain-development-supply-chain-traceability-architecture.webp",
      alt: "Supply chain traceability stack: partner systems, EPCIS integration layer, shared ledger of event fingerprints, brand owner, regulators and customers",
    },
    images: [
      {
        heading: "Where Supply Chain Blockchain Runs Today",
        file: "supply-chain-blockchain-networks-running-and-shut-down.webp",
        alt: "Supply chain blockchain networks by status: Walmart food traceability and Tracr running, MediLedger verification moved to NABP, TradeLens shut down",
      },
      {
        heading: "Three Failure Modes in Supply Chain Blockchain Projects",
        file: "supply-chain-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of supply chain blockchain projects: a network owned by one competitor, bad data recorded permanently, and building to a moved deadline",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "supply-chain-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "Supply chain blockchain reference architecture: what goes on-chain and what stays off-chain for products, events, documents, partners, sensors and integration",
      },
      {
        heading: "Choosing a Platform",
        file: "supply-chain-blockchain-platform-choice.webp",
        alt: "Supply chain platform options compared: permissioned ledgers, public anchoring and a shared database with no blockchain, with good fit and watch-outs",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "supply-chain-traceability-regulation-dates-us-eu.webp",
        alt: "Supply chain traceability rule dates: UFLPA 2022, DSCSA 2023 and 2025, EUDR December 2026, EU battery passport 2027, DSCSA small dispensers 2027, FSMA 204 2028",
      },
      {
        heading: "The TRACE Delivery Method",
        file: "supply-chain-blockchain-five-stage-delivery-method.webp",
        alt: "Five-stage supply chain blockchain delivery: trading partners and rules, records design and fit, architecture and governance, connect and build, evaluate and expand",
      },
    ],
  },
  {
    key: "blockchain-development-healthcare",
    source: "blockchain-development-healthcare-seo/11-page-content.md",
    h1: "Blockchain Development for Healthcare: Consent, Records and Trials",
    path: "/industries/blockchain-development-healthcare",
    navLabel: "Healthcare",
    kicker: "Healthcare Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for Healthcare",
      description:
        "Blockchain development for healthcare: consent registries, access audit trails and clinical trial records, with PHI kept off-chain and HIPAA and Part 11 mapped.",
    },
    imageDir: "blockchain-development-healthcare",
    og: "og-blockchain-development-healthcare.webp",
    hero: {
      file: "blockchain-development-healthcare-consent-audit-architecture.webp",
      alt: "Healthcare blockchain stack: EHR, trial and claims systems hold PHI, an integration layer sends events, and a permissioned ledger shares consent, access and integrity records",
    },
    images: [
      {
        heading: "Where Healthcare Blockchain Runs Today",
        file: "healthcare-blockchain-networks-running-pivoted-closed.webp",
        alt: "Healthcare blockchain networks by status: MediLedger and Avaneer Health running, Synaptic quiet, ProCredEx and Hashed Health pivoted, Akiri closed",
      },
      {
        heading: "Three Failure Modes in Healthcare Blockchain Projects",
        file: "healthcare-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of healthcare blockchain projects: PHI or guessable hashes on the ledger, a network no one pays to run, and treating a ledger as interoperability or compliance",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "healthcare-blockchain-on-chain-vs-off-chain-phi.webp",
        alt: "Healthcare blockchain reference architecture: what goes on-chain and what stays off-chain for identity, consent, clinical records, access events, trial records and integration",
      },
      {
        heading: "Choosing a Platform",
        file: "healthcare-blockchain-platform-choice.webp",
        alt: "Healthcare platform options compared: a permissioned ledger, public anchoring of fingerprints and no ledger, with good fit and watch-outs for each",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "healthcare-data-regulation-dates-hipaa-tefca-cms.webp",
        alt: "US health data rule dates: information blocking penalties 2023, TEFCA live 2023, Washington health data law 2024, Part 2 compliance 2026, CMS prior authorization APIs 2027, HIPAA access rule 2027",
      },
      {
        heading: "The PULSE Delivery Method",
        file: "healthcare-blockchain-five-stage-delivery-method.webp",
        alt: "Five-stage healthcare blockchain delivery: PHI boundary and obligations, use-case fit, ledger architecture and governance, systems integration and build, evaluate and go live",
      },
    ],
  },
  {
    key: "blockchain-development-insurance",
    source: "blockchain-development-insurance-seo/11-page-content.md",
    h1: "Blockchain Development for Insurance: Parametric, Claims and Fraud",
    path: "/industries/blockchain-development-insurance",
    navLabel: "Insurance",
    kicker: "Insurance Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for Insurance",
      description:
        "Blockchain development for insurance: parametric products, claims data exchange, subrogation and reinsurance records, mapped to state law, NAIC and OFAC rules.",
    },
    imageDir: "blockchain-development-insurance",
    og: "og-blockchain-development-insurance.webp",
    hero: {
      file: "blockchain-development-insurance-shared-ledger-architecture.webp",
      alt: "Insurance blockchain stack: policy, claims and billing systems hold policyholder data, an integration layer adds oracles and sanctions screening, and a shared ledger records triggers, claim status and ceded entries",
    },
    images: [
      {
        heading: "Where Insurance Blockchain Runs Today",
        file: "insurance-blockchain-networks-running-pivoted-closed.webp",
        alt: "Insurance blockchain networks by status: RiskStream RAPID X, State Farm and USAA subrogation, and tokenized reinsurance running; Insurwave pivoted; B3i and AXA fizzy closed",
      },
      {
        heading: "Three Failure Modes in Insurance Blockchain Projects",
        file: "insurance-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of insurance blockchain projects: a network without enough participants, a parametric product that does not sell or pays the wrong amount, and treating the smart contract as the policy",
      },
      {
        heading: "How a Parametric Payout Works",
        file: "parametric-insurance-payout-flow-oracle-screening.webp",
        alt: "Seven steps of a parametric insurance payout: filed policy, policy record on the ledger, oracle reading, trigger calculation, policy and sanctions checks, payment, and a shared view for reinsurers",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "insurance-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "Insurance blockchain reference architecture: what goes on-chain and what stays off-chain for parties, policies, trigger data, claims, payments and reinsurance",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "insurance-blockchain-regulation-dates-naic-sec-genius.webp",
        alt: "US rules for insurance blockchain projects by date: McCarran-Ferguson 1945, NAIC data security model 2017, NAIC AI bulletin 2023, New York parametric law 2024, NYDFS Part 500 phase-in 2025, SEC tokenized securities statement 2026, GENIUS Act in effect by January 2027",
      },
      {
        heading: "The COVER Delivery Method",
        file: "insurance-blockchain-five-stage-delivery-method.webp",
        alt: "Five-stage insurance blockchain delivery: coverage and obligations map, operating-model fit, verified data and ledger architecture, engineering and integration, review and parallel run before go-live",
      },
    ],
  },
  {
    key: "blockchain-development-gaming",
    source: "blockchain-development-gaming-seo/11-page-content.md",
    h1: "Blockchain Development for Gaming: NFT Assets and Player Economies",
    path: "/industries/blockchain-development-gaming",
    navLabel: "Gaming",
    kicker: "Gaming Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for Gaming",
      description:
        "Blockchain development for gaming: NFT in-game assets, player-owned economies and reward systems, built around app store rules and SEC, FTC and COPPA law.",
    },
    imageDir: "blockchain-development-gaming",
    og: "og-blockchain-development-gaming.webp",
    hero: {
      file: "blockchain-development-gaming-player-owned-item-architecture.webp",
      alt: "Blockchain game stack: players and marketplaces on top, a chain recording item ownership and trades, a game backend with wallets and payment partners, and game servers keeping gameplay and player data",
    },
    images: [
      {
        heading: "Where Blockchain Games Run Today",
        file: "blockchain-games-running-scaled-back-shut-down.webp",
        alt: "Blockchain games by status in December 2026: Gods Unchained, MapleStory N and Axie Infinity running; Guild of Guardians in maintenance and Ubisoft Quartz ended; Champions Tactics, Pirate Nation and other 2025 web3 games shut down",
      },
      {
        heading: "Three Failure Modes in Blockchain Game Projects",
        file: "blockchain-game-project-failure-modes.webp",
        alt: "Three failure modes of blockchain game projects: rewards that pay out more than the game earns, bridges and keys as the weak point, and a game that players, stores or regulators reject",
      },
      {
        heading: "How an Owned Item Moves",
        file: "blockchain-game-item-earn-trade-cash-out-flow.webp",
        alt: "Seven steps of a player-owned game item: earned in game and validated by the server, minted to the player's wallet, metadata stored off-chain, listed on the studio marketplace, paid for through a licensed partner, cashed out through that partner, and read by the game at sign-in",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "blockchain-game-on-chain-vs-off-chain-data.webp",
        alt: "Blockchain game reference architecture: what goes on-chain and what stays off-chain for items, progress, economy, trading, players and compliance",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "blockchain-game-store-and-us-regulation-dates.webp",
        alt: "Store and US rules for blockchain games by date: Steam blockchain ban 2021, FTC Epic Games settlement 2022, Google Play blockchain policy 2023, FTC Genshin Impact order 2025, amended COPPA Rule in effect 2025, SEC and CFTC digital collectibles interpretation 2026, COPPA compliance deadline 2026",
      },
      {
        heading: "The LEVEL Delivery Method",
        file: "blockchain-game-five-stage-delivery-method.webp",
        alt: "Five-stage blockchain game delivery: loop, legal and platform map; economy model and fit decision; wallet and chain architecture; engineering and engine integration; launch review and live operations",
      },
    ],
  },
  {
    key: "blockchain-development-energy",
    source: "blockchain-development-energy-seo/11-page-content.md",
    h1: "Blockchain Development for Energy: RECs, Carbon Credits, P2P Trading",
    path: "/industries/blockchain-development-energy",
    navLabel: "Energy",
    kicker: "Energy Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for Energy",
      description:
        "Blockchain development for energy: REC and carbon credit platforms, hourly certificates and peer-to-peer trading, built around registry, FERC and state rules.",
    },
    imageDir: "blockchain-development-energy",
    og: "og-blockchain-development-energy.webp",
    hero: {
      file: "blockchain-development-energy-registry-ledger-architecture.webp",
      alt: "Energy attribute stack: buyers, traders and auditors on top, a shared ledger recording ownership, transfers and retirements, an integration layer locking certificates and signing meter data, and the issuing registries and meters as the authoritative record",
    },
    images: [
      {
        heading: "Where Energy Blockchain Projects Stand",
        file: "energy-blockchain-projects-running-pilots-scaled-back.webp",
        alt: "Energy blockchain projects by status in December 2026: Powerledger TraceX and Energy Web running; Kinexys carbon tests, Brooklyn Microgrid and Vermont Green as pilots; Toucan and KlimaDAO scaled back after Verra stopped tokens based on retired credits",
      },
      {
        heading: "Three Failure Modes in Energy Blockchain Projects",
        file: "energy-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of energy blockchain projects: a second registry that nobody recognizes, data the ledger cannot verify, and a market the law does not allow",
      },
      {
        heading: "How a Tokenized Certificate Moves",
        file: "rec-token-lock-trade-retire-flow.webp",
        alt: "Seven steps of a tokenized renewable energy certificate: issued by the tracking system, locked in a marketplace account, mirrored by a token, bought through a payment provider, ownership written back to the registry, retired in the buyer's name, and checked by the buyer and auditor",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "energy-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "Energy blockchain reference architecture: what goes on-chain and what stays off-chain for certificates and credits, generation data, trading, participants, claims and DER aggregation",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "energy-blockchain-us-rules-and-registry-dates.webp",
        alt: "US rules and registry changes for energy attribute projects by date: FERC Order 2222 in 2020, Verra stops tokens based on retired credits in 2022, PJM-GATS hourly certificates in 2023, Section 45V final rules in 2025, Texas RPS mandate retired and CFTC carbon guidance withdrawn in 2025, first Article 6.4 credits in 2026, PJM full DER aggregation model in 2028",
      },
      {
        heading: "The METER Delivery Method",
        file: "energy-blockchain-five-stage-delivery-method.webp",
        alt: "Five-stage energy blockchain delivery: market and obligations map; evidence and fit assessment; trust architecture; engineering and integration; review, parallel run and release",
      },
    ],
  },
  {
    key: "blockchain-development-real-estate",
    source: "blockchain-development-real-estate-seo/11-page-content.md",
    h1: "Blockchain Development for Real Estate: Title, Tokenization, Closings",
    path: "/industries/blockchain-development-real-estate",
    navLabel: "Real Estate",
    kicker: "Real Estate Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for Real Estate",
      description:
        "Blockchain development for real estate: tokenized property offerings, deed and title records and closing settlement, built around SEC, county and title rules.",
    },
    imageDir: "blockchain-development-real-estate",
    og: "og-blockchain-development-real-estate.webp",
    hero: {
      file: "blockchain-development-real-estate-county-record-ledger-architecture.webp",
      alt: "Real estate blockchain stack: investors, lenders and title parties on top, a shared ledger recording token interests, closing conditions and payouts, an integration layer for KYC, transfer agent, escrow and e-recording, and the recorded deed and title policy as the legal record",
    },
    images: [
      {
        heading: "What Happened to Real Estate Blockchain Pilots",
        file: "real-estate-blockchain-pilots-and-tokenized-deals-status.webp",
        alt: "Real estate blockchain projects by status in December 2026: Propy title and escrow, Figure on Provenance and Dubai's Prypco Mint operating; Bergen County, Teton County and Aspen Digital as rollouts or limited; Cook County and Sweden not adopted and RealT in liquidation",
      },
      {
        heading: "Three Failure Modes in Real Estate Blockchain Projects",
        file: "real-estate-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of real estate blockchain projects: a token that is not the title, liquidity the market and the law cannot deliver, and property operations the chain cannot run",
      },
      {
        heading: "How a Tokenized Property Offering Works",
        file: "tokenized-property-offering-step-by-step.webp",
        alt: "Eight steps of a tokenized property offering: the LLC buys and records the property, counsel picks the exemption, investors are verified, subscriptions are paid, tokens are issued with transfer rules, the transfer agent keeps the holder record, net income is distributed and resales run through an ATS",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "real-estate-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "Real estate blockchain reference architecture: what goes on-chain and what stays off-chain for ownership interests, deeds and title, closing, distributions, loans and liens, and property operations",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "real-estate-blockchain-us-rules-by-date.webp",
        alt: "US rules affecting real estate blockchain projects by date: Wyoming DAO LLC law in 2021, SEC 506(c) verification relief and the GENIUS Act in 2025, the DTC tokenization no-action letter in December 2025, the SEC staff statement on tokenized securities in January 2026, the FinCEN residential real estate rule vacated in March 2026, and ALTA's draft Best Practices 5.0 in July 2026",
      },
      {
        heading: "The DEED Delivery Method",
        file: "real-estate-blockchain-four-stage-delivery-method.webp",
        alt: "Four-stage real estate blockchain delivery: define the transaction; evaluate fit and structure; engineer; deliver and verify",
      },
    ],
  },
  {
    key: "blockchain-development-retail",
    source: "blockchain-development-retail-seo/11-page-content.md",
    h1: "Blockchain Development for Retail: Authentication, Loyalty, Payments",
    path: "/industries/blockchain-development-retail",
    navLabel: "Retail",
    kicker: "Retail Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for Retail",
      description:
        "Blockchain development for retail: product authentication and passports, tokenized loyalty and stablecoin checkout, built around FTC, FinCEN and EU rules.",
    },
    imageDir: "blockchain-development-retail",
    og: "og-blockchain-development-retail.webp",
    hero: {
      file: "blockchain-development-retail-tag-ledger-checkout-architecture.webp",
      alt: "Retail blockchain stack: customers, resellers and partner brands on top, a shared ledger of product identities, loyalty tokens and payment references, a verification and integration layer for tags, POS, ecommerce and payment processors, and the brand's own systems holding customer and product data",
    },
    images: [
      {
        heading: "What Happened to Retail Blockchain Programs",
        file: "retail-blockchain-programs-status-board.webp",
        alt: "Retail blockchain programs by status in December 2026: Aura Blockchain Consortium, De Beers Tracr and Walmart Canada freight invoices operating; Shopify USDC checkout and PayPal Pay with Crypto as newer payment options and Walmart's food traceability program with current scope unconfirmed; Starbucks Odyssey closed and Nike RTFKT wound down",
      },
      {
        heading: "Three Failure Modes in Retail Blockchain Projects",
        file: "retail-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of retail blockchain projects: a tag that can be copied so the record proves nothing, tokens customers do not want or want for resale value, and checkout the back office cannot refund, tax or reconcile",
      },
      {
        heading: "How a Product Passport Scan Works",
        file: "digital-product-passport-scan-flow.webp",
        alt: "Seven steps of a digital product passport scan: the item is tagged at the factory, the brand signs the identity and records it, distribution and sale events are added, the customer taps the tag, the verification service checks the one-time message, the result and history are shown, and resale transfers or duplicate-scan alerts follow",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "retail-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "Retail blockchain reference architecture: what goes on-chain and what stays off-chain for product identity, ownership and resale, loyalty, payments, supplier records and tag keys",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "retail-blockchain-us-and-eu-rules-by-date.webp",
        alt: "Rules affecting retail blockchain projects by date: FinCEN virtual currency guidance in 2019, the INFORM Consumers Act in 2023, IRS Form 8300 digital asset deferral in 2024, the GENIUS Act in 2025, the OCC stablecoin rule effective January 2027, EU battery passports from February 2027, GS1 Sunrise 2027 and FSMA 204 compliance from July 2028",
      },
      {
        heading: "The CART Delivery Method",
        file: "retail-blockchain-four-stage-delivery-method.webp",
        alt: "Four-stage retail blockchain delivery: chart the program; assess fit and rails; build and integrate; test, pilot and launch",
      },
    ],
  },
  {
    key: "blockchain-development-agriculture",
    source: "blockchain-development-agriculture-seo/11-page-content.md",
    h1: "Blockchain Development for Agriculture: Traceability, Trade, Insurance",
    path: "/industries/blockchain-development-agriculture",
    navLabel: "Agriculture",
    kicker: "Agriculture Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for Agriculture",
      description:
        "Blockchain development for agriculture: farm lot traceability, organic and EUDR origin records, grain trade documents and index-based crop insurance.",
    },
    imageDir: "blockchain-development-agriculture",
    og: "og-blockchain-development-agriculture.webp",
    hero: {
      file: "blockchain-development-agriculture-farm-to-buyer-ledger-architecture.webp",
      alt: "Agriculture blockchain stack: buyers, certifiers, lenders and insurers on top, a shared ledger of lot events, certificates, receipts and payout records, a capture and integration layer for farm apps, scales, packing lines and data feeds, and each party's own systems holding farm detail",
    },
    images: [
      {
        heading: "What Happened to Agriculture Blockchain Programs",
        file: "agriculture-blockchain-programs-status-board.webp",
        alt: "Agriculture blockchain and digital trade programs by status in December 2026: Covantis grain trade platform, USDA electronic warehouse receipts and the USDA rainfall index insurance operating; Etherisc and ACRE Africa crop insurance and AgriDigital's blockchain role unconfirmed",
      },
      {
        heading: "Three Failure Modes in Agriculture Blockchain Projects",
        file: "agriculture-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of agriculture blockchain projects: false field entries recorded permanently, growers asked to enter data with no reason to, and smart contracts that promise payouts or payment terms the rules do not allow",
      },
      {
        heading: "How a Farm Lot Record Moves from Field to Buyer",
        file: "farm-lot-record-field-to-buyer-flow.webp",
        alt: "Seven steps of a farm lot record: register farm, plots and certificates; create the harvest lot; sign and record the event; cool and pack with linked lots; check against certification and expected volume; sell and settle; trace or prove for a recall, FDA request, EUDR statement or audit",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "agriculture-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "Agriculture blockchain reference architecture: what goes on-chain and what stays off-chain for farm and plot identity, lot events, certifications, trade and storage, insurance and payments",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "agriculture-blockchain-us-and-eu-rules-by-date.webp",
        alt: "Rules affecting agriculture blockchain projects by date: CFTC forward contract exclusion in 2012, USDA organic enforcement rule compliance in March 2024, APHIS electronic eartag rule in November 2024, the GENIUS Act in July 2025, the EU Deforestation Regulation from December 2026 and June 2027, and FSMA 204 compliance from July 2028",
      },
      {
        heading: "The FIELD Delivery Method",
        file: "agriculture-blockchain-five-stage-delivery-method.webp",
        alt: "Five-stage agriculture blockchain delivery: frame the program; inspect fit and capture; engineer the build; launch a pilot; deliver and maintain",
      },
    ],
  },
  {
    key: "blockchain-development-education",
    source: "blockchain-development-education-seo/11-page-content.md",
    h1: "Blockchain Development for Education: Credentials, Records, Research",
    path: "/industries/blockchain-development-education",
    navLabel: "Education",
    kicker: "Education Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for Education",
      description:
        "Blockchain development for education: verifiable diplomas, transcripts and badges on W3C and Open Badges 3.0 standards, with FERPA-aware design.",
    },
    imageDir: "blockchain-development-education",
    og: "og-blockchain-development-education.webp",
    hero: {
      file: "blockchain-development-education-credential-issuance-architecture.webp",
      alt: "Education credential stack: employers, schools and licensing boards verify on top; signed credentials held by learners; an optional ledger holding issuer registry entries, status lists and batch fingerprints; and the institution's student information, learning and registrar systems holding the records",
    },
    images: [
      {
        heading: "What Happened to Education Blockchain Programs",
        file: "education-blockchain-programs-status-board.webp",
        alt: "Education credential programs by status in December 2026: MIT digital diplomas, Blockcerts and Hyland Credentials, Malta certificates and Singapore OpenCerts operating with public-chain anchoring; the Learner Credential Wallet transferred and frozen; European Digital Credentials for Learning operating with no blockchain",
      },
      {
        heading: "Three Failure Modes in Education Blockchain Projects",
        file: "education-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of education blockchain projects: a valid signature on a false credential, student data written where it cannot be deleted, and credentials that stop verifying when a vendor or network goes away",
      },
      {
        heading: "How a Digital Diploma Is Issued and Verified",
        file: "digital-diploma-issue-and-verify-flow.webp",
        alt: "Seven steps of a digital diploma: register the issuer and its keys; confirm conferral in the student information system; build and sign the credential; deliver it to the graduate; the graduate shares it; the verifier checks signature, issuer and status; the registrar corrects or revokes",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "education-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "Education blockchain reference architecture: what goes on-chain and what stays off-chain for issuer identity, credentials, revocation, learner records, continuing education and research",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "education-blockchain-us-rules-by-date.webp",
        alt: "Rules and standards affecting education credential projects by date: the America Invents Act first-to-file rule in March 2013, Open Badges 3.0 in May 2024, W3C Verifiable Credentials 2.0 in May 2025, the COPPA amended rule compliance date in April 2026, the EU Digital Identity Wallet deadline in December 2026, and ADA Title II web accessibility dates in April 2027 and April 2028",
      },
      {
        heading: "The ISSUE Delivery Method",
        file: "education-blockchain-five-stage-delivery-method.webp",
        alt: "Five-stage education blockchain delivery: inventory credentials and obligations; select standards and architecture; sign and build; use in a pilot; expand and maintain",
      },
    ],
  },
  {
    key: "blockchain-development-media",
    source: "blockchain-development-media-seo/11-page-content.md",
    h1: "Blockchain Development for Media & Entertainment: Royalties and Rights",
    path: "/industries/blockchain-development-media",
    navLabel: "Media & Entertainment",
    kicker: "Media and Entertainment Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Media & Entertainment Blockchain Development",
      description:
        "Blockchain development for media and entertainment: royalty splits on DDEX and ISRC data, rights records, C2PA provenance, fan access and ticketing.",
    },
    imageDir: "blockchain-development-media",
    og: "og-blockchain-development-media.webp",
    hero: {
      file: "blockchain-development-media-rights-royalty-architecture.webp",
      alt: "Media and entertainment blockchain stack: artists, writers, labels, publishers and fans on top; a shared ledger of signed splits, statement fingerprints, payouts, tickets and provenance records; a matching and integration layer for DDEX statements, collecting societies and ticketing; and each company's royalty, rights and ticketing systems holding the detail",
    },
    images: [
      {
        heading: "What Happened to Media Blockchain Programs",
        file: "media-blockchain-programs-status-board.webp",
        alt: "Media blockchain and rights programs by status in December 2026: The MLC, OPEN Ticketing, Audius as the Open Audio Protocol and C2PA Content Credentials operating; Royal, Sound.xyz and Recur wound down or shut; what lasted worked with rights bodies, used familiar products and sold access rather than speculation",
      },
      {
        heading: "Three Failure Modes in Media Blockchain Projects",
        file: "media-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of media blockchain projects: paying out fast on wrong rights data, selling a security by accident with fan or royalty tokens, and building collectibles or passes on a platform that later shuts down",
      },
      {
        heading: "How a Royalty Payment Moves from Stream to Split",
        file: "music-royalty-stream-to-split-flow.webp",
        alt: "Seven steps of a royalty payment: register recordings, works and signed splits; receive revenue and statements from distributors, The MLC or PROs; match statement lines; record the statement fingerprint; split by contract; pay by bank or stablecoin; report and audit",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "media-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "Media blockchain reference architecture: what goes on-chain and what stays off-chain for works and recordings, splits and agreements, usage and revenue, payouts, fan passes and tickets, and provenance",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "media-blockchain-us-rules-by-date.webp",
        alt: "Rules affecting media blockchain projects by date: The MLC blanket licence from January 2021, SEC NFT settlements in August and September 2023, the FTC live-event ticket fee rule in May 2025, the GENIUS Act in July 2025, the SEC crypto asset release in March 2026, AI labelling rules from August 2026 and the 15.35% mechanical rate in 2027",
      },
      {
        heading: "The SCORE Delivery Method",
        file: "media-blockchain-five-stage-delivery-method.webp",
        alt: "Five-stage media blockchain delivery: scope rights and revenue; choose standards and architecture; onboard rights holders and build; run a pilot; expand and maintain",
      },
    ],
  },
  {
    key: "blockchain-development-logistics",
    source: "blockchain-development-logistics-seo/11-page-content.md",
    h1: "Blockchain Development for Logistics: Freight Documents and Payments",
    path: "/industries/blockchain-development-logistics",
    navLabel: "Logistics",
    kicker: "Logistics Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for Logistics",
      description:
        "Blockchain development for logistics: electronic bills of lading on DCSA standards, carrier vetting records, freight audit and payment, shipment events.",
    },
    imageDir: "blockchain-development-logistics",
    og: "og-blockchain-development-logistics.webp",
    hero: {
      file: "blockchain-development-logistics-freight-document-architecture.webp",
      alt: "Logistics blockchain stack: shippers, brokers, carriers, banks and payers on top; a shared ledger of document fingerprints, eBL control records, carrier checks, shipment events and invoice status; an integration layer for TMS, EDI, ELD, eBL platforms and freight audit; and each company's own systems holding rates, contracts and driver data",
    },
    images: [
      {
        heading: "What Happened to Logistics Blockchain Programs",
        file: "logistics-blockchain-programs-status-board.webp",
        alt: "Logistics blockchain programs by status in December 2026: the DCSA eBL interoperability annex and CargoX with Egypt's cargo filing operating; TradeLens, ShipChain, Contour and Marco Polo closed; what lasted had a party that could require participation and used shared standards",
      },
      {
        heading: "Three Failure Modes in Logistics Blockchain Projects",
        file: "logistics-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of logistics blockchain projects: a token that is not a legal document of title, carrier data copied on-chain that goes stale, and a network that trading partners never join",
      },
      {
        heading: "How a Truckload Moves from Tender to Payment",
        file: "truckload-tender-to-payment-flow.webp",
        alt: "Seven steps of a brokered truckload: vet the carrier against FMCSA data; tender and sign the rate confirmation; sign the electronic bill of lading at pickup; track milestones and condition; sign proof of delivery; audit the invoice against the rate and events; pay on terms, quick pay or factoring",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "logistics-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "Logistics blockchain reference architecture: what goes on-chain and what stays off-chain for parties and carriers, documents, shipment events, condition, charges and invoices, and payments",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "logistics-blockchain-us-rules-by-date.webp",
        alt: "Rules affecting logistics blockchain projects by date: UK Electronic Trade Documents Act in September 2023, FMC detention and demurrage billing rule in May 2024, de minimis suspension in August 2025, FMCSA broker financial security in January 2026, the Motus registration system in May 2026, the GENIUS Act effective by January 2027 and de minimis repeal in July 2027",
      },
      {
        heading: "The LANES Delivery Method",
        file: "logistics-blockchain-five-stage-delivery-method.webp",
        alt: "Five-stage logistics blockchain delivery: lay out lanes and documents; assess fit and architecture; network build; exercise a pilot; scale and support",
      },
    ],
  },
  {
    key: "blockchain-development-government",
    source: "blockchain-development-government-seo/11-page-content.md",
    h1: "Blockchain Development for Government: Records, Credentials, Audits",
    path: "/industries/blockchain-development-government",
    navLabel: "Government",
    kicker: "Government Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for Government",
      description:
        "Blockchain development for government: tamper-evident public records, procurement and benefits audit trails, mobile ID trust lists, election custody logs.",
    },
    imageDir: "blockchain-development-government",
    og: "og-blockchain-development-government.webp",
    hero: {
      file: "blockchain-development-government-records-audit-architecture.webp",
      alt: "Government blockchain stack: auditors, inspectors general, courts and the public on top; a permissioned ledger of record fingerprints, signed decisions and credential trust lists; an integration layer for procurement, case management, recorder, motor vehicle and election systems; and agency systems holding the records under their retention schedules",
    },
    images: [
      {
        heading: "What Happened to Government Blockchain Programs",
        file: "government-blockchain-programs-status-board.webp",
        alt: "Government blockchain programs by status in December 2026: Wyoming's stable token operating and Bergen County deed records under way; California DMV titles and DHS credential pilots without a confirmed rollout; Cook County, GSA FASt Lane and West Virginia's Voatz voting app not adopted or dropped",
      },
      {
        heading: "Three Failure Modes in Government Blockchain Projects",
        file: "government-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of government blockchain projects: publishing information the law keeps confidential, writing records the law later requires the agency to change or destroy, and pilots that never reach production",
      },
      {
        heading: "How a Procurement Audit Trail Works",
        file: "procurement-audit-trail-flow.webp",
        alt: "Seven steps of a procurement audit trail: publish the solicitation; receive bids with signed receipts; record opening and evaluation steps; sign the award; publish what the law allows after award; record contract changes and payments; audit or protest review",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "government-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "Government blockchain reference architecture: what goes on-chain and what stays off-chain for records, procurement, benefits, credentials, land records and elections",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "government-blockchain-us-rules-by-date.webp",
        alt: "Rules and standards affecting government blockchain projects by date: EAC voting guidelines 2.0 in February 2021, the TSA mobile driver's licence rule in October 2024, REAL ID enforcement in May 2025, NIST SP 800-63-4 in July 2025, CJIS Security Policy 6.1 in June 2026, FedRAMP consolidated rules mandatory in January 2027 and ADA Title II web accessibility from April 2027",
      },
      {
        heading: "The CIVIC Delivery Method",
        file: "government-blockchain-five-stage-delivery-method.webp",
        alt: "Five-stage government blockchain delivery: catalogue records and obligations; inspect fit and architecture; validate controls and build; introduce a pilot; carry on and maintain",
      },
    ],
  },
  {
    key: "blockchain-development-hr",
    source: "blockchain-development-hr-seo/11-page-content.md",
    h1: "Blockchain Development for HR: Verification, Payroll, Work Records",
    path: "/industries/blockchain-development-hr",
    navLabel: "HR and Workforce",
    kicker: "HR and Workforce Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for HR and Workforce",
      description:
        "Blockchain development for HR: verifiable work history and credentials, candidate identity checks, stablecoin contractor payouts and portable records.",
    },
    imageDir: "blockchain-development-hr",
    og: "og-blockchain-development-hr.webp",
    hero: {
      file: "blockchain-development-hr-verification-payout-architecture.webp",
      alt: "HR blockchain stack: employers, staffing firms and screening providers on top; signed work, education and licence credentials held by workers; an optional ledger holding issuer registries, consent fingerprints and stablecoin payouts; and HR, payroll and screening systems holding worker data",
    },
    images: [
      {
        heading: "What Happened to Workforce Credential",
        file: "hr-blockchain-programs-status-board.webp",
        alt: "Workforce credential and payroll programs by status in December 2026: The Work Number and LinkedIn verification operating without blockchain; Velocity Network and the HR Open LER-RS standard for portable records; Deel stablecoin payouts and Visa USDC settlement operating; what lasted sits inside existing tools and regulated platforms",
      },
      {
        heading: "Three Failure Modes in HR Blockchain Projects",
        file: "hr-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of HR blockchain projects: verifying the document but not the person, paying wages in a form the law does not allow, and running background checks outside the Fair Credit Reporting Act",
      },
      {
        heading: "How a Verified Hire Moves",
        file: "verified-hire-to-first-payout-flow.webp",
        alt: "Seven steps of a verified hire: record FCRA consent; candidate shares credentials; verify signatures, issuers and status; confirm identity; screen through a consumer reporting agency; classify and onboard; pay employees in dollars and contractors by bank or screened stablecoin payout",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "hr-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "HR blockchain reference architecture: what goes on-chain and what stays off-chain for issuers, credentials, checks and consents, identity, payouts and work records",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "hr-blockchain-us-rules-by-date.webp",
        alt: "Rules affecting HR blockchain projects by date: OFAC virtual currency guidance in October 2021, remote I-9 document examination from August 2023, the GENIUS Act in July 2025, the $2,000 Form 1099-NEC threshold from 2026, EEOC rescission of its conviction-records guidance in October 2026, and the Department of Labor contractor rule and GENIUS Act effective in January 2027",
      },
      {
        heading: "The HIRED Delivery Method",
        file: "hr-blockchain-five-stage-delivery-method.webp",
        alt: "Five-stage HR blockchain delivery: hiring and payment map; inspect fit and architecture; realize the build; evaluate in a pilot; deploy and maintain",
      },
    ],
  },
  {
    key: "blockchain-development-proptech",
    source: "blockchain-development-proptech-seo/11-page-content.md",
    h1: "Blockchain Development for PropTech: Leases, Tenants, Building Data",
    path: "/industries/blockchain-development-proptech",
    navLabel: "PropTech",
    kicker: "PropTech Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for PropTech",
      description:
        "Blockchain development for proptech: lease and rent records within state law, tenant-consented rental history, property and building energy data.",
    },
    imageDir: "blockchain-development-proptech",
    og: "og-blockchain-development-proptech.webp",
    hero: {
      file: "blockchain-development-proptech-lease-building-data-architecture.webp",
      alt: "PropTech blockchain stack: landlords, tenants, lenders, appraisers, insurers and regulators on top; a shared ledger of lease, payment, deposit, inspection and building performance fingerprints; an integration layer for property management, payments, screening, benchmarking and building systems; and each party's systems holding tenant and property data",
    },
    images: [
      {
        heading: "What Happened to PropTech Blockchain Programs",
        file: "proptech-blockchain-programs-status-board.webp",
        alt: "PropTech programs by status in December 2026: Rentberry, ShelterZoom and Roofstock onChain stalled or unconfirmed and RealT in liquidation; Fannie Mae and Freddie Mac rent reporting and ENERGY STAR Portfolio Manager operating without blockchain",
      },
      {
        heading: "Three Failure Modes in PropTech Blockchain Projects",
        file: "proptech-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of proptech blockchain projects: code that breaks landlord-tenant law, tenant records outside the Fair Credit Reporting Act and fair housing law, and building data from devices nobody can trust",
      },
      {
        heading: "How a Lease Moves",
        file: "lease-application-to-deposit-return-flow.webp",
        alt: "Seven steps of a lease: apply with consent; sign the lease electronically; move in with the deposit and condition report; pay rent with fees only within legal limits; record maintenance; move out with itemized deductions and the deposit returned on time; carry a signed rental history",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "proptech-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "PropTech blockchain reference architecture: what goes on-chain and what stays off-chain for leases, payments, deposits, tenant history, property data and building performance",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "proptech-blockchain-us-rules-by-date.webp",
        alt: "Rules affecting proptech projects by date: California deposit cap in July 2024, NYC Local Law 97 first reports in 2025, the FCC Cyber Trust Mark in January 2025, CFPB screening guidance withdrawn in May 2025, Washington building performance deadline in June 2026, UAD 3.6 mandatory in November 2026 and the GENIUS Act in January 2027",
      },
      {
        heading: "The LEASE Delivery Method",
        file: "proptech-blockchain-five-stage-delivery-method.webp",
        alt: "Five-stage proptech blockchain delivery: lay out properties and rules; evaluate fit and architecture; assemble the build; start a pilot; extend and maintain",
      },
    ],
  },
  {
    key: "blockchain-development-fintech",
    source: "blockchain-development-fintech-seo/11-page-content.md",
    h1: "Blockchain Development for FinTech: Stablecoin Payments and Compliance",
    path: "/industries/blockchain-development-fintech",
    navLabel: "FinTech",
    kicker: "FinTech Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for FinTech",
      description:
        "Blockchain development for fintech: stablecoin payments and payouts, crypto features through licensed partners, crypto-backed lending and compliance.",
    },
    imageDir: "blockchain-development-fintech",
    og: "og-blockchain-development-fintech.webp",
    hero: {
      file: "blockchain-development-fintech-stablecoin-payments-architecture.webp",
      alt: "FinTech blockchain stack: customers and businesses on top; the fintech's product ledger reconciled to partner bank accounts and stablecoin wallets; licensed partners for issuance, ramps, custody and crypto trading; and compliance tooling for screening, Travel Rule and monitoring",
    },
    images: [
      {
        heading: "What Happened to FinTech Blockchain Programs",
        file: "fintech-blockchain-programs-status-board.webp",
        alt: "FinTech blockchain programs by status in December 2026: Stripe and Bridge, Western Union USDPT and Coinbase crypto-backed loans operating; Aave Arc, Compound Treasury, Celsius, Voyager, BlockFi and Synapse empty, closed or bankrupt",
      },
      {
        heading: "Three Failure Modes in FinTech Blockchain Projects",
        file: "fintech-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of fintech blockchain projects: putting customer money where it does not belong, writing compliance into code instead of a program, and a ledger that does not match the partner bank",
      },
      {
        heading: "How a Cross-Border Stablecoin Payout Works",
        file: "cross-border-stablecoin-payout-flow.webp",
        alt: "Seven steps of a cross-border stablecoin payout: onboard and screen sender and recipient; fund in dollars at the partner bank; convert to a regulated stablecoin; screen and send with Travel Rule data; off-ramp in the destination country; pay out locally; reconcile and report",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "fintech-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "FinTech blockchain reference architecture: what goes on-chain and what stays off-chain for customers, payments, balances, lending, compliance and reporting",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "fintech-blockchain-us-rules-by-date.webp",
        alt: "Rules affecting fintech blockchain projects by date: FinCEN virtual currency guidance in May 2019, the CFPB open banking rule in October 2024, regulators' crypto letters in March and April 2025, the GENIUS Act in July 2025, California DFAL licensing in July 2026, the OCC final stablecoin rule in October 2026 and the GENIUS Act effective in January 2027",
      },
      {
        heading: "The RAILS Delivery Method",
        file: "fintech-blockchain-five-stage-delivery-method.webp",
        alt: "Five-stage fintech blockchain delivery: review money flows and licences; assess fit and partners; integrate and build; launch a limited pilot; scale and supervise",
      },
    ],
  },
  {
    key: "blockchain-development-legal",
    source: "blockchain-development-legal-seo/11-page-content.md",
    h1: "Blockchain Development for Legal Services: Escrow, Evidence and DAOs",
    path: "/industries/blockchain-development-legal",
    navLabel: "Legal",
    kicker: "Legal Blockchain Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain Development for Legal Services",
      description:
        "Blockchain development for legal services: document attestation, evidence records, escrow logic with licensed holders and DAO legal wrappers.",
    },
    imageDir: "blockchain-development-legal",
    og: "og-blockchain-development-legal.webp",
    hero: {
      file: "blockchain-development-legal-records-architecture.webp",
      alt: "Legal blockchain stack: law firms, legal tech vendors and legal departments on top; their document management and e-signature systems keeping documents off-chain; a ledger holding only salted hashes, escrow conditions and DAO governance records; and counsel, licensed escrow holders and courts who rely on the records",
    },
    images: [
      {
        heading: "What Happened to Legal Blockchain Programs",
        file: "legal-blockchain-programs-status-board.webp",
        alt: "Legal blockchain programs by status in December 2026: Kleros, Propy with title companies and Uniswap's DUNA operating; Clause absorbed by DocuSign, OpenLaw rebranded, the Global Legal Blockchain Consortium inactive and Ooki DAO shut down by court order",
      },
      {
        heading: "Three Failure Modes in Legal Blockchain Projects",
        file: "legal-blockchain-project-failure-modes.webp",
        alt: "Three failure modes of legal blockchain projects: treating the smart contract as the escrow agent, putting client confidences on a public chain, and a DAO without a legal wrapper or with contracts that do not match it",
      },
      {
        heading: "How Blockchain Document Attestation Works",
        file: "legal-document-attestation-flow.webp",
        alt: "Seven steps of blockchain document attestation: finalise the document; hash it locally with a salt; batch hashes into a Merkle tree; anchor the root on a ledger; store the proof with the matter; verify with open tools; certify under FRE 902(13) or 902(14)",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "legal-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "Legal blockchain reference architecture: what goes on-chain and what stays off-chain for documents, signatures, evidence, escrow, DAO governance and reporting",
      },
      {
        heading: "US Regulatory and Legal Requirements",
        file: "legal-blockchain-us-rules-by-date.webp",
        alt: "Rules affecting legal blockchain projects by date: the ESIGN Act in June 2000, FRE 902(13) and 902(14) in December 2017, Wyoming DAO LLCs in July 2021, the Ooki DAO judgment in June 2023, the Wyoming DUNA Act in July 2024, the Lido DAO ruling in November 2024 and the DUNA amendment in July 2026",
      },
      {
        heading: "The BRIEF Delivery Method",
        file: "legal-blockchain-five-stage-delivery-method.webp",
        alt: "Five-stage legal blockchain delivery: brief the matter and rules; review fit and architecture; implement; evaluate in a pilot; follow through",
      },
    ],
  },
  {
    key: "blockchain-for-small-business",
    source: "blockchain-for-small-business-seo/11-page-content.md",
    h1: "Blockchain for Small Business: Payments, Loyalty and Invoices",
    path: "/industries/blockchain-for-small-business",
    navLabel: "Small Business",
    kicker: "Blockchain for Small Business",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ],
    meta: {
      title: "Blockchain for Small Business",
      description:
        "Blockchain for small business: when to accept crypto or stablecoins through a processor, loyalty rewards, milestone escrow, and what is worth building.",
    },
    imageDir: "blockchain-for-small-business",
    og: "og-blockchain-for-small-business.webp",
    hero: {
      file: "blockchain-for-small-business-buy-configure-build.webp",
      alt: "Small business blockchain decisions in four steps: buy a processor setting first, configure it for dollars, refunds and records, test who actually uses it, and build a small contract only where no processor fills the gap",
    },
    images: [
      {
        heading: "Buy, Configure or Build",
        file: "small-business-blockchain-decision-table.webp",
        alt: "Buy or build for small businesses: payments, payouts abroad, loyalty, milestone invoices, product records and farm traceability, with the off-the-shelf option to start with and the case where a small build is justified",
      },
      {
        heading: "What Happened to Small Business Blockchain Programs",
        file: "small-business-blockchain-programs-status-board.webp",
        alt: "Small business blockchain programs by status in December 2026: Stripe stablecoin payments, PayPal Pay with Crypto and Shopify USDC operating; Coinbase Commerce folded into Coinbase Business; Starbucks Odyssey and Nike RTFKT closed",
      },
      {
        heading: "Three Failure Modes in Small Business Blockchain Projects",
        file: "small-business-blockchain-failure-modes.webp",
        alt: "Three failure modes of small business blockchain projects: building what a processor already sells, rewards marketed as assets, and treating no chargebacks as a benefit",
      },
      {
        heading: "How Accepting Stablecoin Payments Works",
        file: "small-business-stablecoin-payment-flow.webp",
        alt: "Seven steps of accepting stablecoin payments through a processor: decide whether customers want it; switch it on with conversion to dollars; customer checks out from a wallet; processor confirms and screens; dollars settle to the bank; refunds issued by the business; each payment recorded at its dollar value",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "small-business-blockchain-on-chain-vs-off-chain-data.webp",
        alt: "Small business blockchain reference architecture: what goes on-chain and what stays off-chain for payments, payouts, loyalty, milestone escrow, product records and accounting",
      },
      {
        heading: "US Regulatory and Compliance Requirements",
        file: "small-business-blockchain-us-rules-by-date.webp",
        alt: "Rules affecting small businesses using crypto and stablecoins by date: FinCEN guidance in May 2019, Form 1099-DA broker reporting from January 2025, the GENIUS Act and the restored 1099-K threshold in July 2025, the FedNow limit raised in November 2025, the GENIUS Act effective in January 2027 and FSMA 204 enforcement from July 2028",
      },
      {
        heading: "The START Delivery Method",
        file: "small-business-blockchain-five-stage-delivery-method.webp",
        alt: "Five-stage small business blockchain delivery: size up; test off the shelf; architect; release; track",
      },
    ],
  },
  {
    key: "blockchain-development-startups",
    source: "blockchain-development-startups-seo/11-page-content.md",
    h1: "Blockchain Development for Startups: From MVP to Mainnet",
    path: "/services/blockchain-development-startups",
    navLabel: "Startups",
    kicker: "Blockchain Development for Startups",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Development for Startups",
      description:
        "Blockchain development for startups: test if you need a chain, scope an MVP, budget for audits, add a token only after traction, and launch safely.",
    },
    imageDir: "blockchain-development-startups",
    og: "og-blockchain-development-startups.webp",
    hero: {
      file: "blockchain-development-startups-stage-roadmap.webp",
      alt: "Blockchain development for startups in three stages: at pre-seed prove demand with a testnet MVP and no real funds; at seed launch on mainnet with an independent audit, caps, multisig and timelock; at Series A scale what works with re-audits and a bug bounty",
    },
    images: [
      {
        heading: "Should Your Startup Build On-Chain",
        file: "startup-blockchain-on-chain-decision-table.webp",
        alt: "Should a startup build on-chain: user-held assets yes; stablecoin payments often, through a provider first; shared records sometimes; loyalty points rarely at MVP; a token not at MVP; cheaper storage no",
      },
      {
        heading: "The Startup Funding Picture",
        file: "startup-crypto-venture-funding-2025-2026.webp",
        alt: "Crypto venture funding: about $20 billion across 1,660 deals in 2025 with 57% to later-stage companies; in Q1 2026 pre-seed fell to 19% of deals, median deal size passed $4.5 million and only eight new funds closed; in Q3 2026 pre-seed and seed were 44.9% of deals but about 6% of capital",
      },
      {
        heading: "Three Failure Modes in Startup Blockchain Projects",
        file: "startup-blockchain-failure-modes.webp",
        alt: "Three failure modes in startup blockchain projects: launching the token before the product, securing the code but not the keys, and building the Series A product at pre-seed",
      },
      {
        heading: "A Stage-by-Stage Plan",
        file: "startup-blockchain-stage-plan.webp",
        alt: "Stage-by-stage startup blockchain plan: pre-seed testnet proof of concept with tests and internal review; seed mainnet v1 on one chain with an independent audit, multisig and timelock; Series A new features with re-audits, bug bounty and an in-house team",
      },
      {
        heading: "How a Startup Goes From Idea to Mainnet",
        file: "startup-idea-to-mainnet-launch-flow.webp",
        alt: "Eight steps from idea to mainnet: write the thesis; choose architecture and chain; build contracts with tests; deploy to Sepolia testnet with real users; freeze code for an independent audit; launch on mainnet with caps, multisig and timelock; monitor with a bug bounty; raise limits as evidence grows",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "startup-blockchain-on-chain-vs-off-chain-architecture.webp",
        alt: "Startup blockchain reference architecture: what goes on-chain and what stays off-chain for balances, business rules, identity, admin control, analytics and documents",
      },
      {
        heading: "Security and Audits on a Startup Budget",
        file: "startup-blockchain-security-losses-and-audit-costs.webp",
        alt: "Crypto losses in the first half of 2026 by cause: wallet compromise $444.5 million, phishing $366.3 million and code vulnerabilities $151.6 million across 204 incidents; 2026 audit ranges of $5,000–$20,000 for a simple token, $25,000–$100,000 for most DeFi, and $5,000–$20,000 per re-audit",
      },
      {
        heading: "US Regulatory and Legal Requirements",
        file: "startup-blockchain-us-rules-by-date.webp",
        alt: "US rules affecting blockchain startups by date: the CLARITY Act passed the House and the GENIUS Act was signed in July 2025; the SEC and CFTC token taxonomy in March 2026; California's DFAL license deadline in July 2026; the SEC's proposed Regulation Crypto Assets in August 2026; the CLARITY Act stalled in the Senate in September 2026; the GENIUS Act takes effect in January 2027",
      },
      {
        heading: "The PROVE Delivery Method",
        file: "startup-blockchain-prove-delivery-method.webp",
        alt: "Five-stage startup blockchain delivery: problem fit; rules and risks; on-chain MVP; verify with an independent audit; expand with a guarded mainnet launch",
      },
    ],
  },
  {
    key: "defi-development-company",
    source: "defi-development-company-seo/11-page-content.md",
    h1: "DeFi Development Company: DEXs, Lending, Vaults and Perps",
    path: "/services/defi-development-company",
    navLabel: "DeFi Development",
    kicker: "DeFi Development Company",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "DeFi Development Company",
      description:
        "DeFi development company building DEXs, lending markets, ERC-4626 vaults and perps, with risk modeling, audit-ready code, launch caps and monitoring.",
    },
    imageDir: "defi-development-company",
    og: "og-defi-development-company.webp",
    hero: {
      file: "defi-development-company-protocol-stack.webp",
      alt: "DeFi development company: DEXs and Uniswap v4 hooks, lending markets, ERC-4626 vaults, staking, perpetuals and stablecoins, built through mechanism specification and simulation, independent audit, and a guarded launch with caps and monitoring",
    },
    images: [
      {
        heading: "The DeFi Market in December 2026",
        file: "defi-defillama-market-snapshot-2026.webp",
        alt: "DeFi market in December 2026: about $63 billion locked, down from about $117 billion a year earlier; Ethereum about 55% of TVL; lending about $41 billion and liquid staking about $37 billion; DEXs traded about $249 billion in 30 days with Uniswap v4 at $25.9 billion; perpetual DEXs traded about $7.9 trillion in 2025",
      },
      {
        heading: "Build, Fork or Integrate",
        file: "defi-fork-license-table.webp",
        alt: "Licenses of common DeFi code in December 2026: Uniswap v3 GPL, Uniswap v4 core Business Source License until 15 June 2027 then MIT, Aave V3 restricted until 6 March 2027, Curve stableswap-ng all rights reserved, Balancer v3 GPL-3.0, ERC-4626 a final standard",
      },
      {
        heading: "How DeFi Protocols Failed in 2025 and 2026",
        file: "defi-exploits-2025-2026-timeline.webp",
        alt: "DeFi incidents 2025–2026: Cetus about $223 million in May 2025 from an overflow check; Resupply $9.6 million in June 2025 from an empty-vault donation attack; GMX v1 about $42 million in July 2025 from re-entrancy; Balancer v2 about $95–128 million in November 2025 from rounding; Drift about $280 million in April 2026 from an admin takeover; Kelp DAO about $292 million in April 2026 from a single bridge verifier; Tectonic about $120 million borrowed in August 2026 against pumped collateral",
      },
      {
        heading: "Three Failure Modes in DeFi Projects",
        file: "defi-losses-by-cause-2026.webp",
        alt: "DeFi losses in 2026 to date by cause, excluding centralized exchanges: bridges about $703 million, access control about $371 million, key compromise about $325 million, accounting errors about $264 million, oracle and flash-loan manipulation about $80 million; in 2025 accounting and rounding errors caused about $401 million of roughly $826 million",
      },
      {
        heading: "From Specification to Mainnet, Step by Step",
        file: "defi-spec-to-mainnet-flow.webp",
        alt: "Nine steps from specification to mainnet: write the mechanism specification; decide build, fork or integrate; simulate the economics; build with invariant and fuzz tests; internal review; independent audit of a frozen commit; rehearse on testnet and a mainnet fork; launch with caps, guardian and timelock; monitor, reward reports and raise limits",
      },
      {
        heading: "Reference Architecture: What Goes On-Chain",
        file: "defi-on-chain-vs-off-chain-architecture.webp",
        alt: "DeFi reference architecture: pools and vaults, prices, liquidations and harvests, parameters, admin and upgrades, and the user interface, showing what runs on-chain and what runs off-chain",
      },
      {
        heading: "US Regulatory and Legal Requirements",
        file: "defi-us-rules-by-date.webp",
        alt: "US rules affecting DeFi by date: the Ooki DAO judgment in June 2023; the IRS DeFi broker rule repealed in April 2025; Roman Storm's conviction on the money-transmitting count in August 2025; SEC staff guidance on non-custodial front ends in April 2026; CFTC perpetuals actions in May 2026; the CLARITY Act stalled in September 2026; the GENIUS Act effective in January 2027; the Storm retrial set for April 2027",
      },
      {
        heading: "The CAPITAL Delivery Method",
        file: "defi-capital-delivery-method.webp",
        alt: "Seven-stage DeFi delivery: concept validation; architecture; protocol economics; implementation; testing and audit; assurance and launch; long-term operation",
      },
    ],
  },
  {
    key: "blockchain-architecture-design",
    source: "blockchain-architecture-design-seo/11-page-content.md",
    h1: "Blockchain Architecture Design: Systems Built for Production",
    path: "/process/blockchain-architecture-design",
    navLabel: "Architecture Design",
    kicker: "Blockchain Architecture Design",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Development Process", path: "/process" },
    ],
    meta: {
      title: "Blockchain Architecture Design Services",
      description:
        "Blockchain architecture design for production: chain choice, data placement, keys, upgrades, indexing and RPC, with decision records and a threat model.",
    },
    imageDir: "blockchain-architecture-design",
    og: "og-blockchain-architecture-design.webp",
    hero: {
      file: "blockchain-architecture-design-system-layers.webp",
      alt: "Blockchain architecture design: five layers of a blockchain application (contracts, data and indexing, off-chain services, client and wallets, keys and operations), designed through decision records, a threat model and a build plan",
    },
    images: [
      {
        heading: "Why Most Blockchain Losses Are Architecture Failures",
        file: "blockchain-losses-by-cause-h1-2026.webp",
        alt: "Crypto losses in the first half of 2026 by cause, according to CertiK: wallet compromise $444.5 million, phishing $366.3 million and code vulnerabilities $151.6 million; TRM Labs found infrastructure and operational compromises were about 15% of incidents but about 76% of the $972 million stolen",
      },
      {
        heading: "Three Failure Modes in Blockchain Architecture",
        file: "blockchain-architecture-failures-2024-2026-timeline.webp",
        alt: "Architecture failures 2024–2026: WazirX about $230 million in July 2024 through a shared multisig; Radiant Capital about $50 million in October 2024 through malware on signers' devices; Bybit about $1.5 billion in February 2025 through an altered wallet interface; an AWS outage in October 2025 degrading RPC providers; Drift about $280 million in April 2026 through an admin takeover; Kelp DAO about $292 million in April 2026 through a single bridge verifier",
      },
      {
        heading: "The Layers of a Blockchain Application",
        file: "blockchain-application-layers.webp",
        alt: "Layers of a blockchain application and the decisions for each: contracts (contract map, roles, invariants, upgrade policy); data and indexing (indexer choice, reorg handling, freshness); off-chain services (what may never block users' funds); client and wallets (wallet types, account abstraction, signing checks); keys and operations (multisig thresholds, timelocks, monitoring, runbooks)",
      },
      {
        heading: "Choosing the Network",
        file: "blockchain-network-choice-table.webp",
        alt: "Choosing a network: Ethereum mainnet for high-value assets and deep liquidity; Ethereum layer 2s for consumer apps and payments with a median fee of about 0.16 cents in November 2026; Solana for high-throughput trading and payments; app-specific chains for custom fees, throughput or governance; permissioned networks for regulated firms sharing records",
      },
      {
        heading: "Data Placement and Privacy",
        file: "blockchain-data-placement-on-chain-off-chain.webp",
        alt: "Data placement: balances, ownership and positions on-chain with an indexed copy off-chain; business rules in contracts; personal data never on-chain, at most a salted hash, kept in an encrypted database that can be deleted; documents stored off-chain with a hash on-chain; analytics in a warehouse fed by the indexer",
      },
      {
        heading: "Wallets, Accounts and Keys",
        file: "blockchain-admin-signing-flow.webp",
        alt: "Admin signing flow: a change is proposed, each signer decodes and simulates it on an independent tool, hardware signers in a multisig approve it, it waits in a timelock while monitoring alerts on the queued change, and only then executes; a guardian can only pause",
      },
      {
        heading: "Indexing, RPC and Infrastructure",
        file: "blockchain-infrastructure-defaults.webp",
        alt: "Infrastructure defaults: at least two independent RPC providers with health-checked failover; dedicated or archive nodes only for throughput, trace calls, latency or compliance; a subgraph or a self-hosted indexer such as Ponder, Envio or SQD; content-addressed storage with hashes on-chain; monitoring with OpenZeppelin Monitor, Tenderly or Hypernative after Defender's shutdown in July 2026",
      },
      {
        heading: "What You Receive",
        file: "blockchain-architecture-deliverables.webp",
        alt: "Architecture deliverables: architecture decision records, C4 system diagrams, a STRIDE threat model, a data map, a key and role matrix, an infrastructure plan with costs, a test and audit plan, and a build plan with an estimate",
      },
      {
        heading: "The FRAME Delivery Method",
        file: "blockchain-architecture-frame-method.webp",
        alt: "Five-stage architecture delivery: frame requirements; risks and threat model; architecture options with decision records; model and prove the riskiest parts; execution plan with test, audit and build estimate",
      },
    ],
  },
  {
    key: "blockchain-qa-testing-strategy",
    source: "blockchain-qa-testing-strategy-seo/11-page-content.md",
    h1: "Blockchain QA and Testing Services for Smart Contracts and dApps",
    path: "/services/blockchain-qa-testing-strategy",
    navLabel: "QA and Testing",
    kicker: "Blockchain QA and Testing",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Testing Services and QA",
      description:
        "Blockchain testing services for smart contracts and dApps: invariant and fuzz testing, mutation scores, fork and testnet rehearsals, and wallet E2E tests.",
    },
    imageDir: "blockchain-qa-testing-strategy",
    og: "og-blockchain-qa-testing-strategy.webp",
    hero: {
      file: "blockchain-qa-testing-strategy-test-layers.webp",
      alt: "Blockchain QA and testing services: static analysis and unit tests, fuzz and invariant testing, mutation testing, mainnet fork and testnet rehearsals, wallet end-to-end tests and production monitoring, delivered as a CI suite and an audit evidence pack",
    },
    images: [
      {
        heading: "Why Testing Still Matters When Most Losses Are Not Code Bugs",
        file: "blockchain-code-bug-exploits-2023-2026-timeline.webp",
        alt: "Code-bug exploits 2023–2026 and the tests that target them: Euler about $197 million in March 2023 (solvency invariant); Cetus about $223 million in May 2025 (overflow-check fuzzing); Resupply about $9.8 million in June 2025 (empty-vault scenario); Balancer v2 more than $100 million in November 2025 (rounding invariants); Truebit about $26 million in January 2026 (legacy contract); Secret Network and Axelar about $4.7 million in June 2026 (checks commented out)",
      },
      {
        heading: "Coverage Is Not the Measure",
        file: "smart-contract-coverage-vs-mutation-testing.webp",
        alt: "Coverage is not the measure: branch coverage shows which paths tests reach; mutation score shows the share of injected bugs the suite catches; invariant campaigns show how many call sequences ran without breaking a property; Trail of Bits found unit-test coverage had no effect on the number or severity of security flaws",
      },
      {
        heading: "Which Technique Catches Which Bug",
        file: "blockchain-testing-techniques-catches-misses.webp",
        alt: "Which testing technique catches which bug: static analysis finds known patterns but misses logic errors; unit tests check expected cases; fuzz tests find edge inputs; invariant tests find call sequences that break system rules; symbolic execution and formal verification prove properties within bounds; fork tests check assumptions about real tokens, oracles and pools",
      },
      {
        heading: "Invariant and Fuzz Testing",
        file: "smart-contract-invariant-testing-workflow.webp",
        alt: "Invariant testing workflow: write invariants from the specification and threat model; build handlers for deposits, withdrawals, donations and flash loans; run fuzz campaigns with set budgets; shrink a failure to the shortest call sequence; fix it and keep the sequence as a regression test; turn the invariant into a production monitor",
      },
      {
        heading: "Forks, Testnets and Release Rehearsals",
        file: "blockchain-test-environments-local-fork-testnet.webp",
        alt: "Test environments: a local chain for unit, fuzz and invariant tests on every commit; a mainnet fork pinned to a block for real tokens, oracles, pools and upgrade rehearsals; public testnets (Sepolia for applications, Hoodi for validators) for deployment scripts, keepers and timing over days",
      },
      {
        heading: "Frontend and Wallet End-to-End Testing",
        file: "dapp-wallet-end-to-end-testing-tiers.webp",
        alt: "dApp and wallet end-to-end testing in two tiers: every commit runs against a local chain with the wagmi mock connector forcing rejected connections, failed signatures and wrong networks; every release candidate runs Playwright with Synpress and real browser wallets; every flow checks that the screen, the signed transaction and the chain agree",
      },
      {
        heading: "Testing, Audits and Bug Bounties",
        file: "blockchain-testing-vs-audit-vs-bug-bounty.webp",
        alt: "Testing, audits and bug bounties compared: testing runs on every change by the build team and finds regressions and broken invariants; an independent audit reviews one frozen commit, with most DeFi audits costing $25,000–$100,000; a bug bounty runs from launch, with a median critical payout of $20,000 on Immunefi",
      },
      {
        heading: "What You Receive",
        file: "blockchain-qa-deliverables-evidence-pack.webp",
        alt: "Testing deliverables: a property list, a test suite in your repository, CI gates with gas snapshots, storage-layout checks and a mutation threshold, a fuzz campaign report, a mutation report, an audit evidence pack, release reports and monitoring rules",
      },
      {
        heading: "The PROVE Testing Method",
        file: "blockchain-qa-prove-testing-method.webp",
        alt: "Five-stage testing method: profile the code and existing tests; rank risks and write properties; operate fuzz, invariant and symbolic campaigns; verify on forks, testnets and real wallets; hand over evidence, CI gates and monitoring rules",
      },
    ],
  },
  {
    key: "blockchain-development-process-hub",
    source: "blockchain-development-process-hub-seo/11-page-content.md",
    h1: "Blockchain Development Process: Six Phases From Idea to Mainnet",
    path: "/process",
    navLabel: "Development Process",
    kicker: "Blockchain Development Process",
    breadcrumb: [{ name: "Home", path: "/" }],
    meta: {
      title: "Blockchain Development Process: 6 Phases",
      description:
        "The blockchain development process in six phases, from discovery to mainnet: deliverables, exit gates, timelines and cost for each phase, plus 12 guides.",
    },
    imageDir: "blockchain-development-process",
    og: "og-blockchain-development-process.webp",
    hero: {
      file: "blockchain-development-process-six-phases.webp",
      alt: "The blockchain development process in six phases: discovery and feasibility, architecture and threat model, an optional proof of concept, build and test, audit and launch, then operate and evolve, with a written exit gate after each phase",
    },
    slots: {
      library: "Process guide library grid",
    },
    images: [
      {
        heading: "The Six Phases at a Glance",
        file: "blockchain-development-phase-exit-gates.webp",
        alt: "Exit gates between blockchain development phases: business case accepted before architecture; design questions closed and a written scope and estimate before build; code frozen with passing invariant and fuzz suites before audit; no open critical or high findings, keys in a multisig and monitoring live before mainnet",
      },
      {
        heading: "2. Architecture and Threat Model",
        file: "blockchain-architecture-phase-deliverables.webp",
        alt: "Architecture phase deliverables: architecture decision records for network, data placement and contracts; a threat model with trust boundaries; a key and admin-role matrix; contract interface specifications; a written scope and an estimate per phase",
      },
      {
        heading: "4. Build and Test",
        file: "blockchain-build-and-test-sprint-loop.webp",
        alt: "Build and test sprint loop: write the rules the contracts must keep, build contracts and apps, peer review, a CI pipeline running tests, static analysis and gas reports, fuzz and invariant campaigns, then a testnet release and demo at the end of each sprint",
      },
      {
        heading: "5. Audit and Launch",
        file: "smart-contract-audit-to-mainnet-launch-steps.webp",
        alt: "From audit to mainnet: book the audit during architecture, freeze code, independent audit, fixes and fix review, launch rehearsal on a testnet with multisig and timelock, then a staged mainnet launch with low limits raised over time",
      },
      {
        heading: "Security Runs Through Every Phase",
        file: "blockchain-losses-code-bugs-vs-key-compromise-2026.webp",
        alt: "CertiK H1 2026: code vulnerabilities caused 204 of 344 incidents but about $152 million of $1.32 billion lost, while 33 wallet compromises caused about $445 million and 63 phishing incidents about $366 million; TRM Labs attributed about 76% of H1 2026 losses to infrastructure compromise",
      },
      {
        heading: "How Long Blockchain Development Takes",
        file: "blockchain-development-timeline-by-project-type.webp",
        alt: "Typical blockchain development timelines: feasibility and architecture 2–8 weeks; proof of concept 4–10 weeks; MVP 2–4 months; production platform with an independent audit 4–9 months; enterprise or consortium network 6–12 months or more",
      },
      {
        heading: "How the Process Changes by Project Type",
        file: "blockchain-process-guide-by-project-type.webp",
        alt: "Which process guide to read by project type: DeFi protocol (DeFi security, oracle integration); crypto exchange (matching engine, key management); asset tokenization (legal structure); enterprise network (governance, consensus); DAO (governance design); bridge (cross-chain architecture); NFT platform (royalty mechanics)",
      },
    ],
  },
  {
    key: "blockchain-case-studies-hub",
    source: "blockchain-case-studies-hub-seo/11-page-content.md",
    h1: "Blockchain Case Studies: Illustrative Scenarios and Real Deployments",
    path: "/case-studies",
    navLabel: "Case Studies",
    kicker: "Blockchain Case Studies",
    breadcrumb: [{ name: "Home", path: "/" }],
    meta: {
      title: "Blockchain Case Studies and Examples",
      description:
        "Blockchain case studies: 20 illustrative scenarios in 11 industries, plus sourced public deployments, failed projects, and how to check vendor results.",
    },
    imageDir: "blockchain-case-studies",
    og: "og-blockchain-case-studies.webp",
    hero: {
      file: "blockchain-case-studies-by-industry.webp",
      alt: "Twenty illustrative blockchain case studies in eleven industries: DeFi (4), financial services (3), real estate (3), supply chain (3), retail, luxury goods, entertainment, gaming, climate, healthcare and government",
    },
    slots: {
      library: "Case study library grid",
    },
    images: [
      {
        heading: "Illustrative Case Studies by Industry",
        file: "blockchain-case-studies-public-vs-permissioned-networks.webp",
        alt: "Network choice across the illustrative case studies: public networks (Arbitrum, Polygon, Ethereum) for DeFi, payments, payroll, tokenized real estate, ticketing, loyalty, authentication and carbon credits; permissioned Hyperledger Fabric for procurement, clinical trials, pharmaceutical and automotive traceability and interbank settlement",
      },
      {
        heading: "Selected Figures From the Illustrative Case Studies",
        file: "blockchain-case-study-results-before-after.webp",
        alt: "Modeled before and after figures from five illustrative case studies: payment rail costs $24,000 to $1,400 a month; procurement complaints 34 to 7.5 a year; audit preparation 60 days to about 4 hours; FDA data requests 2–5 days to about 15 minutes; lending protocol $3.2 million undercollateralized scenario found before launch, zero bad debt at 12 months",
      },
      {
        heading: "What Public Blockchain Deployments Show",
        file: "blockchain-public-deployments-at-scale.webp",
        alt: "Public blockchain deployments: JPMorgan Kinexys over $7 billion average daily transactions (June 2026); Broadridge Distributed Ledger Repo $345 billion average daily volume (October 2026); Visa stablecoin settlement $7 billion annualized run rate (April 2026); Franklin Templeton BENJI $1.98 billion (April 2026); Siemens €300 million digital bond settled within minutes (2024)",
      },
      {
        heading: "Blockchain Projects That Failed, and Why",
        file: "blockchain-project-failures-tradelens-asx-marco-polo.webp",
        alt: "Three blockchain project failures: we.trade shut down in June 2022; ASX halted its distributed-ledger CHESS replacement in November 2022 with a A$245–255 million pre-tax write-off; Maersk and IBM closed TradeLens after full industry collaboration was not achieved; Marco Polo entered liquidation in February 2023 with about €5.2 million of debt",
      },
      {
        heading: "How to Check Any Vendor's Case Studies",
        file: "how-to-verify-blockchain-case-study-checklist.webp",
        alt: "Checklist for verifying a blockchain vendor's case study: contract addresses with verified source code, the audit report on the auditor's own site, a reference call with the client, baselines and dates for every result, who built which part, and a working demo",
      },
    ],
  },
  {
    key: "blockchain-portfolio",
    source: "blockchain-portfolio-seo/11-page-content.md",
    h1: "Blockchain Development Portfolio: Products We Design and Build",
    path: "/portfolio",
    navLabel: "Portfolio",
    kicker: "Blockchain Development Portfolio",
    breadcrumb: [{ name: "Home", path: "/" }],
    meta: {
      title: "Blockchain Development Portfolio",
      description:
        "Blockchain development portfolio: DeFi protocols, NFT marketplaces, wallets, DAO tooling, tokenization and enterprise ledgers, with illustrative case studies.",
    },
    imageDir: "blockchain-portfolio",
    og: "og-blockchain-portfolio.webp",
    hero: {
      file: "blockchain-development-portfolio-product-types.webp",
      alt: "Eight blockchain product types in the ClickMasters portfolio: DeFi protocols, NFT platforms, wallets, DAO and governance tooling, tokenization platforms, payment rails, enterprise ledgers and game economies",
    },
    images: [
      {
        heading: "Concept Builds",
        file: "blockchain-portfolio-concept-builds-architecture.webp",
        alt: "Architecture of four concept builds: lending protocol (markets, interest rate model, liquidation, oracle circuit breaker), NFT marketplace (ERC-721 and ERC-1155 with ERC-2981 royalties, IPFS metadata, gasless relayer), non-custodial wallet (on-device keys, transaction simulation, hardware wallet bridge, EVM and Solana adapters) and DAO governance suite (Governor, timelock, Safe multisig treasury)",
      },
      {
        heading: "Chains and Networks",
        file: "blockchain-portfolio-chains-and-networks.webp",
        alt: "Networks used across the portfolio: Arbitrum for DeFi protocols, Polygon for payments, ticketing, loyalty and tokenized assets, Ethereum mainnet for high-value assets and authentication, Hyperledger Fabric for permissioned networks between companies, and Solana for wallet support",
      },
      {
        heading: "How to Evaluate a Blockchain Portfolio",
        file: "how-to-evaluate-blockchain-portfolio-checklist.webp",
        alt: "Five checks for any blockchain development portfolio: contract addresses with verified source code, the audit report on the audit firm's site, a reference call with a similar client, which parts the vendor built, and a demo on testnet or production",
      },
    ],
  },
  {
    key: "blockchain-example-engagements",
    source: "blockchain-example-engagements-seo/11-page-content.md",
    h1: "Example Blockchain Engagements: Scope, Team, Timeline and Cost",
    path: "/example-engagements",
    navLabel: "Example Engagements",
    kicker: "Example Engagements",
    breadcrumb: [{ name: "Home", path: "/" }],
    meta: {
      title: "Example Blockchain Engagements: Scope and Cost",
      description:
        "Six example blockchain engagements with scope, team, timeline, deliverables and budget ranges: DeFi, tokenization, supply chain, NFT gaming, logistics and wallets.",
    },
    imageDir: "blockchain-example-engagements",
    og: "og-blockchain-example-engagements.webp",
    hero: {
      file: "example-blockchain-engagements-timeline-and-budget.webp",
      alt: "Six example blockchain engagements with timeline and typical budget: DeFi lending protocol 4–6 months, $150,000–$300,000; real estate tokenization 3–5 months, $90,000–$180,000; supply chain traceability 4–6 months, $120,000–$250,000; NFT gaming marketplace 3–4 months, $80,000–$160,000; logistics ledger integration 2–3 months, $50,000–$100,000; Web3 wallet 4–6 months, $120,000–$250,000",
    },
    images: [
      {
        heading: "What Every Engagement Includes",
        file: "blockchain-engagement-phases-scoping-to-launch.webp",
        alt: "How a blockchain engagement runs: a 2–3 week scoping sprint ends in a written scope and estimate, the build runs in sprints with weekly testnet demos, contracts that hold value go to an independent audit, then a staged mainnet launch and ongoing support",
      },
      {
        heading: "How Engagements Are Structured",
        file: "blockchain-engagement-models-fixed-team-retainer.webp",
        alt: "Three blockchain engagement models: a phased build with an estimate per phase when the scope can be written down; a dedicated team on a monthly fee for products that keep changing; a retainer for operations, upgrades and monitoring after launch",
      },
      {
        heading: "What Changes the Budget",
        file: "what-changes-blockchain-project-budget.webp",
        alt: "Six factors that change a blockchain project budget: amount of custom contract logic, value at risk, chains and languages, user-facing apps, integrations, and compliance requirements",
      },
    ],
  },
  {
    key: "case-study-defi-lending-protocol",
    source: "case-study-defi-lending-protocol-seo/11-page-content.md",
    h1: "DeFi Lending Protocol: Illustrative Case of a Pre-Launch Critical Fix",
    path: "/case-studies/case-study-defi-lending-protocol",
    navLabel: "DeFi Lending Protocol",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "DeFi Lending Protocol: Illustrative Case",
      description:
        "Illustrative scenario: how pre-launch economic stress testing can expose bad-debt risk in a DeFi lending protocol on Arbitrum, and the parameter fix.",
    },
    imageDir: "case-studies",
    og: "og-case-study-defi-lending-protocol.webp",
    hero: {
      file: "case-study-defi-lending-protocol.webp",
      alt: "Illustrative DeFi lending protocol on Arbitrum: economic model, stress tests, audit and staged launch, with liquidation parameters revised before launch to prevent bad debt",
    },
    images: [
      {
        heading: "The Fix: Tiered Liquidation Bonuses",
        file: "defi-lending-tiered-liquidation-bonus.webp",
        alt: "Tiered liquidation bonus by health factor: 5% between 0.9 and 1.0, 8% between 0.8 and 0.9, and 12% below 0.8, so liquidators clear the riskiest positions first",
      },
      {
        heading: "Oracle and circuit breaker",
        file: "defi-lending-oracle-circuit-breaker.webp",
        alt: "Oracle and circuit breaker flow: Chainlink price feed, a staleness check that rejects prices older than one hour, and a 15% hourly deviation check that pauses new borrowing while liquidations continue",
      },
    ],
  },
  {
    key: "case-study-supply-chain-blockchain-pharma",
    source: "case-study-supply-chain-blockchain-pharma-seo/11-page-content.md",
    h1: "Pharmaceutical Supply Chain: DSCSA Traceability on Hyperledger Fabric",
    path: "/case-studies/case-study-supply-chain-blockchain-pharma",
    navLabel: "Pharma DSCSA Traceability",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "DSCSA Blockchain: Illustrative Case Study",
      description:
        "Illustrative scenario: a DSCSA lot-tracing ledger on Hyperledger Fabric shared by a drug distributor, its suppliers and pharmacy chains.",
    },
    imageDir: "case-studies",
    og: "og-case-study-supply-chain-blockchain-pharma.webp",
    hero: {
      file: "case-study-supply-chain-blockchain-pharma.webp",
      alt: "Pharmaceutical supply chain on Hyperledger Fabric: a distributor, suppliers and pharmacy chains share signed lot creation, receipt and dispense records for FDA queries and recall lookups",
    },
    images: [
      {
        heading: "The Regulatory Driver",
        file: "pharma-dscsa-deadline-timeline.webp",
        alt: "DSCSA timeline: law passed November 2013; enhanced drug distribution security requirements effective 27 November 2023; FDA stabilization period to 27 November 2024; exemptions ended 27 May 2025 for manufacturers and repackagers, 27 August 2025 for wholesale distributors and 27 November 2025 for larger dispensers; small dispensers exempt to 27 November 2027",
      },
      {
        heading: "What the Design Includes",
        file: "pharma-dscsa-fabric-network.webp",
        alt: "Hyperledger Fabric network for DSCSA lot tracing: 8 nodes (one distributor, four suppliers and three pharmacy chains) on one shared channel with a Raft ordering service; each member keeps a full copy of lot creation, receipt and dispense events",
      },
    ],
  },
  {
    key: "case-study-manufacturing-supply-chain-blockchain",
    source:
      "case-study-manufacturing-supply-chain-blockchain-seo/11-page-content.md",
    h1: "Automotive Parts Supply Chain: Supplier Traceability on Fabric",
    path: "/case-studies/case-study-manufacturing-supply-chain-blockchain",
    navLabel: "Auto Parts Supply Chain",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "Auto Parts Traceability: Illustrative Case",
      description:
        "Illustrative scenario: a Tier 1 auto parts maker and its suppliers share component lot records on Hyperledger Fabric to answer recall queries fast.",
    },
    imageDir: "case-studies",
    og: "og-case-study-manufacturing-supply-chain-blockchain.webp",
    hero: {
      file: "case-study-manufacturing-supply-chain-blockchain.webp",
      alt: "Automotive parts supply chain on Hyperledger Fabric: suppliers, a Tier 1 manufacturer and automakers share component lot records linked to vehicle VINs, with read-only auditor nodes for the automakers",
    },
    images: [
      {
        heading: "Technical Architecture",
        file: "auto-parts-fabric-network-26-nodes.webp",
        alt: "Hyperledger Fabric network for auto parts traceability: 22 supplier nodes write component lots, the Tier 1 manufacturer node records custody and installation, 3 automaker nodes have read-only auditor access, and a Raft ordering service with 3 ordering nodes serves one shared channel without prices or commercial terms",
      },
    ],
  },
  {
    key: "case-study-supply-chain-transparency-coffee",
    source:
      "case-study-supply-chain-transparency-coffee-seo/11-page-content.md",
    h1: "Specialty Coffee Supply Chain: Single-Origin Traceability on Polygon",
    path: "/case-studies/case-study-supply-chain-transparency-coffee",
    navLabel: "Specialty Coffee Traceability",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "Coffee Traceability: Illustrative Case Study",
      description:
        "Illustrative scenario: a specialty coffee roaster puts farm-to-roast origin records on Polygon PoS, with a QR code on each bag that opens the lot record.",
    },
    imageDir: "case-studies",
    og: "og-case-study-supply-chain-transparency-coffee.webp",
    hero: {
      file: "case-study-supply-chain-transparency-coffee.webp",
      alt: "Specialty coffee origin traceability: farm GPS, elevation, process and harvest date recorded per lot on Polygon PoS and opened by a QR code on each bag",
    },
    images: [
      {
        heading: "What the Design Includes",
        file: "coffee-origin-farm-to-bag-flow.webp",
        alt: "Coffee origin registry flow: origin data from the farm (GPS coordinates, farm name, elevation, process method, harvest date) is registered as one batch token per lot on Polygon PoS, the roaster links the lot to retail bags, and a QR code on each bag opens a web page that reads the on-chain record, with no wallet or app needed",
      },
    ],
  },
  {
    key: "case-study-tokenized-real-estate-fund",
    source: "case-study-tokenized-real-estate-fund-seo/11-page-content.md",
    h1: "Tokenized Real Estate Fund: An Illustrative Small-Investor Raise",
    path: "/case-studies/case-study-tokenized-real-estate-fund",
    navLabel: "Tokenized Real Estate Fund",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "Tokenized Real Estate Fund: Illustrative Case",
      description:
        "Illustrative scenario: a single-property real estate fund tokenized as ERC-1400 security tokens under SEC Rule 506(c), with USDC rent distributions.",
    },
    imageDir: "case-studies",
    og: "og-case-study-tokenized-real-estate-fund.webp",
    hero: {
      file: "case-study-tokenized-real-estate-fund.webp",
      alt: "Tokenized real estate fund for a 12-unit Austin multifamily property: a Delaware LLC whose membership interests are issued as ERC-1400 tokens on Polygon PoS to verified accredited investors, with monthly USDC rent distributions",
    },
    images: [
      {
        heading: "The Structure: One Property, One LLC, 2,000 Tokens",
        file: "re-fund-token-structure.webp",
        alt: "Structure of a tokenized real estate fund in this illustrative scenario: a 12-unit multifamily property appraised at $2.4 million is owned by a Delaware LLC, whose membership interests are split into 2,000 ERC-1400 tokens at $1,000 on Polygon PoS and offered to verified accredited investors; Rule 506(c), KYC and accreditation checks, and a transfer agent form the compliance layer",
      },
      {
        heading: "Monthly rent distributions",
        file: "re-fund-rent-distribution-flow.webp",
        alt: "Monthly rent distribution in a tokenized real estate fund: the property manager deposits net rent, the distribution contract splits it by token balance and pays USDC to every holder wallet in one transaction, instead of a separate payment per investor",
      },
    ],
  },
  {
    key: "case-study-real-estate-tokenization",
    source: "case-study-real-estate-tokenization-seo/11-page-content.md",
    h1: "Real Estate Tokenization: An Illustrative Single-Property Offering",
    path: "/case-studies/case-study-real-estate-tokenization",
    navLabel: "Real Estate Tokenization",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "Real Estate Tokenization: Illustrative Case",
      description:
        "Illustrative scenario: a developer tokenizes a mixed-use property's LLC under SEC Rule 506(c), with verified investors and USDC distributions.",
    },
    imageDir: "case-studies",
    og: "og-case-study-real-estate-tokenization.webp",
    hero: {
      file: "case-study-real-estate-tokenization.webp",
      alt: "Real estate tokenization of a mixed-use property: a Delaware LLC split into membership units sold as tokens to verified accredited investors under Rule 506(c), with quarterly USDC distributions",
    },
    images: [
      {
        heading: "Legal Structure: Delaware LLC and Rule 506(c)",
        file: "re-token-spv-structure.webp",
        alt: "Legal structure of an illustrative $5 million real estate tokenization: a mixed-use property is owned by a Delaware LLC SPV whose equity is split into 5,000 membership units at $1,000 each, held as tokens by verified accredited investors; Rule 506(c) allows public advertising, requires every buyer to be accredited and verified, and requires a Form D within 15 days of the first sale",
      },
    ],
  },
  {
    key: "case-study-smart-contract-escrow-real-estate",
    source:
      "case-study-smart-contract-escrow-real-estate-seo/11-page-content.md",
    h1: "Smart Contract Escrow for Commercial Real Estate Closings",
    path: "/case-studies/case-study-smart-contract-escrow-real-estate",
    navLabel: "Smart Contract Escrow",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "Smart Contract Escrow: Illustrative Case",
      description:
        "Illustrative scenario: smart contract escrow for commercial real estate that releases USDC once title, lender, inspector and appraiser confirm.",
    },
    imageDir: "case-studies",
    og: "og-case-study-smart-contract-escrow-real-estate.webp",
    hero: {
      file: "case-study-smart-contract-escrow-real-estate.webp",
      alt: "Smart contract escrow for commercial real estate: buyer USDC held until title, financing, inspection and appraisal are confirmed by authorized wallets and a 24-hour dispute window passes",
    },
    images: [
      {
        heading: "The Problem: Sequential, Manually Coordinated Closings",
        file: "cre-escrow-sequential-vs-parallel.webp",
        alt: "Commercial real estate closing steps run one after another in a traditional closing: title search 7 to 14 days, financing 5 to 10 days, inspection 3 to 7 days, appraisal 5 to 10 days and documentary review 3 to 5 days, 21 to 45 days in total; with smart contract escrow the title company, lender, inspector and appraiser confirm in parallel and funds release after a 24-hour dispute window",
      },
      {
        heading: "The Solution: Five Conditions, Five Authorized Wallets",
        file: "cre-escrow-five-conditions.webp",
        alt: "Smart contract escrow with five release conditions: the buyer deposits USDC at signing; the title company, lender, inspector and appraiser each confirm one condition from their own authorized wallet; after a 24-hour dispute window with no dispute, the contract releases the funds to the seller",
      },
      {
        heading: "The 24-hour dispute window and arbitration",
        file: "cre-escrow-dispute-window.webp",
        alt: "Dispute window in smart contract escrow: after the last condition is confirmed a 24-hour window opens; with no dispute the funds release to the seller; if either party raises a dispute the funds stay locked until the neutral arbitrator named in the purchase contract submits a decision from an authorized wallet, and the contract carries it out",
      },
    ],
  },
  {
    key: "case-study-nft-loyalty-program-retail",
    source: "case-study-nft-loyalty-program-retail-seo/11-page-content.md",
    h1: "NFT Loyalty Program for a Multi-Location Restaurant Group",
    path: "/case-studies/case-study-nft-loyalty-program-retail",
    navLabel: "NFT Loyalty Program",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "NFT Loyalty Program: Illustrative Case Study",
      description:
        "Illustrative scenario: a multi-location restaurant group swaps a points platform for giftable ERC-1155 loyalty tiers on Polygon with social login.",
    },
    imageDir: "case-studies",
    og: "og-case-study-nft-loyalty-program-retail.webp",
    hero: {
      file: "case-study-nft-loyalty-program-retail.webp",
      alt: "NFT loyalty program for a multi-location restaurant group: Bronze, Silver and Gold ERC-1155 tokens on Polygon claimed with a Google or Apple login and applied as discounts at the till",
    },
    images: [
      {
        heading: "The token tiers",
        file: "nft-loyalty-tier-ladder.webp",
        alt: "Three ERC-1155 loyalty tiers on Polygon: Bronze Guest after the first visit, Silver Regular after 10 visits with a 10% discount, and Gold VIP after 50 visits with a 20% discount and monthly event access, capped at 500 tokens; Silver and Gold can be given to friends",
      },
      {
        heading: "Onboarding without a seed phrase",
        file: "nft-loyalty-social-login-flow.webp",
        alt: "Customer onboarding flow: sign in with Google or Apple, Magic creates a non-custodial wallet in the background, the customer sees Your loyalty token, the POS counts visits and the till applies the tier discount, with no seed phrase or app install",
      },
    ],
  },
  {
    key: "case-study-nft-ticketing-music-festival",
    source: "case-study-nft-ticketing-music-festival-seo/11-page-content.md",
    h1: "NFT Ticketing for a Music Festival: Resale Royalties and Anti-Fraud",
    path: "/case-studies/case-study-nft-ticketing-music-festival",
    navLabel: "NFT Ticketing for a Music Festival",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "NFT Ticketing: Illustrative Case Study",
      description:
        "Illustrative scenario: a mid-size music festival moves to ERC-1155 NFT tickets on Polygon with a capped resale contract, royalties and gate checks.",
    },
    imageDir: "case-studies",
    og: "og-case-study-nft-ticketing-music-festival.webp",
    hero: {
      file: "case-study-nft-ticketing-music-festival.webp",
      alt: "NFT ticketing for a mid-size music festival: ERC-1155 tickets on Polygon with a 2.5× resale cap and a 20% royalty to the festival enforced by its own resale contract, checked on-chain at the gate",
    },
    images: [
      {
        heading: "How the resale cap and royalty work",
        file: "festival-tickets-resale-cap-royalty.webp",
        alt: "Resale flow for NFT festival tickets: a fan lists a ticket, the festival's resale contract rejects any price above 2.5 times face value, and on a valid sale sends 20% to the festival and 80% to the seller before moving the ticket to the buyer",
      },
    ],
  },
  {
    key: "case-study-luxury-goods-authentication-blockchain",
    source:
      "case-study-luxury-goods-authentication-blockchain-seo/11-page-content.md",
    h1: "Luxury Goods Authentication: Illustrative NFC and NFT Passport Build",
    path: "/case-studies/case-study-luxury-goods-authentication-blockchain",
    navLabel: "Luxury Goods Authentication",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "Luxury Authentication: Illustrative Case",
      description:
        "Illustrative scenario: how a leather goods brand could add NFC chips and Ethereum NFT passports to fight counterfeits and tie warranty signup to each scan.",
    },
    imageDir: "case-studies",
    og: "og-case-study-luxury-goods-authentication-blockchain.webp",
    hero: {
      file: "case-study-luxury-goods-authentication-blockchain.webp",
      alt: "Illustrative luxury goods authentication for a leather goods brand: NFC chips linked to ERC-721 passports on Ethereum, with tap-to-verify and warranty registration",
    },
    images: [
      {
        heading: "The customer scan",
        file: "luxury-passport-scan-flow.webp",
        alt: "Luxury goods authentication scan: the buyer taps the product's NFC chip with a phone, a verification page looks up the matching ERC-721 passport on Ethereum, a genuine product shows its passport and offers warranty registration, and an unrecognized product is reported to the brand's team",
      },
    ],
  },
  {
    key: "case-study-blockchain-government-procurement",
    source:
      "case-study-blockchain-government-procurement-seo/11-page-content.md",
    h1: "Government Procurement on Blockchain: Tamper-Evident Bid Records",
    path: "/case-studies/case-study-blockchain-government-procurement",
    navLabel: "Government Procurement",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "Procurement Blockchain: Illustrative Case",
      description:
        "Illustrative scenario: how a state procurement office could use Hyperledger Fabric to make bid records tamper-evident and auditable by oversight bodies.",
    },
    imageDir: "case-studies",
    og: "og-case-study-blockchain-government-procurement.webp",
    hero: {
      file: "case-study-blockchain-government-procurement.webp",
      alt: "State procurement blockchain on Hyperledger Fabric: bid hashes and timestamps recorded at submission and shared with the state and federal auditors, the inspector general and an independent watchdog",
    },
    images: [
      {
        heading: "The Network Design",
        file: "procurement-fabric-oversight-network.webp",
        alt: "Hyperledger Fabric procurement network with five nodes: the state procurement office submits bid records, while the state auditor, federal auditor and inspector general hold read-only copies and an independent anti-corruption watchdog holds an oversight copy of the same ledger",
      },
      {
        heading: "How a Sealed Bid Is Recorded",
        file: "procurement-sealed-bid-hash-lifecycle.webp",
        alt: "Sealed bid lifecycle: the vendor submits a bid through the portal, the portal computes a SHA-256 hash, the hash and submission time are written to the ledger, the documents stay encrypted off-chain, and at opening the bid is hashed again and matched against the ledger",
      },
    ],
  },
  {
    key: "case-study-clinical-trial-blockchain",
    source: "case-study-clinical-trial-blockchain-seo/11-page-content.md",
    h1: "Clinical Trial Data on Blockchain: A Part 11 Audit Trail",
    path: "/case-studies/case-study-clinical-trial-blockchain",
    navLabel: "Clinical Trial Data Integrity",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "Clinical Trial Ledger: Illustrative Case",
      description:
        "Illustrative scenario: a CRO replacing an audit log its admin could edit with a Fabric ledger shared with the trial sponsor and an independent auditor.",
    },
    imageDir: "case-studies",
    og: "og-case-study-clinical-trial-blockchain.webp",
    hero: {
      file: "case-study-clinical-trial-blockchain.webp",
      alt: "Clinical trial audit trail on Hyperledger Fabric shared by a CRO, the trial sponsor and an independent auditor, so no single administrator can alter audit history",
    },
    images: [
      {
        heading: "What 21 CFR Part 11 Requires of an Audit Trail",
        file: "clinical-part11-requirements-map.webp",
        alt: "21 CFR Part 11 controls mapped to the system: section 11.10(e) secure time-stamped audit trail written by the system to a shared ledger, changes that do not obscure earlier entries, 11.10(a) validation, 11.10(d) and (g) access and authority checks, 11.50 signature name, time and meaning, and 11.70 signatures linked to the record version",
      },
      {
        heading: "Why the Database Audit Log Failed",
        file: "clinical-part11-admin-vs-ledger.webp",
        alt: "Before and after: in the old database the administrator account could edit or delete audit log rows, which FDA cited; in the new design the CRO, the sponsor and an independent auditor each hold a hash-chained copy of the audit history, so an edit at one node no longer matches the other two",
      },
      {
        heading: "The Solution: A Three-Party Audit Ledger",
        file: "clinical-part11-audit-event-flow.webp",
        alt: "Audit event flow: a user enters, changes or queries data in the clinical database; the system creates an audit event with record ID, user, action, timestamp, reason and a SHA-256 hash of the record version; the CRO, sponsor and independent auditor all endorse it; it is added to each ledger copy, while patient data stays off the ledger",
      },
    ],
  },
  {
    key: "case-study-carbon-credit-tokenization",
    source: "case-study-carbon-credit-tokenization-seo/11-page-content.md",
    h1: "Carbon Credit Tokenization: A Credit Registry on Polygon",
    path: "/case-studies/case-study-carbon-credit-tokenization",
    navLabel: "Carbon Credit Tokenization",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "Carbon Credit Tokenization: Illustrative Case",
      description:
        "Illustrative scenario: a carbon registry issuing ERC-1155 credit tokens on Polygon with on-chain retirement to prevent double selling and retirement.",
    },
    imageDir: "case-studies",
    og: "og-case-study-carbon-credit-tokenization.webp",
    hero: {
      file: "case-study-carbon-credit-tokenization.webp",
      alt: "Carbon credit registry on Polygon issuing ERC-1155 tokens, one token ID per project vintage, with transfers between verified holders and on-chain retirement that burns the tokens",
    },
    images: [
      {
        heading: "Where Tokenization Stands With the Major Standards",
        file: "carbon-registry-standards-timeline.webp",
        alt: "Timeline of standards positions on carbon credit tokens: November 2021 Verra says unauthorized tokens are not recognized as its credits; May 2022 Verra bans tokens created from retired credits; August to November 2022 Verra consults on immobilizing live credits to back tokens; September 2022 Gold Standard consults on conditions for written consent; 2023 to 2024 ICVCM Core Carbon Principles require registry tracking and no double counting",
      },
      {
        heading: "The Design: ERC-1155 Credits With On-Chain Retirement",
        file: "carbon-registry-token-lifecycle.webp",
        alt: "Carbon credit token lifecycle on Polygon: the registry verifies a project and mints ERC-1155 tokens, one token ID per project vintage and one token per tonne of CO2e with the verification report hash in metadata; only verified holders can transfer them; retirement burns the tokens and records beneficiary, purpose and date",
      },
    ],
  },
  {
    key: "case-study-blockchain-settlement-financial-services",
    source:
      "case-study-blockchain-settlement-financial-services-seo/11-page-content.md",
    h1: "Blockchain Settlement for Financial Services: Illustrative Case",
    path: "/case-studies/case-study-blockchain-settlement-financial-services",
    navLabel: "Blockchain Settlement (Financial Services)",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "Blockchain Settlement: Illustrative Case",
      description:
        "Illustrative scenario: a US financial services firm settling overseas vendor payments in USDC, with records on a private Hyperledger Fabric network.",
    },
    imageDir: "case-studies",
    og: "og-case-study-blockchain-settlement-financial-services.webp",
    hero: {
      file: "case-study-blockchain-settlement-financial-services.webp",
      alt: "Blockchain settlement network for a US financial services company: Hyperledger Fabric for payment instructions and records, and USDC on Polygon for settlement to receiving banks",
    },
    images: [
      {
        heading: "Network design",
        file: "settlement-fabric-network-usdc.webp",
        alt: "Settlement network design: the client submits payment instructions to a private Hyperledger Fabric network shared with 6 anchor receiving banks, 3 correspondent banks and a read-only auditor node; a trusted oracle links Fabric to USDC transfers on Polygon, which pay the receiving banks",
      },
      {
        heading: "Payment flow",
        file: "settlement-payment-flow-4-minutes.webp",
        alt: "Payment flow: the accounts payable system creates an instruction, an integration layer submits it to Fabric, chaincode validates vendor, limits and screening, USDC moves on Polygon, the oracle confirms and Fabric records settlement, and a webhook lets the ERP reconcile automatically",
      },
    ],
  },
  {
    key: "case-study-stablecoin-payroll-protocol",
    source: "case-study-stablecoin-payroll-protocol-seo/11-page-content.md",
    h1: "USDC Contractor Payroll: Paying Contractors in One Transaction",
    path: "/case-studies/case-study-stablecoin-payroll-protocol",
    navLabel: "Stablecoin Payroll (USDC)",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "Stablecoin Payroll: Illustrative Case Study",
      description:
        "Illustrative scenario: USDC contractor payroll on Polygon PoS, with email-login wallet onboarding and one batch transaction per pay run.",
    },
    imageDir: "case-studies",
    og: "og-case-study-stablecoin-payroll-protocol.webp",
    hero: {
      file: "case-study-stablecoin-payroll-protocol.webp",
      alt: "USDC contractor payroll on Polygon PoS for a US SaaS company: Magic Link wallet onboarding and one batch payment transaction that pays every approved contractor invoice",
    },
    images: [
      {
        heading: "Contractor onboarding with Magic Link",
        file: "payroll-magic-link-onboarding.webp",
        alt: "Contractor onboarding with Magic Link: an email invitation, email login that creates a USDC wallet without a seed phrase, confirmation of payment details, then the first USDC pay run",
      },
      {
        heading: "The payroll contract: one transaction for every payment",
        file: "payroll-batchpay-one-transaction.webp",
        alt: "Batch payroll on Polygon PoS: finance approves the contractor invoices, the treasury wallet funds the payroll contract, and a single batchPay() call sends each contractor the exact USDC invoice amount in one transaction for one gas fee",
      },
    ],
  },
  {
    key: "case-study-cross-border-payment-blockchain",
    source: "case-study-cross-border-payment-blockchain-seo/11-page-content.md",
    h1: "US–Philippines Payment Rail: Paying Contractors in USDC",
    path: "/case-studies/case-study-cross-border-payment-blockchain",
    navLabel: "US–Philippines Payment Rail",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "USDC Payment Rail: Illustrative Case Study",
      description:
        "Illustrative scenario: a US staffing company paying Philippine contractors in USDC on Polygon, with peso cash-out through a licensed local exchange.",
    },
    imageDir: "case-studies",
    og: "og-case-study-cross-border-payment-blockchain.webp",
    hero: {
      file: "case-study-cross-border-payment-blockchain.webp",
      alt: "US–Philippines payment rail for a US staffing company: USDC on Polygon sent to contractors, who cash out to pesos at a licensed local exchange instead of waiting for an international wire",
    },
    images: [
      {
        heading: "How the Rail Works",
        file: "ph-rail-payment-route-before-after.webp",
        alt: "Payment route before and after in this illustrative scenario: by wire, the US company's bank sends through a correspondent bank to the contractor's Philippine bank over several business days; by USDC, the company sends USDC on Polygon to the contractor's local exchange account, which converts it to pesos within minutes",
      },
    ],
  },
  {
    key: "case-study-defi-protocol-launch-arbitrum",
    source: "case-study-defi-protocol-launch-arbitrum-seo/11-page-content.md",
    h1: "DeFi Protocol Launch on Arbitrum: An Illustrative Yield Vault Build",
    path: "/case-studies/case-study-defi-protocol-launch-arbitrum",
    navLabel: "DeFi Protocol Launch on Arbitrum",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "DeFi Vault on Arbitrum: Illustrative Case",
      description:
        "Illustrative scenario: how we would build and launch an audited ERC-4626 yield vault on Arbitrum with Aave, Compound and Morpho strategies.",
    },
    imageDir: "case-studies",
    og: "og-case-study-defi-protocol-launch-arbitrum.webp",
    hero: {
      file: "case-study-defi-protocol-launch-arbitrum.webp",
      alt: "ERC-4626 yield vault on Arbitrum with Aave, Compound and Morpho strategies, timelocked upgrades and a 3-of-5 multisig (illustrative scenario)",
    },
    images: [
      {
        heading: "The Architecture",
        file: "arb-vault-erc4626-architecture.webp",
        alt: "Architecture of an ERC-4626 yield vault on Arbitrum: depositors and yield aggregators use the standard vault interface, which allocates to pluggable Aave, Compound and Morpho strategies; Chainlink Automation keepers trigger harvests, and upgrades pass through a 3-of-5 Safe multisig and a 48-hour timelock",
      },
      {
        heading: "Morpho strategy circuit breaker",
        file: "arb-vault-morpho-circuit-breaker.webp",
        alt: "Morpho strategy circuit breaker: Aave and Compound markets can pause themselves, Morpho Blue markets cannot, so the strategy checks the Morpho market oracle on its own and, if the check fails, stops new allocation to Morpho while Aave and Compound keep earning",
      },
    ],
  },
  {
    key: "case-study-defi-yield-aggregator",
    source: "case-study-defi-yield-aggregator-seo/11-page-content.md",
    h1: "DeFi Yield Aggregator: Illustrative Case of a Pre-Launch Harvest Bug",
    path: "/case-studies/case-study-defi-yield-aggregator",
    navLabel: "DeFi Yield Aggregator",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "DeFi Yield Aggregator: Illustrative Case",
      description:
        "Illustrative scenario: how a pre-launch audit can catch a harvest race condition in a USDC yield aggregator on Arbitrum, and how to fix it.",
    },
    imageDir: "case-studies",
    og: "og-case-study-defi-yield-aggregator.webp",
    hero: {
      file: "case-study-defi-yield-aggregator.webp",
      alt: "Illustrative USDC yield aggregator on Arbitrum with Aave, Compound, Curve and Convex strategies; a critical harvest race condition found by audit and fixed before launch",
    },
    images: [
      {
        heading: "How the Aggregator Works",
        file: "yield-agg-vault-strategies-keepers.webp",
        alt: "Yield aggregator architecture on Arbitrum: a USDC vault issues shares to depositors and allocates to four strategy contracts (Aave USDC, Compound USDC, Curve 2pool (USDC/USDT), Convex FRAX); a keeper network harvests every four hours, sells rewards for USDC and reinvests",
      },
      {
        heading: "The Critical Audit Finding",
        file: "yield-agg-harvest-double-count.webp",
        alt: "The critical audit finding: the harvest function claimed rewards from Curve and Convex, sold them for USDC and only then recorded the reinvestment; because harvest could be re-entered during the swap before step 3, one reward event was added to the share price several times and a well-timed attacker could withdraw more than their share",
      },
      {
        heading: "The Fix",
        file: "yield-agg-harvest-fix.webp",
        alt: "The fix for the harvest race condition: a re-entrancy guard so harvest cannot be re-entered before it records its result, and a minimum interval of one block between harvests, so each reward event is counted once; implemented in four hours and re-audited before launch",
      },
    ],
  },
  {
    key: "case-study-token-launch-dao-governance",
    source: "case-study-token-launch-dao-governance-seo/11-page-content.md",
    h1: "Protocol Token Launch: Airdrop, Holder Distribution and DAO Governance",
    path: "/case-studies/case-study-token-launch-dao-governance",
    navLabel: "Token Launch and DAO Governance",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "Token Launch and DAO: Illustrative Case Study",
      description:
        "Illustrative scenario: a fixed-supply governance token, vesting, a usage-weighted airdrop and an OpenZeppelin Governor DAO for a DeFi protocol.",
    },
    imageDir: "case-studies",
    og: "og-case-study-token-launch-dao-governance.webp",
    hero: {
      file: "case-study-token-launch-dao-governance.webp",
      alt: "Governance token launch for a DeFi protocol: fixed supply, team and investor vesting, a usage-weighted airdrop and an OpenZeppelin Governor DAO with a timelock",
    },
    images: [
      {
        heading: "The Tokenomics Design",
        file: "token-dao-supply-allocation.webp",
        alt: "Fixed supply of 100 million governance tokens: community 40% (airdrop 24 million, liquidity mining 8 million over 24 months, grants 8 million), treasury 25%, team 15% with 4-year vesting and a 12-month cliff, investors 15% with 3-year vesting and a 6-month cliff, ecosystem incentives 5%",
      },
      {
        heading: "The Sell-Pressure Stress Test",
        file: "token-dao-unlock-stress-test.webp",
        alt: "Sell-pressure stress test: at a 60% token price decline, early investor selling could outrun daily buy demand once investor tokens unlocked; mitigations are an extra 6-month lock-up on 50% of the investor allocation and a buy-back fund of 2% of treasury USDC that activates below 0.6 times the 30-day VWAP",
      },
      {
        heading: "Governance Contracts",
        file: "token-dao-governance-flow.webp",
        alt: "On-chain governance flow: a holder with 0.1% of supply (100,000 tokens) makes a proposal, voting runs for three days with a 4% quorum (4 million tokens), and a passed proposal waits 48 hours in a TimelockController before execution; built on OpenZeppelin Governor and ERC20Votes",
      },
    ],
  },
  {
    key: "case-study-gamefi-tokenomics-bear-market",
    source: "case-study-gamefi-tokenomics-bear-market-seo/11-page-content.md",
    h1: "GameFi Tokenomics: Illustrative Game Token Design for a Bear Market",
    path: "/case-studies/case-study-gamefi-tokenomics-bear-market",
    navLabel: "GameFi Tokenomics",
    kicker: "Case Study",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
    ],
    meta: {
      title: "GameFi Tokenomics: Illustrative Case Study",
      description:
        "Illustrative scenario: a dual-token model with compulsory sinks and activity-gated emission, built to keep a mobile RPG's game token out of a death spiral.",
    },
    imageDir: "case-studies",
    og: "og-case-study-gamefi-tokenomics-bear-market.webp",
    hero: {
      file: "case-study-gamefi-tokenomics-bear-market.webp",
      alt: "Illustrative GameFi tokenomics for a mobile RPG: GUILD governance token and LOOT utility token with compulsory sinks and activity-gated emission",
    },
    images: [
      {
        heading: "What a death spiral looks like",
        file: "gamefi-loot-death-spiral-vs-sinks.webp",
        alt: "Death spiral compared with this design: in a typical play-to-earn economy, a falling price cuts earnings, players leave, token demand falls and the price falls further; with activity-gated emission and compulsory sinks, players who leave stop earning and stop paying sinks, so selling and buying fall together",
      },
      {
        heading: "The Tokenomics Design",
        file: "gamefi-loot-dual-token-sinks.webp",
        alt: "Dual-token GameFi model: GUILD is the governance token with a 100 million hard cap, earned through tournament achievements with no inflationary emission; LOOT is the utility token earned through daily play with activity-gated emission and spent on compulsory sinks of 30 LOOT for tournament entry, 15 LOOT for equipment repair and 25 LOOT for crafting",
      },
    ],
  },
  {
    key: "blockchain-engineering",
    source: "blockchain-engineering-seo/11-page-content.md",
    h1: "Blockchain Engineering Services: From Architecture to Production",
    path: "/services/blockchain-engineering",
    navLabel: "Blockchain Engineering",
    kicker: "Blockchain Engineering",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Engineering Services, End to End",
      description:
        "Blockchain engineering services from architecture to operations: smart contracts, custom chains, apps, enterprise networks and integrations.",
    },
    imageDir: "blockchain-engineering",
    og: "og-blockchain-engineering.webp",
    hero: {
      file: "blockchain-engineering-six-tracks-hub.webp",
      alt: "Blockchain engineering as one accountable discipline with six tracks: blockchain development, custom blockchain appchains, blockchain mobile apps, smart contracts, enterprise blockchain networks and blockchain integration, all sharing one architecture, security and operations layer",
    },
    images: [
      {
        heading: "Engineering, development and core protocol work",
        file: "blockchain-engineering-vs-development-vs-core.webp",
        alt: "Blockchain engineering, blockchain development and core protocol engineering compared: engineering covers the whole system and its lifecycle, development builds the product of contracts plus app, and core protocol work builds node clients and consensus",
      },
      {
        heading: "Find the Right Service",
        file: "blockchain-engineering-service-routing-map.webp",
        alt: "Which blockchain engineering service to choose: build a product end to end, blockchain development; run your own chain, custom Cosmos SDK appchain; mobile wallets and assets, blockchain app development; on-chain logic, smart contract development; shared records across companies, enterprise blockchain; outside data and systems, blockchain integration",
      },
      {
        heading: "The Layers of a Blockchain System",
        file: "blockchain-system-layers-stack.webp",
        alt: "The six layers of a blockchain system, from top to bottom: apps and wallets; integrations and oracles; off-chain services and indexing; smart contracts; network and consensus; with keys, security and operations running across every layer",
      },
      {
        heading: "Choosing Where to Build",
        file: "blockchain-platform-types-comparison.webp",
        alt: "Four places to build a blockchain product: an Ethereum layer 2 for most consumer, payments and DeFi products; a public layer 1 such as Ethereum or Solana for high-value settlement or high-frequency apps; your own Cosmos SDK appchain when you need your own fees and validators; a permissioned ledger such as Hyperledger Fabric or Besu for known organizations sharing a record",
      },
      {
        heading: "The Blockchain Engineering Lifecycle",
        file: "blockchain-engineering-strata-lifecycle.webp",
        alt: "The six-phase blockchain engineering lifecycle: scope in 1–3 weeks; threat model and architecture in 2–8 weeks; optional risk proof in 3–6 weeks; assemble and test in 2–6 months; third-party audit and launch in 3–10 weeks; always-on operations, ongoing",
      },
      {
        heading: "Security Engineering Across the Stack",
        file: "blockchain-engineering-security-losses-by-layer.webp",
        alt: "Crypto losses in the first half of 2026 by cause according to CertiK: wallet compromise $444.5 million, phishing $366.3 million and code vulnerabilities $151.6 million across 204 incidents; controls by layer cover contracts, keys, integrations, apps and people, and operations",
      },
      {
        heading: "Operating a Blockchain System After Launch",
        file: "blockchain-network-and-tooling-changes-2025-2026.webp",
        alt: "Changes a live blockchain system had to absorb in 2025 and 2026: Ethereum Pectra upgrade in May 2025, OpenZeppelin Defender sign-ups closed in June 2025, Holesky testnet shutdown announced in September 2025, Fusaka upgrade in December 2025, Defender shutdown planned for July 2026, and Glamsterdam on Sepolia from October 2026 with no mainnet date set",
      },
      {
        heading: "Three Blockchain Engineering Failure Modes",
        file: "blockchain-engineering-failure-modes.webp",
        alt: "Three blockchain engineering failure modes: engineering the contract but not the system, choosing the network before the problem, and treating launch as the finish line, each with what happens and how to prevent it",
      },
    ],
  },
  {
    key: "web3-digital-assets",
    source: "web3-digital-assets-seo/11-page-content.md",
    h1: "Web3 Digital Asset Development: Tokens, Wallets, NFTs and Tokenization",
    path: "/services/web3-digital-assets",
    navLabel: "Web3 & Digital Assets",
    kicker: "Web3 & Digital Assets",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Web3 & Digital Asset Development Services",
      description:
        "Web3 and digital asset development: tokens, stablecoin payments, NFTs, wallets, exchanges and tokenized assets, with costs, custody and US rules.",
    },
    imageDir: "web3-digital-assets",
    og: "og-web3-digital-assets.webp",
    hero: {
      file: "web3-digital-assets-hub-map.webp",
      alt: "Web3 and digital asset development hub: tokens, stablecoin payments, NFTs, tokenized real-world assets, wallets and custody, exchanges, dApps and DeFi all connect to one digital asset product built around keys, compliance and security",
    },
    images: [
      {
        heading: "Find the Right Web3 or Digital Asset Service",
        file: "web3-digital-assets-which-service.webp",
        alt: "Which Web3 and digital asset service you need: launch a token, issue NFTs, let users hold assets, build a dApp, build a full Web3 product, run an exchange, tokenize real-world assets, or build a DeFi protocol, each with the page to read next and a typical starting range",
      },
      {
        heading: "The Digital Asset Market in December 2026",
        file: "digital-asset-market-december-2026.webp",
        alt: "Digital asset market in December 2026: about $279.5 billion of dollar stablecoins on 4 December 2026, led by USDT at about $172 billion and USDC at about $69 billion; tokenized real-world assets of $41.4 billion distributed and $467.2 billion represented on 5 December 2026, with tokenized Treasury funds about $14.3 billion; NFT market value about $2.5 billion in December 2025, 72% below its January 2025 peak of $9.2 billion, and below $1.5 billion by February 2026",
      },
      {
        heading: "Six Layers of Every Digital Asset Product",
        file: "digital-asset-reference-architecture.webp",
        alt: "Six layers of a digital asset product: asset contracts, keys and custody, compliance, application, data and reporting, and markets and liquidity, with typical choices for each",
      },
      {
        heading: "Custody Decides Most of the Risk and Regulation",
        file: "digital-asset-custody-models.webp",
        alt: "Four custody models for digital assets: non-custodial wallet, smart account, custodial with MPC or HSM, and qualified third-party custodian, with who holds the keys, the main risk and the US licensing signal for each",
      },
      {
        heading: "Security: Where Digital Asset Losses Come From",
        file: "digital-asset-losses-by-cause-2026.webp",
        alt: "Digital asset losses in the first half of 2026 by cause: wallet compromise $444.5 million, phishing $366.3 million and code vulnerabilities $151.6 million; exchanges as targets: Bybit about 44% of $3.4 billion stolen in 2025 and Bitget about $387.5 million in the third quarter of 2026, which Bitget said began with a flaw in a third-party security product",
      },
      {
        heading: "US and EU Rules for Digital Assets",
        file: "digital-asset-rules-us-eu-timeline.webp",
        alt: "US and EU digital asset rules by date: MiCA stablecoin rules from June 2024 and in full from December 2024; GENIUS Act signed July 2025; SEC and CFTC five-category taxonomy March 2026; MiCA transitional period ended July 2026; SEC Regulation Crypto Assets proposed August 2026; CLARITY Act failed a Senate vote September 2026; GENIUS Act effective January 2027",
      },
      {
        heading: "How a Digital Asset Project Runs",
        file: "web3-digital-asset-project-phases.webp",
        alt: "Six phases of a digital asset project: discovery and feasibility in 1 to 3 weeks; architecture and threat modeling in 2 to 8 weeks; an optional proof of concept in 3 to 6 weeks; build and test in 2 to 6 months; independent audit and guarded launch in 3 to 10 weeks; then ongoing operations",
      },
    ],
  },
  {
    key: "blockchain-advisory-security",
    source: "blockchain-advisory-security-seo/11-page-content.md",
    h1: "Blockchain Advisory and Security: Strategy, Audits, Keys and Response",
    path: "/services/blockchain-advisory-security",
    navLabel: "Advisory & Security",
    kicker: "Advisory & Security",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Advisory and Security Services",
      description:
        "Blockchain advisory and security services: feasibility, architecture review, audit readiness, key management and incident response, with costs.",
    },
    imageDir: "blockchain-advisory-security",
    og: "og-blockchain-advisory-security.webp",
    hero: {
      file: "blockchain-advisory-security-service-map.webp",
      alt: "Blockchain advisory and security services in six areas: strategy and feasibility, architecture and threat model review, testing and audit readiness, key management and operational security, monitoring and incident response, and compliance readiness, each with the page that covers it",
    },
    images: [
      {
        heading: "Find the Right Service in This Group",
        file: "blockchain-advisory-security-by-stage.webp",
        alt: "Advisory and security services by stage: deciding with blockchain consulting, solutions and platform comparisons; designing with an architecture review; building with invariant and fuzz testing; preparing to launch with the audit process; running live with monitoring and incident response; and growing the team by hiring blockchain developers",
      },
      {
        heading: "Where Blockchain Projects Lose Money in 2026",
        file: "blockchain-losses-2026-keys-vs-code.webp",
        alt: "Crypto losses in 2026: in the first half wallet compromise cost $444.5 million in 33 incidents and phishing $366.3 million in 63, against $151.6 million from code vulnerabilities across 204 incidents; $1.28 billion was lost across 255 incidents in the third quarter, led by about $387.5 million from Bitget; about $6.3 billion left Binance hot wallets on 29 October; October losses were $3.72 billion after frozen and returned funds",
      },
      {
        heading: "Smart Contract Security and Audit Readiness",
        file: "audit-readiness-build-team-vs-independent-auditor.webp",
        alt: "Who does what around a smart contract audit: the build team tests, documents, freezes the code, fixes findings and verifies the deployment; the independent auditor scopes, models threats, reviews the code and verifies fixes; a bug bounty covers live code after launch",
      },
      {
        heading: "Key Management, Custody and Operational Security",
        file: "blockchain-key-management-control-layers.webp",
        alt: "Layers of key control for a blockchain system: multisig with hardware signers, a timelock on upgrades and sensitive changes, emergency roles limited to pausing, independent transaction checks before signing, and reviews of device, vendor and engineer access",
      },
      {
        heading: "Monitoring, Incident Response and Recovery",
        file: "blockchain-incident-response-runbook.webp",
        alt: "Blockchain incident response in six steps: detect with on-chain alerts, verify the alert, contain by pausing and moving unaffected funds, communicate with SEAL 911, exchanges, issuers and users, recover contracts and keys, and review what failed",
      },
      {
        heading: "Compliance Readiness",
        file: "blockchain-security-compliance-dates.webp",
        alt: "Security-related rules by date: NYDFS Part 500 amendments effective November 2023, EU DORA applying from January 2025, the MiCA transitional period ending July 2026, and the GENIUS Act taking effect in January 2027, alongside FinCEN custody rules and SOC 2 and CCSS evidence",
      },
      {
        heading: "Ten Security Checks From First Idea to Live System",
        file: "blockchain-security-ten-checks.webp",
        alt: "Ten blockchain security checks in order: decide what must be on-chain, write the threat model and design admin control while designing; test against invariants, freeze and document, and get an independent audit while building; verify the deployment at launch; then secure the signers, monitor and rehearse, and reward reports and review every change while live",
      },
    ],
  },
  {
    key: "blog-what-is-blockchain-development",
    source: "blog-what-is-blockchain-development-seo/11-page-content.md",
    h1: "What Is Blockchain Development? A Complete Guide for Businesses",
    path: "/blogs/what-is-blockchain-development",
    navLabel: "What Is Blockchain Development",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "What Is Blockchain Development? Complete Guide",
      description:
        "Blockchain development explained: how it works, the main types, the tech stack, the six-phase process, team roles, costs and how to pick a partner.",
    },
    imageDir: "blogs/what-is-blockchain-development",
    og: "og-what-is-blockchain-development.webp",
    hero: {
      file: "what-is-blockchain-development-hero.webp",
      alt: "What is blockchain development: designing, building, testing, launching and running software on a blockchain, shown as an app and wallet sending a signed transaction to a network where a smart contract runs, with an oracle bringing outside data in and an indexer feeding results back to the app",
    },
    images: [
      {
        heading: "How Blockchain Development Works",
        file: "how-blockchain-development-works.webp",
        alt: "How a blockchain application works, step by step, using an escrow payment: 1 the user acts in an app, 2 a wallet signs the transaction, 3 network nodes order it into a block, 4 the smart contract checks the rules and updates records, 5 an oracle supplies outside facts such as a delivery scan, 6 an indexer stores events so the app can show the result",
      },
      {
        heading: "Types of Blockchain Development",
        file: "types-of-blockchain-development.webp",
        alt: "Six types of blockchain development: smart contract development for on-chain rules, application development for web and mobile apps and wallets, custom chain development for appchains with their own validators, enterprise development for permissioned ledgers linked to ERP, integration development for oracles and system connectors, and digital asset development for tokens, NFTs, stablecoin payments and tokenization",
      },
      {
        heading: "The Blockchain Development Stack",
        file: "blockchain-development-stack.webp",
        alt: "The blockchain development stack in eight layers: applications, oracles and integrations, data and indexing, keys and wallets, build and test tools, smart contracts, network and nodes, and operations running alongside all of them, with common tools for each layer",
      },
      {
        heading: "The Blockchain Development Process",
        file: "blockchain-development-process-six-phases.webp",
        alt: "The blockchain development process in six phases: discovery and feasibility in 1 to 3 weeks, architecture and threat model in 2 to 8 weeks, an optional proof of concept in 3 to 6 weeks, build and test in 2 to 6 months, audit and launch in 3 to 10 weeks, then ongoing operation and upgrades, with a written gate at the end of each phase",
      },
      {
        heading: "How Much Blockchain Development Costs",
        file: "blockchain-development-cost-and-timeline-2026.webp",
        alt: "Typical blockchain development costs and timelines in December 2026: architecture and scoping sprint $8,000 to $20,000 in 2 to 3 weeks; single smart contract including review $10,000 to $40,000 in 3 to 8 weeks; wallet connection for an existing mobile app $17,000 to $40,000 in 3 to 6 weeks; testnet MVP $40,000 to $90,000 in 8 to 14 weeks; iOS and Android app $60,000 to $140,000 in 10 to 16 weeks; enterprise pilot $100,000 to $200,000 in 12 to 18 weeks; mainnet launch with audit $120,000 to $220,000 in 5 to 7 months",
      },
      {
        heading: "Security Is Part of Development",
        file: "blockchain-losses-by-cause-h1-2026.webp",
        alt: "Where blockchain losses came from in the first half of 2026 according to CertiK: $1.316 billion lost across 344 incidents, with wallet compromise $444.5 million, phishing $366.3 million and code vulnerabilities $151.6 million, although code flaws were the most frequent cause with 204 incidents; OWASP Smart Contract Top 10 2026 ranks access control first and business logic second",
      },
    ],
  },
  {
    key: "blog-how-to-choose-the-right-blockchain",
    source: "blog-how-to-choose-the-right-blockchain-seo/11-page-content.md",
    h1: "How to Choose the Right Blockchain for Your Business in 2026",
    path: "/blogs/how-to-choose-the-right-blockchain",
    navLabel: "How to Choose a Blockchain",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "How to Choose the Right Blockchain in 2026",
      description:
        "A 2026 guide to choosing a blockchain for your business: a need-it test, public vs permissioned, nine criteria, a scoring worksheet and platform profiles.",
    },
    imageDir: "blogs/how-to-choose-the-right-blockchain",
    og: "og-how-to-choose-the-right-blockchain.webp",
    hero: {
      file: "how-to-choose-the-right-blockchain-hero.webp",
      alt: "How to choose the right blockchain for your business in 2026: confirm you need a shared record, pick a network model from public layer 1, Ethereum layer 2, appchain or permissioned ledger, score two or three platforms on nine criteria, then test the riskiest assumption",
    },
    images: [
      {
        heading: "Step Zero: Do You Need a Blockchain at All?",
        file: "do-you-need-a-blockchain-decision-tree.webp",
        alt: "Decision tree for whether a business needs a blockchain: several writers to one record, no party all trust to run it, outsiders must verify history, assets or rights move between parties, sensitive data can stay off-chain; a no at the early checks points to a conventional database or an existing trusted register",
      },
      {
        heading: "Public, Layer 2, Appchain or Permissioned",
        file: "blockchain-network-models-compared.webp",
        alt: "Four blockchain network models compared: public layer 1 such as Ethereum or Solana, Ethereum layer 2 such as Base or Arbitrum, appchain built with the Cosmos SDK or as an Avalanche L1, and permissioned ledger such as Hyperledger Fabric, Besu or Corda, showing who validates, who can read, who controls fees and rules, and the main risk of each",
      },
      {
        heading: "A Blockchain Selection Scoring Matrix",
        file: "blockchain-selection-scoring-matrix.webp",
        alt: "Blockchain selection scoring worksheet: apply pass-or-fail gates first, weight the nine criteria from 1 to 5, score each shortlisted platform from 1 to 5 with a dated source, multiply and total, then test whether changing the heaviest weights changes the winner; example weights for a supplier consortium and a consumer payments app",
      },
      {
        heading: "Blockchain Platform Profiles for 2026",
        file: "blockchain-platform-profiles-2026.webp",
        alt: "Blockchain platform profiles as of December 2026: Ethereum 12-second slots and about 13 to 15 minutes to economic finality; Arbitrum One sub-second sequencer confirmation and about 6.4-day withdrawals; Base 200 ms blocks; Solana Alpenglow designed for about 150 ms finality; Polygon PoS 2 to 5 second finality; BNB Chain about 0.65 second finality; Avalanche sub-second finality; Cosmos SDK one-block finality; Hyperledger Fabric, Besu with QBFT and Corda as permissioned options; sources ETHBEAT, DefiLlama and official documentation",
      },
      {
        heading: "Matching Business Use Cases to Platform Types",
        file: "blockchain-use-cases-to-platform-types.webp",
        alt: "Business use cases matched to blockchain platform types: supply-chain traceability and credentials to permissioned ledgers, interbank settlement to permissioned ledgers or permissioned tokens, stablecoin payments, loyalty and DeFi to public layer 1s and Ethereum layer 2s, tokenized funds to public chains with transfer rules, order books and games to appchains or high-throughput chains",
      },
      {
        heading: "A Step-by-Step Blockchain Selection Process",
        file: "blockchain-selection-process-steps.webp",
        alt: "Seven-step blockchain selection process across three phases: discovery and feasibility in 1 to 3 weeks to map parties, run the need-it test and set gates; architecture and threat model in 2 to 8 weeks to choose the network model, score a shortlist and decide data, keys and exit; an optional 3 to 6 week proof of concept to test the riskiest assumption",
      },
    ],
  },
  {
    key: "blog-how-blockchain-is-transforming-industries",
    source:
      "blog-how-blockchain-is-transforming-industries-seo/11-page-content.md",
    h1: "How Blockchain Development Is Transforming Different Industries",
    path: "/blogs/how-blockchain-is-transforming-industries",
    navLabel: "Blockchain Across Industries",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "How Blockchain Is Transforming Industries",
      description:
        "How blockchain is transforming 17 industries: what works in 2026, what is still a pilot and what failed, with dated examples, a comparison table and costs.",
    },
    imageDir: "blogs/how-blockchain-is-transforming-industries",
    og: "og-how-blockchain-is-transforming-industries.webp",
    hero: {
      file: "how-blockchain-is-transforming-industries-hero.webp",
      alt: "How blockchain is transforming industries in 2026: in production for stablecoin settlement, tokenized Treasury funds, bank payment networks and diamond provenance; still pilots for patient records, land titles and energy trading; shut down for TradeLens, B3i and Contour",
    },
    images: [
      {
        heading: "What Actually Changes When an Industry Adopts Blockchain",
        file: "what-changes-when-an-industry-adopts-blockchain.webp",
        alt: "Four things that change when an industry adopts blockchain: one shared record replaces reconciled private databases, programmable money and assets settle at any hour with rules attached, provenance gives products and documents a tamper-evident history, and smart contracts automate agreements between companies; integration with existing ERP, payment and registry systems decides whether any of it is used",
      },
      {
        heading: "Where Blockchain Is Working, Where It Is Still a Pilot",
        file: "blockchain-industry-maturity-map-2026.webp",
        alt: "Blockchain maturity map as of December 2026: in production for stablecoin settlement, tokenized Treasury funds, bank payment networks, diamond provenance, electronic bills of lading, drug verification, commodity post-trade and energy certificates; pilots or early for land titles, patient records, peer-to-peer energy, central bank cross-border payments, government services and lease records; shut down or faded for TradeLens, B3i, Contour, Marco Polo, we.trade, Starbucks Odyssey and most web3 games",
      },
      {
        heading: "Blockchain in Different Industries, Sector by Sector",
        file: "blockchain-deployment-figures-2026.webp",
        alt: "Verified blockchain deployment figures with dates: Kinexys more than 4 trillion dollars processed since inception (J.P. Morgan, 2025 data); 14.31 billion dollars in tokenized Treasury products (RWA.xyz, 5 December 2026); 73.9 billion dollars of USDC in circulation (Circle, 30 September 2026); Visa USDC settlement 3.5 billion dollar annualized run rate (Visa, 30 November 2025); more than 5 million diamonds on Tracr (GIA, 29 May 2026); 51.1 percent of eBL survey respondents use electronic bills of lading (ICC, 21 October 2026); Project Agorá test settled in about 80 seconds (BIS, July 2026); 75.5 percent of web3 games failed (CoinGecko, November 2023)",
      },
      {
        heading: "Blockchain Use Cases Across Industries: Comparison Table",
        file: "blockchain-use-cases-across-industries-matrix.webp",
        alt: "Matrix of blockchain use cases across 17 industries: financial services and fintech centre on payments and tokenized assets; supply chain, logistics, healthcare, agriculture, retail and education on provenance and shared records; insurance and media on automation; real estate on tokenized assets and shared records; maturity from production in finance, fintech, logistics and retail to pilots in real estate, government and proptech",
      },
      {
        heading: "What It Takes to Build Blockchain for Your Industry",
        file: "industry-blockchain-integration-architecture.webp",
        alt: "How an industry blockchain build connects to existing systems: ERP such as SAP or Oracle, banking cores, registries, clinical or certificate systems and payment processors exchange data through an integration layer of APIs, middleware, event listeners and oracles with a permissioned or public ledger running smart contracts; integration add-ons from the enterprise cost guide include SAP 40,000 to 100,000 dollars over 8 to 16 extra weeks and banking core 50,000 to 120,000 dollars over 10 to 18 extra weeks",
      },
      {
        heading: "Common Mistakes When Bringing Blockchain Into an Industry",
        file: "industry-blockchain-mistakes.webp",
        alt: "Seven mistakes when bringing blockchain into an industry: starting with technology instead of the trust problem, a network owned by one competitor as with TradeLens, no integration budget, personal data on-chain, treating tokens as the product as with Starbucks Odyssey and RealT, assuming a pilot proves demand as with B3i, and ignoring regulation in each market",
      },
    ],
  },
  {
    key: "blog-blockchain-development-cost-factors",
    source: "blog-blockchain-development-cost-factors-seo/11-page-content.md",
    h1: "Blockchain Development Cost: Factors, Pricing and Project Planning",
    path: "/blogs/blockchain-development-cost-factors",
    navLabel: "Blockchain Cost Factors",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Cost Factors & Pricing Models",
      description:
        "What drives blockchain development cost, how fixed price, time and materials and milestone pricing compare, three sample budgets and 3-year running costs.",
    },
    imageDir: "blogs/blockchain-development-cost-factors",
    og: "og-blockchain-development-cost-factors.webp",
    hero: {
      file: "blockchain-development-cost-factors-hero.webp",
      alt: "Blockchain development cost factors: on-chain logic, chain choice, audit scope, integrations and compliance drive the build; illustrative budgets from about $28,000 for an audited contract, $60,000 for a focused dApp and $155,000 for an enterprise pilot with SAP; running costs of 15 to 25 percent of the build each year",
    },
    images: [
      {
        heading: "Where a Blockchain Budget Goes",
        file: "where-a-blockchain-budget-goes.webp",
        alt: "The seven layers of a blockchain budget: discovery and architecture, smart contracts, applications such as web, mobile and indexing, integration with ERP, payment and data systems, security testing and independent audit, compliance such as KYC and AML, and launch and operations including monitoring, nodes and upgrades; a quote that skips a layer moves its cost later",
      },
      {
        heading: "The Factors That Move the Price",
        file: "blockchain-development-cost-factors.webp",
        alt: "Blockchain development cost factors with example add-ons from ClickMasters cost guides: on-chain logic from an ERC-20 with vesting at $20,000 to $40,000 to a lending protocol at $120,000 to $260,000; each extra chain $10,000 to $25,000; audit from $5,000 to $12,000 for a simple contract to $80,000 to $150,000 or more for a large protocol; SAP integration $40,000 to $100,000; mobile apps $60,000 to $140,000; social login $8,000 to $20,000; KYC compliance $20,000 to $50,000",
      },
      {
        heading:
          "Pricing Models: Fixed Price, Time and Materials, Milestones or a Dedicated Team",
        file: "blockchain-development-pricing-models.webp",
        alt: "Four blockchain development pricing models compared: fixed price, where the vendor carries scope risk and which suits a written specification; time and materials, where the client carries the risk and which suits discovery and research; milestone-based, where risk is shared phase by phase and which suits most production builds; and dedicated team, where the client carries the risk and which suits long programmes; recommended pattern is discovery first, then fixed milestones with the audit as its own milestone",
      },
      {
        heading: "Three Sample Budgets, Line by Line",
        file: "blockchain-sample-budgets.webp",
        alt: "Three illustrative blockchain budgets built from published ranges: an audited escrow contract at $28,000 to $68,000 made of an architecture sprint, contract development and audit; a focused consumer dApp at $60,000 to $135,000 made of the dApp build, audit and social login, or $120,000 to $275,000 with mobile apps; and an enterprise pilot at $155,000 to $330,000 made of a use-case assessment, a focused pilot including audit and SAP integration",
      },
      {
        heading: "Running Costs After Launch: The Three-Year View",
        file: "blockchain-three-year-cost-of-ownership.webp",
        alt: "Three-year cost of ownership for the sample budgets using maintenance of 15 to 25 percent of the build per year: audited escrow contract build $28,000 to $68,000 plus $12,600 to $51,000 maintenance, about $41,000 to $119,000 in total; focused dApp build $60,000 to $135,000 plus $27,000 to $101,000, about $87,000 to $236,000; enterprise pilot with SAP build $155,000 to $330,000 plus $70,000 to $248,000, about $225,000 to $578,000; gas, data feeds and new features are extra",
      },
      {
        heading: "How to Lower Cost Without Cutting Security",
        file: "lower-blockchain-cost-without-cutting-security.webp",
        alt: "Safe ways to lower blockchain development cost: pay for discovery first, build on an established chain or L2, use audited libraries, launch on one chain, start with a web app, arrive at the audit prepared and choose white-label where the product is not the differentiator; false economies: skipping the audit, no monitoring, admin keys on a laptop, changing chain mid-build and adding compliance after launch; more than $3.4 billion was stolen in 2025 according to Chainalysis",
      },
    ],
  },
  {
    key: "blog-blockchain-vs-traditional-software-development",
    source:
      "blog-blockchain-vs-traditional-software-development-seo/11-page-content.md",
    h1: "Blockchain vs. Traditional Software Development: Key Differences",
    path: "/blogs/blockchain-vs-traditional-software-development",
    navLabel: "Blockchain vs Traditional Development",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain vs Traditional Software Development",
      description:
        "Blockchain vs traditional software development: how upgrades, security, testing, deployment, privacy, skills and cost differ, with real incidents.",
    },
    imageDir: "blogs/blockchain-vs-traditional-software-development",
    og: "og-blockchain-vs-traditional-software-development.webp",
    hero: {
      file: "blockchain-vs-traditional-software-development-hero.webp",
      alt: "Blockchain vs traditional software development: traditional software runs on servers one company owns and can patch any time; blockchain software runs on a shared network, its code is public and hard to change once deployed, so security, testing and release are more demanding",
    },
    images: [
      {
        heading: "Blockchain vs Traditional Software Development at a Glance",
        file: "blockchain-vs-traditional-software-comparison.webp",
        alt: "Side-by-side comparison of traditional and blockchain software development: who runs it, fixing bugs, release, code visibility, security model, testing, cost of running code, data and privacy, and languages; traditional software is owned, patchable, private and server-billed, blockchain software is shared, immutable by default, public, fee-per-transaction and needs audits",
      },
      {
        heading: "Code You Cannot Simply Patch",
        file: "smart-contract-proxy-upgrade-pattern.webp",
        alt: "How a smart contract proxy upgrade works: users call a proxy contract that holds the data and forwards calls to logic contract version 1; an upgrade, approved by a multi-signature admin behind a time delay, points the proxy to version 2 while the data stays in place; Transparent proxies keep upgrade logic in the proxy, UUPS proxies keep it in the implementation, diamonds split the system into modules",
      },
      {
        heading: "Security: Public Code, Real Money",
        file: "web3-losses-by-attack-vector-h1-2026.webp",
        alt: "Web3 losses by attack vector in the first half of 2026 according to CertiK: wallet compromise 444.5 million dollars in 33 incidents, phishing 366.3 million dollars in 63 incidents, code vulnerabilities 151.6 million dollars in 204 incidents; code bugs were the most frequent incident type but keys and people caused the largest losses; total 1.32 billion dollars across 344 incidents",
      },
      {
        heading: "Testing Goes Further",
        file: "smart-contract-testing-ladder.webp",
        alt: "Smart contract testing ladder compared with traditional testing: unit and integration tests are shared with traditional software; blockchain projects add fuzzing with tools such as Echidna or Foundry, invariant testing, fork testing against a copy of the live chain, formal verification for high-value logic with tools such as Certora, and an independent audit followed by fixes and a re-audit",
      },
      {
        heading: "Data, Privacy and Performance",
        file: "blockchain-data-privacy-performance-limits.webp",
        alt: "Data, privacy and performance constraints of blockchain software: keep personal data in ordinary off-chain storage and put only non-identifying proofs or references on-chain, as the EDPB guidelines adopted on 7 July 2026 advise; Ethereum produces a block every 12 seconds with finality in about 15 minutes, caps contract code at 24,576 bytes and had a block gas limit of about 60 million on 5 December 2026",
      },
      {
        heading: "When Traditional Software Is the Better Choice",
        file: "when-traditional-software-is-better.webp",
        alt: "When to choose traditional software or blockchain: traditional software when one organisation controls the data, records must be edited or deleted, very low latency or high throughput is needed, logic changes often, or no one else needs to verify records; blockchain when several organisations that do not fully trust each other share records or assets, no neutral party can run the system, or public verifiability is part of the value",
      },
    ],
  },
  {
    key: "blog-how-to-choose-a-blockchain-development-company",
    source:
      "blog-how-to-choose-a-blockchain-development-company-seo/11-page-content.md",
    h1: "How to Choose a Blockchain Development Company: A Buyer's Checklist",
    path: "/blogs/how-to-choose-a-blockchain-development-company",
    navLabel: "How to Choose a Blockchain Development Company",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "How to Choose a Blockchain Development Company",
      description:
        "How to choose a blockchain development company: evidence to ask for, questions to ask, red flags, code and key ownership, and a weighted scorecard.",
    },
    imageDir: "blogs/how-to-choose-a-blockchain-development-company",
    og: "og-how-to-choose-a-blockchain-development-company.webp",
    hero: {
      file: "how-to-choose-a-blockchain-development-company-hero.webp",
      alt: "How to choose a blockchain development company: write a brief, shortlist vendors whose work you can verify, check architecture thinking, security and audit arrangements, ownership of code and keys, operations and commercial terms, score every vendor on one weighted checklist, then run a paid discovery phase",
    },
    images: [
      {
        heading: "Step 7: Confirm Code Ownership, Admin Keys and Handover",
        file: "blockchain-vendor-handover-ownership.webp",
        alt: "What your organization should control at the end of a blockchain development project: source code and IP, repositories and CI, deployer accounts, admin and upgrade roles in your multisig behind a timelock, cloud, RPC and monitoring accounts, domains and hosting, third-party API keys and documentation; the vendor is one signer or a revocable role, never the only key holder",
      },
      {
        heading: "A Vendor Evaluation Scorecard",
        file: "blockchain-vendor-evaluation-scorecard.webp",
        alt: "Weighted scorecard for evaluating blockchain development companies: security engineering and audit arrangements 20%, feasibility and architecture 15%, verified smart contract experience 15%, ownership and key governance 15%, full-stack and integration 10%, operations and support 10%, commercial terms 10%, communication and team 5%; score each 1 to 5, and treat a 1 or 2 in security or ownership as disqualifying",
      },
    ],
  },
  {
    key: "blog-smart-contract-admin-keys-multisig-governance",
    source:
      "blog-smart-contract-admin-keys-multisig-governance-seo/11-page-content.md",
    h1: "Smart Contract Admin Keys and Multisig Governance: A Security Guide",
    path: "/blogs/smart-contract-admin-keys-multisig-governance",
    navLabel: "Smart Contract Admin Keys and Multisig Governance",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Smart Contract Admin Keys and Multisig Governance",
      description:
        "Who should hold smart contract admin keys: privileged roles, multisig thresholds, timelocks, pause guardians, upgrade authority and safe handover.",
    },
    imageDir: "blogs/smart-contract-admin-keys-multisig-governance",
    og: "og-smart-contract-admin-keys-multisig-governance.webp",
    hero: {
      file: "smart-contract-admin-keys-multisig-governance-hero.webp",
      alt: "Smart contract admin keys and multisig governance: list every privileged power, separate roles by impact, hold high-impact roles in a multisig behind a timelock, keep a narrow fast pause role, secure and verify signers, and hand admin control from the deployer to your organisation with an on-chain-verified record",
    },
    images: [
      {
        heading: "Timelocks: Giving Users and Monitors Time to React",
        file: "smart-contract-admin-roles-multisig-timelock.webp",
        alt: "Example separation of smart contract admin roles: a high-threshold core multisig proposes upgrades, minting, fund movements and parameter changes through a timelock with a delay that monitors watch and a canceller can stop; a separate low-threshold guardian can pause immediately but cannot move funds, upgrade or grant roles; the deployer account ends with no roles",
      },
      {
        heading:
          "Handing Admin Keys From the Development Team to Your Organisation",
        file: "smart-contract-admin-key-handover.webp",
        alt: "Six steps to hand smart contract admin keys from a development team to your organisation: agree the target setup in writing, grant roles to the multisig or timelock in the deployment script, transfer remaining roles with two-step transfers, renounce every deployer role, verify every role holder on-chain, and record addresses, roles, transaction hashes and signer sign-off",
      },
    ],
  },
  {
    key: "blog-how-to-scope-a-defi-protocol-mvp",
    source: "blog-how-to-scope-a-defi-protocol-mvp-seo/11-page-content.md",
    h1: "How to Scope a DeFi Protocol MVP: AMM, Lending Market or Yield Vault?",
    path: "/blogs/how-to-scope-a-defi-protocol-mvp",
    navLabel: "How to Scope a DeFi Protocol MVP",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "How to Scope a DeFi Protocol MVP",
      description:
        "How to scope a DeFi protocol MVP: choose between an AMM, lending market or yield vault, size dependencies and audit scope, and decide what ships first.",
    },
    imageDir: "blogs/how-to-scope-a-defi-protocol-mvp",
    og: "og-how-to-scope-a-defi-protocol-mvp.webp",
    hero: {
      file: "how-to-scope-a-defi-protocol-mvp-hero.webp",
      alt: "How to scope a DeFi protocol MVP: define the financial function, choose the simplest mechanism among an AMM, lending market or yield vault, list its dependencies such as oracles, liquidity, keepers and external protocols, set the security and testing scope, then cut everything the first users do not need",
    },
    images: [
      {
        heading: "Comparing Protocol Complexity and Infrastructure Needs",
        file: "defi-mvp-protocol-model-comparison.webp",
        alt: "Qualitative comparison of DeFi MVP models: a constant-product AMM needs no oracle for the pool but high launch liquidity; an isolated lending market depends heavily on oracles and liquidators; an ERC-4626 yield vault inherits the risk of every strategy's protocol and needs harvest keepers; single-asset staking is simplest technically but has emission risk; perpetuals need low-latency oracles, fast liquidations and an insurance fund",
      },
      {
        heading: "Decide What Belongs in the First Release",
        file: "defi-mvp-first-release-scope.webp",
        alt: "What belongs in a DeFi MVP and what usually waits: in the first release one mechanism, two to five well-understood assets, one chain, conservative caps, oracles with staleness and deviation checks, multisig with timelock and pause guardian, monitoring and a bug bounty; later a second mechanism, long-tail collateral, multi-chain deployment, on-chain token governance and emission-funded incentive programmes",
      },
    ],
  },
  {
    key: "blog-web3-app-development-timeline",
    source: "blog-web3-app-development-timeline-seo/11-page-content.md",
    h1: "How Long Does It Take to Build a Web3 App? Timeline by Phase and Scope",
    path: "/blogs/web3-app-development-timeline",
    navLabel: "How Long Does It Take to Build a Web3 App?",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "How Long Does It Take to Build a Web3 App?",
      description:
        "How long it takes to build a Web3 app: timelines by scope, phase-by-phase durations, audit booking and fixes, testnet, app store review and common delays.",
    },
    imageDir: "blogs/web3-app-development-timeline",
    og: "og-web3-app-development-timeline.webp",
    hero: {
      file: "web3-app-development-timeline-hero.webp",
      alt: "How long it takes to build a Web3 app: a few weeks for a Web3 feature in an existing app, 4 to 10 weeks for a proof of concept, 2 to 4 months for an MVP, 4 to 9 months for a production launch with an independent audit, and 6 to 12 months or more for DeFi, regulated or multi-chain platforms",
    },
    images: [
      {
        heading: "Web3 App Timelines by Project Scope",
        file: "web3-app-timeline-by-project-scope.webp",
        alt: "Web3 app timelines by project scope on a scale of months: Web3 feature in an existing app about half a month to one and a half months, proof of concept 1 to 2.5 months, MVP 2 to 4 months, mobile Web3 app 2.5 to 4 months, production platform with an independent audit 4 to 9 months, DeFi, regulated or multi-chain platform 6 to 12 months or more",
      },
      {
        heading: "An Illustrative 16-Week MVP Schedule",
        file: "web3-mvp-16-week-schedule.webp",
        alt: "Illustrative 16-week Web3 MVP schedule with overlapping phases: discovery in weeks 1 to 2, architecture and UX in weeks 2 to 4, smart contracts in weeks 3 to 8, frontend, backend and indexer in weeks 4 to 11, internal testing and code freeze in weeks 9 to 10, independent audit in weeks 11 to 13, testnet beta in weeks 11 to 15, fixes and re-check in weeks 14 to 15, and mainnet launch in week 16; the audit slot is requested in week 1",
      },
      {
        heading: "How Long Does a Smart Contract Audit Take?",
        file: "smart-contract-audit-timeline-stages.webp",
        alt: "The four parts of a smart contract audit timeline: booking lead time of weeks to a couple of months, so contact auditors during design; the review, from days for a small contract to weeks or more for a large protocol; the fix window, usually about two weeks; and the auditor's re-check of the fixes, with a second review if findings require redesign",
      },
    ],
  },
  {
    key: "blog-gamefi-security",
    source: "blog-gamefi-security-seo/11-page-content.md",
    h1: "GameFi Security: Common Risks, Real Exploits and How to Protect Games",
    path: "/blogs/gamefi-security",
    navLabel: "GameFi Security: Risks and Protection",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "GameFi Security: Risks and Best Practices",
      description:
        "GameFi security risks across contracts, game servers, keys, wallets, bridges and bots, with verified incident lessons and a pre-launch security checklist.",
    },
    imageDir: "blogs/gamefi-security",
    og: "og-gamefi-security.webp",
    hero: {
      file: "gamefi-security-hero.webp",
      alt: "GameFi security covers five layers of a blockchain game: the player client and wallet, the game server and APIs, keys and admin roles, smart contracts, and bridges, marketplaces and oracles; the largest losses came from keys and roles",
    },
    images: [
      {
        heading: "The GameFi Threat Surface: On-Chain and Off-Chain",
        file: "gamefi-threat-surface-layers.webp",
        alt: "The GameFi threat surface in five layers: off-chain, the player client and wallet (trusted client scores, phishing, malicious approvals) and the game server and APIs (replayable reward requests, keys in app config); in between, keys and admin roles (one party holding a threshold, dormant roles); on-chain, smart contracts (access control, upgrades, logic, randomness) and bridges, marketplaces and oracles (small validator sets, unchecked inputs). The most damaging failures happen where one layer trusts another",
      },
      {
        heading: "What Went Wrong: Verified GameFi Incident Lessons",
        file: "gamefi-incidents-by-root-cause.webp",
        alt: "Verified GameFi incidents grouped by root cause: keys, roles and access (Ronin bridge 2022, PlayDapp 2024, Gala Games 2024, GAMEE 2024); upgrades and privileged developers (Ronin bridge 2024, Munchables 2024); contract logic (TreasureDAO marketplace 2022, Super Sushi Samurai 2024); and predictable randomness (Meebits 2021). Limits such as withdrawal caps and blocklists reduced the damage where they existed",
      },
      {
        heading: "GameFi Security Checklist Before Launch",
        file: "gamefi-pre-launch-security-checklist.webp",
        alt: "GameFi pre-launch security checklist in four groups: contracts (roles listed and held by a multisig, mint caps per epoch and player, vouchers with nonce, expiry and chain ID, verifiable randomness, fuzz and invariant tests, independent audit); keys and upgrades (separate keys, none in repositories, timelocked upgrades tested on a fork, unused roles revoked); game backend and players (server-calculated results, authenticated and rate-limited reward APIs, scoped session keys, bot detection before payouts); operations (alerts on mints and outflows, rehearsed pause and recovery, published bug bounty)",
      },
    ],
  },
  {
    key: "blog-does-my-business-need-blockchain",
    source: "blog-does-my-business-need-blockchain-seo/11-page-content.md",
    h1: "Does Your Business Need Blockchain? A Practical Feasibility Checklist",
    path: "/blogs/does-my-business-need-blockchain",
    navLabel: "Does Your Business Need Blockchain?",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Does Your Business Need Blockchain?",
      description:
        "Does your business need blockchain? A practical feasibility checklist: when blockchain fits, when a database is better, costs, governance and a no-go test.",
    },
    imageDir: "blogs/does-my-business-need-blockchain",
    og: "og-does-my-business-need-blockchain.webp",
    hero: {
      file: "does-my-business-need-blockchain-hero.webp",
      alt: "Does your business need blockchain? Blockchain fits when several independent organizations must share and update the same record, no trusted operator is acceptable to all, and each needs to verify it; otherwise a conventional database is usually cheaper and simpler. A feasibility assessment ends in go, pilot or no-go",
    },
    images: [
      {
        heading: "A Quick Blockchain Decision Framework: Six Questions",
        file: "blockchain-decision-framework-six-questions.webp",
        alt: "Blockchain decision framework in six questions, each with the alternative if the answer is no: 1 need a shared record, otherwise use application logic or messaging; 2 several independent writers, otherwise use a database; 3 no trusted operator acceptable to all, otherwise let that operator run a database; 4 writers lack full trust in each other, otherwise a shared database with access control; 5 independent verification needed, otherwise signed audit logs may be enough; 6 data can live with hard-to-delete records, otherwise keep that data off-chain or redesign. Six yes answers mean blockchain is worth a detailed assessment",
      },
      {
        heading: "Blockchain vs a Traditional Database",
        file: "blockchain-vs-database-for-business.webp",
        alt: "Blockchain vs traditional database for business: governance, one owner decides versus participants agree rules; data control, owner can edit and delete versus append-only records; performance, high throughput versus consensus adds delay and cost; privacy, access control in one place versus data replicated unless kept off-chain; cost, mature hosting versus nodes, fees, integration and governance; auditability, owner-controlled logs versus shared tamper-evident history",
      },
      {
        heading: "How to Run a Blockchain Feasibility Assessment",
        file: "blockchain-feasibility-assessment-steps.webp",
        alt: "Blockchain feasibility assessment in eleven steps across three stages: fit (define the business problem, identify participants, map data ownership and trust, test whether a shared record is necessary), feasibility (compare alternatives, check technical feasibility, assess security and privacy, review legal and regulatory constraints) and decision (estimate total cost of ownership, define measurable outcomes, recommend go, pilot or no-go)",
      },
    ],
  },
  {
    key: "blog-crypto-payment-reconciliation",
    source: "blog-crypto-payment-reconciliation-seo/11-page-content.md",
    h1: "Crypto Payment Reconciliation: Matching Transactions to Orders",
    path: "/blogs/crypto-payment-reconciliation",
    navLabel: "Crypto Payment Reconciliation",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Crypto Payment Reconciliation Guide",
      description:
        "Crypto payment reconciliation explained: match on-chain payments to orders, verify webhooks, handle payment exceptions and keep audit-ready records.",
    },
    imageDir: "blogs/crypto-payment-reconciliation",
    og: "og-crypto-payment-reconciliation.webp",
    hero: {
      file: "crypto-payment-reconciliation-hero.webp",
      alt: "Crypto payment reconciliation connects five records that must agree: the customer order, the payment invoice, the blockchain transaction, the wallet or settlement record, and the accounting entry",
    },
    images: [
      {
        heading: "How to Match Blockchain Payments to Customer Orders",
        file: "crypto-payment-reconciliation-workflow.webp",
        alt: "Ten-step crypto payment reconciliation workflow: create the order, create the payment invoice, assign a unique address or reference, watch the right network, detect incoming transactions, verify network, token, destination and amount, apply the confirmation policy, link the transaction to the invoice and order, notify the merchant backend with a signed webhook, and record the receipt in the ledger. Detection, confirmation, settlement and reconciliation are separate states",
      },
      {
        heading: "How Webhooks Automate Crypto Payment Reconciliation",
        file: "crypto-payment-webhook-to-ledger.webp",
        alt: "Safe webhook handling for crypto payment reconciliation: receive the event, verify the signature on the raw body, re-fetch the payment status from the gateway API, skip duplicate event IDs, apply only forward status changes, update the order, then post to the ledger in a separate retryable job; a scheduled comparison catches webhooks that never arrived. A 2xx response means the event was received, not that it was booked",
      },
      {
        heading: "How to Automate Crypto Payment Reconciliation",
        file: "crypto-payment-reconciliation-architecture.webp",
        alt: "Automated crypto payment reconciliation architecture with six parts: payment gateway, blockchain monitoring, wallet infrastructure, webhook and event system, merchant backend, and accounting or ERP connector, with a reconciliation job across all six that compares records on a schedule, assigns exceptions and produces audit evidence",
      },
    ],
  },
  {
    key: "blog-nonprofit-grant-cost-allocation",
    source: "blog-nonprofit-grant-cost-allocation-seo/11-page-content.md",
    h1: "How Nonprofits Allocate Shared Costs Across Multiple Grants",
    path: "/blogs/nonprofit-grant-cost-allocation",
    navLabel: "Nonprofit Grant Cost Allocation",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Nonprofit Grant Cost Allocation: Shared Costs",
      description:
        "How nonprofits allocate shared costs across multiple grants: direct vs indirect costs, allocation bases, duplicate charge checks and budget reconciliation.",
    },
    imageDir: "blogs/nonprofit-grant-cost-allocation",
    og: "og-nonprofit-grant-cost-allocation.webp",
    hero: {
      file: "nonprofit-grant-cost-allocation-hero.webp",
      alt: "Nonprofit grant cost allocation: a shared cost such as rent, software or staff time is split across several grants by a documented basis, checked for duplicates and budget, approved and reconciled to the books",
    },
    images: [
      {
        heading: "An Exception and Approval Workflow",
        file: "grant-shared-cost-allocation-workflow.webp",
        alt: "Grant shared-cost allocation workflow in the accounting process: expense source, cost classification, allocation basis, grant-level expense split, duplicate and budget checks, approval, accounting reconciliation and audit evidence, with exceptions returned for review; below it, a separate optional blockchain audit-trail layer records only hashes of approved allocation batches, signed approvals and corrections, and does not decide allowability",
      },
    ],
  },
  {
    key: "blog-concentrated-liquidity-strategy-backtesting",
    source:
      "blog-concentrated-liquidity-strategy-backtesting-seo/11-page-content.md",
    h1: "How to Backtest Concentrated Liquidity Strategies: Fees, IL and LVR",
    path: "/blogs/concentrated-liquidity-strategy-backtesting",
    navLabel: "Concentrated Liquidity Backtesting",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "How to Backtest Concentrated Liquidity Strategies",
      description:
        "How to backtest concentrated liquidity LP strategies: event data, fees after protocol fees, IL vs LVR, rebalancing costs, stress tests and overfitting.",
    },
    imageDir: "blogs/concentrated-liquidity-strategy-backtesting",
    og: "og-concentrated-liquidity-strategy-backtesting.webp",
    hero: {
      file: "concentrated-liquidity-backtesting-hero.webp",
      alt: "How to backtest concentrated liquidity strategies: a headline APR of 147% becomes $10,153 of fees in 30 days on $100,000, measured against a hold benchmark with impermanent loss and against a rebalancing benchmark with loss-versus-rebalancing, after gas and swap costs",
    },
    images: [
      {
        heading: "Designing a Backtesting Framework",
        file: "concentrated-liquidity-backtesting-architecture.webp",
        alt: "Concentrated liquidity backtesting architecture in seven stages: historical blockchain data (swaps, liquidity events, fee changes, gas, external prices) feeds pool-state reconstruction, then strategy simulation using only past data, position management with exact token amounts, fee calculation per swap after the protocol fee, cost calculation for gas, swap fees, slippage and failed transactions, and performance evaluation against hold and rebalancing benchmarks; reconstruction is checked against on-chain state",
      },
      {
        heading: "A Worked Example: Gross Fees Versus Net LP Performance",
        file: "concentrated-liquidity-backtesting-two-benchmarks.webp",
        alt: "The same $12,474 net P&L explained two ways for an illustrative ETH/USDC ±10% position over 30 days: against holding, hold P&L $7,398 plus fees $10,153 minus impermanent loss $5,076; against rebalancing, rebalancing P&L $8,628 plus fees $10,153 minus LVR $6,307; subtracting both losses gives a wrong −$1,230",
      },
      {
        heading: "Backtest Limitations and Overfitting",
        file: "concentrated-liquidity-backtesting-overfitting.webp",
        alt: "Overfitting a concentrated liquidity range width in an illustrative model: tuned on calm paths with 45% volatility, a ±2% re-centring range earned $31,335 mean edge versus rebalancing while ±30% earned $2,659; on turbulent test paths with 90% volatility and unchanged fees, ±2% lost $17,351 and ±30% lost $1,660, so the width that won training lost most in testing",
      },
    ],
  },
  {
    key: "blog-enterprise-blockchain-integration",
    source: "blog-enterprise-blockchain-integration-seo/11-page-content.md",
    h1: "Enterprise Blockchain Integration With ERP, CRM and Legacy Systems",
    path: "/blogs/enterprise-blockchain-integration",
    navLabel: "Enterprise Blockchain Integration",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Enterprise Blockchain Integration: ERP & CRM",
      description:
        "How enterprise blockchain integration works: connecting ERP, CRM and legacy systems through APIs, middleware and events, with sync and reconciliation.",
    },
    imageDir: "blogs/enterprise-blockchain-integration",
    og: "og-enterprise-blockchain-integration.webp",
    hero: {
      file: "enterprise-blockchain-integration-hero.webp",
      alt: "Enterprise blockchain integration: existing ERP, CRM and legacy systems stay in place and connect through an integration layer of APIs, middleware, queues and a signing service to a shared ledger, with confirmed ledger events flowing back into business workflows",
    },
    images: [
      {
        heading: "How Enterprise Blockchain Integration Architecture Works",
        file: "enterprise-blockchain-integration-architecture.webp",
        alt: "Reference architecture for enterprise blockchain integration: ERP, CRM and legacy database events pass through an API gateway, a middleware layer that validates and maps data, a message queue with an outbox and dead-letter queue, and a signing service that submits transactions to smart contracts or chaincode on the ledger network; documents stay in off-chain storage with only hashes on-chain; an event listener tracks each transaction from submitted to final and updates the ERP workflow; a reconciliation and monitoring job compares ledger state with ERP records and reports exceptions. Simplified reference model, not a complete production design",
      },
    ],
  },
  {
    key: "blog-ethereum-account-abstraction-erc-4337",
    source: "blog-ethereum-account-abstraction-erc-4337-seo/11-page-content.md",
    h1: "Ethereum Account Abstraction: ERC-4337 Smart Accounts and Paymasters",
    path: "/blogs/ethereum-account-abstraction-erc-4337",
    navLabel: "Ethereum Account Abstraction (ERC-4337)",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Ethereum Account Abstraction & ERC-4337",
      description:
        "Ethereum account abstraction explained: how ERC-4337 smart accounts, UserOperations, bundlers and paymasters work, what fails, and how EIP-7702 differs.",
    },
    imageDir: "blogs/ethereum-account-abstraction-erc-4337",
    og: "og-ethereum-account-abstraction-erc-4337.webp",
    hero: {
      file: "ethereum-account-abstraction-erc-4337-hero.webp",
      alt: "Ethereum account abstraction with ERC-4337: a smart account signs a UserOperation, a bundler submits it to the EntryPoint contract, and an optional paymaster pays the gas",
    },
    images: [
      {
        heading: "The UserOperation Lifecycle, Step by Step",
        file: "ethereum-account-abstraction-erc-4337-lifecycle.webp",
        alt: "ERC-4337 UserOperation lifecycle: the application estimates gas with the bundler, the paymaster approves sponsorship, the user signs, the application sends the UserOperation, the bundler simulates it against the validation rules and calls handleOps on the EntryPoint, the EntryPoint runs a verification loop (deploy account if needed, validateUserOp, nonce, paymaster validation) and then an execution loop (account executes, paymaster postOp), and the application reads the receipt. Simplified sequence based on ERC-4337 with EntryPoint v0.7 and later",
      },
    ],
  },
  {
    key: "blog-hyperledger-fabric-endorsement-policy-design",
    source:
      "blog-hyperledger-fabric-endorsement-policy-design-seo/11-page-content.md",
    h1: "Hyperledger Fabric Endorsement Policy Design for Multi-Org Networks",
    path: "/blogs/hyperledger-fabric-endorsement-policy-design",
    navLabel: "Hyperledger Fabric Endorsement Policies",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Hyperledger Fabric Endorsement Policy Design",
      description:
        "How to design Hyperledger Fabric endorsement policies: chaincode, collection and key-level rules, multi-org approval matrices, testing and fixes.",
    },
    imageDir: "blogs/hyperledger-fabric-endorsement-policy-design",
    og: "og-hyperledger-fabric-endorsement-policy-design.webp",
    hero: {
      file: "hyperledger-fabric-endorsement-policy-design-hero.webp",
      alt: "Hyperledger Fabric endorsement policies at three levels: a chaincode-level policy covers all writes, a collection-level policy overrides it for one private data collection, and a key-level policy overrides both for a single state key",
    },
    images: [
      {
        heading: "How Hyperledger Fabric Transaction Endorsement Works",
        file: "hyperledger-fabric-endorsement-policy-design-transaction-flow.webp",
        alt: "Hyperledger Fabric transaction flow with the Fabric Gateway: the client sends a signed proposal to the gateway peer, which simulates it and builds an endorsement plan from the chaincode, collection and key-level policies; endorsing peers of the required organizations simulate against their own world state and return signed read-write sets; the gateway checks the responses match, the client signs the transaction, and the gateway submits it to the ordering service; the orderer delivers a block to every peer, each peer validates endorsement policies and read versions, commits valid writes and marks failed transactions invalid, and the client receives the commit status. Simplified sequence",
      },
      {
        heading: "Scenario A: Supply chain delivery confirmation",
        file: "hyperledger-fabric-endorsement-policy-design-handover.webp",
        alt: "Key-level endorsement handover for one shipment: the supplier creates the shipment, checked against the chaincode-level policy of any two of supplier, carrier and buyer; in state CREATED the key-level policy requires supplier and carrier peers, so the carrier confirms pickup; in state IN_TRANSIT it requires carrier and buyer peers, so the buyer confirms receipt; in state DELIVERED it requires supplier and buyer peers for corrections or disputes. Each transaction sets the policy for the next write. Illustrative example with invented organizations",
      },
    ],
  },
  {
    key: "blog-blockchain-grant-milestone-verification",
    source:
      "blog-blockchain-grant-milestone-verification-seo/11-page-content.md",
    h1: "Blockchain Grant Milestone Verification",
    path: "/blogs/blockchain-grant-milestone-verification",
    navLabel: "Grant Milestone Verification",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Grant Milestone Verification Guide",
      description:
        "How to verify grant milestones on a blockchain: evidence hashes, reviewer quorums, dispute windows, partial releases, contract states and test checklists.",
    },
    imageDir: "blogs/blockchain-grant-milestone-verification",
    og: "og-blockchain-grant-milestone-verification.webp",
    hero: {
      file: "blockchain-grant-milestone-verification-hero.webp",
      alt: "Blockchain grant milestone verification: a grantee submits a versioned evidence bundle, two of three reviewers approve it off-chain, a dispute window passes and only then does the payment contract release the milestone",
    },
    images: [
      {
        heading: "Designing the Evidence Package",
        file: "grant-milestone-evidence-architecture.webp",
        alt: "Grant milestone evidence architecture: reports, enrolment records, site visit notes, photos and expense summaries stay in an access-controlled document store; a salted manifest lists each file and its hash; only the manifest hash, its version and reviewer decisions are recorded on the ledger, and personal data never goes on-chain",
      },
      {
        heading: "The Milestone Lifecycle, From Award to Closeout",
        file: "grant-milestone-verification-lifecycle.webp",
        alt: "Grant milestone lifecycle: award, evidence submission, automated checks, reviewer approval or rejection, resubmission of a new evidence version after rejection, dispute window after approval, dispute resolution with full, partial or no approval, release by finance, and closeout or cancellation with a refund to the funder; suspension can pause any stage",
      },
      {
        heading: "Smart Contract Architecture: A Milestone State Machine",
        file: "grant-milestone-state-machine.webp",
        alt: "Milestone contract state machine: Pending to Submitted when the grantee submits evidence; Submitted to Approved when reviewer quorum is reached or to Rejected on rejection; Rejected back to Submitted on resubmission; Approved or Rejected to Disputed when challenged; Disputed to Approved or Rejected by the resolver; Approved to Released by the finance role after the dispute window; any state except Released to Cancelled by the program admin",
      },
    ],
  },
  {
    key: "blog-p2p-lending-backup-servicer-migration",
    source: "blog-p2p-lending-backup-servicer-migration-seo/11-page-content.md",
    h1: "P2P Lending Platform Migration",
    path: "/blogs/p2p-lending-backup-servicer-migration",
    navLabel: "P2P Lending Servicer Migration",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "P2P Lending Platform Migration Guide",
      description:
        "How to move active P2P loans to a backup or new servicer: data mapping, loan-level reconciliation, payments in flight, cutover, rollback and audit trails.",
    },
    imageDir: "blogs/p2p-lending-backup-servicer-migration",
    og: "og-p2p-lending-backup-servicer-migration.webp",
    hero: {
      file: "p2p-lending-backup-servicer-migration-hero.webp",
      alt: "P2P lending platform migration: the old servicer freezes at the cutoff and hands over a hashed loan snapshot, the snapshot is reconciled against the new servicer and the bank, payments still in flight are forwarded, and only then does the new servicer activate the loans",
    },
    images: [
      {
        heading: "Designing a Reliable Loan Portfolio Migration",
        file: "p2p-servicer-migration-architecture.webp",
        alt: "Loan portfolio migration architecture: the source servicer's loans, payment history, notes and documents are extracted as of a fixed cutoff, mapped to a versioned data dictionary in staging and validated, loaded into the target servicer, then reconciled against the source and the bank statements; differences go to an exception queue, and only hashes, reports and signed approvals are recorded on a permissioned ledger while borrower data stays off-chain",
      },
      {
        heading: "Cutover, Rollback and Acceptance Testing",
        file: "p2p-servicer-cutover-workflow.webp",
        alt: "Servicing cutover workflow: plan and sign the transition agreement, rehearse the migration at least twice, freeze changes, freeze servicing at the cutoff, take and hash the final snapshot, load the delta, reconcile before activation, sign and activate, then forward payments and returns and monitor until final acceptance; rollback is possible until the new servicer sends its first debit or statement",
      },
    ],
  },
  {
    key: "blog-commodity-tokenization-warehouse-reconciliation",
    source:
      "blog-commodity-tokenization-warehouse-reconciliation-seo/11-page-content.md",
    h1: "Commodity Tokenization Controls",
    path: "/blogs/commodity-tokenization-warehouse-reconciliation",
    navLabel: "Commodity Reserve Reconciliation",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Tokenized Commodity Reserve Reconciliation",
      description:
        "How to keep tokenized commodity reserves matched to warehouse receipts, physical inventory and token supply: eligible reserves, pledges, breaks and tests.",
    },
    imageDir: "blogs/commodity-tokenization-warehouse-reconciliation",
    og: "og-commodity-tokenization-warehouse-reconciliation.webp",
    hero: {
      file: "commodity-tokenization-warehouse-reconciliation-hero.webp",
      alt: "Commodity tokenization reconciliation: physical inventory in the warehouse, warehouse receipts and custody records, and on-chain token supply are compared at one cutoff; only eligible reserves, excluding pledged, disputed, damaged or uninspected goods, set the cap on minting",
    },
    images: [
      {
        heading: "Warehouse Receipts, Custody Records and Asset Identity",
        file: "warehouse-receipt-lifecycle.webp",
        alt: "Warehouse receipt lifecycle: goods are deposited, weighed and graded, a receipt is issued to the depositor, control passes to the issuer's custody account, tokens are minted within the eligible reserve, a pledge adds a lien, a split or replacement cancels the original receipt, a partial delivery is noted on the receipt and the locked tokens are burned, and full delivery cancels the receipt; each step triggers a reconciliation",
      },
      {
        heading: "Designing a Reserve Verification Architecture",
        file: "commodity-reserve-reconciliation-architecture.webp",
        alt: "Three-layer reserve verification architecture: the warehouse management system, custodian system, independent inspection provider and receipt and lien registry feed a reconciliation engine that applies tolerances and eligibility rules and sends breaks to an exception queue; after two sign-offs an attestation service publishes the eligible reserve and report hash on-chain, where the token contract enforces the supply cap, freshness check, redemption escrow and pause scopes; documents and personal data stay off-chain",
      },
      {
        heading: "What Happens When Reserve Records Disagree?",
        file: "commodity-reserve-discrepancy-workflow.webp",
        alt: "Discrepancy-handling workflow: a break is detected beyond tolerance, minting pauses automatically, the shortfall is allocated provisionally, redemptions are restricted by location or paid pro rata under the token terms, the surveyor, warehouse, issuer and insurer investigate, a correction record is appended that references the original, a new reserve report is approved with two signatures and only then does minting resume",
      },
    ],
  },
  {
    key: "blog-break-glass-access-healthcare-data-exchange",
    source:
      "blog-break-glass-access-healthcare-data-exchange-seo/11-page-content.md",
    h1: "Break-Glass Access in Healthcare Data Exchange",
    path: "/blogs/break-glass-access-healthcare-data-exchange",
    navLabel: "Break-Glass Access in Healthcare",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Break-Glass Access in Healthcare Exchanges",
      description:
        "Break-glass access in healthcare data exchange: emergency consent overrides, FHIR security labels and AuditEvent, scoped grants, review and testing.",
    },
    imageDir: "blogs/break-glass-access-healthcare-data-exchange",
    og: "og-break-glass-access-healthcare-data-exchange.webp",
    hero: {
      file: "break-glass-access-healthcare-data-exchange-hero.webp",
      alt: "Break-glass access in healthcare data exchange: a clinician's emergency request is denied by the normal consent check, then evaluated by an emergency policy that grants only selected data categories for a fixed time, records every access as a FHIR AuditEvent and sends the grant for review",
    },
    images: [
      {
        heading:
          "How a Break-Glass Request Moves Through a Health Information Exchange",
        file: "break-glass-request-lifecycle.webp",
        alt: "Break-glass request lifecycle in a health information exchange: the clinician requests emergency access, identity and organization are verified with step-up authentication, the normal consent check runs, the clinician records a reason and attestation, the policy engine evaluates the override, a scoped and time-limited grant is issued, every access is recorded as an audit event on both sides, the grant is flagged for review, reviewers decide whether it was justified, and suspected misuse goes to incident management",
      },
      {
        heading: "Implementing Break-Glass With FHIR",
        file: "break-glass-fhir-architecture.webp",
        alt: "FHIR-oriented break-glass architecture: the requesting member's EHR and identity provider send a signed token with the clinician's identity, role, organization and BTG purpose of use; the responding member's authorization server and policy engine check the Consent resource and the versioned emergency policy, issue a category-scoped grant, and the FHIR server writes an AuditEvent per read; both members' audit stores keep PHI off-chain while a permissioned ledger holds only pseudonymous grant events, review outcomes and Merkle roots",
      },
      {
        heading: "The review workflow",
        file: "break-glass-review-workflow.webp",
        alt: "Post-access review workflow: every break-glass grant enters a review queue, a reviewer without a conflict of interest is assigned, the justification is compared with the encounter record and the access pattern, the reviewer decides justified, justified with concern or not justified, not justified opens an incident with investigation, sanctions and breach assessment, and the signed review closes the grant",
      },
    ],
  },
  {
    key: "blog-tokenized-fund-distribution-waterfall",
    source: "blog-tokenized-fund-distribution-waterfall-seo/11-page-content.md",
    h1: "Tokenized Fund Distribution Waterfalls",
    path: "/blogs/tokenized-fund-distribution-waterfall",
    navLabel: "Tokenized Fund Distribution Waterfalls",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Tokenized Fund Distribution Waterfalls",
      description:
        "How distribution waterfalls work in tokenized private funds: whole-fund vs deal-by-deal carry, catch-up, clawback reserves, record dates and payouts.",
    },
    imageDir: "blogs/tokenized-fund-distribution-waterfall",
    og: "og-tokenized-fund-distribution-waterfall.webp",
    hero: {
      file: "tokenized-fund-distribution-waterfall-hero.webp",
      alt: "Distribution waterfall for a tokenized private fund: exit proceeds pass through return of capital, preferred return, GP catch-up and the carried interest split; the LP share is approved by two people and paid to token holders on the record date",
    },
    images: [
      {
        heading: "A worked example",
        file: "whole-fund-vs-deal-by-deal-carry.webp",
        alt: "Worked example of the same three exits under two waterfalls: under the whole-fund waterfall the GP receives no carry until year 5 and ends with $17.00 million, 20% of the $85 million profit; under the deal-by-deal waterfall the GP receives $9.33 million in year 2, nothing on the loss in year 4 and ends with $20.67 million, 24.31% of profit, so a $3.67 million clawback is owed",
      },
      {
        heading: "Where the Waterfall Runs in a Tokenized Fund",
        file: "tokenized-fund-distribution-flow.webp",
        alt: "Distribution flow in a tokenized feeder structure: the main fund's administrator runs the waterfall under the LPA and an independent shadow calculation checks it; the feeder receives its LP share and deducts feeder costs; a record-date snapshot produces an allocation file whose hash is published; the administrator proposes the round, a second person approves and funds it, and token holders claim once; the GP's carry goes to escrow where the LPA requires a holdback",
      },
      {
        heading: "Record Dates, Cutoffs and Transfers Between Them",
        file: "record-date-token-transfers.webp",
        alt: "Record-date timeline for a tokenized fund distribution: transfers are allowed, then paused for a short window around the record date, the snapshot fixes who is paid, the payment date follows, and a token sold after the snapshot leaves this distribution with the seller while the buyer takes over the capital account for future allocations",
      },
    ],
  },
  {
    key: "blog-institutional-crypto-exchange-architecture",
    source:
      "blog-institutional-crypto-exchange-architecture-seo/11-page-content.md",
    h1: "Institutional Crypto Exchange Architecture",
    path: "/blogs/institutional-crypto-exchange-architecture",
    navLabel: "Institutional Crypto Exchange Architecture",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Institutional Crypto Exchange Architecture",
      description:
        "Institutional crypto exchange architecture: execution models, pre-trade risk controls, FIX drop copy, liquidity, off-exchange settlement and surveillance.",
    },
    imageDir: "blogs/institutional-crypto-exchange-architecture",
    og: "og-institutional-crypto-exchange-architecture.webp",
    hero: {
      file: "institutional-crypto-exchange-architecture-hero.webp",
      alt: "Institutional crypto exchange architecture: client order flow passes a gateway, a sequencer, a pre-trade risk stage and the matching engine, and every event feeds the ledger, drop copy, surveillance and settlement",
    },
    images: [
      {
        heading: "A Reference Architecture for Institutional Trading",
        file: "institutional-exchange-reference-architecture.webp",
        alt: "Reference architecture for an institutional crypto exchange: client order management systems connect to a gateway with throttles, commands pass a sequencer and a pre-trade risk stage that reads the account and credit service, the matching engine writes an event journal, and the journal feeds the ledger, market data, drop copy, surveillance and settlement connectors",
      },
      {
        heading: "Pre-Trade Risk Controls Institutions Expect",
        file: "pre-trade-risk-controls-pipeline.webp",
        alt: "Where pre-trade risk controls run: message throttles at the gateway; credit and position limits, maximum order size and price bands in the sequenced risk stage; self-trade prevention and circuit breakers in the matching engine; cancel-on-disconnect, the dead man's switch and the kill switch send cancels back through the sequencer",
      },
      {
        heading: "Custody and Off-Exchange Settlement",
        file: "prefunded-vs-off-exchange-settlement.webp",
        alt: "Prefunded versus off-exchange settlement: in the prefunded model the client deposits assets to exchange wallets and trades against the on-exchange balance; in the off-exchange model assets stay with a custodian or segregated wallet, the exchange extends credit against reported collateral and net positions settle each cycle",
      },
    ],
  },
  {
    key: "blog-tokenized-private-credit-platform-design",
    source:
      "blog-tokenized-private-credit-platform-design-seo/11-page-content.md",
    h1: "How to Design a Tokenized Private Credit Platform",
    path: "/blogs/tokenized-private-credit-platform-design",
    navLabel: "Tokenized Private Credit Platform Design",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Tokenized Private Credit Platform Design",
      description:
        "How to design a tokenized private credit platform: lending models, underwriting, loan-level repayment accounting, tranche rights, redemptions and defaults.",
    },
    imageDir: "blogs/tokenized-private-credit-platform-design",
    og: "og-tokenized-private-credit-platform-design.webp",
    hero: {
      file: "tokenized-private-credit-platform-design-hero.webp",
      alt: "Tokenized private credit platform design: borrowers are originated and underwritten off-chain, loans sit in a vehicle, borrower payments are booked in the loan ledger, the waterfall pays senior and junior tranche tokens, and investors claim distributions",
    },
    images: [
      {
        heading: "Private Credit and Blockchain Lending: Three Platform Models",
        file: "private-credit-platform-models.webp",
        alt: "Three blockchain lending platform models: in a lending marketplace investors fund individual loan notes and hold to maturity; in a tokenized private credit vehicle a fund or SPV lends and investors hold notes or tranche interests with redemption windows or permitted transfers; in an on-chain credit pool a manager lends pooled deposits and investors exit through a withdrawal queue",
      },
      {
        heading: "The Lending Lifecycle, End to End",
        file: "private-credit-lending-lifecycle.webp",
        alt: "Private credit lending lifecycle in two lanes: on the borrower side, application, underwriting, credit decision, closing and funding; on the investor side, onboarding, eligibility claim, subscription request and token issuance; the lanes meet at funding, where investor capital is lent, and at distribution, where borrower repayments are paid to token holders",
      },
      {
        heading:
          "Repayment Accounting: From Borrower Payment to Investor Distribution",
        file: "loan-repayment-accounting-example.webp",
        alt: "Loan-level repayment accounting for a fictional $500,000 loan at 12% with $5,000 of monthly interest: a full $9,000 payment pays $5,000 interest and $4,000 principal, leaving $496,000; a partial $3,000 payment pays interest only, leaves $2,000 of interest in arrears and $500,000 of principal, and the loan becomes delinquent; booked payments then flow through the period dates to the waterfall and token holders",
      },
    ],
  },
  {
    key: "blog-how-to-build-a-real-estate-crowdfunding-platform",
    source:
      "blog-how-to-build-a-real-estate-crowdfunding-platform-seo/11-page-content.md",
    h1: "How to Build a Real Estate Crowdfunding Platform",
    path: "/blogs/how-to-build-a-real-estate-crowdfunding-platform",
    navLabel: "How to Build a Real Estate Crowdfunding Platform",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "How to Build a Real Estate Crowdfunding Platform",
      description:
        "How to build a real estate crowdfunding platform: onboarding, a subscription state machine, escrow payments, ACH returns, oversubscription and records.",
    },
    imageDir: "blogs/how-to-build-a-real-estate-crowdfunding-platform",
    og: "og-how-to-build-a-real-estate-crowdfunding-platform.webp",
    hero: {
      file: "how-to-build-a-real-estate-crowdfunding-platform-hero.webp",
      alt: "How to build a real estate crowdfunding platform: an investor is onboarded and checked for eligibility, commits to an offering, sends money to an escrow agent rather than the platform, is allocated whole units at the close, and the issuer's register records the interest, with tokens as an optional record of it",
    },
    images: [
      {
        heading: "Platform Architecture: Services and Systems of Record",
        file: "crowdfunding-platform-architecture.webp",
        alt: "Real estate crowdfunding platform architecture in three layers: investor app, sponsor portal and compliance console call one API; behind it, identity and eligibility, offerings, subscriptions, funds ledger, allocation and issuance, register and positions, documents and reporting services write to an append-only journal; outside the platform sit the KYC provider, e-signature, the escrow agent or qualified third party that holds the money, the transfer agent or record keeper, and an optional permissioned token on a blockchain",
      },
      {
        heading: "The Subscription State Machine",
        file: "crowdfunding-subscription-state-machine.webp",
        alt: "Subscription state machine for a crowdfunding offering: a commitment starts as pending funds and becomes funded only when the escrow agent's balance covers the amount due; an ACH return moves it back to pending; a material change moves pending and funded subscriptions to reconfirm, from which the investor reconfirms or the commitment is cancelled; cancelled subscriptions are refunded; at the close only funded subscriptions are allocated",
      },
      {
        heading:
          "Closing an Oversubscribed Offering: Allocation in Whole Units",
        file: "crowdfunding-oversubscription-allocation.webp",
        alt: "Worked oversubscription example: six funded investors ask for 1,268 units of $100 against a 1,000-unit maximum with a 5-unit minimum; pro rata allocation would leave the two 5-unit investors with fewer than 5 units each, so they are dropped and refunded $500 each; the remaining four receive 557, 318, 119 and 6 units by the largest-remainder method, totalling exactly 1,000 units, and each is refunded the difference",
      },
    ],
  },
  {
    key: "blog-pharmaceutical-serialization-blockchain",
    source:
      "blog-pharmaceutical-serialization-blockchain-seo/11-page-content.md",
    h1: "Pharmaceutical Serialization and Traceability on Blockchain",
    path: "/blogs/pharmaceutical-serialization-blockchain",
    navLabel: "Pharmaceutical Serialization on Blockchain",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Pharmaceutical Serialization on Blockchain",
      description:
        "How pharmaceutical serialization and traceability data fit a blockchain: GS1 identifiers, aggregation, EPCIS events, anchoring, corrections and privacy.",
    },
    imageDir: "blogs/pharmaceutical-serialization-blockchain",
    og: "og-pharmaceutical-serialization-blockchain.webp",
    hero: {
      file: "pharmaceutical-serialization-blockchain-hero.webp",
      alt: "Pharmaceutical serialization and traceability on a shared ledger: each package carries a product identifier in a GS1 DataMatrix; manufacturers, distributors and dispensers record EPCIS events in their own systems; the ledger holds only signed fingerprints of those events, which any partner can use to verify a package's history",
    },
    images: [
      {
        heading: "What Serialization Puts on Each Package",
        file: "pharma-datamatrix-to-identifiers.webp",
        alt: "Decoding a pharmaceutical GS1 DataMatrix: the element string is split by application identifier into (01) GTIN 00312345678906, (17) expiry 280531, (10) lot A123B and (21) serial 7Q2LX9K4T8; the GTIN contains the 10-digit NDC after the 03 prefix; GTIN plus serial form the standardized numerical identifier, written for systems as an SGTIN EPC URI or a GS1 Digital Link",
      },
      {
        heading: "The Event Lifecycle of a Serialized Package",
        file: "pharma-serialized-package-event-lifecycle.webp",
        alt: "Event lifecycle of one serialized package: the manufacturer commissions the serial and packs the package into a case; the case is shipped to a distributor, which receives it, unpacks it and ships the single package to a pharmacy, which receives and dispenses it; while the package is inside the case, shipping and receiving events name only the case and the package's custody is inferred through aggregation",
      },
      {
        heading: "Reference Architecture: Anchor Events, Do Not Share Them",
        file: "pharma-serialization-ledger-architecture.webp",
        alt: "Proposed reference architecture: packaging lines and site serialization systems feed each company's enterprise serialization and EPCIS repository; EPCIS documents still move directly between trading partners as today; a ledger adapter at each company salts and hashes its events into a batch, signs the batch root and anchors it on a permissioned ledger run by the network members; a verifier collects events and proofs from partners and checks them against the anchored roots",
      },
    ],
  },
  {
    key: "blog-blockchain-ticketing-system-sports",
    source: "blog-blockchain-ticketing-system-sports-seo/11-page-content.md",
    h1: "Blockchain Ticketing System for Sports",
    path: "/blogs/blockchain-ticketing-system-sports",
    navLabel: "Blockchain Ticketing System for Sports",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Ticketing System for Sports",
      description:
        "How a blockchain ticketing system for sports works: season tickets, resale rules by state, refunds and chargebacks, fan identity and a tested contract.",
    },
    imageDir: "blogs/blockchain-ticketing-system-sports",
    og: "og-blockchain-ticketing-system-sports.webp",
    hero: {
      file: "blockchain-ticketing-system-sports-hero.webp",
      alt: "Blockchain ticketing system for sports: the chain records the holder, status and rules of each ticket; conventional systems keep seat maps, payments and personal data; the venue decides entry",
    },
    images: [
      {
        heading: "Refunds and Chargebacks After a Ticket Is Resold",
        file: "ticket-chargeback-after-resale.webp",
        alt: "What happens to a ticket when the original payment is charged back: after a gift the payment reference is unchanged, so the ticket is cancelled; after a settled resale the reference has been replaced, so the new holder keeps the ticket and the loss is recovered from the seller's payout",
      },
      {
        heading: "Worked Example: One Ticket From Issue to Final Whistle",
        file: "sports-ticket-lifecycle.webp",
        alt: "Lifecycle of one sports ticket: issued at epoch 1 when the season holder lists it, resold at epoch 2 with a new payment reference, kept valid through a postponement, recovered to a new phone at epoch 3, admitted at the gate, then closed after reconciliation. Codes from earlier epochs are rejected",
      },
    ],
  },
  {
    key: "blog-tokenized-carbon-credits",
    source: "blog-tokenized-carbon-credits-seo/11-page-content.md",
    h1: "Tokenized Carbon Credits",
    path: "/blogs/tokenized-carbon-credits",
    navLabel: "Tokenized Carbon Credits",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Tokenized Carbon Credits: Design Guide",
      description:
        "How tokenized carbon credits work with MRV and registries: serial numbers, locking, two-step retirement, safe retries and daily checks, with tested code.",
    },
    imageDir: "blogs/tokenized-carbon-credits",
    og: "og-tokenized-carbon-credits.webp",
    hero: {
      file: "tokenized-carbon-credits-hero.webp",
      alt: "Tokenized carbon credits: evidence, registry lock, tokens, and two-step retirement, with a daily check between the registry and the blockchain",
    },
    images: [
      {
        heading: "An Illustrative Architecture for Tokenized Carbon Credits",
        file: "tokenized-carbon-credits-architecture.webp",
        alt: "Illustrative architecture for tokenized carbon credits: an evidence store feeds verifiers and the registry, a registry connector reads serial numbers and sends requests, a token contract mints against locked serials and burns against a registry reference, a reconciler compares both records, and a marketplace shows project details and status; the registry stays the source of truth",
      },
      {
        heading: "What Happens When the Registry's Reply Is Lost",
        file: "carbon-credit-retirement-lost-reply.webp",
        alt: "Two-step carbon credit retirement: tokens move to escrow, the registry retires the credits, then the contract burns the tokens; if the reply is lost, sending again at once risks retiring twice, while waiting longer than the search delay, searching and then sending again does not",
      },
    ],
  },
  {
    key: "blog-crypto-market-surveillance",
    source: "blog-crypto-market-surveillance-seo/11-page-content.md",
    h1: "Crypto Market Surveillance",
    path: "/blogs/crypto-market-surveillance",
    navLabel: "Crypto Market Surveillance",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Crypto Market Surveillance: System Design",
      description:
        "How crypto market surveillance works inside an exchange: event feeds, tested spoofing and wash trading rules, account links, false alarms and review.",
    },
    imageDir: "blogs/crypto-market-surveillance",
    og: "og-crypto-market-surveillance.webp",
    hero: {
      file: "crypto-market-surveillance-hero.webp",
      alt: "Crypto market surveillance: capture every order event, link accounts to owners, detect patterns, and let an analyst decide",
    },
    images: [
      {
        heading: "A Reference Architecture for Exchange Surveillance",
        file: "crypto-market-surveillance-architecture.webp",
        alt: "Illustrative market surveillance architecture for a crypto exchange: the matching engine writes order events to an append-only log, a completeness check runs, events are enriched with owners and book state, live and full-day rules detect patterns, alerts are grouped into cases, and an analyst closes, watches or escalates; replay feeds past days back through new rule versions",
      },
      {
        heading: "How to Detect Spoofing and Layering",
        file: "spoofing-detection-sequence.webp",
        alt: "Spoofing sequence compared with honest market making: a spoofer places large sell orders, gets a small buy filled, then cancels the sell orders and repeats; a market maker quotes similar sizes on both sides and replaces both when the price moves",
      },
    ],
  },
  {
    key: "blog-blockchain-academic-credential-verification",
    source:
      "blog-blockchain-academic-credential-verification-seo/11-page-content.md",
    h1: "Blockchain Credential Verification",
    path: "/blogs/blockchain-academic-credential-verification",
    navLabel: "Blockchain Credential Verification",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Credential Verification: Diplomas",
      description:
        "How blockchain credential verification works for digital diplomas and transcripts: issuing, checking, correcting, revoking, and handling a stolen key.",
    },
    imageDir: "blogs/blockchain-academic-credential-verification",
    og: "og-blockchain-academic-credential-verification.webp",
    hero: {
      file: "academic-credential-verification-architecture.webp",
      alt: "Blockchain credential verification architecture: a university approves and signs awards, a shared registry stores issuer facts and dates, the graduate holds the diploma, and an employer checks it while records stay in the student system",
    },
    images: [
      {
        heading: "How Digital Diploma Verification Works",
        file: "digital-diploma-verification-workflow.webp",
        alt: "Digital diploma verification workflow in six steps: employer request, graduate consent, holder check, signature and issuer check, issue date and status check, then a decision by a person",
      },
      {
        heading: "What Happens When a Signing Key Is Stolen?",
        file: "stolen-diploma-signing-key-timeline.webp",
        alt: "Timeline of a stolen diploma signing key: the June 2027 group stays good, the key is stolen on 1 February 2028, the June 2028 group is flagged for review, and a backdated fake fails because it is in no recorded group",
      },
    ],
  },
  {
    key: "blog-blockchain-in-clinical-trials",
    source: "blog-blockchain-in-clinical-trials-seo/11-page-content.md",
    h1: "Blockchain in Clinical Trials",
    path: "/blogs/blockchain-in-clinical-trials",
    navLabel: "Blockchain in Clinical Trials",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain in Clinical Trials: Protocol Guide",
      description:
        "How blockchain in clinical trials can track protocol versions, consent forms and data corrections across sites, with tested examples and clear limits.",
    },
    imageDir: "blogs/blockchain-in-clinical-trials",
    og: "og-blockchain-in-clinical-trials.webp",
    hero: {
      file: "blockchain-in-clinical-trials-overview.webp",
      alt: "Blockchain in clinical trials: sponsor, ethics board, research sites and CRO share a permissioned ledger with protocol versions, approvals and keyed fingerprints, while clinical data and signed forms stay in private systems",
    },
    images: [
      {
        heading: "Architecture: What Goes on the Ledger?",
        file: "clinical-trial-ledger-architecture.webp",
        alt: "Clinical trial architecture: sponsor, ethics board, research sites and CRO connect to private clinical systems that hold patient data, signed forms and keys; only version numbers, decisions, dates and keyed fingerprints pass to the permissioned blockchain, which feeds a read-only audit view",
      },
      {
        heading: "How a Protocol Amendment Moves Through the System",
        file: "protocol-amendment-three-sites-timeline.webp",
        alt: "Timeline of one protocol amendment at three fictional sites over 50 days: site A starts version 2 on day 12, site B on day 40, and site C is approved on day 20 but stays on version 1 because staff are not trained",
      },
    ],
  },
  {
    key: "blog-blockchain-e-tendering-system",
    source: "blog-blockchain-e-tendering-system-seo/11-page-content.md",
    h1: "Blockchain E-Tendering System",
    path: "/blogs/blockchain-e-tendering-system",
    navLabel: "Blockchain E-Tendering System",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain E-Tendering System: Sealed Bids",
      description:
        "How a blockchain e-tendering system keeps bids sealed: split keys, late and copied bids, supplier checks, evaluation and complaints, with tested examples.",
    },
    imageDir: "blogs/blockchain-e-tendering-system",
    og: "og-blockchain-e-tendering-system.webp",
    hero: {
      file: "blockchain-e-tendering-system-architecture.webp",
      alt: "Blockchain e-tendering system architecture: supplier portal, identity and eligibility, sealing service, private storage for encrypted bids, smart contract tender rules, a permissioned ledger with fingerprints and decisions, and audit and reporting",
    },
    images: [
      {
        heading:
          "Fingerprint, Encryption or Split Key: What Really Seals a Bid?",
        file: "sealed-bid-split-key-opening.webp",
        alt: "How a split key protects sealed bids: the tender opening key is divided between procurement, legal, audit, a second department and an outside observer; any two shares cannot open the bids, any three shares can",
      },
      {
        heading: "The Bid Submission and Opening Process, Step by Step",
        file: "e-tendering-bid-workflow.webp",
        alt: "Electronic bid submission and opening workflow: publish the tender, seal the bid, submit and get a receipt, deadline passes, three key holders open the bids, each bid is compared with its fingerprint, and evaluation starts only when every bid is opened or explained",
      },
    ],
  },
  {
    key: "blog-blockchain-land-registry-development",
    source: "blog-blockchain-land-registry-development-seo/11-page-content.md",
    h1: "Blockchain Land Registry Development",
    path: "/blogs/blockchain-land-registry-development",
    navLabel: "Blockchain Land Registry",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Land Registry Development Guide",
      description:
        "How a blockchain land registry works: deeds, parcels, transfers, mortgages, corrections and data migration, with tested examples and clear legal limits.",
    },
    imageDir: "blogs/blockchain-land-registry-development",
    og: "og-blockchain-land-registry-development.webp",
    hero: {
      file: "blockchain-land-registry-architecture.webp",
      alt: "Blockchain land registry architecture in seven layers: users and institutions, applications, identity and permission, land and map records, a permissioned ledger with fingerprints and approvals, private document storage, and integration with outside systems",
    },
    images: [
      {
        heading: "Maps, Surveys and Parcel Numbers",
        file: "overlapping-parcels-valid-fingerprints.webp",
        alt: "Two neighboring land parcels, HR-1042 and HR-1043, overlap by 90 square meters although each survey file has a valid fingerprint; only a map comparison finds the conflict and sends it to a surveyor",
      },
      {
        heading: "How a Property Transfer Works, Step by Step",
        file: "land-ownership-transfer-workflow.webp",
        alt: "Land ownership transfer workflow: the owner and buyer apply, an examiner reviews identity, mortgages and holds, a different registrar approves, the register changes, and the ledger adds a new entry while the old entry stays",
      },
    ],
  },
  {
    key: "blog-blockchain-telecom-roaming-settlement",
    source: "blog-blockchain-telecom-roaming-settlement-seo/11-page-content.md",
    h1: "Blockchain Telecom Roaming Settlement",
    path: "/blogs/blockchain-telecom-roaming-settlement",
    navLabel: "Blockchain Roaming Settlement",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Roaming Settlement for Telecoms",
      description:
        "How blockchain roaming settlement works: TAP and BCE, matching usage and rates, disputes, approvals, privacy, and a tested two-operator example.",
    },
    imageDir: "blogs/blockchain-telecom-roaming-settlement",
    og: "og-blockchain-telecom-roaming-settlement.webp",
    hero: {
      file: "blockchain-roaming-settlement-architecture.webp",
      alt: "Blockchain roaming settlement architecture: operator systems feed an integration layer and a reconciliation engine, a shared ledger holds fingerprints and approvals, usage files stay in private storage, and finance systems make the payment",
    },
    images: [
      {
        heading: "Five Checks That People Often Mix Up",
        file: "roaming-usage-independent-measurement.webp",
        alt: "Why a match is not proof of real usage: when the home operator measures usage itself, a bill inflated by 10% is flagged; when it only copies the visited operator's file, the same inflated bill matches",
      },
      {
        heading:
          "How Automated Telecom Billing Reconciliation Works, Step by Step",
        file: "roaming-reconciliation-workflow.webp",
        alt: "Roaming reconciliation workflow between two operators: both confirm terms, submit statement fingerprints and compare results; a match goes to two approvals and a payment instruction, while a difference becomes an exception that both sides must resolve before a new round",
      },
    ],
  },
  {
    key: "blog-blockchain-trade-finance-letter-of-credit-automation",
    source:
      "blog-blockchain-trade-finance-letter-of-credit-automation-seo/11-page-content.md",
    h1: "Blockchain Trade Finance",
    path: "/blogs/blockchain-trade-finance-letter-of-credit-automation",
    navLabel: "Blockchain Trade Finance",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Trade Finance: Letters of Credit",
      description:
        "How blockchain trade finance can automate letter of credit steps and trade document checks, and which decisions must stay with the bank. Tested examples.",
    },
    imageDir: "blogs/blockchain-trade-finance-letter-of-credit-automation",
    og: "og-blockchain-trade-finance-letter-of-credit-automation.webp",
    hero: {
      file: "blockchain-trade-finance-architecture.webp",
      alt: "Blockchain trade finance architecture: exporter, importer, banks and carrier connect through an integration layer to a shared credit ledger, while documents stay in private storage and payment stays in the bank's own system",
    },
    images: [
      {
        heading: "What Smart Contracts Should Do in Trade Finance",
        file: "blockchain-letter-of-credit-workflow.webp",
        alt: "Blockchain letter of credit workflow: two officers issue the credit, the exporter presents documents, the ledger lists warnings and counts days, a bank examiner decides, and two officers approve the payment instruction",
      },
      {
        heading: "Digital Trade Documents: What Needs to Be Checked",
        file: "digital-trade-document-verification.webp",
        alt: "Digital trade document verification in five separate questions: is it digital, is it unchanged, who issued it, who controls it, and has the bank authorized payment",
      },
    ],
  },
  {
    key: "blog-blockchain-aviation-maintenance-records-mro",
    source:
      "blog-blockchain-aviation-maintenance-records-mro-seo/11-page-content.md",
    h1: "Blockchain in Aviation Maintenance",
    path: "/blogs/blockchain-aviation-maintenance-records-mro",
    navLabel: "Blockchain in Aviation Maintenance",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain in Aviation Maintenance Records",
      description:
        "How blockchain in aviation supports aircraft maintenance records, FAA Form 8130-3 checks and life-limited part histories, with tested examples.",
    },
    imageDir: "blogs/blockchain-aviation-maintenance-records-mro",
    og: "og-blockchain-aviation-maintenance-records-mro.webp",
    hero: {
      file: "blockchain-aviation-maintenance-architecture.webp",
      alt: "Blockchain in aviation maintenance architecture in seven parts: manufacturer, airline, repair shop and supplier feed events through an integration layer to a shared component ledger, while certificates and task cards stay in document storage",
    },
    images: [
      {
        heading: "Following One Component Through Its Life",
        file: "aircraft-component-history-cycle-count.webp",
        alt: "Aircraft component history example: a disk starts at 0 cycles, gains 6,210 on engine A, is released by a repair shop, gains 4,985 on engine B and totals 11,195, while its paperwork says 10,195, so a query opens",
      },
      {
        heading: "FAA Form 8130-3: How to Check a Release Certificate",
        file: "aircraft-release-certificate-check.webp",
        alt: "Aircraft release certificate check in four questions: did the issuer record it, do the fields match, is quantity left, and is it still valid; any no sends the part to quarantine and a person contacts the issuer",
      },
    ],
  },
  {
    key: "blog-blockchain-intellectual-property-patent-management",
    source:
      "blog-blockchain-intellectual-property-patent-management-seo/11-page-content.md",
    h1: "Blockchain Intellectual Property Management",
    path: "/blogs/blockchain-intellectual-property-patent-management",
    navLabel: "Blockchain Intellectual Property",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Intellectual Property Management",
      description:
        "How blockchain intellectual property systems track invention records, patent ownership and licenses, with tested examples and clear legal limits.",
    },
    imageDir: "blogs/blockchain-intellectual-property-patent-management",
    og: "og-blockchain-intellectual-property-patent-management.webp",
    hero: {
      file: "blockchain-ip-management-architecture.webp",
      alt: "Blockchain intellectual property management architecture in seven parts: identity and roles, invention intake, fingerprints and timestamps, shared ledger and contracts, encrypted document vault, patent office and IP system connections, and dashboard and reports",
    },
    images: [
      {
        heading: "Patent Ownership and Assignment Records",
        file: "patent-assignment-record-comparison.webp",
        alt: "Patent ownership check: the signed assignment, the official patent register and the shared ledger are compared; if they match no action is needed, if the assignment is signed but not recorded it should be recorded, and if the owners differ a person investigates",
      },
      {
        heading: "Smart Contract IP Licensing",
        file: "patent-license-conflict-check.webp",
        alt: "Patent license conflict check: an exclusive license for batteries in the US is active; a second US battery license and a worldwide battery license are refused, while a battery license for Germany and a medical license for the US are allowed",
      },
    ],
  },
  {
    key: "blog-blockchain-construction-project-management",
    source:
      "blog-blockchain-construction-project-management-seo/11-page-content.md",
    h1: "Blockchain in Construction Project Management",
    path: "/blogs/blockchain-construction-project-management",
    navLabel: "Blockchain in Construction",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain in Construction Management Guide",
      description:
        "How blockchain in construction handles milestones, retainage, change orders and subcontractor payments, with tested examples and honest limits.",
    },
    imageDir: "blogs/blockchain-construction-project-management",
    og: "og-blockchain-construction-project-management.webp",
    hero: {
      file: "blockchain-construction-platform-architecture.webp",
      alt: "Blockchain construction platform in seven parts: participant identity, project and work packages, document service, smart contracts, progress inspection, payment connection, and dashboard and audit reports",
    },
    images: [
      {
        heading: "Blockchain Milestone Verification in 10 Steps",
        file: "construction-milestone-verification-workflow.webp",
        alt: "Construction milestone verification workflow: a contractor claims 240,000 dollars of work to date and an independent inspector checks it; 200,000 is accepted and goes to the owner for approval, while 40,000 is disputed and stays open with a reason and report",
      },
      {
        heading:
          "Smart Contracts in Construction: How Payment Workflows Operate",
        file: "construction-subcontractor-payment-status.webp",
        alt: "Construction payment status flow: a payment is authorized by the contract, sent through the bank, received by the main contractor and passed on to the subcontractor, who confirms it; a returned bank transfer goes back to authorized because the debt remains",
      },
    ],
  },
  {
    key: "blog-blockchain-digital-evidence-chain-of-custody",
    source:
      "blog-blockchain-digital-evidence-chain-of-custody-seo/11-page-content.md",
    h1: "Blockchain Digital Evidence Management",
    path: "/blogs/blockchain-digital-evidence-chain-of-custody",
    navLabel: "Blockchain Digital Evidence",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Digital Evidence Management Guide",
      description:
        "How blockchain digital evidence systems work: fingerprints, chain of custody, failed handoffs, off-chain storage and verification, with tested examples.",
    },
    imageDir: "blogs/blockchain-digital-evidence-chain-of-custody",
    og: "og-blockchain-digital-evidence-chain-of-custody.webp",
    hero: {
      file: "blockchain-digital-evidence-architecture.webp",
      alt: "Blockchain digital evidence system in seven layers: ingestion and validation, fingerprint and signing, identity and access, ledger and contracts, evidence repository, verification service, and dashboard and monitoring",
    },
    images: [
      {
        heading: "Blockchain Chain of Custody: From Collection to Disposal",
        file: "chain-of-custody-transfer-workflow.webp",
        alt: "Chain of custody transfer workflow: the custodian offers an item and the recipient recomputes the fingerprint; a match moves custody to the recipient, a mismatch keeps custody with the sender and goes to a reviewer, and no reply leaves custody with the sender and creates an alert",
      },
      {
        heading: "How to Verify Digital Evidence",
        file: "digital-evidence-derived-copies.webp",
        alt: "Digital evidence copies: the original video keeps its own item number and fingerprint; a converted copy, a redacted clip and a transcript are each registered as new items with their own fingerprint, the method used and a link to the item they came from",
      },
    ],
  },
  {
    key: "blog-blockchain-automotive-vehicle-history-management",
    source:
      "blog-blockchain-automotive-vehicle-history-management-seo/11-page-content.md",
    h1: "Blockchain Vehicle History",
    path: "/blogs/blockchain-automotive-vehicle-history-management",
    navLabel: "Blockchain Vehicle History",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Vehicle History Platform Guide",
      description:
        "How to build a blockchain vehicle history: signed repair records, VIN checks, odometer conflicts, ownership transfers and privacy, with tested examples.",
    },
    imageDir: "blogs/blockchain-automotive-vehicle-history-management",
    og: "og-blockchain-automotive-vehicle-history-management.webp",
    hero: {
      file: "blockchain-vehicle-history-architecture.webp",
      alt: "Blockchain vehicle history platform in seven layers: vehicle identity, participant registry, ledger and contracts, document store, access service, integration layer, and portals and history check",
    },
    images: [
      {
        heading: "Recording Maintenance and Repairs",
        file: "vehicle-maintenance-record-verification.webp",
        alt: "Vehicle maintenance record path: a workshop closes and signs a job, the contract checks the shop, work type, date and duplicate job number, and the entry is recorded; the invoice stays in an encrypted store, and later corrections link to the original entry",
      },
      {
        heading: "Odometer Fraud: Why Simple Rules Fail",
        file: "odometer-rollback-conflict.webp",
        alt: "Odometer rollback example: two early readings of 98,000 and 112,000 are true, then the odometer is rolled back and three later readings of 71,000, 74,000 and 79,000 are false, so a majority rule would choose the wrong side and an inspection is needed",
      },
    ],
  },
  {
    key: "blog-blockchain-renewable-energy-trading-certificates",
    source:
      "blog-blockchain-renewable-energy-trading-certificates-seo/11-page-content.md",
    h1: "Blockchain Energy Trading Platform",
    path: "/blogs/blockchain-renewable-energy-trading-certificates",
    navLabel: "Blockchain Energy Trading Platform",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Energy Trading Platform Guide",
      description:
        "How to design a blockchain energy trading platform: smart meter data, peer-to-peer settlement, certificates and corrections, with a tested example.",
    },
    imageDir: "blogs/blockchain-renewable-energy-trading-certificates",
    og: "og-blockchain-renewable-energy-trading-certificates.webp",
    hero: {
      file: "blockchain-energy-trading-platform-architecture.webp",
      alt: "Blockchain energy trading platform in seven layers: meters and gateways, data validation, market engine, settlement service, certificate service, ledger and contracts, and portals and connectors",
    },
    images: [
      {
        heading: "Peer-to-Peer Energy Market: A Worked Interval",
        file: "peer-to-peer-energy-trade-settlement.webp",
        alt: "Peer-to-peer energy trade in one 15-minute interval: 3.5 kWh is matched at 13.5 cents, clouds cut measured local supply to 2.7 kWh, buyers share that supply, the utility adds 0.6 kWh, and one balanced result is recorded",
      },
      {
        heading: "Renewable Energy Certificate Lifecycle",
        file: "renewable-energy-certificate-correction.webp",
        alt: "Renewable energy certificate correction after retirement: 1,000 kWh is measured, one certificate is issued and retired, a correction removes 50 kWh, the retired certificate stays retired, and the next certificate waits until 1,050 kWh of new output is measured",
      },
    ],
  },
  {
    key: "blog-blockchain-insurance-claims-automation",
    source:
      "blog-blockchain-insurance-claims-automation-seo/11-page-content.md",
    h1: "Blockchain Insurance Claims Automation",
    path: "/blogs/blockchain-insurance-claims-automation",
    navLabel: "Blockchain Insurance Claims Automation",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Insurance Claims Automation Guide",
      description:
        "How blockchain insurance claims automation works: policy contracts, evidence checks, oracles, human review and safe payouts, with a tested example.",
    },
    imageDir: "blogs/blockchain-insurance-claims-automation",
    og: "og-blockchain-insurance-claims-automation.webp",
    hero: {
      file: "blockchain-insurance-claims-automation-hero.webp",
      alt: "Blockchain insurance claims platform in seven parts: policy connector, claims intake, evidence store, verification services, oracle layer, claims contract, and payment and audit connectors",
    },
    images: [
      {
        heading: "How an Automated Claim Moves Through the System",
        file: "insurance-claim-decision-flow.webp",
        alt: "Insurance claim decision flow: a claim and outside data enter the rule check; if every rule passes the claim is approved, otherwise it goes to a person who approves or denies it with a reason; only approved claims continue to the payment checks",
      },
      {
        heading: "Smart Contract Settlement and Automated Payouts",
        file: "smart-contract-payout-gates.webp",
        alt: "Four gates before an insurance payout: the claim is payable, the review period is over, a loss statement is on file and sanctions clearance is recent; the contract then sends one instruction, the bank pays, and the bank reference is matched back to the claim",
      },
    ],
  },
  {
    key: "blog-blockchain-digital-product-passport-development",
    source:
      "blog-blockchain-digital-product-passport-development-seo/11-page-content.md",
    h1: "Blockchain Digital Product Passport Development",
    path: "/blogs/blockchain-digital-product-passport-development",
    navLabel: "Digital Product Passport Development",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Digital Product Passport Guide",
      description:
        "How to build a blockchain Digital Product Passport: identifiers, QR codes, data model, ERP links, access control and EU rules, with tested examples.",
    },
    imageDir: "blogs/blockchain-digital-product-passport-development",
    og: "og-blockchain-digital-product-passport-development.webp",
    hero: {
      file: "blockchain-digital-product-passport-development-hero.webp",
      alt: "Digital Product Passport platform in seven parts: identity service, data carrier and resolver, intake and validation, passport store, access gateway, integrity layer, and registry and backup connectors",
    },
    images: [
      {
        heading: "On-Chain and Off-Chain Data",
        file: "product-passport-on-chain-off-chain.webp",
        alt: "How passport data stays off-chain: each field gets a salted fingerprint, the fingerprints combine into one root, the maker signs the version, and only a batch root or version pointer is written to the ledger; a public reader receives public fields with proofs and checks them against the signed version",
      },
      {
        heading: "One Product Passport From Factory to Recycling",
        file: "product-passport-lifecycle.webp",
        alt: "Lifecycle of two linked passports: the first passport is created as version 1, corrected as version 2 and gains a repair event; when the battery is repurposed, a second passport signed by the new company links back to the first and ends at recycling",
      },
    ],
  },
  {
    key: "blog-how-to-build-a-liquidation-bot",
    source: "blog-how-to-build-a-liquidation-bot-seo/11-page-content.md",
    h1: "How to Build a Liquidation Bot",
    path: "/blogs/how-to-build-a-liquidation-bot",
    navLabel: "How to Build a Liquidation Bot",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "How to Build a Liquidation Bot",
      description:
        "How to build a liquidation bot for DeFi lending: Aave and Morpho rules, health factors, repayment size, flash loans and failures, with tested code.",
    },
    imageDir: "blogs/how-to-build-a-liquidation-bot",
    og: "og-how-to-build-a-liquidation-bot.webp",
    hero: {
      file: "how-to-build-a-liquidation-bot-hero.webp",
      alt: "DeFi liquidation bot pipeline in seven stages: discover, track, detect, size, simulate, execute and reconcile",
    },
    images: [
      {
        heading: "Flash Loan Liquidation in One Transaction",
        file: "flash-loan-liquidation-flow.webp",
        alt: "Flash loan liquidation in one transaction: borrow the debt asset, repay the borrower's debt, receive collateral, sell it, return the flash loan with its fee, then check the profit; a good result is sent to the owner and a poor one cancels every step",
      },
      {
        heading: "Where the Bonus Goes",
        file: "liquidation-bonus-breakdown.webp",
        alt: "What happens to a 4,000 dollar liquidation bonus on an 80,000 dollar repayment: 400 to the protocol, 40 flash loan fee, 251 exchange fee and 689 price movement, leaving 2,620 dollars before gas and bidding",
      },
    ],
  },
  {
    key: "blog-liquid-staking-protocol-development",
    source: "blog-liquid-staking-protocol-development-seo/11-page-content.md",
    h1: "Liquid Staking Protocol Development",
    path: "/blogs/liquid-staking-protocol-development",
    navLabel: "Liquid Staking Protocol Development",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Liquid Staking Protocol Development",
      description:
        "How a liquid staking protocol works and how to build one: token accounting, validators, slashing, exit queues and redemption, with tested examples.",
    },
    imageDir: "blogs/liquid-staking-protocol-development",
    og: "og-liquid-staking-protocol-development.webp",
    hero: {
      file: "liquid-staking-protocol-development-hero.webp",
      alt: "Liquid staking protocol architecture in six parts: governance, deposit pool, token and share ledger, operator registry, accounting oracle and withdrawal queue",
    },
    images: [
      {
        heading: "Liquid Staking Architecture: Six Parts",
        file: "liquid-staking-eth-flow.webp",
        alt: "How ETH moves through a liquid staking protocol: holders deposit into the pool and receive tokens, the pool sends ETH to validators, exits and rewards return to the pool, an oracle reports validator balances, and the withdrawal queue pays holders from the buffer",
      },
      {
        heading: "Pricing a Redemption Fairly",
        file: "liquid-staking-redemption-pricing.webp",
        alt: "Two ways to price a redemption when validators have lost 80 of 1,000 ETH: at the last reported rate the early leaver takes 100 ETH and everyone else holds 820, while pricing by the next report gives the leaver 92 ETH and everyone else 828, so all lose 8 percent",
      },
    ],
  },
  {
    key: "blog-decentralized-prediction-market-development",
    source:
      "blog-decentralized-prediction-market-development-seo/11-page-content.md",
    h1: "Decentralized Prediction Market Development",
    path: "/blogs/decentralized-prediction-market-development",
    navLabel: "Decentralized Prediction Market Development",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Decentralized Prediction Market Development",
      description:
        "How to build a prediction market: collateral, outcome tokens, liquidity, oracle disputes and voided events, with results from a tested example contract.",
    },
    imageDir: "blogs/decentralized-prediction-market-development",
    og: "og-decentralized-prediction-market-development.webp",
    hero: {
      file: "decentralized-prediction-market-development-hero.webp",
      alt: "Decentralized prediction market platform in five layers: market rules, positions and collateral, trading, resolution, and data and interface",
    },
    images: [
      {
        heading: "Smart Contracts: Collateral, Positions and Market States",
        file: "prediction-market-collateral-flow.webp",
        alt: "How prediction market collateral moves: one dollar is split into a YES and a NO token, the tokens trade in a pool or order book, and after the result the winning token redeems for one dollar while the losing token pays nothing; a full pair can be merged back at any time before the result",
      },
      {
        heading: "Oracle Integration and Outcome Resolution",
        file: "prediction-market-resolution-paths.webp",
        alt: "Prediction market resolution paths: after closing, an undisputed proposal is finalized, a disputed proposal goes to a ruling, and a market with no result is voided after a deadline at 50 cents for each side; all paths lead to redemption",
      },
    ],
  },
  {
    key: "blog-dao-governance-platform-architecture",
    source: "blog-dao-governance-platform-architecture-seo/11-page-content.md",
    h1: "DAO Governance Platform Architecture",
    path: "/blogs/dao-governance-platform-architecture",
    navLabel: "DAO Governance Platform Architecture",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "DAO Governance Platform Architecture Guide",
      description:
        "How a DAO governance platform works: voting power, delegation, timelock execution, indexing and security, with one proposal traced from start to finish.",
    },
    imageDir: "blogs/dao-governance-platform-architecture",
    og: "og-dao-governance-platform-architecture.webp",
    hero: {
      file: "dao-governance-platform-architecture-hero.webp",
      alt: "DAO governance platform architecture in five layers: voting power, Governor, and timelock with treasury on-chain, then the indexer and the interface off-chain",
    },
    images: [
      {
        heading: "Smart Contract Architecture: Token, Governor and Timelock",
        file: "governor-timelock-treasury-roles.webp",
        alt: "DAO smart contract architecture: members delegate votes in the voting token, the Governor reads past votes and is the timelock's only proposer, anyone can execute after the delay, a guardian can cancel, and the timelock holds the treasury and owns the protocol contracts",
      },
      {
        heading: "One Proposal, From Submission to Execution",
        file: "dao-proposal-lifecycle-timeline.webp",
        alt: "DAO proposal lifecycle over nine days in the example: a two-day voting delay ending at the snapshot, a five-day vote, then queueing and a two-day timelock before execution; the steps where the state changes with time emit no event",
      },
    ],
  },
  {
    key: "blog-solidity-access-control",
    source: "blog-solidity-access-control-seo/11-page-content.md",
    h1: "Solidity Access Control",
    path: "/blogs/solidity-access-control",
    navLabel: "Solidity Access Control",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Solidity Access Control Design and Testing",
      description:
        "Solidity access control beyond onlyOwner: choose Ownable, AccessControl or AccessManager, find privilege escalation, limit each role and test permissions.",
    },
    imageDir: "blogs/solidity-access-control",
    og: "og-solidity-access-control.webp",
    hero: {
      file: "solidity-access-control-hero.webp",
      alt: "Solidity access control: four questions for every privileged function, who may call it, with what values, when, and for how long",
    },
    images: [
      {
        heading: "Role Hierarchies and Hidden Privilege Escalation",
        file: "role-admin-privilege-escalation.webp",
        alt: "Role admin privilege escalation compared with a revoke-only design: when the security role is the admin of the minter role, a stolen security key can grant itself the minter role and mint; when security only has an emergency revoke function, the same key can remove roles but its attempt to grant one is refused",
      },
      {
        heading: "Limiting What a Valid Role Can Do",
        file: "payout-vault-role-limits.webp",
        alt: "Role limits in a payout vault: the operator pays approved payees up to the daily limit, the limit manager sets that limit below a fixed ceiling, the pauser can only pause, security can only revoke roles, and the default admin approves payees, grants roles and unpauses behind a multisig and delay",
      },
    ],
  },
  {
    key: "blog-token-burn-smart-contract-design",
    source: "blog-token-burn-smart-contract-design-seo/11-page-content.md",
    h1: "Token Burn Smart Contract Design",
    path: "/blogs/token-burn-smart-contract-design",
    navLabel: "Token Burn Smart Contract Design",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Token Burn Smart Contract Design",
      description:
        "Token burn smart contract design: burn vs dead address vs totalSupply, fee burns, buyback-and-burn, access control, governance limits, events and tests.",
    },
    imageDir: "blogs/token-burn-smart-contract-design",
    og: "og-token-burn-smart-contract-design.webp",
    hero: {
      file: "token-burn-smart-contract-design-hero.webp",
      alt: "Token burn smart contract design: a burn source, a trigger, limits the contract enforces, the burn itself and an event, with three outcomes compared: burn() lowers totalSupply, a dead-address transfer leaves totalSupply unchanged, and a locked treasury only changes how circulating supply is defined",
    },
    images: [
      {
        heading: "Burned, Sent to a Dead Address, or Out of Circulation",
        file: "burn-vs-dead-address-vs-circulating.webp",
        alt: "Worked example on a 1,000,000-token fixed supply: after 100 tokens go to the dead address, totalSupply is still 1,000,000 and the dead address holds 100; after a holder burns 100, totalSupply is 999,900; circulating supply of 800 is an off-chain figure, totalSupply minus the dead-address and treasury balances",
      },
      {
        heading:
          "Burn Architectures: Who Triggers the Burn and What Pays for It",
        file: "token-burn-architectures.webp",
        alt: "Four burn architectures compared by source, trigger and the limit the contract should enforce: manual burns by a holder or treasury multisig; fee burns from fees collected in the token, triggered by anyone and capped per epoch; buyback-and-burn spending revenue in another asset, triggered by a keeper with size, cooldown and oracle-based minimum output limits; and revenue-funded burns set by a governance vote through a timelock",
      },
      {
        heading: "Governance: Who Can Change the Burn",
        file: "token-burn-governance-and-monitoring.webp",
        alt: "Control and monitoring of a burn system: a governance vote queues a change in a timelock, which alone holds the governor role and can change parameters within ceilings fixed at deployment; a keeper role can only trigger buybacks inside those limits; anyone can trigger fee burns; every burn emits an event with the amount and the supply after it, which an indexer reconciles against totalSupply and publishes on a supply page with alerts for mismatches",
      },
    ],
  },
  {
    key: "blog-on-chain-options-protocol-design",
    source: "blog-on-chain-options-protocol-design-seo/11-page-content.md",
    h1: "On-Chain Options Protocol Design",
    path: "/blogs/on-chain-options-protocol-design",
    navLabel: "On-Chain Options Protocol Design",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "On-Chain Options Protocol Design",
      description:
        "On-chain options protocol design: exercise style, pricing and oracles, collateral and margin, expiry settlement, emergency controls and testing.",
    },
    imageDir: "blogs/on-chain-options-protocol-design",
    og: "og-on-chain-options-protocol-design.webp",
    hero: {
      file: "on-chain-options-protocol-design-hero.webp",
      alt: "On-chain options protocol design in five decisions: exercise style, where pricing runs, how writers are collateralised, how the expiry price is fixed, and who can pause or upgrade what, around a series that moves from open to expired, price pending, final and settled",
    },
    images: [
      {
        heading: "The Components of an On-Chain Options Protocol",
        file: "options-protocol-components.webp",
        alt: "Components of an on-chain options protocol: traders and liquidity providers reach a trading layer that is an order book, a request-for-quote system or a pool; it creates positions in a series registry of underlying, strike, expiry and type; a margin engine and a collateral vault hold writers' assets; a pricing module reads spot and implied volatility; an expiry oracle fixes the settlement price; a settlement module pays holders and returns collateral; an admin layer of timelock, guardian and pauser controls parameters and upgrades",
      },
      {
        heading: "Expiry and Settlement: Fixing One Price",
        file: "options-expiry-settlement-pipeline.webp",
        alt: "Expiry settlement pipeline for cash-settled European options: at expiry trading stops; a keeper submits the first oracle round published at or after expiry, and the contract checks the previous round is from before expiry; the price then sits in a dispute window in which a designated disputer can correct it once; after the window the price is final and holders redeem their payoff while writers withdraw the remaining collateral, each exactly once; margin checks may use a fallback price, settlement never does",
      },
      {
        heading: "Collateral and Margin: From Fully Backed to Portfolio Margin",
        file: "options-collateral-models.webp",
        alt: "Collateral models for option writers from safest to most capital-efficient: fully collateralised, where a put locks its strike and a call locks one unit of the underlying; spreads, where the width plus the long option backs the short; partial collateral, where a formula with a price shock and time to expiry sets the margin and undercollateralised writers are liquidated; and portfolio margin, where an account's whole book is stress-tested together and a backstop covers shortfalls",
      },
    ],
  },
  {
    key: "blog-seedless-crypto-wallet-architecture",
    source: "blog-seedless-crypto-wallet-architecture-seo/11-page-content.md",
    h1: "Seedless Crypto Wallet Architecture",
    path: "/blogs/seedless-crypto-wallet-architecture",
    navLabel: "Seedless Crypto Wallet Architecture",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Seedless Crypto Wallet Architecture",
      description:
        "Seedless crypto wallet architecture: passkeys, biometrics, signer policies, social recovery with delays, lost devices and multi-chain recovery.",
    },
    imageDir: "blogs/seedless-crypto-wallet-architecture",
    og: "og-seedless-crypto-wallet-architecture.webp",
    hero: {
      file: "seedless-crypto-wallet-architecture-hero.webp",
      alt: "Seedless crypto wallet architecture: a smart account holds the funds and enforces spending policies; a primary passkey unlocked by a biometric signs everyday transactions, a second device and a recovery key replace lost signers, and guardians approve a replacement only after a delay the owner can cancel",
    },
    images: [
      {
        heading:
          "Authentication, Authorization and Recovery Are Different Jobs",
        file: "authentication-authorization-recovery.webp",
        alt: "Authentication, authorization and recovery in a seedless wallet: the biometric is checked locally on the device and only unlocks the key; the passkey key signs a challenge that commits to the exact transaction; the smart account verifies the signature on-chain; recovery is a separate path in which another signer or guardians replace a lost key",
      },
      {
        heading: "A Reference Signer Set for a Seedless Smart Account",
        file: "seedless-wallet-signer-set.webp",
        alt: "Reference signer set for a seedless smart account: the primary passkey can spend up to a limit; transfers above the limit wait for a delay and alert every device, or need a second signer; the recovery key and guardians can only replace signers, and signer changes are delayed so the owner can cancel",
      },
      {
        heading: "The Account Lifecycle: From First Device to Recovery",
        file: "guardian-recovery-timeline.webp",
        alt: "Guardian recovery timeline for a seedless wallet: guardians reach the threshold and a recovery starts, every registered device and contact is alerted, the owner can cancel with any surviving signer during the delay, the new signer takes effect after the delay, and clean-up removes old signers, cancels pending actions and repeats the change on every chain",
      },
    ],
  },
  {
    key: "blog-nft-royalty-smart-contracts",
    source: "blog-nft-royalty-smart-contracts-seo/11-page-content.md",
    h1: "NFT Royalty Smart Contracts",
    path: "/blogs/nft-royalty-smart-contracts",
    navLabel: "NFT Royalty Smart Contracts",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "NFT Royalty Smart Contracts and Settlement",
      description:
        "How NFT royalty smart contracts work: ERC-2981 signals, ERC-721C transfer rules, atomic payment splits, offers, bundles, gifts and royalty reporting.",
    },
    imageDir: "blogs/nft-royalty-smart-contracts",
    og: "og-nft-royalty-smart-contracts.webp",
    hero: {
      file: "nft-royalty-smart-contracts-hero.webp",
      alt: "NFT royalty settlement in one transaction: a buyer pays 2 ETH, the marketplace settlement contract looks up and caps the royalty, then pays the seller 1.85 ETH, the platform fee 0.05 ETH and the royalty 0.10 ETH to a split contract that divides it between creator, collaborator and publisher",
    },
    images: [
      {
        heading: "Royalty Signalling Versus Royalty Enforcement",
        file: "nft-royalty-signal-vs-enforcement.webp",
        alt: "Where an NFT royalty can be paid: the NFT contract publishes the royalty and may restrict transfers; a sale settled by your own marketplace pays it; a marketplace enforcing creator fees pays it when the collection is configured for that; a marketplace with optional fees leaves it to the buyer or seller; a direct transfer pays nothing because no sale price is visible",
      },
      {
        heading: "Marketplace-Level Royalty Settlement: The Atomic Sale",
        file: "atomic-royalty-settlement.webp",
        alt: "Atomic royalty settlement in five steps: validate the order, look up the royalty for this token at this price, apply the marketplace policy (cap, skip zero, fallback if the lookup fails), pay the royalty, platform fee and seller and transfer the NFT, then emit an event for each payment; if any step fails the whole sale reverts",
      },
      {
        heading: "Bundle across two collections",
        file: "nft-bundle-royalty-allocation.webp",
        alt: "Royalty on a 3 ETH bundle of two collection A tokens at 5% and one collection B token at 10%: an equal 1 ETH allocation pays 0.05, 0.05 and 0.10 ETH, 0.20 ETH in total; a seller-declared allocation of 1.4, 1.4 and 0.2 ETH pays 0.07, 0.07 and 0.02 ETH, 0.16 ETH in total, cutting collection B's royalty from 0.10 to 0.02 ETH",
      },
    ],
  },
  {
    key: "blog-cross-chain-yield-aggregator-architecture",
    source:
      "blog-cross-chain-yield-aggregator-architecture-seo/11-page-content.md",
    h1: "Cross-Chain Yield Aggregator Architecture",
    path: "/blogs/cross-chain-yield-aggregator-architecture",
    navLabel: "Cross-Chain Yield Aggregator Architecture",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Cross-Chain Yield Aggregator Architecture",
      description:
        "How a cross-chain yield aggregator allocates capital: net-yield math, liquidity routing, in-transit accounting, bridge risk scoring and failure handling.",
    },
    imageDir: "blogs/cross-chain-yield-aggregator-architecture",
    og: "og-cross-chain-yield-aggregator-architecture.webp",
    hero: {
      file: "cross-chain-yield-aggregator-architecture-hero.webp",
      alt: "Cross-chain yield aggregator: a hub vault on the home chain holds the ledger and share price, a router proposes moves, a policy layer checks caps and pauses, and capital travels through bridge routes to spoke strategies on two other chains, which report their value back to the hub",
    },
    images: [
      {
        heading:
          "The Reference Architecture: Hub Ledger, Spoke Strategies, Off-Chain Router",
        file: "hub-and-spoke-yield-architecture.webp",
        alt: "Hub-and-spoke cross-chain yield architecture: the off-chain router proposes a move, the on-chain policy layer checks protocol, bridge and chain caps, the hub vault sends capital through a bridge route to a spoke strategy, the spoke deposits through protocol adapters, and the spoke reports its total value back to the hub, which updates the share price",
      },
      {
        heading: "What the example shows",
        file: "advertised-vs-net-yield.webp",
        alt: "Advertised versus net yield for a 7.9% pool against a 4.6% pool: at $250,000 the net rate is 6.37% but the move loses $337 over 30 days after $700 of round-trip costs; at $2 million the deposit lowers the rate to 5.37% net and gains $566; at $6 million the rate falls to 3.81% net, below the 4.6% alternative, and loses $4,596",
      },
      {
        heading: "When a Bridge or Destination Protocol Fails",
        file: "rebalance-failure-states.webp",
        alt: "The states of one cross-chain rebalance: withdrawn on the source, in transit, received on the spoke, deployed and reported; failures branch off each state: a delayed message stays in transit and uses the route's recovery path, a reverted deposit holds funds idle on the spoke, an exploited protocol triggers emergency withdrawal and a mark-down, and a missing report applies the staleness rule",
      },
    ],
  },
  {
    key: "blog-permissioned-blockchain-governance-hyperledger-fabric",
    source:
      "blog-permissioned-blockchain-governance-hyperledger-fabric-seo/11-page-content.md",
    h1: "Hyperledger Fabric Governance",
    path: "/blogs/permissioned-blockchain-governance-hyperledger-fabric",
    navLabel: "Hyperledger Fabric Governance",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Hyperledger Fabric Governance",
      description:
        "Hyperledger Fabric governance for permissioned networks: who signs config changes, onboarding, certificate revocation, removal and chaincode upgrades.",
    },
    imageDir: "blogs/permissioned-blockchain-governance-hyperledger-fabric",
    og: "og-permissioned-blockchain-governance-hyperledger-fabric.webp",
    hero: {
      file: "permissioned-blockchain-governance-hero.webp",
      alt: "Permissioned blockchain governance: a consortium decision recorded in the agreement becomes a channel configuration change, which Fabric accepts only when the required organization admins have signed it",
    },
    images: [
      {
        heading: "Who Must Sign: Mapping Decisions to Fabric Policies",
        file: "fabric-decision-rights-defaults.webp",
        alt: "Default Hyperledger Fabric signatures by kind of change: admitting or removing a member, changing access control lists and approving chaincode need a majority of application organization admins; an organization's own admin certificates, anchor peers and revocation list need only that organization's admin; ordering parameters and consenters need a majority of ordering organization admins; channel-wide values need majorities of both",
      },
      {
        heading: "Change Control: How a Configuration Update Actually Happens",
        file: "fabric-governed-change-procedure.webp",
        alt: "A governed Fabric configuration change in five steps: request with the configuration diff and the agreement clause that authorizes it, review in a test channel and against the agreement, collect admin signatures, submit and verify the new configuration, and record the request, approvals and configuration block together",
      },
      {
        heading: "Membership Lifecycle: Onboarding, Revocation and Removal",
        file: "fabric-membership-lifecycle.webp",
        alt: "Membership lifecycle on a Fabric channel: onboarding adds the member's MSP after its agreement and checks are complete; revocation needs the member's CA to publish a revocation list to its nodes' local MSPs and to every channel MSP; removal first updates endorsement policies, settles data retention and removes ordering nodes one at a time, then takes the organization out of the channel",
      },
    ],
  },
  {
    key: "blog-crypto-exchange-custody-architecture",
    source: "blog-crypto-exchange-custody-architecture-seo/11-page-content.md",
    h1: "Crypto Exchange Custody Architecture",
    path: "/blogs/crypto-exchange-custody-architecture",
    navLabel: "Crypto Exchange Custody Architecture",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Crypto Exchange Custody Architecture",
      description:
        "How crypto exchange custody architecture works: hot, warm and cold wallet tiers, signing models, withdrawal controls, replenishment and reconciliation.",
    },
    imageDir: "blogs/crypto-exchange-custody-architecture",
    og: "og-crypto-exchange-custody-architecture.webp",
    hero: {
      file: "crypto-exchange-custody-architecture-hero.webp",
      alt: "Crypto exchange custody architecture: customer deposits sweep toward safer tiers, while every movement from cold to warm and warm to hot needs approval, and reconciliation checks on-chain balances against the customer ledger",
    },
    images: [
      {
        heading: "Hot, Warm and Cold Wallet Roles",
        file: "custody-tier-flows.webp",
        alt: "Flows between custody tiers: deposit addresses sweep only to the exchange's own wallets, excess hot funds sweep back to warm and cold automatically, while cold-to-warm and warm-to-hot refills go only to registered exchange wallets and need approval; only the hot tier pays customers, within signer-enforced limits",
      },
      {
        heading: "Withdrawal Workflows and Risk-Based Controls",
        file: "withdrawal-control-pipeline.webp",
        alt: "Withdrawal control pipeline: account checks, destination checks and risk scoring feed a routing decision; the signer then enforces its own per-transaction, velocity and balance limits before broadcast and monitoring, so a wrong decision upstream is still caught",
      },
      {
        heading: "Wallet Reconciliation and Internal Accounting",
        file: "custody-reconciliation-checks.webp",
        alt: "Custody reconciliation: on-chain balances across all customer wallets and tiers plus sub-custodian holdings must cover customer balances in the internal ledger; every on-chain movement must match a ledger event, in-flight items are tracked separately, and unmatched items go to investigation",
      },
    ],
  },
  {
    key: "blog-food-provenance-tracking-blockchain",
    source: "blog-food-provenance-tracking-blockchain-seo/11-page-content.md",
    h1: "Blockchain-Based Food Traceability System",
    path: "/blogs/food-provenance-tracking-blockchain",
    navLabel: "Blockchain-Based Food Traceability System",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain-Based Food Traceability System",
      description:
        "How to design a blockchain-based food traceability system: lot graphs, EPCIS events, chain-of-custody claims, targeted recalls and data accuracy.",
    },
    imageDir: "blogs/food-provenance-tracking-blockchain",
    og: "og-food-provenance-tracking-blockchain.webp",
    hero: {
      file: "food-provenance-tracking-hero.webp",
      alt: "Food provenance tracking: farm harvest lots are packed, transformed into finished product lots, distributed and received at stores, with each event signed by the party that performed it and linked on a shared lot graph",
    },
    images: [
      {
        heading: "Transformation and Commingling: Where Provenance Breaks",
        file: "chain-of-custody-models.webp",
        alt: "Five chain-of-custody models from ISO 22095: identity preserved and segregated allow no mixing with material lacking the characteristic; controlled blending, mass balance and book and claim allow mixing under rules, so the claim moves from each unit to a share, a balanced quantity or a certificate",
      },
      {
        heading: "Immutability Is Not Accuracy",
        file: "immutability-vs-accuracy.webp",
        alt: "Immutability is not accuracy: a ledger guarantees records are unaltered, signed and consistent with rules, while accuracy comes from controls where data enters: capture at the source, confirmation by the next party, plausibility checks and independent audits and tests",
      },
      {
        heading:
          "Worked Example: Tracing One Salad Kit Lot from Field to Shelf",
        file: "salad-kit-lot-graph.webp",
        alt: "Illustrative salad kit lot graph: romaine from Farm A (enrolled) and Farm B is blended into kit lot K-1, romaine from Farm C into kit lot K-2; K-1 cannot carry the regenerative claim because Farm B's lot has no credential, and a positive test on Farm B's lot traces forward only to K-1, one distribution center and twelve stores",
      },
    ],
  },
  {
    key: "blog-tokenized-private-equity-architecture",
    source: "blog-tokenized-private-equity-architecture-seo/11-page-content.md",
    h1: "Tokenized Private Equity Architecture",
    path: "/blogs/tokenized-private-equity-architecture",
    navLabel: "Tokenized Private Equity Architecture",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Tokenized Private Equity Architecture",
      description:
        "Tokenized private equity architecture: fund interests vs company equity, cap tables, investor rights, transfer controls, ESOPs and exit distributions.",
    },
    imageDir: "blogs/tokenized-private-equity-architecture",
    og: "og-tokenized-private-equity-architecture.webp",
    hero: {
      file: "tokenized-private-equity-hero.webp",
      alt: "Tokenized private equity architecture: a fund register and an SPV each hold shares recorded on a company stock ledger by share class, each record authoritative for its own instrument and governed by the legal agreements",
    },
    images: [
      {
        heading:
          "Reference Architecture: Registers, Identity and the Record of Truth",
        file: "three-register-architecture.webp",
        alt: "Reference architecture: one investor identity registry feeds compliance modules for every instrument; the fund register, SPV token and company class tokens each keep their own authoritative record, linked to off-chain documents by hash and reconciled daily against the legal register",
      },
      {
        heading: "Representing Investor Rights in Smart Contracts",
        file: "investor-rights-treatment.webp",
        alt: "Investor rights mapped to treatment: transfer consent, first refusal, eligibility and holder limits are enforced on-chain; distributions, votes and pro rata entitlements are recorded on-chain; information rights, board seats and protective provisions stay off-chain with outcomes recorded",
      },
      {
        heading: "Worked Example: One Venture Investment Across Three Records",
        file: "exit-distribution-layers.webp",
        alt: "Illustrative exit across layers: sale proceeds are allocated across the company's share classes by its charter, paid to the fund and the SPV; the SPV allocates to token holders at a record date, and the fund runs its waterfall to LPs; each layer reconciles before the next is paid",
      },
    ],
  },
  {
    key: "blog-perpetual-dex-liquidation-engine",
    source: "blog-perpetual-dex-liquidation-engine-seo/11-page-content.md",
    h1: "Perpetual DEX Liquidation Engine Architecture",
    path: "/blogs/perpetual-dex-liquidation-engine",
    navLabel: "Perpetual DEX Liquidation Engine",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Perpetual DEX Liquidation Engine Design",
      description:
        "How a perpetual DEX liquidation engine, risk engine and execution layer work together: margin math, partial liquidation, ADL, oracles and MEV defense.",
    },
    imageDir: "blogs/perpetual-dex-liquidation-engine",
    og: "og-perpetual-dex-liquidation-engine.webp",
    hero: {
      file: "perpetual-dex-liquidation-engine-hero.webp",
      alt: "Perpetual DEX liquidation engine architecture: an oracle and mark price feed the risk engine, which computes equity and margin for every account; the liquidation engine closes unsafe accounts through the order book or pool, then a backstop, insurance fund and auto-deleveraging; an execution protection layer bounds every order and liquidation before on-chain settlement rechecks it",
    },
    images: [
      {
        heading: "Three Systems, One Solvency Guarantee",
        file: "risk-liquidation-execution-systems.webp",
        alt: "Three systems of a perpetual DEX: the risk engine turns positions, collateral, open orders, mark price and funding into equity, maintenance requirement and free collateral; the liquidation engine finds accounts below maintenance and closes them; the execution protection layer applies fresh signed prices, slippage bounds, deadlines and private submission; the on-chain settlement contract rechecks margin and price before any change is final",
      },
      {
        heading: "What the example shows",
        file: "account-health-falling-market.webp",
        alt: "Illustrative account through a falling ETH market: equity falls from $9,000 at $3,000 to $400 at $2,800 while the maintenance requirement stays near $3,200; the account becomes liquidatable at about $2,871, crosses the backstop threshold at about $2,844 and is bankrupt at $2,790; a partial close of 35.4% at $2,868 restores 125% of maintenance, while at $2,800 no partial close is enough",
      },
      {
        heading:
          "The Liquidation Waterfall: Insurance Fund and Auto-Deleveraging",
        file: "liquidation-waterfall.webp",
        alt: "Liquidation waterfall: an account below maintenance is first reduced through the order book or pool within a price bound; if it is still unsafe below the backstop threshold, a protocol vault takes the position; if equity ends below zero, the insurance fund covers the shortfall; if the fund cannot, auto-deleveraging closes profitable opposing positions ranked by profit and leverage",
      },
    ],
  },
  {
    key: "blog-blockchain-electronic-health-records",
    source: "blog-blockchain-electronic-health-records-seo/11-page-content.md",
    h1: "Blockchain for Electronic Health Records",
    path: "/blogs/blockchain-electronic-health-records",
    navLabel: "Blockchain for Electronic Health Records",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain for Electronic Health Records",
      description:
        "How blockchain supports electronic health records: records off-chain, proofs on-chain, FHIR Provenance, device data, medication lots and HIPAA limits.",
    },
    imageDir: "blogs/blockchain-electronic-health-records",
    og: "og-blockchain-electronic-health-records.webp",
    hero: {
      file: "blockchain-electronic-health-records-hero.webp",
      alt: "Blockchain for electronic health records: clinical documents, device observations and medication lots stay in hospital, device and pharmacy systems, while a permissioned ledger shared by the organizations holds keyed fingerprints and provenance events that any member can verify",
    },
    images: [
      {
        heading:
          "The Reference Architecture: Records Off-Chain, Proofs On-Chain",
        file: "ehr-verification-architecture.webp",
        alt: "Reference architecture: EHRs, laboratory, pharmacy and device systems keep the records; an integration gateway computes keyed fingerprints and FHIR Provenance; an off-chain evidence store keeps encrypted copies; a permissioned ledger run by member organizations records fingerprints and events; a verification service lets a receiving organization check a record against the ledger",
      },
      {
        heading: "Verifying a Clinical Document Across Organizations",
        file: "clinical-document-verification-flow.webp",
        alt: "Clinical document verification flow: the hospital finalizes a discharge summary, the gateway canonicalizes it, computes a keyed SHA-256 fingerprint and signs a Provenance record, the ledger records the version; the clinic receives the summary over FHIR, recomputes the fingerprint and gets a match, a mismatch or a superseded-version result",
      },
      {
        heading:
          "Medication Provenance: Connecting DSCSA Data to the Patient Record",
        file: "medication-lot-to-patient-record.webp",
        alt: "Medication provenance: manufacturer, distributor and hospital record DSCSA provenance events for a product identifier on the ledger; at the bedside the lot is recorded on the administration record; during a recall the hospital confirms received packages on the ledger and searches its own records by lot, so patient data stays inside the hospital",
      },
    ],
  },
  {
    key: "blog-permissioned-blockchain-disaster-recovery",
    source:
      "blog-permissioned-blockchain-disaster-recovery-seo/11-page-content.md",
    h1: "Permissioned Blockchain Disaster Recovery",
    path: "/blogs/permissioned-blockchain-disaster-recovery",
    navLabel: "Permissioned Blockchain Disaster Recovery",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Permissioned Blockchain Disaster Recovery",
      description:
        "Permissioned blockchain disaster recovery for Fabric and Besu: what to back up, node rebuilds without forks, key revocation, RTO/RPO and consortium drills.",
    },
    imageDir: "blogs/permissioned-blockchain-disaster-recovery",
    og: "og-permissioned-blockchain-disaster-recovery.webp",
    hero: {
      file: "permissioned-blockchain-disaster-recovery-hero.webp",
      alt: "Permissioned blockchain disaster recovery: the shared ledger survives on other members' nodes, while each member must recover its own keys, certificate authority, private data, state databases and application records",
    },
    images: [
      {
        heading: "Disaster Recovery Architecture for a Consortium Network",
        file: "consortium-recovery-architecture.webp",
        alt: "Example consortium recovery architecture: three organizations each run two peers in two availability zones, a certificate authority and an application database; five Raft ordering nodes are split two, two and one across the organizations so that losing any one member's region leaves a majority",
      },
      {
        heading: "What to Back Up: Ledger, Identities and Everything Else",
        file: "what-other-members-cannot-restore.webp",
        alt: "Backup inventory: blocks and channel configuration can be fetched from other members, world state can be rebuilt from blocks, while private keys, certificate authority data, private data held only by you and application databases must be backed up by the member itself",
      },
      {
        heading: "Recovering Nodes Without Forking the Ledger",
        file: "node-recovery-decision-flow.webp",
        alt: "Node recovery decision flow: confirm whether consensus quorum is intact; if yes, fence the failed node and replace it, let it sync and verify block hashes; if no, restart original consensus nodes first, and restore from backups only after members agree on a common block height and hash",
      },
    ],
  },
  {
    key: "blog-smart-contract-testing-before-deployment",
    source:
      "blog-smart-contract-testing-before-deployment-seo/11-page-content.md",
    h1: "Smart Contract Testing Before Deployment",
    path: "/blogs/smart-contract-testing-before-deployment",
    navLabel: "Smart Contract Testing Before Deployment",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Smart Contract Testing Before Deployment",
      description:
        "Smart contract testing before deployment, worked end to end: unit, fuzz and invariant tests, Slither, fork tests, deployment scripts and release gates.",
    },
    imageDir: "blogs/smart-contract-testing-before-deployment",
    og: "og-smart-contract-testing-before-deployment.webp",
    hero: {
      file: "smart-contract-testing-before-deployment-hero.webp",
      alt: "Smart contract testing before deployment: a vesting contract moves through unit tests, fuzz tests, invariant tests, static analysis, a mainnet fork test, a deployment script test and release gates before mainnet",
    },
    images: [
      {
        heading: "Step 1: Turn the Specification Into Testable Properties",
        file: "specification-to-test-plan.webp",
        alt: "Smart contract test plan: each rule in the vesting specification maps to a property and to the technique that can check it, from boundary unit tests to invariant tests, fork tests and a deployment script test",
      },
      {
        heading: "Step 4: Invariant Tests for Call Sequences",
        file: "invariant-caught-refund-bug.webp",
        alt: "Invariant testing result: with a planted refund bug, the token conservation invariant passed while the solvency invariant failed on a two-call sequence of moving time forward and then revoking, and unit and fuzz tests also passed",
      },
      {
        heading: "Testnet Rehearsal and Release Gates",
        file: "smart-contract-release-gates.webp",
        alt: "Smart contract release gates before mainnet: specification coverage, test suites, static analysis, fork tests, deployment rehearsal, test quality, independent audit and operations, each with evidence that can be checked",
      },
    ],
  },
  {
    key: "blog-gamefi-tokenomics-economy-model",
    source: "blog-gamefi-tokenomics-economy-model-seo/11-page-content.md",
    h1: "GameFi Tokenomics",
    path: "/blogs/gamefi-tokenomics-economy-model",
    navLabel: "GameFi Tokenomics: Worked Economy Model",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "GameFi Tokenomics: Worked Economy Model",
      description:
        "GameFi tokenomics worked through: a hypothetical economy model comparing reward designs, stress tests, token sinks and a tested reward contract.",
    },
    imageDir: "blogs/gamefi-tokenomics-economy-model",
    og: "og-gamefi-tokenomics-economy-model.webp",
    hero: {
      file: "gamefi-tokenomics-economy-model-hero.webp",
      alt: "GameFi tokenomics: a game economy where player rewards flow out of a reward reserve and token sinks such as crafting, repairs and entry fees burn or recycle tokens, with the reward budget linked to sink spending",
    },
    images: [
      {
        heading: "Base-Case Results for the Three Designs",
        after: "Three things stand out",
        file: "unspent-supply-per-player-three-designs.webp",
        alt: "Hypothetical GameFi economy model: unspent tokens per active player over 24 months for three reward designs, rising to 2,333 with a fixed monthly pool, 1,069 with a per-action reward and 437 with a sink-linked budget",
      },
      {
        heading: "Stress Test Results",
        after: "The bot result",
        file: "bot-farm-share-of-rewards.webp",
        alt: "GameFi stress test with a bot farm of 20% of players: bots take 34.9% of rewards with a per-action reward, 32.8% with a fixed pool and 9.1% with a sink-linked budget, per-account cap and forfeitable lock",
      },
      {
        heading: "How Smart Contracts Enforce the Economy",
        file: "gamefi-reward-contract-flow.webp",
        alt: "GameFi reward contract flow: the game server signs an activity voucher, the reward controller checks the claim window, signature, account cap and epoch budget, locks the reward for 30 days, then releases it or the anti-fraud team forfeits it, while sink spending is burned or recycled and sets the next budget",
      },
    ],
  },
  {
    key: "blog-application-specific-blockchain-architecture-cosmos",
    source:
      "blog-application-specific-blockchain-architecture-cosmos-seo/11-page-content.md",
    h1: "Application-Specific Blockchain Architecture on Cosmos",
    path: "/blogs/application-specific-blockchain-architecture-cosmos",
    navLabel: "Application-Specific Blockchain Architecture",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Application-Specific Blockchain Architecture",
      description:
        "Application-specific blockchain architecture on Cosmos, using data from six live chains: modules, validators, genesis, IBC trusting periods and upgrades.",
    },
    imageDir: "blogs/application-specific-blockchain-architecture-cosmos",
    og: "og-application-specific-blockchain-architecture-cosmos.webp",
    hero: {
      file: "application-specific-blockchain-architecture-cosmos-hero.webp",
      alt: "Application-specific blockchain architecture on Cosmos: custom and standard SDK modules on top of CometBFT consensus, a validator set and IBC light clients connecting to other chains",
    },
    images: [
      {
        heading: "What the module lists show",
        file: "cosmos-chain-module-composition.webp",
        alt: "Module composition of six live Cosmos SDK chains: standard modules shared by all six, optional components such as fee grants, packet forwarding, CosmWasm and IBC rate limits, and custom modules such as the dYdX order book and Celestia blob modules",
      },
      {
        heading: "Trusting periods: what 653 live clients show",
        file: "ibc-light-client-trusting-periods.webp",
        alt: "IBC light client trusting periods across 653 live Tendermint clients: 70% use two-thirds of the unbonding period, 74 use less than half and 12 use 95% or more",
      },
      {
        heading: "A Worked Architecture: Commodity Trade Settlement Appchain",
        file: "commodity-settlement-appchain-architecture.webp",
        alt: "Hypothetical commodity trade settlement appchain: membership, receipts and settlement modules, standard Cosmos SDK modules, 10 equal-power member validators and an IBC channel with rate limits for stablecoin payments",
      },
    ],
  },
  {
    key: "blog-how-tokenized-commodities-work",
    source: "blog-how-tokenized-commodities-work-seo/11-page-content.md",
    h1: "How Tokenized Commodities Work",
    path: "/blogs/how-tokenized-commodities-work",
    navLabel: "How Tokenized Commodities Work",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "How Tokenized Commodities Work: Custody to Redemption",
      description:
        "How tokenized commodities and tokenized gold work: allocated vs unallocated claims, custody, minting, transfer rules, redemption and when tranches fit.",
    },
    imageDir: "blogs/how-tokenized-commodities-work",
    og: "og-how-tokenized-commodities-work.webp",
    hero: {
      file: "how-tokenized-commodities-work-hero.webp",
      alt: "How tokenized commodities work: physical goods in a vault, the legal documents that define the holder's claim and the on-chain token are three separate layers; the token is only as strong as the custody and legal terms behind it",
    },
    images: [
      {
        heading: "What a Commodity-Backed Token Actually Represents",
        file: "commodity-token-claim-types.webp",
        alt: "Four claim types behind commodity-backed tokens, from strongest link to the goods to weakest: allocated title to specific bars, pool-allocated co-ownership of a bar pool, an unallocated contractual claim against the issuer, and an indirect financial interest such as a fund unit, note or SPV equity; each row shows what the holder has and where they stand if the issuer fails",
      },
      {
        heading: "The Tokenized Commodity Lifecycle, End to End",
        file: "tokenized-commodity-lifecycle.webp",
        alt: "Tokenized commodity lifecycle in nine stages: sourcing and eligibility, custody, independent verification, issuance against eligible holdings, distribution to onboarded investors, permissioned transfer, servicing and lifecycle events, redemption with tokens locked then burned after delivery, and program wind-down",
      },
      {
        heading: "Redemption and Settlement",
        file: "commodity-token-redemption-workflow.webp",
        alt: "Physical redemption workflow for a commodity token: request and eligibility check, tokens locked in redemption escrow, the custodian selects whole bars that fit within the locked tokens, goods are released or delivered, tokens are burned only after delivery is confirmed, then supply, bar list and investor register are reconciled; fractional remainders stay with the holder or settle in cash",
      },
      {
        heading: "Hypothetical Example: One Vault, Two Gold Programs",
        file: "one-vault-two-gold-programs.webp",
        alt: "Hypothetical example: one vault holds two segregated accounts; Program A is a 1:1 allocated gold token of 2,402.517 fine ounces with physical bar redemption, and Program B is a 12 million dollar inventory financing facility secured by 4,000 pledged ounces, split into a 9.6 million senior tranche and a 2.4 million junior tranche with margin call and enforcement LTV triggers",
      },
    ],
  },
  {
    key: "blog-defi-protocol-upgrades",
    source: "blog-defi-protocol-upgrades-seo/11-page-content.md",
    h1: "DeFi Protocol Upgrades",
    path: "/blogs/defi-protocol-upgrades",
    navLabel: "DeFi Protocol Upgrades",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "DeFi Protocol Upgrades: A Safe Release Process",
      description:
        "How to ship DeFi protocol upgrades safely: upgrade vs migrate vs fork, integrator impact, storage checks, governance, fork simulation and rollback limits.",
    },
    imageDir: "blogs/defi-protocol-upgrades",
    og: "og-defi-protocol-upgrades.webp",
    hero: {
      file: "defi-protocol-upgrades-hero.webp",
      alt: "DeFi protocol upgrades: a proxy keeps the address and stored state while governance points it at a new implementation after validation, fork simulation and a timelock; integrators, indexers and oracles around the protocol are part of the upgrade's blast radius",
    },
    images: [
      {
        heading: "Upgrade, Migrate or Fork?",
        file: "upgrade-migrate-or-fork.webp",
        alt: "Decision diagram for changing a live DeFi protocol: a parameter change uses a governed setter, a change that fits existing storage and behaviour is an in-place upgrade, a new accounting model or storage design is a migration to new contracts, and building your own protocol from existing code is a fork",
      },
      {
        heading: "The Blast Radius of a DeFi Upgrade",
        file: "defi-upgrade-blast-radius.webp",
        alt: "Blast radius of a DeFi upgrade: the upgraded pool sits among other protocol modules such as the configurator, oracle adapter and rate models, and outside integrators such as vaults, aggregators, liquidation bots, indexers and front-ends, each of which can break on removed functions, changed return values, new reverts or changed events",
      },
      {
        heading: "Testing an Upgrade Before It Ships",
        file: "upgrade-testing-layers.webp",
        alt: "Eight testing layers for a smart contract upgrade: storage and safety validation, upgrade-path unit tests, mainnet fork tests, state diff review, differential testing, integration tests, testnet rehearsal of the governance path, and re-simulation against current state before execution",
      },
      {
        heading: "A Hypothetical Upgrade, From Proposal to Verification",
        file: "hypothetical-upgrade-timeline.webp",
        alt: "Hypothetical 17-day upgrade timeline for a fictional lending protocol: specification, code freeze and storage validation, review and audit, a fork-test finding about a changed event, deployment and payload simulation, proposal, a 3-day vote, a 2-day timelock with daily re-simulation, execution with on-chain checks, and a week of heightened monitoring",
      },
    ],
  },
  {
    key: "blog-crypto-payment-processing",
    source: "blog-crypto-payment-processing-seo/11-page-content.md",
    h1: "How Crypto Payment Processing Works",
    path: "/blogs/crypto-payment-processing",
    navLabel: "Crypto Payment Processing",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Crypto Payment Processing: Checkout to Settlement",
      description:
        "How crypto payment processing works end to end: invoices, confirmations and reorgs, underpayments, settlement, refunds, compliance roles and security.",
    },
    imageDir: "blogs/crypto-payment-processing",
    og: "og-crypto-payment-processing.webp",
    hero: {
      file: "crypto-payment-processing-hero.webp",
      alt: "Crypto payment processing from checkout to settlement: quote and invoice, detect the transfer, confirm it under a per-chain rule, settle in crypto, stablecoins or fiat, and record it for accounting, compliance and tax",
    },
    images: [
      {
        heading: "The Payment Lifecycle as a State Machine",
        file: "crypto-payment-state-machine.webp",
        alt: "Crypto payment invoice state machine: awaiting payment moves to confirming when the full amount is seen and to paid when the confirmation rule is met and screening is clear, then the order is released and settled in a separate batch. Branches: partially paid, then underpaid if the window closes short; expired if nothing arrives, then late payment if funds arrive later; on hold when screening needs review, back to paid when cleared; reversed when a reorg drops a transaction counted as paid",
      },
      {
        heading:
          "Who Does What: Gateway, Merchant, Exchange, Custodian and Compliance Provider",
        file: "crypto-payment-responsibility-split.webp",
        alt: "A typical, not universal, split of crypto payment responsibilities: gateway software quotes, invoices, watches chains and sends webhooks; the merchant sets prices and refund policy, fulfils and keeps books; the exchange or off-ramp converts and pays out and verifies its own customers; the custodian holds keys and signs under policy; the compliance provider supplies screening and identity tools while the obligation stays with the regulated party",
      },
      {
        heading: "A Hypothetical End-to-End Flow, Step by Step",
        file: "crypto-payment-hypothetical-sequence.webp",
        alt: "Sequence diagram of the fictional Kestrel Supply example: the merchant checkout creates an invoice with an idempotency key, the gateway returns a 250 USDC quote and address valid for 30 minutes, the customer sends USDC on-chain, the gateway's watcher sees the transfer, screens the sender and waits 12 blocks, then sends a signed invoice.paid webhook; the merchant verifies, deduplicates, re-fetches and fulfils; a daily batch sweeps, converts and pays out by ACH through a settlement partner and the payout reference is recorded in the ledger",
      },
    ],
  },
  {
    key: "blog-blockchain-data-sharing-marketplace",
    source: "blog-blockchain-data-sharing-marketplace-seo/11-page-content.md",
    h1: "Blockchain Data Sharing for Data Marketplaces",
    path: "/blogs/blockchain-data-sharing-marketplace",
    navLabel: "Blockchain Data Sharing",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Data Sharing: Data Marketplace Architecture",
      description:
        "Blockchain data sharing for data marketplaces: what goes on-chain, catalogs, ODRL licences, provenance, access grants, revocation and audit logs.",
    },
    imageDir: "blogs/blockchain-data-sharing-marketplace",
    og: "og-blockchain-data-sharing-marketplace.webp",
    hero: {
      file: "blockchain-data-sharing-marketplace-hero.webp",
      alt: "Blockchain data sharing for a data marketplace: datasets, catalog, access gateway and delivery stay off-chain, while the ledger records listing IDs, manifest hashes, licence terms, payments, revocations and anchored audit-log roots",
    },
    images: [
      {
        heading: "Reference Architecture: What Runs On-Chain and Off-Chain",
        file: "data-marketplace-on-chain-off-chain-architecture.webp",
        alt: "Data marketplace reference architecture: providers onboard through identity verification and dataset ingestion that builds a manifest; the catalog indexes metadata and machine-readable licence policies for search; buyers sign in through enterprise single sign-on; the access gateway checks the licence and issues short-lived grants; the delivery API serves files, queries or compute results from encrypted storage; an append-only access log is batched into Merkle roots. The ledger below records listing IDs, manifest hashes, licence terms hashes, licence start and expiry, payments and revenue shares, revocations and the anchored log roots",
      },
      {
        heading: "Time-Limited Access, Revocation and Expiry",
        file: "data-access-grant-revocation-timeline.webp",
        alt: "Timeline of a 90-day dataset licence: the licence is recorded on day 0; the gateway issues 15-minute access grants on request; on day 40 the licence is revoked, and a grant issued minutes earlier is refused at the delivery API because revocation is re-checked there; new grants are refused; day 90 would have been the expiry. Files downloaded before revocation cannot be recalled, so licence terms, watermarking and audits cover reuse",
      },
      {
        heading: "A Hypothetical Enterprise Data Marketplace, Step by Step",
        file: "data-marketplace-hypothetical-sequence.webp",
        alt: "Sequence diagram of the fictional Harbourline Data Cooperative example: a terminal operator registers a dataset version with a manifest hash; the catalog publishes searchable metadata and a licence offer; the buyer searches and requests a 90-day licence; the licence and payment confirmation are recorded on the ledger; the access gateway issues short-lived grants and the buyer downloads through the delivery API; access events are logged and their Merkle root anchored; revenue shares are recorded and paid out; the licence expires or is revoked and further grants are refused",
      },
    ],
  },
  {
    key: "blog-how-decentralized-identity-works",
    source: "blog-how-decentralized-identity-works-seo/11-page-content.md",
    h1: "How Decentralized Identity Works",
    path: "/blogs/how-decentralized-identity-works",
    navLabel: "How Decentralized Identity Works",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "How Decentralized Identity Works: DIDs and VCs",
      description:
        "How decentralized identity works: DIDs and resolution, verifiable credentials, selective disclosure, revocation, wallet sign-in and what goes on-chain.",
    },
    imageDir: "blogs/how-decentralized-identity-works",
    og: "og-how-decentralized-identity-works.webp",
    hero: {
      file: "how-decentralized-identity-works-hero.webp",
      alt: "How decentralized identity works: an issuer signs a verifiable credential, the holder keeps it in a wallet and presents only the claims a verifier asks for, and the verifier checks the issuer's key, the signature, the credential's status and its own trust policy; personal data stays off-chain",
    },
    images: [
      {
        heading: "Issuers, Holders and Verifiers",
        file: "decentralized-identity-trust-triangle.webp",
        alt: "Decentralized identity roles: the issuer proofs the person and signs a verifiable credential with a key listed in its DID document; the holder's wallet stores the credential and creates a verifiable presentation bound to the verifier's nonce; the verifier resolves the issuer's DID, verifies signatures, checks the status list and its trust registry, then applies its own access policy. A ledger, if used, holds DID documents, key rotations, status list anchors or a trust registry, never personal data",
      },
      {
        heading: "The Credential Lifecycle: Issue, Present, Expire, Revoke",
        file: "verifiable-credential-lifecycle.webp",
        alt: "Verifiable credential lifecycle: identity proofing, issuance with validity dates and a status list index, storage in the holder's wallet, repeated presentations each bound to a fresh nonce, status checks by verifiers, then suspension, revocation or expiry, followed by re-issuance; issuer key rotation keeps old credentials verifiable only if the old key stays resolvable",
      },
      {
        heading: "A Hypothetical Enterprise Example, Step by Step",
        file: "decentralized-identity-hypothetical-sequence.webp",
        alt: "Sequence diagram of the fictional Calder Engineering example: Calder's HR system issues a site-contractor credential to the contractor's wallet; the client's contractor portal requests proof of an active certification with a nonce; the wallet discloses only the requested claims and signs a key-binding proof; the portal resolves Calder's issuer key, verifies signatures, checks the status list and its trusted-issuer list, and grants access by policy; later the credential expires or Calder revokes it and the next check fails",
      },
    ],
  },
  {
    key: "blog-blockchain-grant-management-process",
    source: "blog-blockchain-grant-management-process-seo/11-page-content.md",
    h1: "The Grant Management Process on Blockchain",
    path: "/blogs/blockchain-grant-management-process",
    navLabel: "Grant Management Process on Blockchain",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Grant Management Process: Budgets to Closeout",
      description:
        "The grant management process on blockchain: restricted budgets, awards, approvals, disbursement, reconciliation, closeout and what to keep human.",
    },
    imageDir: "blogs/blockchain-grant-management-process",
    og: "og-blockchain-grant-management-process.webp",
    hero: {
      file: "blockchain-grant-management-process-hero.webp",
      alt: "The grant management process with a blockchain record: applications and reviews stay in the grant system, while approved budgets, awards, payment approvals, payments and closeout are recorded as events that funders and auditors can check; evidence of impact still comes from people and documents, not the ledger",
    },
    images: [
      {
        heading: "The Grant Management Process, Stage by Stage",
        file: "grant-management-process-lifecycle.webp",
        alt: "Grant management process flow chart in ten stages: program design and budget, applicant registration and due diligence, application and review, approval and award, grant agreement, milestones, evidence review, payment authorization and execution, reporting and reconciliation, closeout and unused funds. Stages marked as people decide include due diligence, review, evidence review and disputes; stages marked as contract enforces include budget limits, award ceilings, approval thresholds and payment records",
      },
      {
        heading: "What Goes On-Chain and What Stays Off-Chain",
        file: "grant-program-on-chain-off-chain-architecture.webp",
        alt: "Grant program architecture: the grant portal, review workspace, document store, identity and sanctions screening, and the accounting system stay off-chain and hold personal and financial detail; the program contract on the ledger holds budget lines, award ceilings, agreement and evidence hashes, approval records, payment events and closeout events; a payment rail pays recipients in stablecoins or through a bank or payment partner; an indexer feeds funder dashboards and reconciliation into the general ledger",
      },
      {
        heading: "A Hypothetical Grant Program, Step by Step",
        file: "grant-program-hypothetical-sequence.webp",
        alt: "Sequence diagram of the fictional Larkspur Education Fund example: the fund sets a restricted school-meals budget line; applicants apply through the portal and reviewers score them; an award is recorded with the agreement hash and three milestones; the school submits milestone evidence; two reviewers accept it; the program officer requests the tranche, approvers approve and the treasury executes the payment; events feed the funder dashboard and accounting; at closeout the unpaid balance returns to the budget line or to the donor under the agreement",
      },
    ],
  },
  {
    key: "blog-interbank-reconciliation-permissioned-blockchain",
    source:
      "blog-interbank-reconciliation-permissioned-blockchain-seo/11-page-content.md",
    h1: "Interbank Reconciliation on a Permissioned Blockchain",
    path: "/blogs/interbank-reconciliation-permissioned-blockchain",
    navLabel: "Interbank Reconciliation on a Permissioned Blockchain",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Interbank Reconciliation on Blockchain",
      description:
        "Interbank reconciliation on a permissioned blockchain: a Hyperledger Fabric design that matches both banks' records without sharing the underlying data.",
    },
    imageDir: "blogs/interbank-reconciliation-permissioned-blockchain",
    og: "og-interbank-reconciliation-permissioned-blockchain.webp",
    hero: {
      file: "interbank-reconciliation-permissioned-blockchain-hero.webp",
      alt: "Interbank reconciliation on a permissioned blockchain: Bank A and Bank B each keep their own record of a payment in their own private collection; only salted hashes of each field reach the shared ledger, where chaincode compares them and records matched, break or one-sided; the money still settles over the existing payment rail",
    },
    images: [
      {
        heading:
          "A Hyperledger Fabric Reference Architecture for Interbank Reconciliation",
        file: "interbank-reconciliation-fabric-reference-architecture.webp",
        alt: "Hyperledger Fabric reference architecture for interbank reconciliation: inside each member bank, the payment hub and booking system feed an integration adapter that normalizes ISO 20022 fields and submits through the Fabric Gateway to the bank's own peers, which hold the shared channel ledger and the bank's implicit private collection; a certificate authority with an HSM issues the bank's identities; the network operator runs ordering nodes and the participant registry; ledger events flow back to each bank's reconciliation workbench; an optional auditor peer has read access to statuses and hashes",
      },
      {
        heading:
          "Choosing the Privacy Topology: Channels, Collections or Hashes",
        file: "fabric-privacy-topology-scaling.webp",
        alt: "Bar chart comparing how many private channels or collections a bank reconciliation network needs: with pairwise channels or pairwise collections the count is n times n minus one over two, which is 10 for 5 banks, 45 for 10 banks, 561 for 34 banks and 4,950 for 100 banks; with each bank's implicit collection and hash matching it equals the number of banks: 5, 10, 34 and 100, created automatically",
      },
      {
        heading: "Matching Both Sides on Hashes",
        file: "interbank-reconciliation-hash-matching-sequence.webp",
        alt: "Sequence diagram of hash matching: Bank A's adapter submits PostSide with the record in transient data, endorsed only by Bank A's peer, which writes each field to Bank A's implicit collection while the hashes go to the channel ledger; Bank B does the same with an amount that has charges deducted; Bank B calls Reconcile, chaincode compares the hashes field by field and records BREAK on amount; after investigation Bank B posts a corrected side as revision 2, Reconcile records MATCHED, and both workbenches close the item from the ledger events",
      },
    ],
  },
  {
    key: "blog-automated-liquidity-management-concentrated-liquidity",
    source:
      "blog-automated-liquidity-management-concentrated-liquidity-seo/11-page-content.md",
    h1: "Automated Liquidity Management",
    path: "/blogs/automated-liquidity-management-concentrated-liquidity",
    navLabel: "Automated Liquidity Management for Concentrated Liquidity",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Automated Liquidity Management for DeFi LPs",
      description:
        "Automated liquidity management for concentrated liquidity: when to rebalance, how much to swap, safe execution, keeper limits and monitoring.",
    },
    imageDir: "blogs/automated-liquidity-management-concentrated-liquidity",
    og: "og-automated-liquidity-management-concentrated-liquidity.webp",
    hero: {
      file: "automated-liquidity-management-concentrated-liquidity-hero.webp",
      alt: "Automated liquidity management for concentrated liquidity: a price line drifts towards the edge of a liquidity range; the rebalancer observes the pool, checks guards, decides whether moving pays, plans the swap and executes it privately, and the vault contract enforces limits on the keeper",
    },
    images: [
      {
        heading: "What an Automated Liquidity Manager Does",
        file: "automated-liquidity-manager-architecture.webp",
        alt: "Architecture of an automated liquidity manager: off-chain, an observer reads the pool's price, tick and liquidity, a TWAP and an external reference price; the policy decides to rebalance or hold with a reason; the planner computes new ticks, swap size, price limit and minimum amounts; the executor simulates on a fork and sends the transaction privately; on-chain, the vault contract checks keeper limits, then collects, removes, swaps and adds liquidity in the pool; a monitor indexes pool and vault events and raises alerts",
      },
      {
        heading: "Worked Example: Price Impact and Idle Inventory",
        file: "rebalance-swap-price-impact-idle-inventory.webp",
        alt: "Bar chart from the article's model: a vault holding 100 ETH re-centres a plus or minus 5% range at a price of 3,000 in a 0.05% pool; if the swap is sized ignoring its own price impact, the share of the vault left idle is 52.93% when the pool's active liquidity is 40,000, 36.58% at 200,000, 5.44% at 2,000,000 and 0.57% at 20,000,000; sizing the swap with impact leaves under one part in a million idle in every case",
      },
      {
        heading: "Executing the Rebalance Safely",
        file: "concentrated-liquidity-rebalance-execution-sequence.webp",
        alt: "Sequence diagram of a protected rebalance: the keeper simulates the exact transaction on a fork, then sends it through a private route; the vault checks the keeper role, cooldown, spot price against the TWAP and the new range limits; it collects fees and removes the old position from the pool, swaps with a price limit and checks the minimum output, adds liquidity to the new range with minimum amounts, checks idle inventory is under tolerance and emits a Rebalanced event that the monitor indexes",
      },
    ],
  },
  {
    key: "blog-blockchain-transaction-lifecycle-mobile-dapps",
    source:
      "blog-blockchain-transaction-lifecycle-mobile-dapps-seo/11-page-content.md",
    h1: "Blockchain Transaction Lifecycle in Mobile dApps",
    path: "/blogs/blockchain-transaction-lifecycle-mobile-dapps",
    navLabel: "Blockchain Transaction Lifecycle in Mobile dApps",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Transaction Lifecycle in dApps",
      description:
        "Blockchain transaction lifecycle in mobile dApps: track pending, replaced, dropped, reverted and reorged transactions with one status for app and push.",
    },
    imageDir: "blogs/blockchain-transaction-lifecycle-mobile-dapps",
    og: "og-blockchain-transaction-lifecycle-mobile-dapps.webp",
    hero: {
      file: "blockchain-transaction-lifecycle-mobile-dapps-hero.webp",
      alt: "Blockchain transaction lifecycle in a mobile dApp: after the wallet returns a hash, a backend tracker follows the transaction to one of five outcomes, confirmed, reverted, replaced, dropped or reorged and checked again, and the phone shows the same versioned status on screen, in the activity feed and in push notifications",
    },
    images: [
      {
        heading: "Where a Transaction's Status Lives in a Mobile dApp",
        file: "mobile-dapp-transaction-tracking-architecture.webp",
        alt: "Mobile dApp transaction tracking architecture: the wallet signs and returns a hash to the mobile app, which registers it with the backend API; a tracker worker reconciles each record against RPC nodes every block, checking receipts, the account nonce and block hashes, and writes versioned records and events to a database; events flow to a live stream for the open app, to a push service that sends content-free alerts through APNs and FCM, and to the activity feed; when the app resumes it asks the API for changes since its last version",
      },
      {
        heading: "The Blockchain Transaction Lifecycle, as Your App Sees It",
        file: "evm-transaction-lifecycle-states.webp",
        alt: "EVM transaction lifecycle states as an app tracks them: pending leads to confirmed if the hash has a successful receipt, to reverted if the receipt failed, to replaced if another transaction used the same nonce, classified as repriced, cancelled or replaced, and to dropped if no node has it after a grace period; dropped returns to pending if the signed transaction is rebroadcast; confirmed, reverted and replaced return to pending if a reorg removes their block; each included outcome becomes final once the block passes the chain's finality rule",
      },
      {
        heading:
          "Getting the Status to the Phone: Foreground, Background and Resume",
        file: "mobile-dapp-transaction-status-sync-sequence.webp",
        alt: "Sequence of status delivery to a phone: the app registers the hash and receives version 1 pending over the live stream; the user locks the phone and the stream closes; the tracker sees a receipt and records version 2 confirmed, and the push service sends one deduplicated alert; a delayed duplicate event is suppressed; when the user opens the app it asks for changes since version 1 and receives version 2; a late version 1 event arriving afterwards is ignored because its version is older",
      },
    ],
  },
  {
    key: "blog-tokenized-equity-administration",
    source: "blog-tokenized-equity-administration-seo/11-page-content.md",
    h1: "Equity Administration on a Tokenized Share Register",
    path: "/blogs/tokenized-equity-administration",
    navLabel: "Equity Administration on a Tokenized Share Register",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Equity Administration on a Tokenized Ledger",
      description:
        "Equity administration on a tokenized share register: grants, vesting, leavers, splits and repricing as events, reconciled with HR, payroll and cap table.",
    },
    imageDir: "blogs/tokenized-equity-administration",
    og: "og-tokenized-equity-administration.webp",
    hero: {
      file: "tokenized-equity-administration-hero.webp",
      alt: "Equity administration on a tokenized share register: grants, status changes, exercises, splits and repricings arrive as Open Cap Table Format events; the register applies the plan's rules and produces holdings, grants and the plan pool; a permissioned share token mints, burns and transfers only what the register approves, and a daily reconciliation compares the two",
    },
    images: [
      {
        heading: "An Event Model for Employee Equity",
        file: "equity-administration-event-model.webp",
        alt: "Event model for tokenized equity administration: the HR system sends effective-dated status changes, the board and plan administrator send grants, repricings, pool changes and corporate actions, and employees request exercises; every input becomes an Open Cap Table Format transaction with an idempotency id and is validated against the OCF schemas; the register applies plan rules, generates cancellations and returns to pool with deterministic ids, and emits approved operations to the share token, data to payroll and finance, and an OCF export for cap table software",
      },
      {
        heading: "Termination and the post-termination exercise window",
        file: "employee-option-termination-exercise-window.webp",
        alt: "Timeline of the test case: a 48,000-option grant starts on 1 January 2024 with a one-year cliff; 12,000 options vest on 1 January 2025 and 1,000 more each month; the employee resigns on 15 July 2025 with 18,000 vested; the register cancels 30,000 unvested options and returns them to the plan pool; the three-month voluntary exercise window closes on 15 October 2025, after which an exercise is refused",
      },
      {
        heading: "Reconciliation: Keeping the Records in Agreement",
        file: "equity-register-three-way-reconciliation.webp",
        alt: "Three-way reconciliation for a tokenized equity register: the HR system's employment status is checked against grants in the register, and the register's holdings per holder and stock class are checked against balances replayed from the share token; breaks are typed as missing on chain, quantity mismatch or unexpected on chain; on a break, transfers in that class are frozen, the cause is found in the event history, and a new approved event corrects it",
      },
    ],
  },
  {
    key: "blog-agricultural-data-platform-sustainability",
    source:
      "blog-agricultural-data-platform-sustainability-seo/11-page-content.md",
    h1: "Agricultural Data Platforms for Sustainability",
    path: "/blogs/agricultural-data-platform-sustainability",
    navLabel: "Agricultural Data Platforms for Sustainability",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Agricultural Data Platform for Sustainability",
      description:
        "Agricultural data platform design for farm sustainability data: producer consent under new ownership laws, comparable soil records and claims buyers trust.",
    },
    imageDir: "blogs/agricultural-data-platform-sustainability",
    og: "og-agricultural-data-platform-sustainability.webp",
    hero: {
      file: "agricultural-data-platform-sustainability-hero.webp",
      alt: "Agricultural data platform for sustainability: farm records such as practice logs, soil tests and field boundaries flow into the platform; a consent registry records which recipient may use which data for which purpose and whether sale is allowed; a release gate checks consent, aggregation rules and evidence before anything reaches a verifier, buyer or researcher",
    },
    images: [
      {
        heading: "Recording Data Is Not the Same as Proving It",
        file: "farm-sustainability-evidence-levels.webp",
        alt: "Four evidence levels for farm sustainability data: self-reported, where the farm states it; documented, supported by third-party records such as invoices or equipment logs; independently measured, such as a lab result from a sample taken under a committed sampling plan; independently verified, reviewed and accepted by a verifier or certifier; a blockchain record makes each level tamper-evident but does not raise its level",
      },
      {
        heading:
          "Aggregated Data Is Only Aggregated If No Farm Can Be Identified",
        file: "farm-data-aggregation-release-gate.webp",
        alt: "Aggregation release gate results from the article's tests: a two-farm total is withheld because either farm can subtract its own figure; a three-farm total where one farm supplies 81.8 percent is withheld because the total is effectively that farm's number; a three-farm total with no dominant farm is released; thresholds of three producers and a 60 percent maximum share are policy parameters",
      },
      {
        heading: "Reference Architecture",
        file: "agricultural-data-platform-reference-architecture.webp",
        alt: "Reference architecture for an agricultural sustainability data platform: farm management software, labs, equipment and remote sensing feed records through APIs, file imports and oracles into encrypted off-chain storage; a permissioned ledger holds the evidence index of hashes and signers, the consent registry and credential status, with optional anchoring to a public chain; a release gate checks consent, aggregation rules and claim evidence before data or credentials reach verifiers, buyers and researchers",
      },
    ],
  },
  {
    key: "blog-crypto-exchange-customer-risk-rating",
    source: "blog-crypto-exchange-customer-risk-rating-seo/11-page-content.md",
    h1: "Customer Risk Rating for Crypto Exchanges",
    path: "/blogs/crypto-exchange-customer-risk-rating",
    navLabel: "Customer Risk Rating for Crypto Exchanges",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Customer Risk Rating for Crypto Exchanges",
      description:
        "Customer risk rating for crypto exchanges: which KYC, wallet, monitoring and Travel Rule signals to score, how ratings drive controls, with tested code.",
    },
    imageDir: "blogs/crypto-exchange-customer-risk-rating",
    og: "og-crypto-exchange-customer-risk-rating.webp",
    hero: {
      file: "crypto-exchange-customer-risk-rating-hero.webp",
      alt: "Customer risk rating for a crypto exchange: KYC, wallet screening, transaction monitoring and Travel Rule results feed a rating service that stores a low, medium or high rating with reasons and a model version; the rating sets withdrawal limits, monitoring thresholds, enhanced due diligence and review dates; sanctions screening runs separately and blocks regardless of rating",
    },
    images: [
      {
        heading:
          "Where the Rating Sits in an Exchange's Compliance Architecture",
        file: "customer-risk-rating-architecture.webp",
        alt: "Customer risk rating architecture: KYC and KYB, wallet screening, transaction monitoring, the Travel Rule gateway and case management publish events to a rating service, which applies each event once, re-rates the customer and writes an append-only history; it publishes ratings to a store that the withdrawal path reads by key lookup, and sets limits, monitoring multipliers, enhanced due diligence tasks and review dates; sanctions screening is a separate blocking control on the withdrawal path",
      },
      {
        heading: "Risk Signals Are Not Findings",
        file: "crypto-risk-signals-vs-findings.webp",
        alt: "Risk signals are not findings: a wallet exposure score is a provider's assessment of where funds came from; a monitoring alert is a pattern worth reviewing; a customer risk rating decides how closely to watch a customer; only a person's investigation leads to a suspicious activity determination and a SAR filing decision",
      },
      {
        heading: "Changing the Model Without Surprises",
        file: "customer-risk-rating-model-migration.webp",
        alt: "Migration matrix from the article's test on 10,000 synthetic customers when thresholds drop from 30 and 60 to 25 and 55: 8,612 stay low, 220 move from low to medium, 1,050 stay medium, 24 move from medium to high, 94 stay high, and no customer moves down",
      },
    ],
  },
  {
    key: "blog-blockchain-loan-management-system",
    source: "blog-blockchain-loan-management-system-seo/11-page-content.md",
    h1: "Blockchain Loan Management System for P2P Lending",
    path: "/blogs/blockchain-loan-management-system",
    navLabel: "Blockchain Loan Management System for P2P Lending",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Loan Management System Design",
      description:
        "Blockchain loan management system design for P2P lending: repayment schedules, payment allocation, exact lender splits, ACH returns and stablecoin payouts.",
    },
    imageDir: "blogs/blockchain-loan-management-system",
    og: "og-blockchain-loan-management-system.webp",
    hero: {
      file: "blockchain-loan-management-system-hero.webp",
      alt: "Blockchain loan management system for P2P lending: a borrower payment enters the off-chain servicing engine, which applies it to fees, interest and principal and splits the lender share to the cent; the payout contract holds each posting until the bank return window passes, then lenders claim",
    },
    images: [
      {
        heading: "What goes on-chain and what stays off-chain",
        file: "p2p-lending-on-chain-off-chain-split.webp",
        alt: "On-chain and off-chain split for a P2P lending platform: borrower identity, credit data, underwriting decisions and all schedule, interest and allocation calculations stay off-chain and encrypted; note ownership, payment events referenced by opaque IDs, lender payouts and a hash of each servicing period's ledger go on-chain",
      },
      {
        heading: "Paying Lenders: Exact Pro-Rata Splits",
        file: "p2p-lending-exact-lender-split.webp",
        alt: "Splitting a $328.70 payment across seven notes: rounding each share separately pays out $328.71 because two shares of exactly 8,217.5 cents both round up; the largest remainder method gives each note the floor of its share and hands the leftover cents to the largest remainders, with ties broken by note ID, paying exactly $328.70",
      },
      {
        heading: "When a Bank Payment Comes Back",
        file: "p2p-lending-ach-return-payout-hold.webp",
        alt: "Lender payouts and ACH returns: a posting is held until the short return window has passed; an R01 insufficient-funds return inside the window cancels the posting and refunds the servicer; after release lenders can claim; an unauthorized-debit return up to 60 days later takes back unclaimed amounts and records the rest as a debt netted from the lender's next payout",
      },
    ],
  },
  {
    key: "blog-medical-device-traceability-data-validation",
    source:
      "blog-medical-device-traceability-data-validation-seo/11-page-content.md",
    h1: "Medical Device Traceability: UDI Data Validation Guide",
    path: "/blogs/medical-device-traceability-data-validation",
    navLabel: "Medical Device Traceability Data Validation",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Medical Device Traceability: UDI Data Validation Guide",
      description:
        "Validate medical device traceability data before a recall or blockchain project: tested UDI script, supplier lots, genealogy and a rule matrix.",
    },
    imageDir: "blogs/medical-device-traceability-data-validation",
    og: "og-medical-device-traceability-data-validation.webp",
    hero: {
      file: "medical-device-traceability-data-validation-hero.webp",
      alt: "Medical device traceability data validation: UDI, supplier lot, genealogy and distribution records are checked in the systems that own them, failures go to an exception queue, and only approved records are anchored on a ledger",
    },
    images: [
      {
        heading: "Why Source Data Validation Comes First",
        file: "medical-device-traceability-validation-workflow.webp",
        alt: "Medical device traceability validation workflow: supplier records pass receiving validation, then component genealogy and manufacturing records are checked, then finished-device UDI validation and distribution reconciliation; records that fail any check go to an exception queue for quarantine, review and correction at the source; only records that pass the validation gate become approved ledger events, and the ledger records them without validating the source data",
      },
    ],
  },
  {
    key: "blog-walletconnect-deep-link-testing",
    source: "blog-walletconnect-deep-link-testing-seo/11-page-content.md",
    h1: "How to Test WalletConnect Deep Links in Web3 Mobile Apps",
    path: "/blogs/walletconnect-deep-link-testing",
    navLabel: "WalletConnect Deep Link Testing",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "WalletConnect Deep Link Testing",
      description:
        "How to test WalletConnect deep links in iOS and Android Web3 apps: Universal Links, App Links, cold starts, duplicate callbacks and transaction safety.",
    },
    imageDir: "blogs/walletconnect-deep-link-testing",
    og: "og-walletconnect-deep-link-testing.webp",
    hero: {
      file: "walletconnect-deep-link-testing-hero.webp",
      alt: "WalletConnect deep link testing for Web3 mobile apps: a dApp opens a wallet through a deep link or universal link, the user approves or rejects, the wallet returns the user, and the dApp checks the real request status on iOS and Android",
    },
    images: [
      {
        heading: "How the Mobile Wallet Handoff Works",
        file: "walletconnect-mobile-handoff-lifecycle.webp",
        alt: "WalletConnect mobile handoff lifecycle: the dApp persists the pending request and opens the wallet through a deep link or universal link; the user approves, rejects or abandons in the wallet; the wallet returns the user by opening the dApp's redirect link, which carries no result; the wallet's response travels separately over the encrypted WalletConnect relay, or inside universal links in Link Mode; the dApp matches the response to the pending request and session, checks expiry and ignores duplicates, then tracks any transaction on chain before showing confirmed, rejected, expired or still pending",
      },
    ],
  },
  {
    key: "blog-ethereum-validator-disaster-recovery",
    source: "blog-ethereum-validator-disaster-recovery-seo/11-page-content.md",
    h1: "Ethereum Validator Disaster Recovery Without Slashing",
    path: "/blogs/ethereum-validator-disaster-recovery",
    navLabel: "Ethereum Validator Disaster Recovery",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Ethereum Validator Disaster Recovery Without Slashing",
      description:
        "Recover a failed Ethereum validator safely: quick checklist, 13-step failover, client commands, a tested EIP-3076 history check and 18 drill scenarios.",
    },
    imageDir: "blogs/ethereum-validator-disaster-recovery",
    og: "og-ethereum-validator-disaster-recovery.webp",
    hero: {
      file: "ethereum-validator-disaster-recovery-hero.webp",
      alt: "Ethereum validator disaster recovery: the original signer is stopped and isolated, its slashing-protection history is exported and validated in the EIP-3076 format, and a single replacement signer takes over with doppelganger protection and monitoring",
    },
    images: [
      {
        heading: "How to Safely Recover an Ethereum Validator",
        file: "validator-single-signer-recovery.webp",
        alt: "Single-active-signer recovery architecture: host A, the original validator signer, is stopped, disabled and isolated, with its keys and snapshots removed, and the chain must show at least two epochs of missed attestations; its slashing-protection history is exported after the stop and validated as an EIP-3076 file, checking the format version, the genesis validators root, that the public keys match the inventory, that the newest entry matches the stop time and the checksum; history is imported into host B first, then the keys, and host B starts with doppelganger protection as the only active signer; redundant beacon nodes and execution clients hold no keys; post-recovery monitoring watches duties, slashing-protection errors, clock sync and any process on the old host; a direct path that would leave host A and host B signing at the same time is marked as never allowed",
      },
    ],
  },
  {
    key: "blog-cross-chain-crypto-transfer-reconciliation",
    source:
      "blog-cross-chain-crypto-transfer-reconciliation-seo/11-page-content.md",
    h1: "How to Reconcile Cross-Chain Crypto Transfers for Tax Reporting",
    path: "/blogs/cross-chain-crypto-transfer-reconciliation",
    navLabel: "Cross-Chain Transfer Reconciliation",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Cross-Chain Crypto Transfer Reconciliation",
      description:
        "How crypto tax systems match bridge transfers across chains: protocol message IDs, token mapping, fees, failed bridges, cost-basis provenance and tests.",
    },
    imageDir: "blogs/cross-chain-crypto-transfer-reconciliation",
    og: "og-cross-chain-transfer-reconciliation.webp",
    hero: {
      file: "cross-chain-transfer-reconciliation-hero.webp",
      alt: "Cross-chain crypto transfer reconciliation: a source-chain burn or lock and a destination-chain mint or release are linked by a bridge message ID, checked against a token mapping and recorded fee, and joined by a reconciliation engine into one transfer that carries the original cost-basis lot",
    },
    images: [
      {
        heading: "How Cross-Chain Crypto Transfer Matching Works",
        file: "cross-chain-matching-flow.webp",
        alt: "Hypothetical cross-chain matching flow: on the source chain, lot L1 is burned in transaction 0xa1 for 1,000,000,000 base units with message ID m-71 and a recorded fee of 200,000; on the destination chain, transaction 0xd4 mints 999,800,000 base units with the same message ID; the reconciliation engine checks the shared message ID, the approved token mapping between the two contracts, that sent minus fee equals received, and that both legs are final, then records a confirmed match that carries lot L1 with both transaction references; without a message ID the result is only probable, and conflicting evidence goes to human review",
      },
    ],
  },
  {
    key: "blog-blockchain-indexer-testing",
    source: "blog-blockchain-indexer-testing-seo/11-page-content.md",
    h1: "How to Test Blockchain Indexers: Reorgs, Event Replay and Consistency",
    path: "/blogs/blockchain-indexer-testing",
    navLabel: "Blockchain Indexer Testing",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Indexer Testing: Reorgs and Replay",
      description:
        "How to test blockchain indexers: reorg rollback, duplicate and missing events, replay and backfill, reconciliation, plus a 22-scenario test matrix.",
    },
    imageDir: "blogs/blockchain-indexer-testing",
    og: "og-blockchain-indexer-testing.webp",
    hero: {
      file: "blockchain-indexer-testing-hero.webp",
      alt: "Blockchain indexer testing: blocks and logs flow from the chain through the indexer, which decodes events and applies rules, into a database of entities and checkpoints that serves the API and app; tests cover reorg rollback, idempotent writes, gap detection and a clean-rebuild comparison",
    },
    images: [
      {
        heading: "What Can Go Wrong in a Blockchain Indexer",
        file: "indexer-reorg-rollback-replay.webp",
        alt: "Hypothetical reorg handled by an indexer: the indexer has stored blocks 97 to 100, with block 99 as hash 0xa1 and block 100 as hash 0xb2; the network switches to a branch where block 99 is 0xc3 and block 100 is 0xd4, both built on block 98; when block 101 arrives its parent hash does not match the stored block 100, so the indexer walks back to common ancestor 98, deletes rows from 0xa1 and 0xb2, replays 0xc3, 0xd4 and 101, and the test asserts that no rows reference the orphaned hashes and the database equals a clean rebuild",
      },
      {
        heading: "A Testing Strategy for Blockchain Indexers",
        file: "indexer-test-harness-clean-rebuild.webp",
        alt: "Indexer test harness: a local chain such as Anvil, which can reorganise blocks on demand, feeds a fault-injecting RPC proxy that drops connections, returns empty or range-limited responses and serves lagging data; the indexer under test reads through the proxy and writes database A, while a clean indexer reads the same chain with no faults and writes database B; a comparison of table hashes at the same block passes only if the two databases match",
      },
    ],
  },
  {
    key: "blog-offline-blockchain-ticketing",
    source: "blog-offline-blockchain-ticketing-seo/11-page-content.md",
    h1: "Offline Blockchain Sports Ticketing: Preventing Duplicate Entry",
    path: "/blogs/offline-blockchain-ticketing",
    navLabel: "Offline Blockchain Ticketing",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Offline Blockchain Ticketing for Stadiums",
      description:
        "Offline blockchain ticketing for stadiums: online vs offline validation, duplicate entry across scanners, sync, refunds and post-event reconciliation.",
    },
    imageDir: "blogs/offline-blockchain-ticketing",
    og: "og-offline-blockchain-ticketing.webp",
    hero: {
      file: "offline-blockchain-ticketing-hero.webp",
      alt: "Offline blockchain sports ticketing: blockchain holds ticket ownership, a central access-control service prepares admission data, stadium scanners validate locally when the network fails and queue their scans, and the scans are uploaded, checked for duplicates and reconciled after reconnection",
    },
    images: [
      {
        heading:
          "The Duplicate-Entry Problem: When Two Scanners Accept One Ticket",
        file: "offline-duplicate-entry-two-gates.webp",
        alt: "Hypothetical duplicate entry at two disconnected gates: both scanners sync at 14:05 and show ticket T-4471 as not admitted; the network fails at 14:20; gate 3 accepts the ticket at 14:31:10 and gate 9 accepts a copy at 14:31:40 because neither has seen the other's scan; at 14:48 both reconnect and upload, and the server flags a conflict, but the second entry has already happened",
      },
      {
        heading: "Designing a Reliable Scanner Synchronization Architecture",
        file: "offline-ticketing-sync-architecture.webp",
        alt: "Offline ticketing architecture in three layers: in the blockchain layer, ticket issuance and ownership records and, after reconciliation, appropriate record updates such as attendance badges; in the central access-control layer, the event ticketing backend, duplicate and conflict detection and central reconciliation; in the local scanner layer, scanner data synchronization, local admission validation, a scan event queue and reconnection with event upload. Scanners never contact the blockchain at the gate",
      },
    ],
  },
  {
    key: "blog-loan-tape-data-validation",
    source: "blog-loan-tape-data-validation-seo/11-page-content.md",
    h1: "Loan Tape Data Validation for Tokenized Private Credit",
    path: "/blogs/loan-tape-data-validation",
    navLabel: "Loan Tape Data Validation",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Loan Tape Data Validation for Private Credit",
      description:
        "Loan tape data validation for tokenized private credit: reconciliation, field, cross-field and cross-time checks, lineage and approval before waterfalls.",
    },
    imageDir: "blogs/loan-tape-data-validation",
    og: "og-loan-tape-data-validation.webp",
    hero: {
      file: "loan-tape-data-validation-hero.webp",
      alt: "Loan tape data validation for tokenized private credit: servicer data is reconciled, checked field by field, across fields and across periods, then approved and versioned before the off-chain waterfall calculation and the on-chain distribution",
    },
    images: [
      {
        heading: "Five Types of Loan Tape Validation",
        file: "loan-tape-validation-check-types.webp",
        alt: "Five types of loan tape validation: reconciliation checks compare tape totals with the source system; field-specific checks test presence, format, range and duplicates; cross-field checks find contradictions such as a loan marked current at 95 days past due; sense checks review distributions and outliers; cross-time checks roll each loan forward from the previous period. Each result is a pass, a warning for human review or a hard failure that blocks the period",
      },
      {
        heading: "Building a Loan Tape Validation Pipeline",
        file: "loan-tape-validation-pipeline.webp",
        alt: "Loan tape validation pipeline: servicer source systems feed secure loan tape ingestion, then schema and field validation, then cross-system reconciliation, then exception review and approval, then versioned validated data, then the off-chain waterfall calculation. Only after that does the approved distribution reach the on-chain contract, which checks invariants on the approved figures but cannot independently verify the original loan records",
      },
    ],
  },
  {
    key: "blog-crypto-travel-rule-implementation",
    source: "blog-crypto-travel-rule-implementation-seo/11-page-content.md",
    h1: "Crypto Travel Rule Implementation: How Exchanges Share Transfer Data",
    path: "/blogs/crypto-travel-rule-implementation",
    navLabel: "Crypto Travel Rule Implementation",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Crypto Travel Rule Implementation Guide",
      description:
        "How exchanges implement the crypto Travel Rule: counterparty checks, originator and beneficiary data, messaging, unhosted wallets and failure handling.",
    },
    imageDir: "blogs/crypto-travel-rule-implementation",
    og: "og-crypto-travel-rule-implementation.webp",
    hero: {
      file: "crypto-travel-rule-implementation-hero.webp",
      alt: "Crypto Travel Rule implementation: an exchange classifies the destination, identifies the counterparty, validates and screens originator and beneficiary data, sends it through a secure messaging layer, then releases the on-chain transfer and reconciles it to the compliance record",
    },
    images: [
      {
        heading: "The Travel Rule Transfer Lifecycle",
        file: "travel-rule-data-exchange-architecture.webp",
        alt: "Travel Rule data exchange architecture: in the off-chain compliance lane, the originating exchange passes customer data to compliance validation and screening, then a secure messaging layer delivers it to the beneficiary exchange. In the separate on-chain lane, the signed withdrawal is broadcast to the blockchain and detected as a deposit. A reconciliation step links the internal transfer ID, the message ID and the transaction hash; the hash alone does not prove the data was exchanged",
      },
      {
        heading:
          "Travel Rule System Architecture: Components Developers Need to Build",
        file: "travel-rule-system-components.webp",
        alt: "Travel Rule system components: sanctions and address screening feeds a versioned compliance policy engine, customer identity feeds the transfer orchestration service, and a counterparty directory supplies endpoints to a messaging adapter that reaches external Travel Rule networks; orchestration asks the policy engine for decisions and writes holds, decisions and records to case management, an audit log, encrypted storage and monitoring",
      },
    ],
  },
  {
    key: "blog-how-to-test-passkey-based-crypto-wallets",
    source:
      "blog-how-to-test-passkey-based-crypto-wallets-seo/11-page-content.md",
    h1: "How to Test Passkey-Based Crypto Wallets: A Security Testing Checklist",
    path: "/blogs/how-to-test-passkey-based-crypto-wallets",
    navLabel: "How to Test Passkey-Based Crypto Wallets",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "How to Test Passkey-Based Crypto Wallets",
      description:
        "Security testing checklist for passkey crypto wallets: WebAuthn ceremony checks, transaction binding, P-256 verifier tests, ERC-4337 and signer lifecycle.",
    },
    imageDir: "blogs/how-to-test-passkey-based-crypto-wallets",
    og: "og-how-to-test-passkey-based-crypto-wallets.webp",
    hero: {
      file: "how-to-test-passkey-based-crypto-wallets-hero.webp",
      alt: "Testing a passkey-based crypto wallet in four layers: the WebAuthn ceremony, the transaction the signature commits to, the P-256 signature verifier, and the smart account's validation logic, each with its own negative tests",
    },
    images: [
      {
        heading: "Map the Passkey Wallet Authentication Flow",
        file: "passkey-wallet-verifier-responsibility-map.webp",
        alt: "Passkey wallet flow and who checks what: the wallet interface builds the transaction and shows recipient, amount and network; the authenticator verifies the user with a biometric or PIN and signs the authenticator data and a hash of the client data; a backend verifier checks origin, RP ID hash, challenge, session, UP and UV flags and the counter; a smart account checks that the challenge equals the operation hash, the ceremony type, the flags and the P-256 signature, and often does not check origin or RP ID",
      },
      {
        heading: "Test Transaction Authorization, Not Just Wallet Login",
        file: "passkey-transaction-authorization-binding.webp",
        alt: "How a passkey signature authorises a specific transaction: the account, chain ID, verifying contract, nonce, call data, fee fields and validity window are hashed into a digest; the digest becomes the WebAuthn challenge inside the client data; the authenticator signs it with P-256; the verifier recomputes the digest from the operation it is about to execute and compares. Changing the recipient, amount, chain, nonce or call data, or reusing a login assertion, must fail",
      },
    ],
  },
  {
    key: "blog-food-cold-chain-temperature-excursions",
    source:
      "blog-food-cold-chain-temperature-excursions-seo/11-page-content.md",
    h1: "How to Handle Food Cold Chain Temperature Excursions",
    path: "/blogs/food-cold-chain-temperature-excursions",
    navLabel: "Food Cold Chain Temperature Excursions",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Food Cold Chain Temperature Excursion Guide",
      description:
        "What to do when a refrigerated food shipment or cold room goes out of range: hold the product, investigate, get a qualified assessment, and document it.",
    },
    imageDir: "blogs/food-cold-chain-temperature-excursions",
    og: "og-food-cold-chain-temperature-excursions.webp",
    hero: {
      file: "food-cold-chain-temperature-excursions-hero.webp",
      alt: "Food cold chain temperature excursion handling: a refrigerated shipment's sensor raises an alert, the affected lots are identified and held, the readings and product temperatures are checked, a qualified individual decides, and the decision and corrective actions are recorded",
    },
    images: [
      {
        heading: "Air Temperature Is Not Product Temperature",
        file: "food-cold-chain-air-vs-product-temperature.webp",
        alt: "Where temperature is measured in a refrigerated trailer: the refrigeration unit's return air sensor reads air near the unit and floor, a logger near the doors reacts to door openings, while product temperature is measured with a probe in the product, a thermometer between cases or an infrared reading of sealed packaging at loading and receiving",
      },
      {
        heading: "What to Do When a Temperature Excursion Occurs",
        file: "food-temperature-excursion-response-workflow.webp",
        alt: "Temperature excursion response workflow for food: detect and record the alert, identify the shipment and lot codes, place product on hold, preserve raw readings and check the sensor, establish magnitude and duration and measure product temperature, have a qualified individual assess the food, then document the decision and corrective actions and update the traceability record",
      },
      {
        heading: "Where IoT, EPCIS and a Shared Ledger Fit",
        file: "food-cold-chain-iot-epcis-ledger-layers.webp",
        alt: "Four layers of cold chain temperature evidence: sensors and loggers measure at a point and time; a monitoring platform stores raw readings and routes alerts; EPCIS 2.0 events share temperature summaries tied to lots and locations with a link to raw data; a permissioned ledger keeps tamper-evident fingerprints and signatures across companies. None of them decides whether the food is safe",
      },
    ],
  },
  {
    key: "blog-ibc-relayer-troubleshooting",
    source: "blog-ibc-relayer-troubleshooting-seo/11-page-content.md",
    h1: "IBC Relayer Troubleshooting: Stuck Packets, Timeouts, Client Errors",
    path: "/blogs/ibc-relayer-troubleshooting",
    navLabel: "IBC Relayer Troubleshooting",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "IBC Relayer Troubleshooting: Stuck Packets",
      description:
        "Learn how to diagnose stuck IBC packets, relayer backlogs, timeouts, and expired clients on Cosmos chains with practical Hermes troubleshooting steps.",
    },
    imageDir: "blogs/ibc-relayer-troubleshooting",
    og: "og-ibc-relayer-troubleshooting.webp",
    hero: {
      file: "ibc-relayer-troubleshooting-hero.webp",
      alt: "IBC relayer troubleshooting: a relayer carries packets and proofs between a source chain and a destination chain, each verifying the other with a light client; the four checks are relayer health, client status, channel state and pending packets",
    },
    images: [
      {
        heading: "How an IBC Packet Moves, and Where It Can Stall",
        file: "ibc-packet-lifecycle-stall-points.webp",
        alt: "IBC classic packet lifecycle: the source chain stores a packet commitment; a relayer submits MsgRecvPacket with a commitment proof and the destination writes a receipt and acknowledgement; the relayer returns MsgAcknowledgement and the source deletes the commitment. If the deadline passes first, MsgTimeout with a proof that no receipt exists deletes the commitment instead. Packets stall before receipt (pending-sends) or before the acknowledgement returns (pending-acks)",
      },
      {
        heading: "A Triage Order for IBC Relayer Problems",
        file: "ibc-relayer-triage-order.webp",
        alt: "Triage order for IBC relayer problems: first relayer health (config, logs, fees, wallet, nodes), then client status (active, expired or frozen), then connection and channel state, then pending packets and acknowledgements, then timeouts; only then clear packets, change configuration or start a recovery",
      },
      {
        heading: "Step 2: Check Client Status Before Anything Else",
        file: "ibc-expired-vs-frozen-client.webp",
        alt: "Expired versus frozen IBC light client: an expired client missed updates for longer than its trusting period, an operational failure; a frozen client received evidence of misbehaviour such as conflicting headers, a possible security event; relayers cannot update either, and both are recovered by a governance proposal with MsgRecoverClient on the host chain",
      },
    ],
  },
  {
    key: "blog-pharmaceutical-traceability-drill",
    source: "blog-pharmaceutical-traceability-drill-seo/11-page-content.md",
    h1: "How to Run a Pharmaceutical Supply Chain Traceability Drill",
    path: "/blogs/pharmaceutical-traceability-drill",
    navLabel: "Pharmaceutical Traceability Drill",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Pharma Mock Recall & Traceability Drill Guide",
      description:
        "How to run a pharmaceutical mock recall that tests lot distribution records, DSCSA transaction information and partner responses, with a checklist.",
    },
    imageDir: "blogs/pharmaceutical-traceability-drill",
    og: "og-pharmaceutical-traceability-drill.webp",
    hero: {
      file: "pharmaceutical-traceability-drill-hero.webp",
      alt: "Pharmaceutical traceability drill: one lot is traced from manufacturer through a 3PL distribution center and wholesaler to pharmacies, with distribution records, transaction information and EPCIS events retrieved and compared at each handoff during a simulated recall",
    },
    images: [
      {
        heading: "What Is a Pharmaceutical Supply Chain Traceability Drill?",
        file: "pharmaceutical-traceability-drill-steps.webp",
        alt: "Five steps of a pharmaceutical traceability drill: select a product, lot and scenario; reconstruct the distribution history; test trading-partner data exchange; measure response and record retrieval; document gaps and corrective actions, then repeat with a different lot or partner set",
      },
      {
        heading: "Two Record Paths a Drill Should Test",
        file: "pharmaceutical-recall-two-record-paths.webp",
        alt: "Two record paths in a pharmaceutical recall drill: lot-level distribution records under 21 CFR 211.150 and 211.196 drive the recall notification list, while DSCSA transaction information with package-level identifiers must be provided to FDA or state officials on request within 1 business day and no more than 48 hours for manufacturers and wholesale distributors",
      },
      {
        heading: "Where Blockchain Can Support Pharmaceutical Traceability",
        file: "pharmaceutical-traceability-ledger-role.webp",
        alt: "Where a shared ledger fits in pharmaceutical traceability: it can add shared event evidence, document fingerprints, signed and timestamped records and a cross-organization audit trail; it does not correct source data, replace EPCIS exchange, make a company DSCSA compliant, replace the quality system or guarantee a recall succeeds",
      },
    ],
  },
  {
    key: "blog-blockchain-property-records",
    source: "blog-blockchain-property-records-seo/11-page-content.md",
    h1: "Blockchain Property Records: What Real Estate Agents Can Verify",
    path: "/blogs/blockchain-property-records",
    navLabel: "Blockchain Property Records",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Property Records vs Title Search",
      description:
        "What a blockchain property record proves, what still needs a title search, and how brokerages can use hash-based document checks without overpromising.",
    },
    imageDir: "blogs/blockchain-property-records",
    og: "og-blockchain-property-records.webp",
    hero: {
      file: "blockchain-property-records-hero.webp",
      alt: "Blockchain property records for real estate agents: a signed property document stays in secure storage while only its hash and a timestamp go on-chain; a hash match proves the file is unchanged, while ownership, liens and recording are still confirmed by the county record and a title search",
    },
    images: [
      {
        heading: "How Blockchain Property Verification Works",
        file: "blockchain-property-document-verification-workflow.webp",
        alt: "Blockchain property document verification in eight steps: a document is created or received, the original is stored securely, a SHA-256 hash is calculated, the hash and limited metadata are written to a blockchain, authorized parties get access, a later copy is hashed again, the two hashes are compared, and a mismatch shows the file has changed",
      },
      {
        heading: "What Blockchain Can and Cannot Verify",
        file: "blockchain-can-cannot-verify-property.webp",
        alt: "What blockchain can and cannot verify for property documents: it can show a file matches a registered hash, that a record existed at a given time, that the event history is unchanged and which key registered each step; it cannot show the document was legally valid, the signer had authority, the seller owns the property, no liens exist or the deed was properly recorded",
      },
      {
        heading: "Blockchain Property Records vs Traditional Title Searches",
        file: "blockchain-records-vs-title-search.webp",
        alt: "Four systems in a property transaction compared: the county recorder gives public notice and sets priority, the title search finds defects and liens, title insurance pays covered claims including certain forgery losses, and a blockchain document registry proves document integrity and timing but has no legal effect on its own",
      },
      {
        heading: "What a Blockchain Property Verification System Needs",
        file: "brokerage-document-verification-architecture.webp",
        alt: "Brokerage document verification architecture: transaction management and e-signature platforms send executed documents to a hashing service; originals go to encrypted off-chain storage with role-based access, only hashes and minimal metadata go to the blockchain, and a verification page or API lets authorized agents, title officers, lenders and clients check a file",
      },
    ],
  },
  {
    key: "blog-blockchain-consortium-governance-for-banks",
    source:
      "blog-blockchain-consortium-governance-for-banks-seo/11-page-content.md",
    h1: "Blockchain Consortium Governance for Banks: Operating Models",
    path: "/blogs/blockchain-consortium-governance-for-banks",
    navLabel: "Blockchain Consortium Governance for Banks",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Blockchain Governance Framework for Banks",
      description:
        "How banks govern shared blockchain networks: operating models, decision rights, validators, upgrades, privacy between banks, incidents and exit planning.",
    },
    imageDir: "blogs/blockchain-consortium-governance-for-banks",
    og: "og-blockchain-consortium-governance-for-banks.webp",
    hero: {
      file: "blockchain-consortium-governance-for-banks-hero.webp",
      alt: "Blockchain consortium governance for banks: several member banks share one network through a governing body that sets decision rights, membership, validator, upgrade, privacy, incident and exit rules, while each bank stays accountable to its own supervisor",
    },
    images: [
      {
        heading: "Common Operating Models for Bank Blockchain Networks",
        file: "bank-blockchain-network-operating-models.webp",
        alt: "Five operating models for bank blockchain networks: a single-bank network with clear accountability, a jointly governed consortium with shared control, a third-party operated network with specialist operations but vendor concentration risk, an industry utility with a neutral regulated operator, and hybrid models that combine elements and need precise role definitions",
      },
      {
        heading:
          "Who Owns and Operates the Network: Allocating Responsibilities",
        file: "bank-consortium-responsibility-allocation.webp",
        alt: "Allocating responsibilities in a bank blockchain consortium across seven roles: the governing body, participating banks, the network operator, validator node operators, infrastructure providers, smart contract administrators, and security and audit, each with named duties written into the rulebook",
      },
      {
        heading: "Smart Contract and Protocol Upgrade Governance",
        file: "consortium-blockchain-upgrade-governance.webp",
        alt: "Consortium blockchain upgrade governance in six steps: proposal, technical and security review, approval at an agreed threshold, authorized deployment, version compatibility, and post-change review with supervisory notification where required; a separate emergency path lets a small group pause or patch, followed by mandatory review by the full governing body",
      },
    ],
  },
  {
    key: "blog-how-to-evaluate-rwa-tokenization-platform-provider",
    source:
      "blog-how-to-evaluate-rwa-tokenization-platform-provider-seo/11-page-content.md",
    h1: "How to Evaluate an RWA Tokenization Platform Provider",
    path: "/blogs/how-to-evaluate-rwa-tokenization-platform-provider",
    navLabel: "How to Evaluate an RWA Tokenization Provider",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "How to Evaluate an RWA Tokenization Provider",
      description:
        "How to evaluate an RWA tokenization platform provider: licences vs software, token standards, registers, custody, audits, lock-in, costs and 12 questions.",
    },
    imageDir: "blogs/how-to-evaluate-rwa-tokenization-platform-provider",
    og: "og-how-to-evaluate-rwa-tokenization-platform-provider.webp",
    hero: {
      file: "rwa-tokenization-provider-evaluation-hero.webp",
      alt: "How to evaluate an RWA tokenization platform provider: separate software from licensed roles, check the token standard, register of record, admin keys, servicing, audits and exit terms, then score 12 due-diligence questions",
    },
    images: [
      {
        heading: "Technology Vendor or Regulated Service Provider?",
        file: "rwa-tokenization-provider-types-responsibilities.webp",
        alt: "Four kinds of RWA tokenization provider (software vendor, custom development firm, regulated full-stack provider and infrastructure specialist) and which responsibilities each usually takes on versus the issuer and its counsel",
      },
      {
        heading: "The 12-Question Provider Due-Diligence Checklist",
        file: "rwa-tokenization-provider-12-question-checklist.webp",
        alt: "Twelve due-diligence questions for an RWA tokenization platform provider grouped into roles and licences, token and rules, records and keys, servicing and markets, security, and exit and cost",
      },
    ],
  },
  {
    key: "blog-enterprise-blockchain-proof-of-concept",
    source:
      "blog-enterprise-blockchain-proof-of-concept-seo/11-page-content.md",
    h1: "Enterprise Blockchain Proof of Concept",
    path: "/blogs/enterprise-blockchain-proof-of-concept",
    navLabel: "Enterprise Blockchain Proof of Concept",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Enterprise Blockchain Proof of Concept Guide",
      description:
        "How to plan an enterprise blockchain proof of concept: scope, participants, platform, privacy, ERP integration, success criteria and a go/no-go checklist.",
    },
    imageDir: "blogs/enterprise-blockchain-proof-of-concept",
    og: "og-enterprise-blockchain-proof-of-concept.webp",
    hero: {
      file: "enterprise-blockchain-proof-of-concept-hero.webp",
      alt: "Enterprise blockchain proof of concept: settle feasibility, choose participants and platform, test privacy and ERP integration, measure agreed success criteria, then decide to proceed, redesign or stop",
    },
    images: [
      {
        heading: "What an Enterprise Blockchain PoC Should Prove",
        file: "enterprise-blockchain-poc-vs-pilot-vs-production.webp",
        alt: "How a blockchain proof of concept differs from a pilot and production: purpose, data, participants, infrastructure and the decision each one ends with",
      },
      {
        heading: "The Go/No-Go Decision",
        file: "enterprise-blockchain-poc-go-no-go.webp",
        alt: "Go/no-go decision after an enterprise blockchain PoC: proceed to a pilot when criteria are met and partners commit, redesign when a key assumption failed, stop when there is no multi-party trust problem or the business case fails",
      },
    ],
  },
  {
    key: "blog-crypto-wallet-security-testing-checklist",
    source:
      "blog-crypto-wallet-security-testing-checklist-seo/11-page-content.md",
    h1: "Crypto Wallet Security Testing Checklist",
    path: "/blogs/crypto-wallet-security-testing-checklist",
    navLabel: "Crypto Wallet Security Testing Checklist",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Crypto Wallet Security Testing Checklist",
      description:
        "A crypto wallet security testing checklist: key generation, derivation, storage, signing previews, replay, recovery, MPC, multisig and release gates.",
    },
    imageDir: "blogs/crypto-wallet-security-testing-checklist",
    og: "og-crypto-wallet-security-testing-checklist.webp",
    hero: {
      file: "crypto-wallet-security-testing-checklist-hero.webp",
      alt: "Crypto wallet security testing checklist: define the custody and threat model, then test key generation, derivation, key storage, signing previews, replay and nonces, recovery, MPC and multisig, smart accounts, network failures, the mobile app and the backend before release",
    },
    images: [
      {
        heading: "Define the Custody Model and Threat Model First",
        file: "wallet-security-tests-by-custody-model.webp",
        alt: "Where wallet security testing effort goes for each custody model: non-custodial, custodial HSM, MPC, multisig, ERC-4337 smart account and embedded provider wallets",
      },
      {
        heading: "Validate Transaction Previews and Signing",
        file: "wallet-signing-preview-verification.webp",
        alt: "What the user sees must be what they sign: the wallet builds the transaction, decodes the payload, shows the preview, checks network and chain ID, signs only the decoded payload, then verifies the signed bytes match the preview in automated tests",
      },
    ],
  },
  {
    key: "blog-nft-marketplace-architecture",
    source: "blog-nft-marketplace-architecture-seo/11-page-content.md",
    h1: "NFT Marketplace Architecture Explained",
    path: "/blogs/nft-marketplace-architecture",
    navLabel: "NFT Marketplace Architecture",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "NFT Marketplace Architecture Explained",
      description:
        "How NFT marketplace architecture works: smart contracts, off-chain signed orders, on-chain settlement, indexers, reorgs, metadata caching and royalties.",
    },
    imageDir: "blogs/nft-marketplace-architecture",
    og: "og-nft-marketplace-architecture.webp",
    hero: {
      file: "nft-marketplace-architecture-hero.webp",
      alt: "NFT marketplace architecture explained: sellers sign orders off-chain, the order book stores them, buyers settle on-chain through a settlement contract, an indexer turns blockchain events into searchable data, and a metadata service caches names, images and traits",
    },
    images: [
      {
        heading: "The Main Components of NFT Marketplace Architecture",
        file: "nft-marketplace-components-on-chain-off-chain.webp",
        alt: "NFT marketplace components split between on-chain and off-chain: on-chain NFT contracts and the settlement contract; off-chain the wallet and front end, order book, indexer, metadata and media cache, search engine, admin and moderation, and monitoring; blockchain events flow into the indexer",
      },
      {
        heading: "On-Chain Listings Versus Off-Chain Signed Orders",
        file: "nft-marketplace-signed-order-lifecycle.webp",
        alt: "Lifecycle of an off-chain NFT order: the seller approves a conduit or marketplace contract once, signs an EIP-712 order bound to the chain and contract, the order book stores and re-validates it, a buyer fulfils it through the settlement contract which pays seller, fee and royalty, and cancellation happens on-chain by cancelling the order or incrementing the counter",
      },
    ],
  },
  {
    key: "blog-patient-consent-management-blockchain",
    source: "blog-patient-consent-management-blockchain-seo/11-page-content.md",
    h1: "Patient Consent Management on Blockchain: A Shared Consent Registry",
    path: "/blogs/patient-consent-management-blockchain",
    navLabel: "Patient Consent Management on Blockchain",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Patient Consent Management on Blockchain, Explained",
      description:
        "Patient consent management on blockchain: the consent record, revocation, emergency access, conflicts, FHIR Consent mapping and when not to use a ledger.",
    },
    imageDir: "blogs/patient-consent-management-blockchain",
    og: "og-patient-consent-management-blockchain.webp",
    hero: {
      file: "patient-consent-management-blockchain-hero.webp",
      alt: "Patient consent management on blockchain: several healthcare organizations record each patient's consent decision as a coded, versioned entry in one shared registry and check it before releasing data; the ledger holds a pseudonym, scope, purpose, status, expiry, version and a form fingerprint, while signed forms and clinical records stay with each organization",
    },
    images: [
      {
        heading: "How a Shared Consent Registry Works",
        file: "shared-consent-registry-flow.webp",
        alt: "How a shared consent registry works: a patient gives or changes consent at any member, the member's gateway records a new coded entry version on the permissioned ledger, every member node receives it, and each member's gateway checks the current entry before releasing records over FHIR and logs the decision; signed forms and records never go on the ledger",
      },
      {
        heading: "Revocation: What Happens When a Patient Withdraws Consent",
        file: "consent-revocation-timeline.webp",
        alt: "Consent revocation timeline: version 3 permits Part 2 records for treatment and payment; the patient revokes at a different member, which records version 4 as revoked; every gateway withholds on its next read once its cached read is older than the network's maximum read age; records released before the revocation cannot be recalled",
      },
      {
        heading: "The Gateway's Release Decision, in Code",
        file: "consent-gateway-release-decision.webp",
        alt: "The gateway's release decision in order: a documented emergency in an allowed scope releases and is flagged for review; otherwise withhold if the ledger cannot be read or the read is stale; with no entry, the network's opt-in or opt-out rule decides; then withhold on scope mismatch, expiry, deny or revoked, or an unlisted purpose; release only on a current permit for the requested purpose",
      },
    ],
  },
  {
    key: "blog-uniswap-v3-price-range",
    source: "blog-uniswap-v3-price-range-seo/11-page-content.md",
    h1: "How to Choose a Uniswap v3 Price Range: Width, Volatility and Costs",
    path: "/blogs/uniswap-v3-price-range",
    navLabel: "Uniswap v3 Price Range",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "How to Choose a Uniswap v3 Price Range",
      description:
        "How to choose a Uniswap v3 price range: capital efficiency, time in range from volatility, fees vs LVR, rebalancing costs and ticks, with worked numbers.",
    },
    imageDir: "blogs/uniswap-v3-price-range",
    og: "og-uniswap-v3-price-range.webp",
    hero: {
      file: "uniswap-v3-price-range-hero.webp",
      alt: "How to choose a Uniswap v3 price range: a narrower range raises capital efficiency and fee share while in range, but loss-versus-rebalancing rises by the same factor, the price leaves the range sooner and rebalancing costs grow, so the width is chosen where extra fees stop covering extra costs",
    },
    images: [
      {
        heading: "Step 2: Estimate How Long the Price Stays in Range",
        file: "uniswap-v3-time-in-range-by-width.webp",
        alt: "Expected time in range for a pair with 60% annual volatility: a ±25% range lasts about 65 days, ±10% about 10 days, ±5% about 2.5 days and ±1% about 2.4 hours, while capital efficiency rises from 8.3x to 200.5x; halving the width cuts the expected time in range to about a quarter",
      },
      {
        heading: "Step 3: Check That the Pool's Fees Beat LVR",
        file: "uniswap-v3-fees-vs-lvr-scaling.webp",
        alt: "Inside a Uniswap v3 range, fees per dollar and loss-versus-rebalancing per dollar are both multiplied by the range's capital efficiency, so narrowing does not change their ratio; the first test is whether the pool's full-range-equivalent fee yield beats sigma squared over eight, which is 4.5% a year at 60% volatility",
      },
      {
        heading: "Step 4: Add the Cost of Moving the Range",
        file: "uniswap-v3-rebalancing-cost-by-width.webp",
        alt: "Rebalancing cost by range width for a pair with 60% annual volatility in a 0.05% pool, counting only the swap fee on half the position: ±25% about 6 rebalances and 0.14% a year, ±10% about 36 and 0.9%, ±5% about 144 and 3.6%, ±1% about 3,600 and about 90% of the position a year, before price impact, gas and MEV",
      },
    ],
  },
  {
    key: "blog-tokenized-real-estate-liquidity",
    source: "blog-tokenized-real-estate-liquidity-seo/11-page-content.md",
    h1: "Tokenized Real Estate Liquidity: Why Property Tokens Rarely Trade",
    path: "/blogs/tokenized-real-estate-liquidity",
    navLabel: "Tokenized Real Estate Liquidity",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Tokenized Real Estate Liquidity: How Exits Work",
      description:
        "Tokenized real estate liquidity, with evidence: why property tokens rarely trade, US resale rules, buybacks, ATS venues and how to design investor exits.",
    },
    imageDir: "blogs/tokenized-real-estate-liquidity",
    og: "og-tokenized-real-estate-liquidity.webp",
    hero: {
      file: "tokenized-real-estate-liquidity-hero.webp",
      alt: "Tokenized real estate liquidity: property tokens are easier to transfer but rarely trade; research on RealT tokens found ownership changed hands about once a year, and most investors exit through a property sale or refinancing, a sponsor buyback, a transfer to an eligible investor, a broker-dealer or an alternative trading system",
    },
    images: [
      {
        heading:
          "The Five Exit Routes, in the Order Investors Actually Use Them",
        file: "tokenized-real-estate-exit-routes.webp",
        alt: "Five exit routes for tokenized real estate: property sale or refinancing, sponsor buyback windows, transfers between eligible investors, broker-dealer matching and ATS trading, with who must be involved in each",
      },
      {
        heading: "A worked example (illustrative numbers)",
        file: "real-estate-token-buyback-window.webp",
        alt: "Buyback window for a tokenized property: 10,000 tokens, a dated valuation of $500 a token, a 2% discount, a cap of 250 tokens per quarter funded from a $125,000 reserve, and 400 tokens requested, so each request is filled at 62.5 per cent",
      },
      {
        heading: "Platform Controls That Make Transfers Possible",
        file: "property-token-transfer-checks.webp",
        alt: "Transfer checks for a property token: lock-up date for that purchase, buyer identity and eligibility, jurisdiction and holder-count limits, right of first refusal, then the token moves and the holder register, distribution records and tax data update",
      },
    ],
  },
  {
    key: "blog-integrate-ledger-trezor-web3-app",
    source: "blog-integrate-ledger-trezor-web3-app-seo/11-page-content.md",
    h1: "How to Integrate Ledger and Trezor Into a Web3 App (2026 Guide)",
    path: "/blogs/integrate-ledger-trezor-web3-app",
    navLabel: "Integrate Ledger and Trezor",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "How to Integrate Ledger and Trezor in a Web3 App",
      description:
        "Integrate Ledger and Trezor into a Web3 app in 2026: Ledger DMK and Wallet Provider, Trezor Connect 10, EIP-6963, typed data, errors and tests, with code.",
    },
    imageDir: "blogs/integrate-ledger-trezor-web3-app",
    og: "og-integrate-ledger-trezor-web3-app.webp",
    hero: {
      file: "integrate-ledger-trezor-web3-app-hero.webp",
      alt: "How to integrate Ledger and Trezor into a Web3 app in 2026: a web app connects either through the user's wallet with EIP-6963 and WalletConnect, through Ledger Wallet Provider, or directly with Ledger's Device Management Kit over WebHID and Trezor Connect 10 through Trezor Suite, and the device shows and signs the transaction",
    },
    images: [
      {
        heading: "Choose Your Integration Path First",
        file: "hardware-wallet-integration-path-chooser.webp",
        alt: "Choosing a hardware wallet integration path: if you are a dApp, use EIP-6963 and WalletConnect and let the wallet talk to the device; if you want Ledger's connect flow on desktop web without device code, use Ledger Wallet Provider, which needs an API key and does not support mobile browsers; if you are the wallet or the device approves withdrawals, treasury payments or admin actions, integrate directly with Ledger's Device Management Kit and Trezor Connect 10",
      },
      {
        heading: "Ledger: The Device Management Kit Step by Step",
        file: "ledger-dmk-device-action-states.webp",
        alt: "Ledger Device Management Kit flow: build one DMK instance with the WebHID transport, discover and connect to get a session ID, build the Ethereum signer, then each action such as getAddress, signTransaction or signTypedData returns an observable that moves from NotStarted to Pending, where requiredUserInteraction says unlock-device, confirm-open-app, verify-address, sign-transaction or sign-typed-data, and ends in Completed with the output, Error or Stopped",
      },
      {
        heading: "Trezor: Trezor Connect 10 Step by Step",
        file: "trezor-connect-10-suite-flow.webp",
        alt: "Trezor Connect 10 flow: your web app calls TrezorConnect with a manifest that includes appName, the call is handed to Trezor Suite desktop over a local WebSocket or to Suite Web in a popup on connect.trezor.io, Suite handles the device, PIN and passphrase, and the result returns as success with a payload or an error with code and message; the site must allow https://suite.trezor.io in its Content Security Policy frame-src and use a Cross-Origin-Opener-Policy that allows popups",
      },
    ],
  },
  {
    key: "blog-crypto-aml-red-flags",
    source: "blog-crypto-aml-red-flags-seo/11-page-content.md",
    h1: "Crypto AML Red Flags: Turning FATF and FinCEN Indicators Into Rules",
    path: "/blogs/crypto-aml-red-flags",
    navLabel: "Crypto AML Red Flags",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "Crypto AML Red Flags: How Exchanges Detect Them",
      description:
        "Crypto AML red flags from FATF and FinCEN, mapped to the data, monitoring rule and review step an exchange needs, plus the US SAR rules for MSBs.",
    },
    imageDir: "blogs/crypto-aml-red-flags",
    og: "og-crypto-aml-red-flags.webp",
    hero: {
      file: "crypto-aml-red-flags-hero.webp",
      alt: "Crypto AML red flags turned into monitoring rules: a regulator red flag from FATF or FinCEN is matched to the data it needs, written as a rule with a trigger, window and threshold set by compliance, reviewed by an analyst, and decided by the compliance officer, with a SAR due within 30 days of initial detection for US money services businesses",
    },
    images: [
      {
        heading: "Crypto AML Red Flags Mapped to Monitoring Rules",
        file: "crypto-aml-red-flag-categories.webp",
        alt: "Six categories of crypto AML red flags from the FATF 2020 report with examples: transaction size and frequency, such as several large transfers within 24 hours or structuring under limits; transaction patterns, such as deposit and withdrawal with little trading or a new user moving the whole balance out; anonymity, such as mixers, privacy coins, chain-hopping, peel chains and Tor logins; senders and recipients, such as accounts sharing devices or inconsistent KYC; source of funds, such as exposure to darknet markets, ransomware, scams or theft; and geography, such as exchanges in high-risk jurisdictions or location mismatches",
      },
      {
        heading: "How to Turn a Red Flag Into a Monitoring Rule",
        file: "crypto-aml-monitoring-rule-anatomy.webp",
        alt: "Anatomy of a crypto AML monitoring rule, using rapid in and out as the example: red flag and source, risk it addresses, trigger on a withdrawal request, lookback window, condition comparing withdrawal with recent deposits and trading, customer segments, exclusions with reasons, severity and action such as alert or hold, a named owner, a test set of cases that must and must not fire, and a review date; values are set and back-tested by the compliance officer",
      },
      {
        heading: "The Data Each Red Flag Needs",
        file: "crypto-aml-red-flag-data-sources.webp",
        alt: "Five data sources behind crypto AML red flag rules, all joined to the internal ledger by customer, account and transaction: the ledger and trade history for size, frequency and rapid in and out; blockchain analytics for mixers, darknet, scams, peel chains and counterparty exchanges; KYC and customer profile for expected activity and source of wealth; device, IP and login data for linked accounts and location mismatch; and Travel Rule messages for missing originator data",
      },
      {
        heading: "From Alert to SAR: What Happens After a Red Flag Fires",
        file: "crypto-aml-alert-to-sar-process.webp",
        alt: "From alert to SAR at a US crypto exchange: 1 a rule fires with evidence attached, 2 an analyst triages and closes with a reason or escalates, 3 the case gathers transactions, tracing, KYC and linked accounts, 4 the compliance officer decides, 5 the team files through BSA E-Filing no later than 30 calendar days after initial detection and keeps records for five years, 6 continuing activity is reviewed; sanctions matches follow OFAC rules separately, with blocked virtual currency reported within 10 business days",
      },
    ],
  },
  {
    key: "blog-how-to-build-a-blockchain-application",
    source: "blog-how-to-build-a-blockchain-application-seo/11-page-content.md",
    h1: "How to Build a Blockchain Application from Scratch",
    path: "/blogs/how-to-build-a-blockchain-application",
    navLabel: "Build a Blockchain Application",
    kicker: "Guide",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
    meta: {
      title: "How to Build a Blockchain Application",
      description:
        "How to build a blockchain application from scratch in 10 steps: one escrow dApp from idea to launch, with 2026 tools, tested code, timelines and costs.",
    },
    imageDir: "blogs/how-to-build-a-blockchain-application",
    og: "og-how-to-build-a-blockchain-application.webp",
    hero: {
      file: "how-to-build-a-blockchain-application-hero.webp",
      alt: "How to build a blockchain application from scratch in ten steps, following one stablecoin escrow app: validate, choose a chain, design, write contracts, build the indexer, build the front end and wallet flow, test, audit, deploy and operate",
    },
    images: [
      {
        heading: "The Worked Example: A Stablecoin Escrow App",
        file: "stablecoin-escrow-app-flow.webp",
        alt: "How the worked example escrow app works: the buyer creates the escrow and deposits a stablecoin, the contract holds it in the Funded state, then either the buyer or the arbiter releases it to the seller, or the arbiter or the passing of the deadline refunds the buyer; nobody can change the rules once it is funded",
      },
      {
        heading: "Step 3: Design the Architecture",
        file: "blockchain-application-architecture-on-chain-off-chain.webp",
        alt: "Architecture of the escrow application: on-chain, the escrow smart contract holds the rules and funds and emits events; off-chain, an indexer reads those events into a database, a back end stores deal descriptions, messages and personal data, and a web app connects users through wallets and RPC providers; an optional oracle brings outside facts such as delivery confirmations on-chain",
      },
      {
        heading: "Step 6: Build the Front End and Wallet Flow",
        file: "blockchain-app-wallet-deposit-flow.webp",
        alt: "Escrow deposit flow with a standard wallet compared with a smart account: a standard wallet needs two signatures, first approving the escrow to spend the stablecoin, then depositing, with the user paying gas each time; a smart account using ERC-4337 or EIP-7702 can batch both actions into one confirmation and let the app sponsor the gas",
      },
      {
        heading: "Step 7: Test Thoroughly on Your Machine and a Testnet",
        file: "blockchain-app-testing-path.webp",
        alt: "Testing path for a blockchain application: unit tests, fuzz tests with hundreds of random inputs, invariant tests, static analysis in continuous integration, deployment to a testnet such as Sepolia, Base Sepolia or Arbitrum Sepolia, and user testing; Goerli and Holesky are deprecated and Hoodi is for validator testing",
      },
      {
        heading: "The Ten Steps at a Glance",
        file: "ten-steps-to-build-a-blockchain-application.webp",
        alt: "Ten steps to build a blockchain application with the output of each: validate the idea for a one-page brief, choose the chain for a decision record, design the architecture and threat model, write the contracts, build the indexer and API, build the web app and wallet flow, test on a testnet, get an independent audit, deploy verified contracts, and operate with monitoring and a runbook; discovery takes 2 to 4 weeks and a focused dApp 10 to 16 weeks",
      },
      {
        heading: "Recommended Tool Stack in 2026",
        file: "blockchain-application-tool-stack-2026.webp",
        alt: "Recommended blockchain application tool stack in December 2026: Foundry or Hardhat 3 for contracts, OpenZeppelin Contracts 5.x, React or Next.js with viem and wagmi, ERC-4337 and embedded wallets, The Graph, Ponder or Goldsky for indexing, two RPC providers, Sepolia testnets, Etherscan API V2 and Sourcify for verification, Safe for keys and Chainlink for oracles; retired: Truffle, Ganache, Goerli, Holesky, The Graph hosted service and OpenZeppelin escrow utilities",
      },
    ],
  },
  {
    key: "blockchain-development-for-businesses",
    source: "blockchain-development-for-businesses-seo/11-page-content.md",
    h1: "Blockchain Development for Businesses: From Startups to Enterprises",
    path: "/services/blockchain-development-for-businesses",
    navLabel: "Blockchain for Businesses",
    kicker: "By Business Type",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Development for Businesses",
      description:
        "Blockchain development for businesses of every type: startups, enterprises, banks, fintechs, DeFi teams and small firms, with first projects and costs.",
    },
    imageDir: "blockchain-development-for-businesses",
    og: "og-blockchain-development-for-businesses.webp",
    hero: {
      file: "blockchain-development-for-businesses-hub.webp",
      alt: "Blockchain development for businesses by type: startups, enterprises, financial institutions, fintech companies, DeFi and Web3 startups and small businesses, each with a different starting point, from a free processor checkout to an audited protocol",
    },
    images: [
      {
        heading: "Find Your Business Type",
        file: "blockchain-by-business-type-starting-points.webp",
        alt: "Typical first blockchain project and starting budget by business type: startups build a testnet MVP for $40,000 to $90,000 in 8 to 14 weeks; enterprises start with an assessment and a pilot of $100,000 to $200,000 in 12 to 18 weeks; financial institutions start with a $15,000 to $30,000 regulatory assessment; fintechs add a payment gateway from $15,000; DeFi teams build one audited protocol for $90,000 to $290,000; small businesses accept stablecoins through a processor with no build cost",
      },
      {
        heading: "What Changes With the Type of Business",
        file: "blockchain-decisions-by-business-type.webp",
        alt: "How blockchain decisions change by business type: startups and DeFi teams use public chains with multisig keys and light integration; enterprises and financial institutions use permissioned networks with HSM or MPC keys and heavy ERP or core-banking integration; fintechs use public chains through licensed partners with medium integration; small businesses rely on their payment processor with minimal integration",
      },
      {
        heading: "Does Your Business Need a Blockchain?",
        file: "does-your-business-need-a-blockchain.webp",
        alt: "Three checks for whether a business needs a blockchain: several parties that do not fully trust each other share a record or move value; no neutral party can run the system cheaply; shared or public verifiability adds value; if any answer is no, use a database or an existing processor instead",
      },
      {
        heading: "The Regulatory Picture in 2026",
        file: "business-blockchain-regulation-timeline-2025-2026.webp",
        alt: "Business blockchain milestones 2025 to 2026: June 2025 Shopify merchants in 34 countries can accept USDC through Stripe; 18 July 2025 the US GENIUS Act is signed, requiring 100 percent liquid reserves for payment stablecoins; 1 July 2026 the EU MiCA transition period for crypto service providers ends; October 2026 EY finds corporate stablecoin use doubled to 18 percent",
      },
      {
        heading: "Adoption Is Moving From Pilots to Production",
        file: "business-blockchain-adoption-ey-2026.webp",
        alt: "EY-Parthenon survey of 521 executives, July to August 2026: corporate stablecoin use in production rose from 9 percent in 2025 to 18 percent; 76 percent of corporates rate ERP, treasury and banking connectivity as very important or critical; 63 percent are likely to adopt blockchain payments from their current bank or payments provider; only 9 percent of financial institutions plan to build stablecoin services entirely in-house",
      },
    ],
  },
  {
    key: "blockchain-industries-hub",
    source: "blockchain-industries-hub-seo/11-page-content.md",
    h1: "Blockchain Solutions by Industry",
    path: "/industries",
    navLabel: "Industries",
    kicker: "Who We Serve",
    breadcrumb: [{ name: "Home", path: "/" }],
    meta: {
      title: "Blockchain Solutions by Industry",
      description:
        "Blockchain solutions by industry: compare 18 sectors by what is live, the rules that apply and first-project costs, then open the guide for your industry.",
    },
    imageDir: "blockchain-industries-hub",
    og: "og-blockchain-solutions-by-industry.webp",
    hero: {
      file: "blockchain-solutions-by-industry-hub.webp",
      alt: "Blockchain solutions by industry: 18 industries grouped by how far blockchain has reached production in December 2026; live at scale in financial services, fintech, retail and small-business payments; live in niches in supply chain, insurance, energy, government, logistics, education and agriculture; early or mixed in real estate, healthcare, gaming, media, legal, HR and proptech",
    },
    slots: {
      library: "Industry guide library grid",
    },
    images: [
      {
        heading: "Find Your Industry",
        file: "blockchain-maturity-by-industry-2026.webp",
        alt: "Blockchain maturity by industry in December 2026: live at scale in financial services, fintech, retail and e-commerce, and small business; live in niches in supply chain, insurance, energy, government, logistics, education and agriculture; early or mixed in real estate, healthcare, gaming, media, legal, HR and proptech",
      },
      {
        heading: "What Separates Live Systems From Failed Pilots",
        file: "blockchain-industry-projects-that-last-vs-close.webp",
        alt: "What separates industry blockchain projects that last from those that close: projects that last attach to an existing cost, answer a rule or buyer requirement, keep personal data off-chain, start with a few committed participants and integrate with existing systems; projects that close promise unbudgeted value, depend on voluntary participation by competitors, put sensitive data on-chain, launch as large consortia first and run as separate silos; examples State Farm and USAA subrogation since 2021 versus TradeLens closed 2022 and B3i insolvent 2022",
      },
      {
        heading: "Rules and Deadlines That Shape Industry Projects",
        file: "industry-blockchain-rules-timeline-2025-2027.webp",
        alt: "Rules and deadlines that shape industry blockchain projects: US GENIUS Act signed 18 July 2025; EU MiCA transition for crypto-asset service providers ended 1 July 2026; EU Digital Product Passport registry live 20 July 2026; EU battery passport mandatory 18 February 2027",
      },
      {
        heading: "Public, Private or Hybrid: Which Fits Your Industry",
        file: "public-private-hybrid-blockchain-by-industry.webp",
        alt: "Which blockchain network type fits each industry: public chains or layer 2 for open participation, payments and tradable assets such as fintech payouts, retail checkout, gaming assets and tokenized funds; permissioned networks for known companies sharing sensitive records such as supply chain, insurance claims, healthcare consent and logistics documents; hybrid for private data with public proof, such as real estate tokens and product passports",
      },
      {
        heading: "What Industry Projects Cost",
        file: "industry-blockchain-project-cost-ladder.webp",
        alt: "Industry blockchain project costs: use-case assessment $15,000 to $30,000 in 2 to 4 weeks; focused pilot development from $80,000 in 12 to 20 weeks; focused pilot including audit $100,000 to $200,000 in 12 to 18 weeks; full process implementation including audit $185,000 to $345,000 in 18 to 28 weeks; consortium network $430,000 to $840,000 or more in 36 to 52 weeks",
      },
    ],
  },
  {
    key: "blockchain-project-planning",
    source: "blockchain-project-planning-seo/11-page-content.md",
    h1: "Blockchain Project Planning: From Idea to a Build-Ready Plan",
    path: "/services/blockchain-project-planning",
    navLabel: "Blockchain Project Planning",
    kicker: "How We Work",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Project Planning",
      description:
        "Blockchain project planning: decide if you need a blockchain, then plan network, data, keys, audit and launch, with timelines, costs and templates.",
    },
    imageDir: "blockchain-project-planning",
    og: "og-blockchain-project-planning.webp",
    hero: {
      file: "blockchain-project-planning-hub.webp",
      alt: "Blockchain project planning in two steps: discovery and consultation decides whether and what to build; architecture and planning decides how it will work and how it could fail; the result is a scope, architecture documents and an estimate a builder can price",
    },
    images: [
      {
        heading: "The Two Planning Steps",
        file: "blockchain-planning-two-steps-discovery-architecture.webp",
        alt: "The two blockchain planning steps: step 1, discovery and consultation, produces a feasibility finding, platform and vendor options, a risk list and scope, then a decision to continue, change or stop; step 2, architecture and planning, produces architecture decision records, a threat model, a key plan and a build estimate before development starts",
      },
      {
        heading: "Does Your Project Need a Blockchain?",
        file: "does-your-project-need-a-blockchain.webp",
        alt: "Three planning checks for whether a project needs a blockchain: several parties share a record or move value without fully trusting each other; no neutral party can run the system for everyone; shared or public verification adds value; if any answer is no, use a database, an existing processor or a signed audit log",
      },
      {
        heading: "The Decisions a Blockchain Plan Must Make",
        file: "blockchain-plan-nine-decisions.webp",
        alt: "Nine decisions every blockchain plan must make: in discovery, network type, chain or platform and compliance; in architecture, on-chain versus off-chain data, keys and custody, upgrades and admin control, integration, testing and audit, and launch",
      },
      {
        heading: "What a Good Plan Produces",
        file: "blockchain-project-plan-deliverables.webp",
        alt: "Eight documents a complete blockchain project plan produces: problem and scope statement, feasibility finding, architecture decision records, threat model and key plan, integration map, test and audit plan, launch and operations plan, and estimate with milestones",
      },
      {
        heading: "How Long Planning Takes and What It Costs",
        file: "blockchain-planning-cost-and-timeline.webp",
        alt: "Blockchain planning cost and time, December 2026: idea validation package $6,000 in 1 week, MVP discovery with architecture document $15,000 in 2 weeks and go-to-market product discovery $20,000 in 4 weeks on one Clutch listing; ClickMasters enterprise use-case assessment $15,000 to $30,000 in 2 to 4 weeks",
      },
      {
        heading: "Where Blockchain Plans Go Wrong",
        file: "where-blockchain-plans-go-wrong.webp",
        alt: "Where blockchain plans go wrong and what to plan instead: no answer to who else will join, so name the parties first; keys treated as an operations detail, so design signing and recovery; integration left for later, so map systems in discovery; audit booked after the build, so schedule it during architecture; no launch limits, so plan caps and monitoring. In H1 2026 CertiK counted about $152 million lost to code bugs and about $445 million to wallet compromises",
      },
    ],
  },
  {
    key: "clickmasters-difference",
    source: "clickmasters-difference-seo/11-page-content.md",
    h1: "The ClickMasters Difference: What to Expect From a Blockchain Partner",
    path: "/services/clickmasters-difference",
    navLabel: "The ClickMasters Difference",
    kicker: "Why ClickMasters",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Development Partner: How We Differ",
      description:
        "What sets a blockchain development partner apart: engineers who write the code, security in every step, tools picked per project and one accountable team.",
    },
    imageDir: "clickmasters-difference",
    og: "og-clickmasters-difference.webp",
    hero: {
      file: "clickmasters-difference-hub.webp",
      alt: "What makes the difference in a blockchain development partner: how it delivers, with engineers and one accountable project lead; what it can build, from planning to Web3 apps; and what it builds with, established tools chosen per project; security runs through all three",
    },
    images: [
      {
        heading: "Our Difference at a Glance",
        file: "clickmasters-difference-three-areas.webp",
        alt: "Our difference at a glance in three areas: how we deliver, with engineers and architects owning the work and one project lead from discovery to support; what we can build, covering planning and architecture, smart contracts, security readiness and Web3 apps; what we build with, established chains, languages, audited libraries and test tools chosen per project",
      },
      {
        heading: "What Separates Blockchain Development Partners",
        file: "what-separates-blockchain-development-partners.webp",
        alt: "Six things that separate blockchain development partners, with the warning sign for each: who writes the code, not sales only; when security starts, at design, not an audit at the end; keys and admin control, multisig and timelocks, not one wallet; decisions on paper, not only on calls; testing depth, fuzz and invariant tests delivered with the code; after launch, named support, not on request. In H1 2026 CertiK counted about $445 million lost to 33 wallet compromises and about $152 million to 204 code incidents",
      },
      {
        heading: "Security Built Into Every Step",
        file: "security-built-into-every-step.webp",
        alt: "Security built into every step of a blockchain build: design, with a threat model and a plan for keys, admin roles and upgrades; build, with internal code review and fuzz and invariant testing; audit readiness, with documented code and tests for an independent auditor, then fixes; launch, with staged release, limits and monitoring",
      },
      {
        heading: "How to Check Any Partner's Claims",
        file: "how-to-check-a-blockchain-partners-claims.webp",
        alt: "Six pieces of evidence to request from any blockchain development partner: code and tests, independent audit history, an example decision record, client references, the named people who will do the work, and written post-launch support terms",
      },
    ],
  },
  {
    key: "blockchain-quality-outcomes",
    source: "blockchain-quality-outcomes-seo/11-page-content.md",
    h1: "Blockchain Development Quality and Outcomes: How to Measure Them",
    path: "/services/blockchain-quality-outcomes",
    navLabel: "Blockchain Quality and Outcomes",
    kicker: "Why ClickMasters",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Development Quality and Outcomes",
      description:
        "Blockchain development quality you can measure: quality gates from design to launch, the outcome metrics to track, and what support looks like after go-live.",
    },
    imageDir: "blockchain-quality-outcomes",
    og: "og-blockchain-quality-outcomes.webp",
    hero: {
      file: "blockchain-quality-outcomes-hub.webp",
      alt: "Blockchain development quality across three stages: standards before launch, checked at quality gates and an independent audit; results for your business, measured with numbers such as audit findings, gas cost and milestones; and support after go-live, with monitoring, incident response and upgrades",
    },
    images: [
      {
        heading: "Quality and Outcomes at a Glance",
        file: "blockchain-quality-outcomes-three-stages.webp",
        alt: "Quality and outcomes at a glance in three stages: standards before launch, covering vulnerability review, fuzz and invariant tests and a pre-audit checklist; results for your business, covering faster time to production, fewer audit findings and lower long-term cost; support after go-live, covering contract and node monitoring, incident response, upgrades and migrations and new features",
      },
      {
        heading: "Quality Gates From Design to Launch",
        file: "blockchain-quality-gates-design-to-launch.webp",
        alt: "Five blockchain quality gates from design to launch: design review, with a threat model, permission and upgrade model and gas budget; build, with every change reviewed and unit, fuzz and invariant tests passing; audit readiness, with the pre-audit checklist complete and code frozen; independent audit, with findings fixed and re-checked; launch, with staged release limits, live monitoring and an agreed incident runbook",
      },
      {
        heading: "Outcomes Worth Measuring",
        file: "blockchain-outcomes-worth-measuring.webp",
        alt: "Blockchain outcomes worth measuring: before launch, audit findings by severity, test coverage and invariants, and gas cost per key action against budget; during delivery, milestones against plan and logged scope changes; after launch, change fail rate, failed deployment recovery time, and incidents with time to detect and contain, using DORA definitions for the release measures",
      },
      {
        heading: "Why Quality Doesn't Stop at Launch",
        file: "why-blockchain-quality-doesnt-stop-at-launch.webp",
        alt: "Four reasons blockchain quality work continues after launch: new bugs are found in live code, with 93.9% of bug bounty programmes running five years or more paying at least one critical bug according to Immunefi; most losses come from keys and operations, with about $445 million from 33 wallet compromises in H1 2026 according to CertiK; the network changes, such as Ethereum's Fusaka upgrade on 3 December 2025; and tools change, such as OpenZeppelin's planned Defender shutdown on 1 July 2026",
      },
    ],
  },
  {
    key: "why-choose-clickmasters",
    source: "why-choose-clickmasters-seo/11-page-content.md",
    h1: "Why Choose ClickMasters for Blockchain Development",
    path: "/services/why-choose-clickmasters",
    navLabel: "Why Choose ClickMasters",
    kicker: "Why ClickMasters",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Why Choose ClickMasters: Reasons to Verify",
      description:
        "Why choose ClickMasters for blockchain development: seven reasons you can check, how we compare with your other options, and when we're not the right fit.",
    },
    imageDir: "why-choose-clickmasters",
    og: "og-why-choose-clickmasters.webp",
    hero: {
      file: "why-choose-clickmasters-hub.webp",
      alt: "Why choose ClickMasters: engineers who plan before they code, security built into every build with an independent audit recommended, full ownership of code and keys, and one project lead from discovery to post-launch support, each with a way to check it",
    },
    images: [
      {
        heading: "Seven Reasons Teams Choose ClickMasters",
        file: "seven-reasons-teams-choose-clickmasters.webp",
        alt: "Seven reasons teams choose ClickMasters, each with a check: engineers and architects do the work; security in every build, with an independent audit recommended; you own repositories, deployer wallets and multisig; one project lead from discovery to support; published price ranges; honest advice including don't build; sourced, dated information with illustrative examples labelled",
      },
      {
        heading: "How ClickMasters Compares With Your Other Options",
        file: "clickmasters-vs-freelancers-outsourcers-auditors-in-house.webp",
        alt: "How ClickMasters compares with the alternatives: a freelance developer suits small, well-defined changes; a large generalist outsourcer suits big conventional programmes; a security audit firm reviews finished code but does not build it; in-house hiring suits long-term ownership but takes time; ClickMasters fits when contracts, keys and audits are the core risk and you need the system built and audit-ready",
      },
      {
        heading: "What Happens When You Get in Touch",
        file: "what-happens-when-you-contact-clickmasters.webp",
        alt: "What happens when you contact ClickMasters: a strategy call with a solution architect; discovery and planning with architecture, threat model and key plan; a written scope and estimate tied to the planning documents; then build, independent audit and staged launch, with the same team supporting it afterwards",
      },
    ],
  },
  {
    key: "blockchain-expertise",
    source: "blockchain-expertise-seo/11-page-content.md",
    h1: "Our Blockchain Development Expertise: Hard Problems We Solve",
    path: "/services/blockchain-expertise",
    navLabel: "Blockchain Development Expertise",
    kicker: "Why ClickMasters",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Development Expertise",
      description:
        "Our blockchain development expertise in planning, smart contracts, security and Web3 apps: the hard problems we solve, the sectors we know and where we stop.",
    },
    imageDir: "blockchain-expertise",
    og: "og-blockchain-expertise.webp",
    hero: {
      file: "blockchain-expertise-hub.webp",
      alt: "Blockchain development expertise shown by hard problems solved: safe contract upgrades, signatures that can't be replayed, fees users will pay, bridges that don't trust a single verifier and tokens that obey transfer rules, across planning, smart contracts, security and Web3 apps",
    },
    images: [
      {
        heading: "Four Areas of Expertise",
        file: "four-areas-of-blockchain-expertise.webp",
        alt: "Four areas of blockchain development expertise: product planning and architecture, deciding what belongs on-chain and modelling running costs; smart contract engineering in Solidity, Vyper, Rust or Go with an explicit permission and upgrade model; security and audit readiness with threat modelling and internal review; Web3 applications and infrastructure with wallets, indexing and monitoring",
      },
      {
        heading: "Hard Problems We Know How to Solve",
        file: "hard-blockchain-problems-we-solve.webp",
        alt: "Hard blockchain problems and how they are handled: upgrading live contracts with ERC-1967 storage slots and timelocks; admin access with multisig and a permission model; signature replay prevented with EIP-712, nonces and chain IDs; gas budgets per action; wallet onboarding with ERC-4337 smart accounts; regulated tokens with ERC-3643 identity-checked transfers; oracle bounds and circuit breakers; cross-chain messaging with multiple verifiers; indexing with reorg handling; keys with multisig or MPC and recovery plans",
      },
      {
        heading: "Sector Expertise",
        file: "blockchain-sector-expertise.webp",
        alt: "Blockchain sector expertise and what makes each hard: finance and DeFi, security and liquidation logic; real estate, investor eligibility and transfer restrictions; supply chain and logistics, shared records and ERP integration; healthcare, patient data kept off-chain; gaming and NFTs, gas at scale and royalties; retail, users who have never held a wallet",
      },
    ],
  },
  {
    key: "blockchain-technology-stack",
    source: "blockchain-technology-stack-seo/11-page-content.md",
    h1: "Our Blockchain Technology Stack: What We Build With and Why",
    path: "/services/blockchain-technology-stack",
    navLabel: "Blockchain Technology Stack",
    kicker: "Why ClickMasters",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Our Blockchain Technology Stack",
      description:
        "Our blockchain technology stack: the networks, contract languages, standards and infrastructure we build with, why we choose each, and how we keep it current.",
    },
    imageDir: "blockchain-technology-stack",
    og: "og-blockchain-technology-stack.webp",
    hero: {
      file: "blockchain-technology-stack-hub.webp",
      alt: "The ClickMasters blockchain technology stack in four layers: networks such as Ethereum, layer-2s, Solana and permissioned ledgers; smart contracts in Solidity, Vyper and Rust with OpenZeppelin, Hardhat and Foundry; applications with React, Next.js, Ethers.js and Node.js; infrastructure on AWS with Docker, CI/CD, PostgreSQL and Redis",
    },
    images: [
      {
        heading: "Our Stack at a Glance",
        file: "clickmasters-blockchain-stack-four-layers.webp",
        alt: "Our blockchain stack at a glance in four layers with the reason for each: blockchain networks chosen by users, fees, partners and privacy rules; smart contract tools chosen for widely used languages, strong test tools and audited libraries; application tools familiar to most product teams; infrastructure for repeatable builds and standard operations",
      },
      {
        heading: "How We Choose Technology for a Project",
        file: "how-we-choose-blockchain-technology.webp",
        alt: "Six questions that decide a blockchain project's technology: who the users are and which wallets they have; what each key action costs in fees; who else must join or integrate; what privacy and regulation require; how mature the tooling is; and who maintains the system after launch",
      },
      {
        heading: "Keeping the Stack Current",
        file: "keeping-the-blockchain-stack-current.webp",
        alt: "A blockchain stack keeps changing after launch: Ethereum's Pectra upgrade on 7 May 2025 added smart-account features through EIP-7702; OpenZeppelin closed Defender sign-ups on 30 June 2025; Fusaka activated on 3 December 2025; Defender's planned shutdown was 1 July 2026; each change needs review, testing and sometimes migration",
      },
    ],
  },
  {
    key: "blockchain-development-benefits",
    source: "blockchain-development-benefits-seo/11-page-content.md",
    h1: "Blockchain Development Benefits: What a Specialist Team Changes",
    path: "/services/blockchain-development-benefits",
    navLabel: "Blockchain Development Benefits",
    kicker: "Why ClickMasters",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Development Benefits",
      description:
        "Blockchain development benefits of a specialist team: built-in security, faster production, lower long-term cost, no lock-in, compliance and support.",
    },
    imageDir: "blockchain-development-benefits",
    og: "og-blockchain-development-benefits.webp",
    hero: {
      file: "blockchain-development-benefits-hub.webp",
      alt: "Six blockchain development benefits of a specialist team, each with a measurable business result: security built in, fewer audit findings; faster time to production, earlier launch; lower long-term cost, no rewrites; multi-chain flexibility, no lock-in; compliance-aware engineering, requirements met; support after launch, fewer incidents",
    },
    images: [
      {
        heading: "Six Benefits of Specialist Blockchain Development",
        file: "six-benefits-of-specialist-blockchain-development.webp",
        alt: "Six benefits of specialist blockchain development with how to measure each: security built in, measured by audit findings and re-audit passes; faster time to production, by milestones against plan; lower long-term cost, by gas per key action and design-caused change requests; multi-chain flexibility, by effort to add or move a network; compliance-aware engineering, by requirements traced to design; support after launch, by incidents, time to detect and recovery time",
      },
      {
        heading: "What the Benefits Are Worth: the Cost of Getting It Wrong",
        file: "cost-of-getting-blockchain-development-wrong.webp",
        alt: "What blockchain development benefits avoid: $1.32 billion lost across 344 incidents in H1 2026 according to CertiK; $5,000 to $20,000 per extra re-audit pass according to Sherlock; 93.9% of long-running bug bounty programmes paid a critical bug according to Immunefi; 76% of corporates rate ERP, treasury and banking connectivity very important or critical according to EY-Parthenon",
      },
      {
        heading: "Benefits by Business Type",
        file: "blockchain-benefits-by-business-type.webp",
        alt: "Which blockchain development benefits matter most by business type: startups, faster time to production and lower long-term cost; enterprises, compliance, integration and support; banks, fintechs and payments firms, compliance and security; DeFi and Web3 teams, security and support after launch",
      },
    ],
  },
  {
    key: "blockchain-post-launch-support",
    source: "blockchain-post-launch-support-seo/11-page-content.md",
    h1: "Blockchain Maintenance and Support: What Happens After Launch",
    path: "/services/blockchain-post-launch-support",
    navLabel: "Blockchain Maintenance and Support",
    kicker: "Why ClickMasters",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Maintenance and Support",
      description:
        "Blockchain maintenance and support after launch: smart contract and node monitoring, incident response, upgrades and migrations, and new features.",
    },
    imageDir: "blockchain-post-launch-support",
    og: "og-blockchain-post-launch-support.webp",
    hero: {
      file: "blockchain-post-launch-support-hub.webp",
      alt: "Blockchain maintenance and support after launch in four parts: monitoring of contracts, keys and nodes; incident response with a runbook, containment and a report; upgrades and migrations for network, library and tool changes; and new features released through the same gates as launch",
    },
    images: [
      {
        heading: "Smart Contract Monitoring: What We Watch",
        file: "smart-contract-monitoring-layers.webp",
        alt: "Smart contract monitoring in five layers: contracts, for unusual transfers, failed transactions and invariant checks; admin and keys, for role changes, ownership transfers, proxy upgrades and multisig activity; dependencies, for oracle prices and bridge status; infrastructure, for node sync, RPC errors and indexer lag; network, for gas prices, hard forks and client releases; every alert goes to a named person",
      },
      {
        heading: "Incident Response: The Plan Before You Need It",
        file: "blockchain-incident-response-steps.webp",
        alt: "Six-step blockchain incident response runbook: detect and confirm the alert; triage severity by whether funds are at risk; contain with pause or role controls approved by your signers; communicate to users and partners with drafted messages; fix with independent review of changed contract code; report with a written post-incident timeline and cause",
      },
      {
        heading: "Upgrades and Migrations",
        file: "blockchain-upgrades-and-migrations.webp",
        alt: "How blockchain systems change after launch: Pectra on 7 May 2025, Fusaka on 3 December 2025, OpenZeppelin Defender's planned shutdown on 1 July 2026 and a tentative Glamsterdam target of 26 January 2027; upgradeable proxy contracts ship changes behind the same address with multisig approval, timelock and independent review, while immutable contracts need a new deployment and a user migration",
      },
    ],
  },
  {
    key: "crypto-exchange-aml-compliance",
    source: "crypto-exchange-aml-compliance-seo/11-page-content.md",
    h1: "Crypto Exchange AML Compliance: Monitoring, Screening, Travel Rule",
    path: "/services/crypto-exchange-aml-compliance",
    navLabel: "Crypto Exchange AML Compliance",
    kicker: "Crypto Exchange Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Crypto Exchange AML Compliance Systems",
      description:
        "Crypto exchange AML compliance systems for US operators: transaction monitoring, OFAC screening, Travel Rule messaging and SAR case management.",
    },
    imageDir: "crypto-exchange-aml-compliance",
    og: "og-crypto-exchange-aml-compliance.webp",
    hero: {
      file: "crypto-exchange-aml-compliance-hub.webp",
      alt: "Crypto exchange AML compliance systems in four parts: sanctions and address screening before withdrawals are signed and deposits are credited; transaction monitoring rules; Travel Rule data exchange for transfers of $3,000 or more; and SAR case management with a 30-day filing clock; the exchange's compliance officer owns the program and every filing decision",
    },
    images: [
      {
        heading: "What Changed in 2025 and 2026",
        file: "crypto-aml-rule-changes-2025-2026.webp",
        alt: "US and global crypto AML changes in 2025 and 2026: Tornado Cash removed from the SDN list on 21 March 2025; FATF revised Recommendation 16 in June 2025; GENIUS Act signed 18 July 2025 with the OCC rule effective 18 January 2027; FinCEN SAR FAQs on 9 October 2025; FinCEN AML program proposal on 10 April 2026; California DFAL licensing from 1 July 2026; FATF reports 83% of jurisdictions with Travel Rule laws in July 2026; FinCEN withdrew the unhosted wallet and mixing proposals on 6 October 2026 and the $250 Travel Rule proposal on 9 November 2026, so the US threshold stays $3,000; MEXC Global order effective 10 December 2026",
      },
      {
        heading: "How an Exchange AML Compliance Engine Fits Together",
        file: "crypto-exchange-aml-engine-architecture.webp",
        alt: "Crypto exchange AML compliance engine architecture: the matching engine, ledger and wallet services publish deposit, withdrawal, trade and login events to an event stream; screening checks addresses and counterparty exchanges before signing and crediting; the customer risk profile from KYC sets monitoring thresholds; monitoring rules and the Travel Rule gateway raise alerts into case management; the compliance officer decides on SAR filing; an append-only evidence store keeps records for five years",
      },
      {
        heading: "SAR Case Management: From Alert to Filing",
        file: "crypto-exchange-sar-case-workflow.webp",
        alt: "SAR case management for a crypto exchange in six steps: alert from a rule, screening hit, Travel Rule failure or staff referral; triage by an analyst; investigation with transaction history, on-chain tracing and linked accounts; decision by the compliance officer, which records the date of initial detection that starts the 30-day SAR deadline; filing by the exchange's own team through FinCEN BSA E-Filing; follow-up reviews and five-year record retention",
      },
    ],
  },
  {
    key: "smart-contract-security-checklist",
    source: "smart-contract-security-checklist-seo/11-page-content.md",
    h1: "Smart Contract Security Checklist: 60 Checks Before Your Audit",
    path: "/tools/smart-contract-security-checklist",
    navLabel: "Smart Contract Security Checklist",
    kicker: "Why ClickMasters",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Tools", path: "/tools" },
    ],
    meta: {
      title: "Smart Contract Security Checklist: 60 Checks",
      description:
        "A 60-point smart contract security checklist for audit readiness: access control, logic, oracles, signatures, upgrades and testing, mapped to OWASP 2026.",
    },
    imageDir: "smart-contract-security-checklist",
    og: "og-smart-contract-security-checklist.webp",
    hero: {
      file: "smart-contract-security-checklist-hub.webp",
      alt: "Smart contract security checklist with 60 pre-audit checks in 10 sections: access control and keys, business logic, oracles and prices, flash loans and accounting, inputs and signatures, external calls, arithmetic and rounding, upgradeability, testing, and deployment and response; a score of 54 or more means audit-ready",
    },
    images: [
      {
        heading:
          "How the Checklist Maps to the OWASP Smart Contract Top 10: 2026",
        file: "security-checklist-owasp-2026-mapping.webp",
        alt: "The 60-point smart contract security checklist mapped to the OWASP Smart Contract Top 10 2026: SC01 access control, checks 1 to 8; SC02 business logic, 9 to 14; SC03 price oracle manipulation, 15 to 19; SC04 flash loan attacks, 20 to 23; SC05 input validation, 24 to 29; SC06 unchecked external calls, 30 to 35; SC07 arithmetic errors, 36 to 39; SC08 reentrancy, 30 to 31; SC09 integer overflow, 36 and 40; SC10 proxy and upgradeability, 41 to 45",
      },
      {
        heading: "Scoring",
        file: "security-checklist-scoring.webp",
        alt: "Smart contract security checklist scoring: 54 to 60 is audit-ready, submit; 48 to 53 has minor gaps, fix then submit; 42 to 47 has moderate gaps, fix failed sections first; below 42 has significant gaps, fix before booking; any failed access control or upgradeability check must be fixed whatever the score",
      },
    ],
  },
  {
    key: "hardware-wallet-integration",
    source: "hardware-wallet-integration-seo/11-page-content.md",
    h1: "Hardware Wallet Integration: Ledger, Trezor and QR Signers",
    path: "/services/hardware-wallet-integration",
    navLabel: "Hardware Wallet Integration",
    kicker: "Crypto Wallet Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Hardware Wallet Integration: Ledger, Trezor",
      description:
        "Hardware wallet integration for wallets, exchanges and dApps: Ledger DMK, Trezor Connect 10, QR signers, PSBT and ERC-7730 clear signing.",
    },
    imageDir: "hardware-wallet-integration",
    og: "og-hardware-wallet-integration.webp",
    hero: {
      file: "hardware-wallet-integration-hub.webp",
      alt: "Hardware wallet integration in four parts: transport through USB, Bluetooth, QR or relay; addresses derived with BIP-32 and BIP-44 and confirmed on the device; transaction and message signing with EIP-712 typed data and Bitcoin PSBTs; and clear signing with ERC-7730 descriptors so the device shows what is approved; private keys never leave the device",
    },
    images: [
      {
        heading: "What Changed in 2025 and 2026",
        file: "hardware-wallet-changes-2025-2026.webp",
        alt: "Hardware wallet integration changes in 2025 and 2026: Bybit theft of about $1.5 billion on 21 February 2025 through a disguised transaction; Ledger Generic Parser on ERC-7730 on 7 April 2025; Trezor Safe 7 with Bluetooth on 21 October 2025; Ledger Nano Gen5 and the Ledger Wallet rename on 23 October 2025; Ledger Device Management Kit 1.0.0 on 9 January 2026; Ethereum Foundation stewardship of clear signing in May 2026; LedgerJS transports deprecated on npm on 30 June 2026; LedgerJS stops working for EIP-712 signing in September 2026; Trezor Connect 10 removes the web popup on 22 September 2026; FIPS 140-2 validations move to the historical list in September 2026",
      },
      {
        heading: "Four Ways to Connect a Hardware Wallet",
        file: "hardware-wallet-connection-paths.webp",
        alt: "Four ways to connect a hardware wallet to an app: direct SDK over USB or Bluetooth with Ledger's Device Management Kit or Trezor Connect through Trezor Suite; through a wallet app using EIP-1193, EIP-6963 or WalletConnect; air-gapped QR signing with Uniform Resources and ERC-4527, as used by Keystone; and an encrypted relay after one-time pairing, as used by GridPlus Lattice1; in every path the key stays on the device and the user confirms on its screen",
      },
      {
        heading: "Clear Signing vs. Blind Signing",
        file: "hardware-wallet-clear-vs-blind-signing.webp",
        alt: "Clear signing versus blind signing on a hardware wallet: with clear signing the app sends EIP-712 typed data and an ERC-7730 descriptor, and the device shows the function, recipient and amounts so the user can check them against the app; with blind signing the app sends a pre-hashed message or unknown contract call, and the device shows only a hash, so a compromised interface can get a malicious transaction approved",
      },
    ],
  },
  {
    key: "real-estate-tokenization-platform",
    source: "real-estate-tokenization-platform-seo/11-page-content.md",
    h1: "Real Estate Tokenization Platform Development: SPVs and Investors",
    path: "/services/real-estate-tokenization-platform",
    navLabel: "Real Estate Tokenization Platform",
    kicker: "Asset Tokenization",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Real Estate Tokenization Platform Development",
      description:
        "Real estate tokenization platform development: property SPV tokens, ERC-3643 transfer rules, investor onboarding, rent payouts, registers and exits.",
    },
    imageDir: "real-estate-tokenization-platform",
    og: "og-real-estate-tokenization-platform.webp",
    hero: {
      file: "real-estate-tokenization-platform-hub.webp",
      alt: "Real estate tokenization platform modules from offering to exit: property SPV setup with hashed documents; investor onboarding with KYC and accreditation checks; ERC-3643 transfer-restricted tokens with holder caps and lock-ups; the holder register reconciled with the chain; rent distributions net of expenses and reserves; and the final payout and token redemption when the property is sold",
    },
    images: [
      {
        heading: "What Changed in 2025 and 2026",
        file: "real-estate-tokenization-changes-2025-2026.webp",
        alt: "Real estate tokenization changes in 2025 and 2026: SEC staff letter on 506(c) minimum investments on 12 March 2025; Dubai Land Department Prypco Mint pilot on 25 May 2025; Bergen County blockchain property records contract in May 2025; GENIUS Act signed on 18 July 2025; Detroit court bars RealT rent collection at non-compliant homes on 22 July 2025; SEC Project Crypto on 31 July 2025; SEC staff statement on tokenized securities on 28 January 2026; SEC interpretation naming digital securities on 17 March 2026; FinCEN residential real estate rule vacated on 19 March 2026; SEC transfer agent proposal on 1 September 2026",
      },
      {
        heading: "Three Records: the Deed, the Register and the Token",
        file: "real-estate-tokenization-three-records.webp",
        alt: "Three records in a real estate tokenization platform: the deed, recorded with the county in the name of the property-owning entity and unchanged by token transfers; the official register of investors, kept by the issuer or a registered transfer agent; and the token balances on the chain, which either are the register or mirror it; an indexer and daily reconciliation keep the register and the chain in agreement",
      },
      {
        heading: "Rent Distributions, Reserves and Tax Data",
        file: "real-estate-tokenization-rent-distribution.webp",
        alt: "Rent distribution flow in a real estate tokenization platform: collect gross rent from the property manager's books; deduct operating expenses, management fee, property taxes, insurance and debt service; hold capital expenditure and vacancy reserves; sponsor approval through a multisig; record-date snapshot from the register; pro rata payout in USD by ACH or a payment stablecoin through claim-based withdrawals; and per-investor statements with year-end Schedule K-1 or Form 1099 data; a hold state can suspend payouts for a property",
      },
    ],
  },
  {
    key: "concentrated-liquidity-market-making",
    source: "concentrated-liquidity-market-making-seo/11-page-content.md",
    h1: "Concentrated Liquidity Market Making: Range Strategies and LP Vaults",
    path: "/services/concentrated-liquidity-market-making",
    navLabel: "Concentrated Liquidity Market Making",
    kicker: "DeFi Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Concentrated Liquidity Market Making Systems",
      description:
        "Concentrated liquidity market making systems: Uniswap v3 and v4 range strategies, LP vaults, rebalancing keepers, liquidity hooks and LVR monitoring.",
    },
    imageDir: "concentrated-liquidity-market-making",
    og: "og-concentrated-liquidity-market-making.webp",
    hero: {
      file: "concentrated-liquidity-market-making-hub.webp",
      alt: "Concentrated liquidity market making system components: a strategy engine that backtests and simulates range moves; vault or position-manager contracts with safe deposit pricing; a rebalancing keeper with limits enforced on-chain; Uniswap v4 hooks for dynamic fees and range logic; risk monitoring of fees against loss-versus-rebalancing; and treasury tooling for protocol-owned liquidity",
    },
    images: [
      {
        heading: "How Concentrated Liquidity Works",
        file: "concentrated-liquidity-capital-efficiency.webp",
        alt: "Capital efficiency of a concentrated liquidity position compared with a full-range position, by range width around the current price: about 4x for plus or minus 50 percent, 8x for 25 percent, 20x for 10 percent, 40x for 5 percent, 200x for 1 percent and about 4,000x for a single 0.10 percent range; the gain applies only while the price is inside the range, and an out-of-range position holds one token and earns no fees",
      },
      {
        heading: "What Changed in 2025 and 2026",
        file: "concentrated-liquidity-changes-2025-2026.webp",
        alt: "Concentrated liquidity changes in 2025 and 2026: Uniswap v4 live on 31 January 2025; SEC drops its appeal over the vacated dealer rule in February 2025; Cetus concentrated-liquidity exploit on 22 May 2025; Cork and Bunni Uniswap v4 hook exploits in May and September 2025; SEC Project Crypto on 31 July 2025; Bunni shuts down on 22 October 2025; Uniswap protocol fees executed on 29 December 2025; SEC staff statement on non-custodial interfaces on 13 April 2026; SEC exemptive order for permissioned AMM pools trading tokenized stock on 17 September 2026; Aerodrome and Velodrome merge into Aero on 21 October 2026",
      },
      {
        heading: "The Rebalancing Loop",
        file: "concentrated-liquidity-rebalancing-loop.webp",
        alt: "Rebalancing loop for a concentrated liquidity strategy: observe pool price, time-weighted and reference prices, volume, fees and inventory; decide whether the expected gain covers gas, swap fees, price impact and the realized loss; simulate the transaction on a fork; guard against manipulated prices; execute privately with a price limit and minimum output; then reconcile and report against hold and rebalancing benchmarks; the vault contract enforces limits on range width, frequency, price deviation and size so a compromised keeper key cannot drain it",
      },
    ],
  },
  {
    key: "token-burn-mechanisms",
    source: "token-burn-mechanisms-seo/11-page-content.md",
    h1: "Token Burn Mechanisms: Fee Burns, Buyback-and-Burn and Burn Contracts",
    path: "/services/token-burn-mechanisms",
    navLabel: "Token Burn Mechanisms",
    kicker: "Token Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Token Burn Mechanisms: Design and Contracts",
      description:
        "Token burn mechanisms designed and built: fee burns, buyback-and-burn, redemption burns and ERC-20 burn contracts, with supply models and audits.",
    },
    imageDir: "token-burn-mechanisms",
    og: "og-token-burn-mechanisms.webp",
    hero: {
      file: "token-burn-mechanisms-hub.webp",
      alt: "Token burn mechanisms we design and build: fee burns, buyback-and-burn with on-chain limits, redemption burns for stablecoins and wrapped tokens, burn-and-mint models, ERC-20 and Solana burn contracts, and public supply reporting; a burn reduces supply but does not create demand or guarantee price",
    },
    images: [
      {
        heading: "What a Token Burn Is, and What Only Looks Like One",
        file: "token-burn-methods-total-supply.webp",
        alt: "Four ways tokens are called burned and whether each lowers the total supply a token contract reports: a contract burn such as ERC20Burnable or Solana's Burn instruction lowers totalSupply; a protocol-level burn such as Ethereum's EIP-1559 base fee means the native supply grows more slowly or shrinks; sending tokens to a dead address leaves totalSupply unchanged, as with Uniswap's 100 million UNI treasury burn; tokens treated as burned at an address with no key depend on how supply is reported, as with Hyperliquid's Assistance Fund",
      },
      {
        heading: "How the Largest Burns Work",
        file: "token-burn-eth-supply-since-merge.webp",
        alt: "Line chart of ETH supply since the Merge, from ultrasound.money: 120.52 million ETH on 15 September 2022, falling to a low of 120.06 million on 14 April 2024 while mainnet fees were high, then rising after the Dencun upgrade of 13 March 2024 and the Pectra upgrade of 7 May 2025 to 122.28 million on 8 December 2026, despite about 4.65 million ETH burned since August 2021; supply rose 0.83 percent in the last 12 months",
      },
      {
        heading: "What Changed in 2025 and 2026",
        file: "token-burn-changes-2025-2026.webp",
        alt: "Token burn changes in 2025 and 2026: Ethereum's Pectra upgrade doubles the blob target on 7 May 2025; Fusaka adds a blob fee reserve price on 3 December 2025; Hyperliquid's Assistance Fund HYPE is treated as burned in December 2025; Uniswap executes UNIfication with a 100 million UNI burn on 29 December 2025; SOF and LAXO burn-from-pool exploits in February 2026; SEC Release 33-11412 withdraws the 2019 framework on 17 March 2026; BFB price-defense burn exploit on 8 July 2026; CLARITY Act cloture fails on 15 September 2026; SEC staff FAQ on buybacks on 25 and 28 September 2026; BNB's 37th quarterly burn on 19 October 2026",
      },
    ],
  },
  {
    key: "healthcare-data-exchange-blockchain",
    source: "healthcare-data-exchange-blockchain-seo/11-page-content.md",
    h1: "Healthcare Data Exchange Blockchain Development",
    path: "/services/healthcare-data-exchange-blockchain",
    navLabel: "Healthcare Data Exchange Blockchain",
    kicker: "Healthcare",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Healthcare Data Exchange Blockchain Solutions",
      description:
        "Healthcare data exchange blockchain development: consent registries, record locators and tamper-evident audit logs beside FHIR and TEFCA. No PHI on-chain.",
    },
    imageDir: "healthcare-data-exchange-blockchain",
    og: "og-healthcare-data-exchange-blockchain.webp",
    hero: {
      file: "healthcare-data-exchange-blockchain-hub.webp",
      alt: "Healthcare data exchange blockchain services: consent registries, record locators and access audit anchoring built beside FHIR, HIE and TEFCA exchange, with keyed pseudonyms and a network rulebook; patient records stay in each organization's systems and no PHI goes on-chain",
    },
    images: [
      {
        heading: "How Blockchain Works Alongside FHIR, HIEs and TEFCA",
        file: "healthcare-ledger-beside-tefca-fhir.webp",
        alt: "Where a shared ledger sits in health data exchange: health systems keep records in their EHRs, payers in claims systems behind FHIR payer APIs, digital health apps in their own stores, and HIEs run locators and QHIN links; they exchange records over TEFCA QHINs, HIEs and FHIR APIs, unchanged; beside that, a permissioned ledger holds only consent states, record locator entries and fingerprints of access logs; PHI, encrypted PHI, plain hashes of identifiers and facility types never go on the ledger",
      },
      {
        heading: "How a Healthcare Data Exchange Blockchain Works",
        file: "healthcare-data-exchange-reference-architecture.webp",
        alt: "Healthcare data exchange blockchain reference architecture: hospitals, payers, HIEs and digital health platforms keep records in their own EHR, claims and app systems behind FHIR R4 APIs and QHIN connections; a gateway at each member resolves the network pseudonym, checks consent and the member's own access policy, releases records over FHIR and writes the audit log; a permissioned ledger holds only consent states, record locator references, keyed fingerprints and audit anchors; nine steps run from request, pseudonym resolution, record discovery, consent verification and access authorization to FHIR exchange, audit event recording, anchoring and integrity verification; clinical records never pass through or onto the ledger",
      },
      {
        heading: "Healthcare Blockchain Solutions We Develop",
        file: "healthcare-consent-check-audit-flow.webp",
        alt: "How a consent check and audit anchoring work in a healthcare data exchange ledger: a requesting member asks over FHIR or its QHIN; the record holder's gateway derives a keyed pseudonym and reads the current consent entry and version from the ledger; it releases records over FHIR or denies with a logged reason; access events go to the holder's own audit log; every few minutes a Merkle root of the latest batch is anchored on the ledger so any later change to the log is detectable",
      },
      {
        heading: "What Changed in 2025 and 2026",
        file: "healthcare-data-exchange-changes-2025-2026.webp",
        alt: "Health data exchange changes in 2025 and 2026: HIPAA Security Rule update proposed on 6 January 2025; TEFCA QHIN rules in 45 CFR Part 172 effective 15 January 2025; CMS Interoperability Framework pledge on 30 July 2025; information blocking enforcement alert on 4 September 2025; Oracle becomes the 11th QHIN on 28 November 2025; CMS prior authorization timeframes from 1 January 2026; 42 CFR Part 2 compliance on 16 February 2026; TEFCA passes 1 billion records in June 2026; HTI-5 final rule in October 2026; Privacy Rule 15-day right of access finalized on 19 November 2026; CMS payer APIs due 1 January 2027",
      },
    ],
  },
  {
    key: "gamefi-development-company",
    source: "gamefi-development-company-seo/11-page-content.md",
    h1: "GameFi Development Company: Game Economies, Items and Player Wallets",
    path: "/services/gamefi-development-company",
    navLabel: "GameFi Development Company",
    kicker: "GameFi",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "GameFi Development Company and Services",
      description:
        "GameFi development company building game economies, NFT item and token contracts, embedded player wallets and store-ready builds, audited before launch.",
    },
    imageDir: "gamefi-development-company",
    og: "og-gamefi-development-company.webp",
    hero: {
      file: "gamefi-development-company-hub.webp",
      alt: "GameFi development company services: fit check and economy model, item and currency contracts, embedded player wallets with sponsored gas, a game server bridge with capped reward vouchers, marketplace and store-ready builds, audited before launch; gameplay stays on the studio's servers",
    },
    images: [
      {
        heading: "Reference Stack: What Runs Where",
        file: "gamefi-reference-stack-on-off-chain.webp",
        alt: "GameFi reference stack: the game client and game server stay off-chain and keep gameplay, matchmaking, anti-cheat and player data; a backend layer with the server bridge, signing keys in an HSM, the indexer and monitoring connects them to the chain; on-chain contracts hold items, currency, marketplace and reward claims with mint budgets, a pause role and a timelocked multisig; the embedded wallet with sponsored gas sits between the player and the contracts",
      },
      {
        heading: "Player Wallets: Embedded Wallets, ERC-4337 and EIP-7702",
        file: "gamefi-embedded-wallet-sponsored-gas-flow.webp",
        alt: "How a player claims an item without buying gas: the player signs in with email or a social login; the wallet provider creates an embedded wallet and an ERC-4337 smart account; the game server signs a single-use reward voucher; the client submits it with a session key; a paymaster sponsors the gas within a per-player daily cap; the reward contract checks the voucher and the epoch mint budget and mints the item; the indexer updates the game inventory. Players who bring their own wallet can use EIP-7702 for the same flow",
      },
      {
        heading: "What Changed in 2025 and 2026",
        file: "gamefi-changes-2025-2026.webp",
        alt: "GameFi changes in 2025 and 2026: FTC Genshin Impact loot box order on 17 January 2025; SEC staff statement on meme coins on 27 February 2025; Epic v. Apple order on US purchase links on 30 April 2025; EIP-7702 live with Pectra on 7 May 2025; amended COPPA Rule effective 23 June 2025; Immutable X closed on 11 February 2026; SEC and CFTC interpretation treating in-game items as digital collectibles effective 23 March 2026; Ronin becomes an Ethereum layer 2 in May 2026; Supreme Court takes Apple v. Epic on 30 June 2026; YGG Play and Proof of Play close in July and August 2026; Regulation Crypto Assets proposed on 18 August 2026",
      },
    ],
  },
  {
    key: "crypto-payment-gateway-development",
    source: "crypto-payment-gateway-development-seo/11-page-content.md",
    h1: "Crypto Payment Gateway Development: Stablecoin Checkout, Settlement",
    path: "/services/crypto-payment-gateway-development",
    navLabel: "Crypto Payment Gateway Development",
    kicker: "Payments",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Crypto Payment Gateway Development",
      description:
        "Crypto payment gateway development for US merchants and platforms: stablecoin checkout, confirmation rules, refunds, fiat settlement and reconciliation.",
    },
    imageDir: "crypto-payment-gateway-development",
    og: "og-crypto-payment-gateway-development.webp",
    hero: {
      file: "crypto-payment-gateway-development-hub.webp",
      alt: "Crypto payment gateway development: dollar quotes and invoices, deposit addresses or a checkout contract, chain watchers with a confirmation rule per chain, refunds as new payments, settlement through treasury wallets or a licensed partner, and a ledger entry for every payment; the legal model of who holds funds is decided first",
    },
    images: [
      {
        heading: "Buy, Integrate or Build: Choose the Model First",
        file: "crypto-payment-gateway-model-choice.webp",
        alt: "Four crypto payment gateway models compared by who holds the funds: a processor such as Stripe, Shopify, BitPay or Coinbase Business holds funds and the merchant builds little; a merchant-direct gateway pays the merchant's own wallets, so the merchant is a user and not a money transmitter; a platform on a licensed partner lets the partner hold, convert and pay out funds; an own licensed gateway holds funds and needs FinCEN registration, state licences and an AML program",
      },
      {
        heading: "How a Stablecoin Checkout Works, Step by Step",
        file: "stablecoin-checkout-flow-quote-to-reconcile.webp",
        alt: "Stablecoin checkout in eight steps: the order system requests a dollar quote and the gateway creates an invoice with an expiry; the customer pays from a wallet or an exchange account; a chain watcher detects the transfer and matches it to the invoice; the sending address is screened; the gateway waits for the chain's confirmation rule and sends a signed webhook; the order is fulfilled; funds settle to the treasury or through a licensed partner to dollars; and the payment is reconciled to one ledger entry. Underpayment, overpayment, late and wrong-chain payments follow written rules, and refunds are new outbound payments",
      },
      {
        heading: "What Changed in 2025 and 2026",
        file: "crypto-payments-changes-2025-2026.webp",
        alt: "Crypto payment changes in 2025 and 2026: Stripe completed the Bridge acquisition on 4 February 2025; Coinbase launched x402 on 6 May 2025; Shopify announced USDC on Base on 12 June 2025; the GENIUS Act became law on 18 July 2025; Visa launched US USDC settlement on 16 December 2025; Coinbase Commerce's self-managed product ended on 31 March 2026; Mastercard announced stablecoin settlement on 3 June 2026; California DFAL licensing began on 1 July 2026; the OCC issued its GENIUS Act final rule on 21 October 2026; FinCEN kept the Travel Rule threshold at 3,000 dollars on 9 November 2026; the GENIUS Act takes effect on 18 January 2027",
      },
    ],
  },
  {
    key: "blockchain-consulting-banks",
    source: "blockchain-consulting-banks-seo/11-page-content.md",
    h1: "Blockchain Consulting for Banks: Digital Asset Strategy and Vendors",
    path: "/services/blockchain-consulting-banks",
    navLabel: "Blockchain Consulting for Banks",
    kicker: "Banking",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Consulting for Banks",
      description:
        "Blockchain consulting for banks and credit unions: digital asset strategy, OCC and GENIUS Act readiness, custody, tokenized deposits and vendor diligence.",
    },
    imageDir: "blockchain-consulting-banks",
    og: "og-blockchain-consulting-banks.webp",
    hero: {
      file: "blockchain-consulting-banks-hub.webp",
      alt: "Blockchain consulting for banks and credit unions: a permission map by charter and regulator, a use case and business case, the choice between a tokenized deposit, a stablecoin subsidiary or a partner, a custody and key management model, network choice, vendor due diligence and a controls pack for the board and examiners, before any build",
    },
    images: [
      {
        heading: "What Changed for Banks in 2025 and 2026",
        file: "bank-digital-asset-rules-2025-2026.webp",
        alt: "US bank digital asset rule changes in 2025 and 2026: OCC Interpretive Letter 1183 removed the non-objection step on 7 March 2025; FDIC FIL-7-2025 removed prior approval on 28 March 2025; the Federal Reserve withdrew its crypto notice letters on 24 April 2025; the agencies issued a joint statement on crypto safekeeping on 14 July 2025; the GENIUS Act became law on 18 July 2025; the Fed sunset its novel activities program on 15 August 2025; OCC letters 1186 and 1188 covered network fees and riskless principal trades in November and December 2025; the FDIC proposed GENIUS standards with a technology-neutral deposit definition on 7 April 2026; the agencies proposed new third-party risk guidance on 11 September 2026; the OCC issued its final GENIUS rule on 21 October 2026; the Act takes effect on 18 January 2027",
      },
      {
        heading:
          "Choose the Instrument: Tokenized Deposit, Stablecoin Subsidiary or Partner",
        file: "tokenized-deposit-vs-stablecoin-subsidiary-vs-partner.webp",
        alt: "Four options for a bank's on-chain dollar: a tokenized deposit stays an insured deposit on the bank's balance sheet, can pay interest and usually moves only among the bank's customers or network; a payment stablecoin needs an approved subsidiary, one-for-one reserves, redemption and AML programs, pays no yield and its reserves get no pass-through insurance; a partner's stablecoin or custody is the fastest route, with vendor risk instead of build risk; waiting keeps a permission map and vendor shortlist current until demand is clear",
      },
      {
        heading: "How an Engagement Works",
        file: "bank-blockchain-consulting-engagement-steps.webp",
        alt: "Six steps of a bank blockchain consulting engagement: discovery and a permission map reviewed by counsel; a use case and instrument decision; architecture and a scored vendor shortlist; controls and documentation including key management runbooks, BSA/AML touchpoints and a board paper; a bounded pilot with launch limits and an independent audit of a frozen commit; then handover to the bank's team or a build, with the bank owning every deliverable, key and account",
      },
    ],
  },
  {
    key: "blockchain-development-real-estate-agents",
    source: "blockchain-development-real-estate-agents-seo/11-page-content.md",
    h1: "Blockchain for Real Estate Agents: Earnest Money, Wires and Records",
    path: "/services/blockchain-development-real-estate-agents",
    navLabel: "Blockchain for Real Estate Agents",
    kicker: "Real Estate Brokerages",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain for Real Estate Agents & Brokers",
      description:
        "Blockchain for real estate agents and brokerages: earnest money records, signed wire instructions, agreement trails and commission splits under state law.",
    },
    imageDir: "blockchain-development-real-estate-agents",
    og: "og-blockchain-development-real-estate-agents.webp",
    hero: {
      file: "blockchain-for-real-estate-agents-hub.webp",
      alt: "Blockchain for real estate agents and brokerages: one tamper-evident record shared by the listing brokerage, the buyer's brokerage, the title or escrow holder and the client, covering wire instructions signed by the title company, earnest money receipt and deposit times, signed buyer and listing agreement versions, deal milestones and commission disbursements, while the funds stay in trust or escrow accounts and the listing stays in the MLS",
    },
    images: [
      {
        heading: "Brokerage Rules That Shape the Design",
        file: "brokerage-rules-2024-2026.webp",
        alt: "US rules that shape brokerage software, 2024 to 2026: NAR settlement practice changes on 17 August 2024 requiring written buyer agreements before touring and removing compensation offers from the MLS; final court approval on 26 November 2024; NAR's Multiple Listing Options for Sellers policy effective 25 March 2025; the GENIUS Act signed on 18 July 2025 and effective 18 January 2027; FinCEN's residential real estate rule vacated on 19 March 2026 and under appeal; the FBI counting 24,768 business email compromise complaints and about 3.05 billion dollars in losses in 2025; a 2,000 dollar Form 1099-NEC threshold for tax years after 2025; and ALTA Best Practices 5.0 proposed on 14 July 2026, with version 4.2 still published",
      },
      {
        heading: "Earnest Money: What a Smart Contract Can and Cannot Do",
        file: "earnest-money-smart-contract-can-cannot.webp",
        alt: "Earnest money on a ledger: the deposit is received by the agent, delivered to the broker and placed in a trust or escrow account within the state deadline, such as three business days in California and the end of the third business day in Florida, while the ledger records each timestamp, the holder's signed receipt and the parties' release signatures; the funds themselves stay with the broker, title company, escrow holder or attorney, and disputes follow state procedures and the purchase contract",
      },
      {
        heading: "Wire Fraud: Signed Payment Instructions",
        file: "signed-wire-instructions-flow.webp",
        alt: "Signed payment instructions in four steps: the title or escrow holder publishes instructions signed with its registered key; the buyer's agent and client see a verified status in their portal instead of instructions in an email; any change to the account needs a new signature from the same key and is visible to every party; the client still calls the title company on an independently obtained number before sending money",
      },
    ],
  },
  {
    key: "blockchain-development-pharmaceutical",
    source: "blockchain-development-pharmaceutical-seo/11-page-content.md",
    h1: "Pharmaceutical Blockchain Development: DSCSA Tracing and GMP Records",
    path: "/services/blockchain-development-pharmaceutical",
    navLabel: "Pharmaceutical Blockchain",
    kicker: "Pharmaceutical Companies",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Pharmaceutical Blockchain for DSCSA & GMP",
      description:
        "Pharmaceutical blockchain development for DSCSA: package-level tracing, product verification, saleable returns, suspect product records and GMP data.",
    },
    imageDir: "blockchain-development-pharmaceutical",
    og: "og-blockchain-development-pharmaceutical.webp",
    hero: {
      file: "pharmaceutical-blockchain-dscsa-hub.webp",
      alt: "Pharmaceutical blockchain: a shared, permissioned record used by manufacturers and repackagers, wholesale distributors, dispensers and 3PLs on top of GS1 EPCIS exchange, holding fingerprints of transaction data, signed product verification responses, saleable return links, suspect product investigation timelines, batch release fingerprints and cold chain decisions, while EPCIS documents, batch records and case files stay in each company's own systems",
    },
    images: [
      {
        heading: "DSCSA Dates and Who They Apply To",
        file: "dscsa-dates-2013-2027.webp",
        alt: "DSCSA dates from 2013 to 2027: enacted on 27 November 2013; manufacturer product identifiers from 27 November 2017; wholesale distributor saleable return verification from 27 November 2019; enhanced drug distribution security with interoperable, electronic, package-level tracing from 27 November 2023; FDA's stabilization period ended 27 November 2024; exemptions ended 27 May 2025 for manufacturers and repackagers, 27 August 2025 for wholesale distributors and 27 November 2025 for dispensers with 26 or more full-time pharmacists and technicians; on 6 August 2026 FDA extended the small dispenser exemption to 27 November 2027",
      },
      {
        heading: "EPCIS Exchange First: What a Ledger Adds and What It Doesn't",
        file: "epcis-exchange-vs-shared-ledger.webp",
        alt: "EPCIS exchange compared with a shared ledger: the baseline is GS1 EPCIS documents sent between each pair of trading partners and stored in each partner's repository, which FDA recommends; a ledger can add proof of what each partner sent and when, one audit trail across many repositories and shared rules for who writes which event; it cannot fix wrong serial numbers, missed aggregation or shipments sent without data, and it adds nothing when partners exchange EPCIS data reliably",
      },
      {
        heading: "Suspect and Illegitimate Product Investigations",
        file: "suspect-product-investigation-timeline.webp",
        alt: "A suspect product investigation on one shared timeline in four steps: the partner holding the product records identifiers, the reason for suspicion and the quarantine; partners add verification responses, transaction history and findings; the responsible party signs the determination, which starts the 24-hour clock for notifying FDA and immediate trading partners if the product is illegitimate; the notices, product disposition and close-out are recorded against the same case, while case files and filings stay in each company's quality system",
      },
    ],
  },
  {
    key: "blockchain-development-food-safety",
    source: "blockchain-development-food-safety-seo/11-page-content.md",
    h1: "Food Safety Blockchain Development: FSMA 204 Traceability Records",
    path: "/services/blockchain-development-food-safety",
    navLabel: "Food Safety Blockchain",
    kicker: "Food Companies",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Food Safety Blockchain for FSMA 204 Records",
      description:
        "Food safety blockchain for FSMA 204: Key Data Elements, traceability lot codes and the 24-hour FDA spreadsheet, shared by processors and distributors.",
    },
    imageDir: "blockchain-development-food-safety",
    og: "og-blockchain-development-food-safety.webp",
    hero: {
      file: "food-safety-blockchain-fsma-204-hub.webp",
      alt: "Food safety blockchain: a shared, permissioned record used by packers, food manufacturers and processors, distributors and grocers, holding fingerprints of shipping and receiving Key Data Elements, links from input lots to new traceability lot codes, the history behind FDA's 24-hour sortable spreadsheet, recall scope and supplier document fingerprints, while full records stay in each company's ERP, warehouse and traceability systems",
    },
    images: [
      {
        heading: "Where the Food Traceability Rule Stands in December 2026",
        file: "fsma-204-dates-2022-2028.webp",
        alt: "FDA Food Traceability Rule dates from 2022 to 2028: final rule published on 21 November 2022 with an original compliance date of 20 January 2026; FDA proposed a 30-month extension on 7 August 2025; Public Law 119-37 of 12 November 2025 directed FDA not to enforce the rule before 20 July 2028; question-and-answer guidance in February 2026; a lot-level tracking discussion paper on 27 May 2026; a draft enforcement policy for retailers and restaurants with $250,000 to $1 million in food sales on 8 October 2026; a public meeting on 6 November 2026; and enforcement no earlier than 20 July 2028",
      },
      {
        heading: "Critical Tracking Events and Key Data Elements",
        file: "fsma-204-tracking-events-lot-codes.webp",
        alt: "Critical Tracking Events past the farm gate: a packer assigns a traceability lot code at initial packing and ships it with seven Key Data Elements; the processor records receiving, then transformation, where input lot codes are linked to a new traceability lot code at a new lot code source; the distributor receives and ships without creating a new code; the grocer receives; FDA can ask any of them for records within 24 hours, with a sortable spreadsheet during an outbreak or recall",
      },
      {
        heading:
          "What a Shared Ledger Adds to a Traceability Platform, and Where It Doesn't",
        file: "traceability-platform-vs-shared-ledger.webp",
        alt: "A traceability platform compared with a shared ledger: the baseline is ERP and warehouse data, a traceability platform or GS1 EDI and EPCIS exchange; a ledger can add signed proof of what each partner shipped and received, a lot graph that no single company controls, shared rules for corrections and access and one confirmed history for the FDA spreadsheet; it cannot fix wrong lot codes, relabelled cases or suppliers who send nothing, and it adds nothing when one company collects all the records",
      },
    ],
  },
  {
    key: "biometric-wallet-authentication",
    source: "biometric-wallet-authentication-seo/11-page-content.md",
    h1: "Biometric Wallet Authentication: Passkeys, Face ID and P-256 Signers",
    path: "/services/biometric-wallet-authentication",
    navLabel: "Biometric Wallet Authentication",
    kicker: "Wallet Security",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Biometric Wallet Authentication and Passkeys",
      description:
        "Biometric wallet authentication with passkeys: Face ID unlock, P-256 smart account signers, RIP-7212 and EIP-7951 by chain, and lost-phone recovery.",
    },
    imageDir: "biometric-wallet-authentication",
    og: "og-biometric-wallet-authentication.webp",
    hero: {
      file: "biometric-wallet-authentication-passkeys-hub.webp",
      alt: "Biometric wallet authentication: Face ID, a fingerprint or a device PIN is checked inside the phone's secure hardware and never leaves the device; the check releases a key that either decrypts a conventional wallet seed, signs as a P-256 passkey owner of a smart account verified on-chain, or signs the user in to an embedded wallet provider, with recovery through a synced passkey, a second signer or guardians",
    },
    images: [
      {
        heading: "What a Biometric Actually Does in a Wallet",
        file: "biometric-wallet-three-patterns.webp",
        alt: "Three ways a biometric works in a wallet: the biometric check on the device releases a key; in the first pattern it is a wrapping key that decrypts a conventional wallet seed for a moment so the app can sign on any chain; in the second it is a P-256 passkey that signs directly for a smart account which verifies the signature on-chain; in the third it is a login credential that signs the user in to an embedded wallet provider whose own key infrastructure signs",
      },
      {
        heading: "P-256 Verification by Chain, December 2026",
        file: "p256-passkey-verification-by-chain.webp",
        alt: "P-256 passkey signature verification by network in December 2026: Ethereum mainnet has the EIP-7951 precompile at address 0x100 since the Fusaka upgrade on 3 December 2025 at 6,900 gas; OP Mainnet and Base have the RIP-7212 precompile since the Fjord upgrade on 10 July 2024 at 3,450 gas; Arbitrum One supports RIP-7212 from ArbOS 32; Polygon PoS since the Napoli fork in March 2024; other EVM chains vary and need a Solidity fallback verifier; Solana has a separate secp256r1 program; Bitcoin has no P-256 support",
      },
      {
        heading: "Recovery When a Device Is Lost",
        file: "passkey-wallet-recovery-paths.webp",
        alt: "Recovery paths for a passkey wallet when a phone is lost: a synced passkey returns when the user signs in to the same Apple, Google or password manager account on a new device; a second signer registered earlier, such as another device, a hardware wallet or an offline recovery key, can add a new passkey; guardians can approve replacing the lost signer after a time delay that the owner can cancel but cannot move funds; embedded wallet providers have their own recovery; before launch two cases are tested: losing the phone and the password manager account together, and an attacker taking over the user's Apple or Google account",
      },
    ],
  },
  {
    key: "crypto-exchange-kyc-aml",
    source: "crypto-exchange-kyc-aml-seo/11-page-content.md",
    h1: "Crypto Exchange KYC Integration: Identity Verification and Onboarding",
    path: "/services/crypto-exchange-kyc-aml",
    navLabel: "Crypto Exchange KYC",
    kicker: "Crypto Exchange Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Crypto Exchange KYC and Identity Verification",
      description:
        "Crypto exchange KYC built into onboarding: ID and liveness checks, deepfake defenses, KYB beneficial owners and risk tiers your compliance team sets.",
    },
    imageDir: "crypto-exchange-kyc-aml",
    og: "og-crypto-exchange-kyc-aml.webp",
    hero: {
      file: "crypto-exchange-kyc-onboarding-hub.webp",
      alt: "Crypto exchange KYC onboarding in four parts: identity verification with an ID document, selfie and liveness check; KYB for business accounts with owners and controllers verified; verification tiers and limits set by the exchange's compliance officer; and an evidence store with retention set per data class; verified customers are then handed to transaction monitoring",
    },
    images: [
      {
        heading: "The Onboarding Flow, Step by Step",
        file: "crypto-exchange-kyc-onboarding-flow.webp",
        alt: "Crypto exchange onboarding flow in eight stages: account and consent including consent before face data is captured; identity data; ID document check; selfie and liveness with presentation attack and injected video detection; database checks; sanctions and PEP name screening where a fuzzy match goes to an analyst; risk rating and decision, with automatic approval only inside rules the compliance officer approved and everything else in a review queue; hand-off of the approved profile to transaction monitoring; profile changes, expired documents and alerts send the customer back for re-verification",
      },
      {
        heading: "Verification Tiers Your Compliance Officer Sets",
        file: "crypto-exchange-kyc-verification-tiers.webp",
        alt: "Example verification tier pattern for a crypto exchange: registered users with email or phone and device signals can explore but not deposit; verified individuals with identity data, document, selfie, liveness and name screening can deposit, trade and withdraw within limits the compliance officer sets; enhanced customers add proof of address, source of funds and expected activity for higher limits and fiat rails; business accounts go through KYB on owners, controllers and authorized users; limits are configuration owned by compliance with a change history, and a step-up check pauses the action that triggered it",
      },
      {
        heading: "How the KYC Integration Is Built",
        file: "crypto-exchange-kyc-integration-architecture.webp",
        alt: "Crypto exchange KYC integration architecture: the exchange app starts a verification session in a provider-neutral orchestrator; provider adapters connect to one or more identity verification providers whose callbacks arrive at a webhook receiver that verifies signatures, rejects replays, processes each event once and confirms results through the provider's API; decision rules approved by the compliance officer approve, decline or send cases to a review console where overrides need a reason; an evidence store keeps documents, results and decisions with retention per data class; the customer profile service passes the verified profile and risk rating to transaction monitoring; if a provider is down, applications queue and nothing is approved by default",
      },
    ],
  },
  {
    key: "asset-tokenization-multi-tranche-architecture",
    source:
      "asset-tokenization-multi-tranche-architecture-seo/11-page-content.md",
    h1: "Multi-Tranche Tokenization: Waterfall Smart Contract Architecture",
    path: "/services/asset-tokenization-multi-tranche-architecture",
    navLabel: "Multi-Tranche Tokenization",
    kicker: "Asset Tokenization",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Multi-Tranche Tokenization and Waterfalls",
      description:
        "Multi-tranche tokenization built as contracts: senior and junior tranche tokens, waterfalls, arrears, bottom-up losses, OC/IC triggers and pull payouts.",
    },
    imageDir: "asset-tokenization-multi-tranche-architecture",
    og: "og-asset-tokenization-multi-tranche-architecture.webp",
    hero: {
      file: "multi-tranche-tokenization-stack.webp",
      alt: "Multi-tranche tokenization: one pool of assets backs three classes of tokens; the senior tranche is paid first and absorbs losses last, the mezzanine tranche is paid next, and the junior or first-loss tranche is paid last and absorbs losses first; cash is paid from the top down and losses are allocated from the bottom up; each tranche is its own permissioned token with its own transfer rules",
    },
    images: [
      {
        heading: "How a Payment Waterfall Works",
        file: "tranche-payment-waterfall.webp",
        alt: "Example payment waterfall for a tokenized tranche structure, paid in order each period: first senior fees and expenses for the trustee, servicer, administrator and calculation agent; then senior interest including arrears; then mezzanine interest including arrears where deferral is allowed; then the reserve account top-up to its target; then principal, paid sequentially, pro rata, or redirected to senior principal when an OC, IC or loss trigger is breached; then junior or residual payments only after everything above is paid; a shortfall at any step is recorded as arrears for that class and paid first in a later period",
      },
      {
        heading: "Where the Waterfall Math Runs",
        file: "tranche-waterfall-calculation-split.webp",
        alt: "Where the waterfall is calculated and paid: the servicer uploads a signed, versioned loan tape; the calculation agent or administrator runs a reproducible waterfall model off-chain and proposes the period's figures and holder entitlements as a hash; the trustee approves and funds exactly the proposed figures in stablecoin; the on-chain distribution contract rejects anything that differs from the proposal, pays principal beyond a class's balance, or writes down a class while a more junior class still has a balance; it stores arrears per class and holders pull their share with a Merkle proof; every step leaves an event log for auditors",
      },
      {
        heading:
          "Representing Tranches On-Chain: Separate Tokens or Partitions",
        file: "tranche-token-representation-options.webp",
        alt: "Three ways to represent tranches on-chain, statuses checked 8 December 2026: one permissioned token per tranche using ERC-3643, a final standard, where each class has its own identity checks and transfer rules, our default; one token with partitions for each class following the ERC-1400 pattern, which was never finalized, where wallets may see only one balance; and one ERC-7540 asynchronous vault per tranche, a final standard, for subscriptions and redemptions with the class price set at fulfilment and senior redemptions met first",
      },
    ],
  },
  {
    key: "blockchain-development-sports",
    source: "blockchain-development-sports-seo/11-page-content.md",
    h1: "Blockchain for Sports Teams: Fan Tokens, Ticketing and Collectibles",
    path: "/services/blockchain-development-sports",
    navLabel: "Blockchain for Sports",
    kicker: "Industry Solutions",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain for Sports: Fan Tokens, Ticketing",
      description:
        "Blockchain for sports teams and leagues: fan tokens, digital tickets, collectibles and memorabilia records, built around 2026 SEC, FTC and ticketing rules.",
    },
    imageDir: "blockchain-development-sports",
    og: "og-blockchain-development-sports.webp",
    hero: {
      file: "blockchain-for-sports-fan-products.webp",
      alt: "Blockchain for sports teams and leagues: four fan products behind a normal team app login: fan tokens and membership passes for votes on club questions and rewards; digital tickets with transfer and resale rules the club sets; collectibles and attendance badges; and memorabilia records linking a witnessed, tagged item to the game; sold as access and fandom, never as investments",
    },
    images: [
      {
        heading: "Fan Tokens Without Turning Them Into Securities",
        file: "fan-token-design-collectible-vs-investment.webp",
        alt: "Fan token design choices after the SEC and CFTC interpretive release of March 2026: a fan product is sold for access, votes and rewards, has published supply rules, gives holders experiences, merchandise and non-binding votes, and is sold as whole tokens; a token drifts toward an investment when it is sold on price gains, when buybacks or burns are described as supporting the price, when holders get a share of ticket, sponsorship or media revenue, when voting is presented as ownership, or when a valuable collectible is sold in fractions",
      },
      {
        heading: "How Blockchain Ticketing Works for Sports Events",
        file: "sports-blockchain-ticket-lifecycle.webp",
        alt: "Lifecycle of a blockchain ticket for a sports event in five steps: primary sale in the team app with the all-in price shown and a wallet created behind an email or phone login; holding, where the token carries seat, event and transfer rules while personal data stays off-chain; transfer and resale through the club's marketplace or approved partners with price caps and windows enforced in the transfer itself; entry with a rotating code generated from the current ticket record so screenshots do not get in; and after the game, the ticket becomes an attendance badge that feeds rewards; purchase limits are tied to verified fans, not wallets",
      },
      {
        heading: "Memorabilia Authentication on a Blockchain",
        file: "sports-memorabilia-authentication-record.webp",
        alt: "How a blockchain memorabilia record works: an authenticator witnesses the item being used in a game or signed; a tamper-evident tag or NFC chip is attached to the item; the authenticator signs a record holding the tag ID, game, date and item type, with photos stored off-chain and linked by hash; the record's history then follows each sale, consignment or display, and a lost or stolen item can be flagged; the token proves the record, not the item, and no personal data or player identity is stored on-chain",
      },
    ],
  },
  {
    key: "crypto-tax-reporting-integration",
    source: "crypto-tax-reporting-integration-seo/11-page-content.md",
    h1: "Crypto Tax Reporting Integration: Form 1099-DA and Cost Basis",
    path: "/services/crypto-tax-reporting-integration",
    navLabel: "Crypto Tax Reporting Integration",
    kicker: "Crypto Exchange Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Crypto Tax Reporting Integration for 1099-DA",
      description:
        "Crypto tax reporting integration for US brokers, exchanges and DeFi apps: Form 1099-DA files, wallet-by-wallet cost basis, lot tracking and reconciliation.",
    },
    imageDir: "crypto-tax-reporting-integration",
    og: "og-crypto-tax-reporting-integration.webp",
    hero: {
      file: "crypto-tax-reporting-integration-1099-da.webp",
      alt: "Crypto tax reporting integration for US brokers, exchanges, wallets and DeFi apps: trades, transfers and on-chain events become Form 1099-DA records, cost basis tracked lot by lot in each wallet or account, customer exports, and reconciliation against the ledger; tax advisers decide the positions and the system applies them",
    },
    images: [
      {
        heading: "What Changed: Form 1099-DA From 2025 to 2027",
        file: "form-1099-da-timeline-2024-2027.webp",
        alt: "Form 1099-DA timeline checked 9 December 2026: final custodial broker regulations in June 2024, published July 2024; gross proceeds reporting and wallet-by-wallet basis rules from 1 January 2025; the separate DeFi broker rule repealed under the Congressional Review Act on 10 April 2025; Notice 2025-33 in June 2025 removing backup withholding for 2025 and 2026 sales; basis reporting for covered units from 1 January 2026; first statements due 17 February 2026 and electronic filing through IRIS by 31 March 2026; Notice 2026-20 extending lot identification relief through 2026; backup withholding from 1 January 2027",
      },
      {
        heading: "Cost Basis Wallet by Wallet",
        file: "wallet-by-wallet-cost-basis-lots.webp",
        alt: "Wallet-by-wallet cost basis: one customer holds the same asset in account A and account B, each with its own lots; a sale of 3 units from account A draws only on account A's two earliest lots, unless the customer identified specific lots, leaving its later lot and all of account B's lots untouched; units transferred in from another broker or wallet are noncovered, and customer-provided acquisition information may choose lots but may not set the basis reported on Form 1099-DA",
      },
      {
        heading: "The Tax Data Pipeline We Build",
        file: "crypto-tax-data-pipeline.webp",
        alt: "Crypto tax data pipeline in six stages: ingest trades, deposits, withdrawals, fees, rewards and on-chain events with their source; classify each event into types defined by tax advisers, sending unknown events to review; price each event in dollars from a documented source; apply lots per wallet or account, keeping covered and noncovered apart; produce Form 1099-DA records, state files and customer exports; and reconcile totals against the ledger and custody balances before filing, with corrected returns from the same pipeline",
      },
    ],
  },
  {
    key: "blockchain-disaster-recovery-planning",
    source: "blockchain-disaster-recovery-planning-seo/11-page-content.md",
    h1: "Blockchain Disaster Recovery Planning: Keys, Nodes and Contracts",
    path: "/services/blockchain-disaster-recovery-planning",
    navLabel: "Blockchain Disaster Recovery Planning",
    kicker: "Advisory & Security",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Disaster Recovery Planning",
      description:
        "Blockchain disaster recovery planning: recovery targets for nodes and data, signer and key recovery, pause runbooks, RPC failover and tested drills.",
    },
    imageDir: "blockchain-disaster-recovery-planning",
    og: "og-blockchain-disaster-recovery-planning.webp",
    hero: {
      file: "blockchain-disaster-recovery-planning.webp",
      alt: "Blockchain disaster recovery planning: a written, tested plan to recover signing keys and signers, pause or replace smart contracts, fail over nodes and RPC providers, respond to chain halts and reorgs, and restore off-chain data, with recovery targets set per component and proved in drills",
    },
    images: [
      {
        heading: "Recovery Targets: RTO and RPO for Each Component",
        file: "blockchain-rto-rpo-by-component.webp",
        alt: "Recovery targets set per component using NIST SP 800-34 definitions: on-chain state usually has nothing to restore, only a healthy node to read from; off-chain databases such as orders, accounts and KYC records have a real recovery point set by backups; indexers can be rebuilt from the chain but rebuilding takes time; keys and key shares are either recoverable from backups or lost; nodes and validators resync from peers or snapshots; frontends and APIs redeploy. Targets come from a business impact analysis, inside the maximum tolerable downtime",
      },
      {
        heading: "Key and Signer Recovery",
        file: "multisig-signer-recovery-threshold.webp",
        alt: "Multisig signer recovery: a 3-of-5 multisig loses one signer's key; the four remaining signers still meet the threshold, approve an owner swap to a new signer on new hardware, and confirm the threshold, while a 3-of-3 setup that loses one signer can no longer move funds; key shares and backups are held by different people, places and accounts, permissions that are no longer used are revoked, and validator keys sign from one machine at a time",
      },
      {
        heading: "When the Chain Itself Stops: Halts, Finality Loss and Reorgs",
        file: "chain-halt-finality-loss-response.webp",
        alt: "How a product should respond when the chain halts, loses finality or reorganizes, in five steps: stop trusting new data automatically by holding deposit crediting and price-dependent actions; wait for finality rather than new blocks and raise confirmation requirements; follow the chain's official restart instructions instead of guessing a slot; reconcile balances, orders and indexer data against the chain afterwards; and rehearse network upgrades on test networks. Examples: Ethereum finality loss in May 2023, Arbitrum One outage in December 2023, Solana halt in February 2024 and the Holesky testnet incident in February 2025",
      },
    ],
  },
  {
    key: "blockchain-medical-device-manufacturer",
    source: "blockchain-medical-device-manufacturer-seo/11-page-content.md",
    h1: "Blockchain for Medical Device Manufacturers: UDI and Recall Tracing",
    path: "/services/blockchain-medical-device-manufacturer",
    navLabel: "Blockchain for Medical Device Manufacturers",
    kicker: "Medical Device Manufacturers",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain for Medical Device Manufacturers",
      description:
        "Blockchain for medical device manufacturers: UDI and lot records shared with partners, recall and complaint tracing, supplier provenance and SBOM records.",
    },
    imageDir: "blockchain-medical-device-manufacturer",
    og: "og-blockchain-medical-device-manufacturer.webp",
    hero: {
      file: "blockchain-medical-device-manufacturer.webp",
      alt: "Blockchain for medical device manufacturers: a shared, tamper-evident record between the manufacturer, contract manufacturers, component suppliers and distributors, holding fingerprints of release records, component lot links, shipment events, software builds and SBOMs, and complaint and correction events, while each company keeps its own quality system and no patient data goes on the ledger",
    },
    images: [
      {
        heading: "UDI, GUDID and Where a Ledger Fits",
        file: "udi-gudid-ledger-device-records.webp",
        alt: "How a unique device identifier splits between systems: the label carries the UDI in plain text and barcode form; the device identifier names the labeler and model and goes to the FDA GUDID, public through AccessGUDID; the production identifier holds lot, serial number, expiry and manufacture date, is not in the GUDID and stays in the manufacturer's records; a shared ledger keys release, shipment, receipt, return and correction events by a salted hash of device identifier and production identifier, each signed by the company that recorded it with a hash of the document",
      },
      {
        heading: "Recall and Complaint Traceability",
        file: "medical-device-recall-complaint-traceability.webp",
        alt: "Medical device complaint and recall traceability in six steps: a complaint is received with the reported UDI and time as 21 CFR 820.35 requires; the team decides whether it is reportable under Part 803, within 30 calendar days or 5 work days; the system scopes back to component lots and forward to every finished lot that used them; shipment events locate the distributors and accounts that received affected lots or serials; the correction or removal starts and the Part 806 report lists identifiers and lots within 10 working days; and notices, returns and field corrections are recorded until the action closes. The ledger makes the facts available; people make the decisions",
      },
      {
        heading: "Software, SBOM and Cybersecurity Records for Cyber Devices",
        file: "cyber-device-sbom-release-records.webp",
        alt: "Software records for a cyber device under FD&C Act section 524B: each signed release build is anchored with its version and date together with the hash of its software bill of materials; when a component vulnerability is published, the assessment is anchored with the date; a patch release links the old version to the new one with the reason; and field update status by lot or serial range shows how much of the installed base has the fix, without device-level data on the ledger. Code signing, update delivery and vulnerability monitoring remain the manufacturer's product security program",
      },
    ],
  },
  {
    key: "blockchain-nonprofit-grant-management",
    source: "blockchain-nonprofit-grant-management-seo/11-page-content.md",
    h1: "Blockchain for Nonprofit Grant Management: Tranches and Audit Trails",
    path: "/services/blockchain-nonprofit-grant-management",
    navLabel: "Blockchain Grant Management",
    kicker: "Industry Solutions",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Grant Management for Nonprofits",
      description:
        "Blockchain grant management for foundations and nonprofits: tranche releases against evidence, restricted fund tracking, funder reports and an audit trail.",
    },
    imageDir: "blockchain-nonprofit-grant-management",
    og: "og-blockchain-nonprofit-grant-management.webp",
    hero: {
      file: "blockchain-grant-management-shared-record.webp",
      alt: "Blockchain grant management for foundations and nonprofits: one shared, tamper-evident grant record that the funder, the grantee and their auditors can all check, holding tranches approved by a program officer and released by a separate finance signer, restricted funds tracked from award to release, reports to each funder generated from the same record, and an audit trail of signed entries and corrections; documents stay in your own systems and only their hashes go on the ledger",
    },
    images: [
      {
        heading: "Tranches Released Against Evidence",
        file: "grant-tranche-release-against-evidence.webp",
        alt: "Grant tranches released against evidence in five steps: award, where the signed agreement's hash, the tranche schedule and the grantee's account go into the record; evidence, where the grantee submits a report, invoices or a milestone and only their hashes go on the ledger; approval by the program officer against that evidence hash; release by a separate finance signer, by bank payment or on-chain transfer; and return of unreleased funds to the grantor if the grant ends early. Federal funds are advanced no faster than they are needed, so each tranche is funded when approved",
      },
      {
        heading: "Restricted Funds From Award to Release",
        file: "restricted-grant-funds-award-to-release.webp",
        alt: "Restricted grant funds from award to release in four states: promised and conditional, where a barrier such as a match, milestone or report must be met and the funder keeps a right of return, so it is not yet revenue; received and restricted, held as net assets with donor restrictions with the purpose or time limit recorded; spent on purpose, where each expense meeting the restriction is linked to the grant with its approver; and released, where the amount moves to net assets without donor restrictions with the date and the expenses that satisfied it. Expenses that would overspend a restriction are refused, and accountants decide how each agreement is classified",
      },
      {
        heading: "Reporting to Funders and the Audit Trail",
        file: "grant-reporting-audit-trail-one-record.webp",
        alt: "One grant record, many reports: awards, tranches, expenses and restriction releases are recorded once and signed by whoever approved them; from that record come each funder's report, with every funder seeing only its own grants, the auditor's view including federal expenditure per fiscal year against the $1,000,000 Single Audit threshold, Form 990 Schedule I recipient and purpose lines, and private foundation expenditure responsibility reports; documents stay in your systems with only hashes on the ledger, no beneficiary data goes on-chain, and wrong entries are reversed by new signed entries with a reason",
      },
    ],
  },
  {
    key: "blockchain-political-campaign-finance",
    source: "blockchain-political-campaign-finance-seo/11-page-content.md",
    h1: "Blockchain for Political Campaign Finance: Contributions and Limits",
    path: "/services/blockchain-political-campaign-finance",
    navLabel: "Blockchain Campaign Finance",
    kicker: "Industry Solutions",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Campaign Finance Systems",
      description:
        "Blockchain campaign finance systems for US campaigns, PACs and vendors: crypto contributions, contributor checks, limits, aggregation and FEC reporting.",
    },
    imageDir: "blockchain-political-campaign-finance",
    og: "og-blockchain-political-campaign-finance.webp",
    hero: {
      file: "blockchain-campaign-finance-contribution-controls.webp",
      alt: "Blockchain campaign finance for US campaign committees, PACs and their vendors: every crypto contribution passes four controls before it counts — the contributor is identified before a one-time deposit address is issued, the contribution is valued in dollars at receipt, it is aggregated with the same person's card and check gifts against the limits and screened for prohibited sources, and it is reported like an in-kind contribution and sold before anything is spent; contributor data stays in the committee's systems and only record hashes go on a ledger",
    },
    images: [
      {
        heading: "Accepting Crypto Contributions Step by Step",
        file: "crypto-campaign-contribution-six-steps.webp",
        alt: "Accepting a crypto campaign contribution in six steps: identify the contributor first with name, mailing address, occupation, employer and attestations; issue a one-time deposit address linked to that person; value the contribution at market value when received, keeping the rate, its source, the time and the transaction hash; check it against the person's other contributions and the limits and screen for prohibited sources; hold it in the committee wallet, convert it through a processor or refund the excess in dollars, and sell before spending; and report it like an in-kind contribution with an offsetting memo, then report the sale as a separate receipt. Based on FEC Advisory Opinion 2014-02 and FEC guidance",
      },
      {
        heading: "Contributor Identification and Aggregation",
        file: "campaign-contributor-aggregation-thresholds.webp",
        alt: "Contributor identification and aggregation: card, check, processor and crypto contributions from two wallets are matched to one contributor record by name, mailing address, occupation and employer, with close matches reviewed by a person; each counts in dollars at its value when received, toward the right election or calendar year; thresholds then act — over $50 name and address recorded, over $200 identification required and the contributor itemized, at the limit further money is held, and $1,000 or more in the last 20 days before an election triggers a 48-hour notice. For 2025–2026 an individual may give $3,500 per election to a candidate committee",
      },
      {
        heading: "Reporting and the Audit Trail",
        file: "campaign-finance-reporting-audit-trail.webp",
        alt: "One contribution record feeds every report: each contribution with its value at receipt, rate source, transaction hash, checks run and who cleared each flag is recorded once; from it come FEC report entries (itemized receipts, the in-kind entry and memo for crypto not yet sold, sale proceeds, refunds and processor fees), state reports mapped to each state's forms, and the auditor's view; contributor data stays in the committee's compliance database, only hashes of signed record batches go on a ledger, wrong entries are reversed by new signed entries, and records are kept for 3 years after the related report is filed",
      },
    ],
  },
  {
    key: "sustainable-play-to-earn-design",
    source: "sustainable-play-to-earn-design-seo/11-page-content.md",
    h1: "Sustainable Play-to-Earn Game Design: Reward Budgets and Token Sinks",
    path: "/services/sustainable-play-to-earn-design",
    navLabel: "Sustainable Play-to-Earn Design",
    kicker: "GameFi",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Sustainable Play-to-Earn Game Design",
      description:
        "Sustainable play-to-earn game design: rewards paid from revenue, faucets and sinks, dual-token or no-token models, emission caps and stress tests.",
    },
    imageDir: "sustainable-play-to-earn-design",
    og: "og-sustainable-play-to-earn-design.webp",
    hero: {
      file: "sustainable-play-to-earn-reward-budget-model.webp",
      alt: "Sustainable play-to-earn game design for studios and publishers: rewards are paid from a budget funded by game revenue rather than new tokens; four design choices make it hold — a reward budget set as a share of net revenue, sinks players choose to use such as cosmetics, entry fees and seasonal crafting, an earned currency that is account-bound or non-tradeable with tradeable items as the optional top layer, and emission caps enforced by the contract per period and per account; the economy is modelled and stress-tested before any contract is written",
    },
    images: [
      {
        heading: "Faucets, Sinks and the Reward Budget",
        file: "play-to-earn-faucets-sinks-reward-budget.webp",
        alt: "Faucets, sinks and the reward budget: game revenue from item sales, season passes, marketplace fees and sponsorships flows in, and a fixed share of net revenue becomes the next period's reward budget; the budget is split by the behaviour the game wants and paid out as capped emission per period and per account through faucets such as match rewards, prizes and events; currency leaves through sinks players choose, such as cosmetics, entry fees, seasonal crafting and marketplace fees; the gap between currency created and spent is measured daily. Illustrative example: $100,000 net revenue with 20% set aside funds a $20,000 budget, $2 average across 10,000 players or $0.50 across 40,000, with nothing minted to make up the difference",
      },
      {
        heading:
          "Choosing a Currency Model: No Token, Dual Token or Single Token",
        file: "play-to-earn-currency-models-risk-ladder.webp",
        alt: "Four play-to-earn currency models from lowest to highest risk: no token, a soft currency that stays in the game plus tradeable items, which fits most games; an account-bound earned currency that cannot be transferred and is sold only through the game with a fee, the approach Axie announced for bAXS in January 2026; a dual token with a reward or utility token plus a capped governance or premium token, as in SLP and AXS or GST and GMT, where the reward token still inflates unless emission is capped and funded; and a single tradeable token for rewards, purchases and governance, where every reward is sell pressure on the only token",
      },
      {
        heading: "Stress-Testing the Economy Before Launch",
        file: "play-to-earn-economy-stress-tests.webp",
        alt: "Stress-testing a play-to-earn economy before launch: the economy model, with every parameter owned, sourced and dated, is run against seven scenarios — a sharp token or item price fall, new players halving, a large holder or guild exiting, bot farms and multi-accounting, a leaked signing key or contract bug, a season with no new content, and revenue missing the plan; the design is changed until the reward budget still pays, nothing depends on new buyers and no more than one period's budget can leave, and only then do the contracts enforce the agreed caps",
      },
    ],
  },
  {
    key: "smart-contract-design-patterns",
    source: "smart-contract-design-patterns-seo/11-page-content.md",
    h1: "Smart Contract Design Patterns: Access Control, Upgrades and Oracles",
    path: "/services/smart-contract-design-patterns",
    navLabel: "Smart Contract Design Patterns",
    kicker: "Smart Contract Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Smart Contract Design Patterns for Solidity",
      description:
        "Smart contract design patterns for Solidity: access control, checks-effects-interactions, pull payments, proxies, clones, oracle guards and anti-patterns.",
    },
    imageDir: "smart-contract-design-patterns",
    og: "og-smart-contract-design-patterns.webp",
    hero: {
      file: "smart-contract-design-patterns-overview.webp",
      alt: "Smart contract design patterns for Solidity grouped by the question each answers: who may change the contract (Ownable2Step, roles, a timelocked admin), how it pays out safely (checks-effects-interactions, reentrancy guards, pull payments), how it is fixed or stopped (pause, UUPS, transparent and beacon proxies with ERC-7201 storage), how it reads prices (guarded oracle feeds, never a pool spot price) and how it deploys copies and handles tokens (ERC-1167 clones, ERC-4626 vaults, permit and Permit2); built with OpenZeppelin Contracts 5.x, with an independent audit recommended before launch",
    },
    images: [
      {
        heading:
          "Checks-Effects-Interactions, Reentrancy Guards and Pull Payments",
        file: "checks-effects-interactions-pull-payments.webp",
        alt: "Checks-effects-interactions in a claim function: first check the amount owed and the caller's permissions, then update the contract's own state by zeroing the balance and reducing the total, and only last make the external token transfer; if the recipient's code calls back in, it finds a zero balance; a reentrancy guard blocks a second entry as the backup; with pull payments the contract records what each address is owed and each recipient claims it, so one reverting recipient only blocks itself instead of the whole payout",
      },
      {
        heading: "Upgradeability: Proxies or Immutable Contracts",
        file: "smart-contract-proxy-vs-immutable-options.webp",
        alt: "Upgradeability options for smart contracts: immutable contracts that cannot change and are replaced by migration; UUPS proxies where the upgrade function lives in the implementation; transparent proxies where the upgrade function lives in the proxy and an OpenZeppelin 5.x ProxyAdmin; beacon proxies where many instances read one beacon and upgrade together; and ERC-2535 diamonds for systems past the contract size limit; every proxy locks its implementation with _disableInitializers, keeps state in ERC-7201 namespaced storage, and puts upgrades behind a timelock and multisig",
      },
      {
        heading: "Oracle Patterns: Push Feeds, Staleness Checks and TWAPs",
        file: "smart-contract-oracle-price-guards.webp",
        alt: "Oracle guards before a contract uses a price: reject a pool's spot reserves as a price source because a flash loan can move them in one transaction, as in the Harvest Finance exploit of October 2020; read a push feed or signed report instead; check the L2 sequencer uptime feed on rollups; reject zero or negative answers; reject answers older than the feed's own heartbeat; and if any check fails, switch to a safe mode that pauses new borrowing but allows repayments",
      },
    ],
  },
  {
    key: "nft-art-platform-development",
    source: "nft-art-platform-development-seo/11-page-content.md",
    h1: "NFT Art Platform Development for Artists, Galleries and Museums",
    path: "/services/nft-art-platform-development",
    navLabel: "NFT Art Platform Development",
    kicker: "NFT Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "NFT Art Platform Development for Galleries",
      description:
        "NFT art platform development for artists, galleries and museums: curated drops, generative art, certificates for physical works and artist royalties.",
    },
    imageDir: "nft-art-platform-development",
    og: "og-nft-art-platform-development.webp",
    hero: {
      file: "nft-art-platform-development-overview.webp",
      alt: "NFT art platform development for artists, galleries and museums: six products — curated drops and editions, generative and on-chain art, auctions and fixed-price sales, certificates for physical works, consignment and splits, and collector accounts behind an email login — designed so the art, the records and the artist's control survive if the platform closes",
    },
    images: [
      {
        heading: "Royalties and Resale Rights: What a Platform Can Enforce",
        file: "nft-art-royalty-enforcement-levels.webp",
        alt: "Four levels of artist royalties on an NFT art platform: primary sale splits paid to artist, gallery and collaborators in the same transaction, always enforced; resale royalties on the platform's own marketplace, enforced by reading ERC-2981 at settlement; royalties on other marketplaces, only requested because ERC-2981 is voluntary and OpenSea made creator fees optional in 2023; and transfers restricted to approved marketplaces, enforced but limiting where collectors can sell; US law gives artists no general resale royalty right, so contracts and the platform's own marketplace are the only protection",
      },
      {
        heading: "Keeping the Art When the Platform Closes",
        file: "nft-art-storage-survives-platform-closure.webp",
        alt: "Where NFT artworks are stored and how long they last: fully on-chain, where the image or generating script is in the contract, strongest permanence at the highest cost; Arweave, paid once up front and designed to store files permanently; IPFS, content-addressed but only available while someone pins it, so the artist, gallery and platform each pin copies; and the platform's own server, which lasts only as long as the company, for previews only; plus five rules: the artist or gallery holds the contract and keys, a hash of the master file is on-chain, metadata is frozen when final, collectors can withdraw to their own wallets, and a full export runs without the platform",
      },
      {
        heading: "Certificates for Physical Works",
        file: "nft-certificate-physical-artwork-record.webp",
        alt: "How a blockchain certificate for a physical artwork works: the artist or gallery signs the record when the work leaves the studio; a tamper-evident tag or NFC chip is fixed to the work and a salted hash of its ID goes in the record; photographs, condition reports and invoices are stored off-chain and linked by hash; and each sale, consignment, loan or exhibition is added by the party who handled it, with flags for lost or stolen works; the token proves the record, not the object, and title passes under the sale contract, not by transferring the token",
      },
    ],
  },
  {
    key: "smart-contract-upgrade-patterns",
    source: "smart-contract-upgrade-patterns-seo/11-page-content.md",
    h1: "Smart Contract Upgrade Patterns: UUPS, Transparent, Beacon, Diamond",
    path: "/services/smart-contract-upgrade-patterns",
    navLabel: "Smart Contract Upgrade Patterns",
    kicker: "Smart Contract Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Smart Contract Upgrade Patterns and Proxies",
      description:
        "Smart contract upgrade patterns compared: UUPS, transparent, beacon and diamond proxies, immutable contracts, ERC-7201 storage and timelocked upgrades.",
    },
    imageDir: "smart-contract-upgrade-patterns",
    og: "og-smart-contract-upgrade-patterns.webp",
    hero: {
      file: "smart-contract-upgrade-patterns-overview.webp",
      alt: "Smart contract upgrade patterns side by side: immutable contracts replaced by migration; UUPS proxies where the upgrade function lives in the implementation; transparent proxies upgraded through their own ProxyAdmin in OpenZeppelin 5.x; beacon proxies where many instances follow one beacon; and ERC-2535 diamonds for systems past the contract size limit; every proxy locks its implementation, keeps state in ERC-7201 namespaces and is upgraded only through a multisig and a timelock",
    },
    images: [
      {
        heading:
          "Choosing a Pattern: Immutable, UUPS, Transparent, Beacon or Diamond",
        file: "choosing-a-smart-contract-upgrade-pattern.webp",
        alt: "Decision path for a smart contract upgrade pattern: if the logic never needs to change after launch, stay immutable and plan a migration; if many identical instances must upgrade together, use a beacon proxy; for a single upgradeable contract use UUPS by default, or a transparent proxy when upgrade code should live outside every implementation; use an ERC-2535 diamond only when the contract cannot fit under the 24KB size limit; then decide who can upgrade, the timelock delay and how users are told",
      },
      {
        heading:
          "Storage Layout: Why Upgrades Corrupt State and How ERC-7201 Prevents It",
        file: "upgradeable-storage-layout-erc7201.webp",
        alt: "Why upgrades corrupt state: with sequential storage, version 1 keeps feeBps in slot 0 and balances in slot 1; a version 2 that inserts a treasury address above them moves every later variable, so balances are read from the wrong slot; with ERC-7201 each module keeps a struct at a slot derived from its name, version 2 adds its withdrawal cap in a new namespace, and the OpenZeppelin validator rejects an inserted variable before deployment",
      },
      {
        heading: "Upgrade Governance: Multisig, Timelock and an Exit Window",
        file: "smart-contract-upgrade-governance-timelock.webp",
        alt: "Upgrade governance flow: a multisig proposes the upgrade to a TimelockController; the proposal is announced with the verified new implementation, the diff, the storage-layout validation result and the earliest execution time; during the delay users who disagree can withdraw, so the delay is set longer than the exit time rather than to a fixed 48 hours; after the delay the upgrade executes and is monitored; emergencies use a guardian pause, not a fast upgrade; and an executor of address(0) would let anyone execute once the delay has passed",
      },
    ],
  },
  {
    key: "employee-stock-option-tokenization-esop",
    source: "employee-stock-option-tokenization-esop-seo/11-page-content.md",
    h1: "Employee Stock Option Tokenization: On-Chain Equity and Vesting",
    path: "/services/employee-stock-option-tokenization-esop",
    navLabel: "ESOP Tokenization",
    kicker: "Asset Tokenization",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "ESOP Tokenization: On-Chain Options, Vesting",
      description:
        "ESOP tokenization for US companies: on-chain stock ledgers, option and RSU records, vesting and token grants, built around Rule 701, 409A and 83(b).",
    },
    imageDir: "employee-stock-option-tokenization-esop",
    og: "og-employee-stock-option-tokenization-esop.webp",
    hero: {
      file: "esop-tokenization-equity-records.webp",
      alt: "Employee stock option tokenization for US companies: three things can be tokenized: the stock ledger, kept on a distributed network as Delaware section 224 has allowed since 2017; the plan records, meaning grants, vesting, exercises and cancellations; and token grants of a network's own token for crypto-native teams; the same securities and tax rules apply on-chain as off-chain, including Rule 701, 409A, ISO limits, 83(b) and resale restrictions",
    },
    images: [
      {
        heading: "What Goes On-Chain and What Stays Off-Chain",
        file: "esop-on-chain-vs-off-chain-records.webp",
        alt: "Which employee equity records go on a blockchain: share issues, transfers and cancellations, and each grant's ID, units, vesting start, cliff and end date go on the ledger, permissioned or as references without names; strike prices and valuation references stay on a permissioned ledger or off-chain with only a hash on-chain; names, addresses, tax IDs and employment status stay in HR and payroll systems; plan documents, grant agreements, board consents and 409A reports stay in a document store linked by hash; Rule 701 totals, ISO splits and 83(b) status are computed off-chain and reviewed by counsel",
      },
      {
        heading: "Vesting, Cliffs and Exercise Flows",
        file: "tokenized-option-vesting-exercise-flow.webp",
        alt: "Exercise flow for a tokenized employee stock option in six steps: the board approves the grant; the grant record stores units, vesting dates, the strike price and the 409A valuation it rests on, and updates Rule 701 usage and the ISO $100,000 test; units vest on the plan's schedule after the cliff; the employee requests an exercise and the system checks expiry, the post-termination window and, above $10 million of Rule 701 sales, delivery of the disclosure package; the employee pays and payroll withholds tax where required; shares are recorded in the stock ledger as restricted securities with the acquisition date, and an early exercise flags the 30-day 83(b) deadline",
      },
      {
        heading: "Token Grants for Crypto-Native Teams",
        file: "employee-token-grant-vesting-tax.webp",
        alt: "Token grants for crypto-native teams: the company funds a vesting contract; nothing vests before the cliff, then tokens vest linearly to the end date; each release to the employee is income at fair market value in US dollars and, for employees, wages subject to withholding and Form W-2 reporting; when employment ends, the grant is ended, vested tokens stay claimable and unvested tokens return to the treasury; whether the grant is a securities offering is for counsel, and the March 2026 SEC and CFTC release does not change existing positions on employee compensation",
      },
    ],
  },
  {
    key: "blockchain-development-publishing-ebooks",
    source: "blockchain-development-publishing-ebooks-seo/11-page-content.md",
    h1: "Blockchain Development for Book Publishing: Licences and Royalties",
    path: "/services/blockchain-development-publishing-ebooks",
    navLabel: "Blockchain for Book Publishing",
    kicker: "Industry Solutions",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain Book Publishing: eBooks, Royalties",
      description:
        "Blockchain book publishing for publishers, authors and ebook stores: tokenized ebook licences, licensed resale, royalty splits and rights records.",
    },
    imageDir: "blockchain-development-publishing-ebooks",
    og: "og-blockchain-development-publishing-ebooks.webp",
    hero: {
      file: "blockchain-book-publishing-ebook-licences.webp",
      alt: "Blockchain for book publishing: a shared ledger holds three records: ebook licences, showing which reader holds which licence under which terms, with resale or lending only where the rights holder allows it; royalty splits, with signed shares for author, co-author, translator and agent and fingerprinted sales statements; and rights records, showing which rights the publisher holds in each title, format and territory, linked to the ISBN; the book file stays off-chain behind DRM or watermarking, and a token does not transfer copyright",
    },
    images: [
      {
        heading: "Why Ebook Resale Is a Licensing Question",
        file: "ebook-resale-first-sale-licensing.webp",
        alt: "Why ebook resale is a licensing question: a printed book is an owned copy, so under the first-sale rule in 17 U.S.C. section 109 its owner can resell it without permission; an ebook is usually sold as a licence, and the Second Circuit held in Capitol Records v. ReDigi (2018) that moving digital files between buyers makes new copies that first sale does not cover, and in Hachette v. Internet Archive (2024) that scanning and lending print books was not fair use; so resale or lending of an ebook is offered only where the rights holder licenses it, and the platform revokes the seller's access and delivers a fresh copy to the buyer",
      },
      {
        heading: "Tokenized eBook Licences: How a Purchase Works",
        file: "tokenized-ebook-licence-purchase-flow.webp",
        alt: "How a tokenized ebook licence purchase works in five steps: the publisher sets up the edition with its ISBN, licence terms, edition limit and resale setting, and hashes of the terms and catalogue record go on the ledger; the reader pays off-chain and the store issues a licence token to the reader's wallet, created behind a normal login if needed; the store checks the licence and delivers the EPUB, PDF or audiobook through DRM or a watermark; if resale is allowed, the seller's reading licence is revoked, the transfer recorded, the resale royalty paid and a fresh copy issued to the buyer; refunds burn the token and revoke the reading licence",
      },
      {
        heading: "Author Royalty Splits and Rights Records",
        file: "author-royalty-splits-rights-records.webp",
        alt: "Author royalty splits and rights records on a shared ledger: retailer and distributor sales statements are stored off-chain and fingerprinted on the ledger; the split signed by author, co-author, translator, illustrator and agent is applied after any advance earns out under the contract; each payout is recorded with the statement and rule behind it; a rights history shows which ebook, audio, translation and territory rights the publisher holds in each title, linked to its ISBN; tokens that pay holders a share of royalties may be securities and need securities counsel",
      },
    ],
  },
  {
    key: "blockchain-nonprofit-donor-engagement",
    source: "blockchain-nonprofit-donor-engagement-seo/11-page-content.md",
    h1: "Blockchain for Nonprofit Donor Engagement: Donations and Receipts",
    path: "/services/blockchain-nonprofit-donor-engagement",
    navLabel: "Blockchain Donor Engagement",
    kicker: "Industry Solutions",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain for Nonprofit Donor Engagement",
      description:
        "Blockchain for nonprofit donor engagement: crypto donations with correct IRS paperwork, impact updates donors can check, giving badges and donor privacy.",
    },
    imageDir: "blockchain-nonprofit-donor-engagement",
    og: "og-blockchain-nonprofit-donor-engagement.webp",
    hero: {
      file: "blockchain-nonprofit-donor-engagement-crypto-gifts.webp",
      alt: "Blockchain for nonprofit donor engagement: three things donors see, connected to the nonprofit's CRM and accounting systems: crypto donations accepted with receipts that describe the gift without valuing it and the IRS paperwork handled, including Form 8283 above $5,000 and Form 8282 when a gift is sold within three years; impact updates fingerprinted on a ledger so reports cannot quietly change; and non-transferable giving badges that record taking part, not the amount; donor names stay off-chain",
    },
    images: [
      {
        heading: "Accepting Crypto Donations Without Holding Keys",
        file: "crypto-donation-flow-without-holding-keys.webp",
        alt: "How a crypto donation moves through the system in six steps: the donor chooses a campaign and asset and gets a fresh deposit address; the sending address is screened against sanctions lists before the gift is credited; asset, quantity, date and time, sending address and transaction hash are recorded in the gift record and CRM; the donor receives an acknowledgment that describes the gift without valuing it, with a note on Form 8283 and appraisals above $5,000; the gift is sold or held under the gift acceptance policy, and selling a gift with a signed Section B within three years starts the 125-day Form 8282 clock; and the gift feeds year-end statements, Schedule M totals and impact updates. A processor that converts to dollars means the nonprofit never holds keys",
      },
      {
        heading: "Receipts and Tax Paperwork for Crypto Gifts",
        file: "crypto-donation-receipts-irs-paperwork.webp",
        alt: "IRS paperwork for crypto gifts by size: for every gift the nonprofit records asset, quantity, time, sending address and transaction hash; for gifts of $250 or more it sends a written acknowledgment that describes the gift but does not value it; for deductions over $500 the donor files Form 8283 Section A; over $5,000 the donor needs a qualified appraisal and Section B, and the charity signs the donee acknowledgment, which does not mean agreeing with the value; over $500,000 the appraisal is attached to the return; and if the charity sells a Section B gift within three years, even the same day, it files Form 8282 within 125 days and gives the donor a copy. IRS Chief Counsel Advice 202302012 says an exchange price does not replace the appraisal. Not tax advice",
      },
      {
        heading: "Giving Badges and Impact Tokens Without Speculation",
        file: "giving-badges-without-speculation.webp",
        alt: "Giving badge design choices: a badge stays a thank-you when it is bound to the donor's wallet and cannot be transferred, records only the campaign, has no market value, is called a badge rather than a receipt or investment, and is created behind an email login with the donor able to delete it; it turns into something else when it can be traded on marketplaces, puts the gift amount or the donor's name on a public chain, carries art, access or perks with real value that must be estimated on the receipt for gifts over $75, is called a receipt or a collectible that may rise in value, or requires a crypto wallet before anyone can give",
      },
    ],
  },
  {
    key: "blockchain-regenerative-agriculture",
    source: "blockchain-regenerative-agriculture-seo/11-page-content.md",
    h1: "Blockchain for Regenerative Agriculture: Practice and Soil Carbon MRV",
    path: "/services/blockchain-regenerative-agriculture",
    navLabel: "Blockchain for Regenerative Agriculture",
    kicker: "Industry Solutions",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain for Regenerative Agriculture",
      description:
        "Blockchain for regenerative agriculture: practice verification, soil carbon MRV evidence and credit records, built on Verra, ICVCM, FTC and USDA rules.",
    },
    imageDir: "blockchain-regenerative-agriculture",
    og: "og-blockchain-regenerative-agriculture.webp",
    hero: {
      file: "blockchain-for-regenerative-agriculture-evidence.webp",
      alt: "Blockchain for regenerative agriculture: a shared evidence record behind regenerative and soil carbon claims, holding scheme credentials signed by the certifier, practice records from the farm, soil sampling plans and lab results, verifier sign-offs, and the registry credits or supply chain insets that rely on them; the ledger proves who recorded what and when, but does not measure carbon",
    },
    images: [
      {
        heading: "Regenerative Practice Verification",
        file: "regenerative-practice-verification-records.webp",
        alt: "Four records behind a regenerative claim and who signs each: the scheme credential, signed by the certifier or program owner, with scheme and version, scope, level, dates and suspension; the practice record, entered by the farm and checked by the program, with practices, fields, dates and evidence by hash; the outcome measurement, signed by the sampler and lab or the model run; and the claim, made by the food company or project developer, linking the product or credit to the records and to a credential that was valid on the sale date; volume checks compare claimed regenerative output with what enrolled acres could produce",
      },
      {
        heading: "Soil Carbon MRV Evidence Trails",
        file: "soil-carbon-mrv-evidence-trail.webp",
        alt: "Soil carbon MRV evidence trail for one field and monitoring period in five steps: the sampling plan is hashed and recorded before fieldwork so points cannot be moved; chain of custody records who took each core and when the lab received it; lab results and the measurement technique are recorded by hash; practice data, remote sensing inputs and the model version and outputs are recorded by hash; and an accredited verifier accepts or rejects each evidence bundle and signs its report; corrections add a new entry pointing to the one they replace and nothing is deleted",
      },
      {
        heading: "Farm Carbon Credits and Insets Without Double Counting",
        file: "farm-carbon-credit-or-inset-one-use.webp",
        alt: "One verified tonne of soil carbon, one use: either a registry credit, where the crediting program issues a serialized credit after verification and a buyer retires it, with any token needing the registry's written consent, one token per serial, immobilization first and retirement and burn in one step; or an inset, where a food or beverage company counts the reduction inside its own supply chain toward its own targets and no credit is sold; claiming the same tonne both ways is double counting and the record refuses a second use",
      },
    ],
  },
  {
    key: "blockchain-p2p-lending-platform",
    source: "blockchain-p2p-lending-platform-seo/11-page-content.md",
    h1: "Blockchain P2P Lending Platform Development: Loan Notes and Servicing",
    path: "/services/blockchain-p2p-lending-platform",
    navLabel: "P2P Lending Platform Development",
    kicker: "Industry Solutions",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Blockchain P2P Lending Platform Development",
      description:
        "P2P lending platform development for US marketplace lenders: borrower-lender matching, loan notes, servicing and collections on a shared loan record.",
    },
    imageDir: "blockchain-p2p-lending-platform",
    og: "og-blockchain-p2p-lending-platform.webp",
    hero: {
      file: "p2p-lending-platform-shared-loan-record.webp",
      alt: "Blockchain P2P lending platform: borrowers apply and are matched with individual and institutional lenders; a partner bank makes each loan under its credit policy; lenders hold notes or whole loans tied to specific borrower loans; servicing splits each payment and handles returns, late payments and collections; and a shared, append-only loan and payment record lets the bank, platform, trustee, investors and a backup servicer check the same entries, while money moves through bank accounts and no credit data goes on-chain",
    },
    images: [
      {
        heading: "Borrower-Lender Matching and Loan Notes",
        file: "p2p-lending-borrower-lender-matching-notes.webp",
        alt: "How a loan moves through a US P2P lending platform in the bank partnership model, in six steps: the borrower applies and identity, income and credit checks run under the bank's credit policy; the model grades the loan and sets the rate or declines with specific reasons; the approved loan is listed for lenders without identifying the borrower; lenders commit amounts or an institution buys the whole loan, within each lender's limits and state eligibility; the partner bank makes the loan and pays the borrower; and the bank sells the loan to the platform, which issues notes that pay only from that loan's payments, less the servicing fee",
      },
      {
        heading: "Servicing, Payments and Collections",
        file: "p2p-lending-servicing-payments-collections.webp",
        alt: "Loan servicing on a P2P lending platform: when a payment is due the borrower gets reminders and can use autopay or other ways to pay, since autopay cannot be required; a received payment is split into principal, interest and fees and then into each lender's share after the servicing fee; a returned bank debit is reversed as a new entry rather than edited; late loans get fees within state limits, hardship plans and accurate credit bureau reporting; defaulted loans are charged off under a written policy and placed with a collection agency with their history; and a backup servicer holds the same record so it can take over",
      },
      {
        heading: "Credit Data, Scoring and Adverse Action",
        file: "p2p-lending-credit-data-off-chain.webp",
        alt: "Why credit scores do not go on a public chain: an on-chain score per wallet cannot be corrected after a dispute, cannot give the specific reasons Regulation B requires for a denial, exposes private credit data to anyone, and can be escaped by opening a new wallet; instead, underwriting runs in the platform under the bank's credit policy, each decision stores the model version, inputs and reasons, declined applicants get a notice with specific reasons, payment history is reported to credit bureaus from the servicing record where it can be corrected, and the ledger records only a hash of the decision and model version",
      },
    ],
  },
  {
    key: "blockchain-reit-tokenization",
    source: "blockchain-reit-tokenization-seo/11-page-content.md",
    h1: "REIT Tokenization: Tokenized Shares for Private and Non-Traded REITs",
    path: "/services/blockchain-reit-tokenization",
    navLabel: "REIT Tokenization",
    kicker: "Asset Tokenization",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "REIT Tokenization: Tokenized REIT Shares",
      description:
        "REIT tokenization for private and non-traded REITs: share tokens with transfer agent records, 5/50 and 100-holder checks, NAV, distributions, redemptions.",
    },
    imageDir: "blockchain-reit-tokenization",
    og: "og-blockchain-reit-tokenization.webp",
    hero: {
      file: "reit-tokenization-share-token-register.webp",
      alt: "REIT tokenization: shares of a private, Regulation A or non-traded REIT issued as tokens, with four parts around the share token: the transfer agent's investor register that maps wallets to investors and stays the controlling record; ownership rules that enforce the charter's ownership limit per investor and track the 100-holder count; NAV and distribution records with record-date snapshots; and a capped redemption queue the board controls; the token changes how shares are recorded, not the REIT's tax or securities position",
    },
    images: [
      {
        heading: "Ownership Limits and the 100-Holder Test in the Token",
        file: "reit-ownership-limit-100-holder-checks.webp",
        alt: "How a REIT share token enforces the ownership tests: the 5/50 test, where five or fewer individuals may not own more than 50% by value in the last half of the year, is protected by the charter's ownership limit, typically 9.8%, counted per investor across all wallets and checked on every issue and transfer, with board waivers recorded per investor and family or entity attribution reviewed off-chain by the transfer agent and counsel; the 100-holder test, 100 or more holders for 335 days of the year across all classes, is tracked daily with alerts and history, often met with a preferred class held by more than 100 investors; neither test applies in the first REIT year",
      },
      {
        heading: "Transfer Agent Records and the On-Chain Register",
        file: "reit-transfer-agent-register-reconciliation.webp",
        alt: "Tokenized REIT register flow in five steps: the transfer agent registers each investor and links their wallets; shares are issued, transferred and cancelled on-chain under the token's rules; an indexer reads every on-chain event; a daily reconciliation compares chain balances with the transfer agent's register and stops dealing on any difference until the agent clears it; and record-date snapshots feed distributions, votes, the 100-holder history and the year-end actual-owner demand letters; under the issuer-integrated model the on-chain transfer is the transfer of the security, otherwise the off-chain register stays official",
      },
      {
        heading: "NAV, Distributions and Redemptions",
        file: "reit-nav-distribution-redemption-cycles.webp",
        alt: "Three cycles in a tokenized REIT and who decides each: NAV per share is set by the valuation advisor and fund administrator and recorded with its date, method and approval, and stale NAV blocks pricing; distributions are declared by the board per share and class with a record date, paid from a record-date snapshot at the same rate for every share in a class, with reinvestment where offered and declaration, record and payment dates stored apart; redemptions follow the board's capped repurchase program: requests lock shares, the window closes against monthly and quarterly caps, oversubscribed requests are prorated, filled shares are priced at NAV, cancelled and paid, and the board can suspend the program; on-demand redemption is avoided because it can make shares redeemable securities",
      },
    ],
  },
  {
    key: "nft-game-asset-royalties",
    source: "nft-game-asset-royalties-seo/11-page-content.md",
    h1: "NFT Royalties for Game Assets: In-Game Markets and ERC-2981",
    path: "/services/nft-game-asset-royalties",
    navLabel: "NFT Royalties for Game Assets",
    kicker: "GameFi",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "NFT Royalties for Game Assets and Creators",
      description:
        "NFT royalties for game assets: ERC-2981 item royalties, in-game markets that enforce them, UGC creator shares, and what outside marketplaces pay in 2026.",
    },
    imageDir: "nft-game-asset-royalties",
    og: "og-nft-game-asset-royalties.webp",
    hero: {
      file: "nft-royalties-game-assets-overview.webp",
      alt: "NFT royalties for game assets: an in-game item such as a skin, weapon, card or player-made creation records a royalty rate and receiver; when it is resold through the game's own market the market pays the seller, the item's creator and the studio fee in one transaction; outside marketplaces pay only under their own policy or a contract restriction, and direct wallet transfers pay nothing",
    },
    images: [
      {
        heading: "Where a Game Item Royalty Is Paid, and Where It Is Not",
        file: "game-item-royalty-where-paid.webp",
        alt: "Where a game item royalty is paid, in four places an item can change hands: the game's own market pays it on every trade because the market contract reads the royalty and pays it in the sale; an outside marketplace that enforces creator fees pays it only while the contract is set up for a restriction such as ERC-721C; an outside marketplace with optional fees pays it only if the buyer or seller chooses, since ERC-2981 says payment is voluntary; and a direct transfer between wallets pays nothing because the contract sees no sale price",
      },
      {
        heading: "Enforcing Royalties: Three Designs and Their Costs",
        file: "game-item-royalty-enforcement-designs.webp",
        alt: "Three ways to set up a game item contract for royalties: signal only, an open ERC-721 or ERC-1155 with ERC-2981, where the game's market pays and other markets may not, and players lose nothing; approved markets, using the Creator Token Standards ERC-721C or ERC-1155C or a Metaplex Core allowlist, where royalties are paid on markets that honour the restriction and items trade only on approved markets; and game-only trading, where transfers between players run only through the game's market, royalties are paid on every trade and outside marketplaces are not available",
      },
      {
        heading: "Creator and UGC Revenue Shares",
        file: "game-ugc-creator-royalty-split.webp",
        alt: "How a creator royalty on a player-made game item is paid: the item type records its creator and royalty rate when first minted, and later owners cannot change it; when the item is resold through the game's market, one transaction pays the seller the price less the shares, the creator's royalty, either to the creator's address or to a splitter contract that divides it among several creators, and the studio's market fee; holders of items never receive a share of game or market revenue, which keeps the item a collectible under the SEC and CFTC release of March 2026",
      },
    ],
  },
  {
    key: "defi-stablecoin-mechanisms",
    source: "defi-stablecoin-mechanisms-seo/11-page-content.md",
    h1: "Stablecoin Mechanisms: How Each Design Holds Its Peg",
    path: "/services/defi-stablecoin-mechanisms",
    navLabel: "Stablecoin Mechanisms",
    kicker: "DeFi Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Stablecoin Mechanisms: Peg Design and Risks",
      description:
        "Stablecoin mechanisms for builders: reserve-backed, CDP, delta-neutral and algorithmic designs, how each holds its peg, how each has failed, and US rules.",
    },
    imageDir: "defi-stablecoin-mechanisms",
    og: "og-defi-stablecoin-mechanisms.webp",
    hero: {
      file: "stablecoin-mechanisms-five-designs.webp",
      alt: "Stablecoin mechanisms: five designs and what backs one token in each: reserve-backed coins hold cash, bank deposits and short-dated Treasuries; overcollateralized CDP coins lock more crypto than the coins minted; delta-neutral synthetic dollars hold crypto hedged with short perpetual futures; yield-bearing tokenized funds hold fund shares; algorithmic coins rely mainly on a second token from the same project; every peg rests on someone being able to redeem one token for about a dollar",
    },
    images: [
      {
        heading: "How a Stablecoin Holds Its Peg",
        file: "stablecoin-peg-arbitrage-loop.webp",
        alt: "How a stablecoin holds its peg through arbitrage: when the market price is below $1, traders buy the token cheaply and redeem it with the issuer or protocol for $1 of cash or collateral, and buying pushes the price up; when it is above $1, traders deposit $1 of cash or collateral, mint a new token and sell it, and selling pushes the price down; the loop works only while redemption is open, fast and trusted and the backing is worth at least a dollar per token; who may mint and redeem directly and where prices come from decide how it behaves under stress",
      },
      {
        heading: "The Five Stablecoin Designs Compared",
        file: "stablecoin-designs-compared.webp",
        alt: "Five stablecoin designs compared by backing, peg defense and main failure: reserve-backed coins such as USDC hold cash and Treasuries, are redeemed by the issuer, and break when reserves become hard to reach; overcollateralized CDP coins such as DAI, USDS and BOLD lock more crypto than they mint, defend the peg with liquidations, redemptions or a stability module, and break when collateral falls faster than liquidations; delta-neutral synthetic dollars such as USDe hedge crypto with short futures and break on negative funding, exchange failure or bad prices; tokenized funds redeem at net asset value and are usually securities; algorithmic coins such as UST relied on their own second token and collapsed in a spiral in May 2022",
      },
      {
        heading: "How Stablecoins Have Lost Their Peg",
        file: "stablecoin-depeg-events-timeline.webp",
        alt: "Stablecoin failures by date and what each taught: March 2020, MakerDAO liquidation auctions cleared at zero bids during network congestion, so liquidations need to settle instantly and be tested under high gas; May 2022, UST and LUNA collapsed because the backing was the project's own token, so backing must be external; March 2023, USDC fell to about $0.88 while $3.3 billion of reserves sat at Silicon Valley Bank and DAI followed through its stability module, so reserves must be spread and module exposure capped; 2025, Liquity V2 Stability Pools were withdrawn and redeployed after a flaw was found, so launch with audits, caps and a pause path; October 2025, USDe traded at about $0.65 on one exchange while on-chain markets held near $1, so price from several sources",
      },
    ],
  },
  {
    key: "defi-staking-distribution-architecture",
    source: "defi-staking-distribution-architecture-seo/11-page-content.md",
    h1: "Staking Smart Contracts",
    path: "/services/defi-staking-distribution-architecture",
    navLabel: "Staking Smart Contracts",
    kicker: "DeFi Development",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Staking Smart Contracts: Reward Distribution",
      description:
        "Staking smart contracts that pay every staker correctly: reward-per-token, Merkle and push designs, measured gas costs and the accounting bugs we test.",
    },
    imageDir: "defi-staking-distribution-architecture",
    og: "og-defi-staking-distribution-architecture.webp",
    hero: {
      file: "staking-smart-contract-reward-distribution.webp",
      alt: "Staking smart contract reward distribution: users stake tokens into a pool; a single reward-per-token counter rises as rewards stream in, and each staker's reward is their balance times the change in that counter since their last action, so the contract pays everyone in proportion to stake and time without looping over stakers; measured gas for stake, claim and withdraw is the same at 100 and 1,000 stakers",
    },
    images: [
      {
        heading: "How the Reward-Per-Token Accumulator Works",
        file: "reward-per-token-accumulator-example.webp",
        alt: "Worked example of the reward-per-token accumulator from our test: a pool pays 1,000 tokens over 1,000 seconds; Alice stakes 100 and is alone for the first 500 seconds, earning 500; Bob stakes 300 at second 500, so for the last 500 seconds Alice holds a quarter of the pool and earns 125 more while Bob earns 375; final rewards are Alice 625 and Bob 375, computed without looping over stakers",
      },
      {
        heading: "What Each Pattern Costs in Gas",
        file: "staking-reward-distribution-gas-measured.webp",
        alt: "Measured gas for staking reward designs on a local Hardhat network: an accumulator claim costs 92,309 gas at both 100 and 1,000 stakers; a Merkle claim costs 84,651 gas with 16 recipients, 89,197 with 1,024 and 92,193 with 16,384; a push distribution that pays every staker in one transaction costs 337,829 gas for 10 stakers, 2,910,796 for 100 and 13,570,945 for 500, about 27,000 gas per staker",
      },
      {
        heading: "1. Rewards that round to zero",
        file: "staking-rewards-precision-loss.webp",
        alt: "Precision test result: a pool with 1 billion staked 18-decimal tokens paying 1,000 USDC over seven days, updated every 12 seconds; with the common 1e18 accumulator scaling the staker earned 0 over 1,300 seconds because every increment rounded to zero; with a 1e36 accumulator and a reward rate scaled by 1e18 the staker earned exactly the scheduled 2,149,470 units, about 2.15 USDC; the 1e18 version also strands 265,600 units, 0.2656 USDC, per period through integer division",
      },
    ],
  },
  {
    key: "social-recovery-wallet",
    source: "social-recovery-wallet-seo/11-page-content.md",
    h1: "Social Recovery Wallet Development: Guardians and Recovery Delays",
    path: "/services/social-recovery-wallet",
    navLabel: "Social Recovery Wallet",
    kicker: "Wallet Security",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Social Recovery Wallet Development",
      description:
        "Social recovery wallet development: guardians who can replace a lost key but not spend, recovery delays, Safe and ERC-7579 modules, and EIP-7702 limits.",
    },
    imageDir: "social-recovery-wallet",
    og: "og-social-recovery-wallet.webp",
    hero: {
      file: "social-recovery-wallet-overview.webp",
      alt: "Social recovery wallet: a smart account holds the funds and accepts transactions from one signing key; guardians, such as the owner's other device, a trusted person and a recovery service, can together approve replacing a lost key but cannot spend; after the threshold is met a recovery delay runs during which the owner is alerted and can cancel, then the new key controls the same account address",
    },
    images: [
      {
        heading: "How a Social Recovery Wallet Works",
        file: "social-recovery-wallet-how-it-works.webp",
        alt: "How a social recovery wallet recovers a lost key in four steps: the owner loses the phone and the new phone creates a new signing key; guardians approve replacing the old key with the new one, and when the threshold is reached the recovery delay starts; the wallet alerts the owner's other devices and email, and the owner can cancel if they did not ask for it; when the delay ends anyone can finish the recovery and the new key controls the same account, address and funds",
      },
      {
        heading: "What Social Recovery Protects Against, and What It Does Not",
        file: "social-recovery-wallet-protects-against.webp",
        alt: "What social recovery protects against: a lost, broken or reset phone and a lost seed phrase or backup, yes; colluding or hacked guardians, partly, because the delay and alerts give the owner time to cancel; a stolen signing key, not on its own, because a thief can drain the account at once and cancel the recovery, so spending limits and a delay on large transfers are needed; a transaction the owner was tricked into approving, no; and guardians who cannot be reached, no",
      },
      {
        heading:
          "Recovery Architectures: Custom Account, Safe, ERC-7579 or EIP-7702",
        file: "social-recovery-wallet-architectures.webp",
        alt: "Four places social recovery logic can live: a custom ERC-4337 account with guardians written into its own contract, for flows no module offers, where all the code is new to audit; a Safe account with a recovery module such as Candide's module or Safe's recoverer with a delay, an existing audited path; an ERC-7579 modular account with an installed recovery module such as email recovery, so recovery methods can be swapped, though ERC-7579 is still a draft; and an EIP-7702 delegated address that keeps its existing address and gains guardians, but whose original private key keeps full control",
      },
    ],
  },
  {
    key: "crypto-wallet-push-notifications",
    source: "crypto-wallet-push-notifications-seo/11-page-content.md",
    h1: "Crypto Wallet Push Notifications: Transaction and Security Alerts",
    path: "/services/crypto-wallet-push-notifications",
    navLabel: "Crypto Wallet Push Notifications",
    kicker: "Wallet Infrastructure",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Crypto Wallet Push Notifications",
      description:
        "Crypto wallet push notifications: on-chain event monitoring, APNs and FCM delivery, reorg-safe transaction alerts, security alerts and private payloads.",
    },
    imageDir: "crypto-wallet-push-notifications",
    og: "og-crypto-wallet-push-notifications.webp",
    hero: {
      file: "crypto-wallet-push-notifications-overview.webp",
      alt: "Crypto wallet push notifications: a server watches the blockchain for transfers and contract events, checks each event, drops duplicates, spam and reorged transactions, matches the address to the users who watch it and sends a short alert through APNs, FCM or Web Push; the alert names no amount or address, and the app fetches the details on the device",
    },
    images: [
      {
        heading: "How Crypto Wallet Push Notifications Work",
        file: "crypto-wallet-push-notifications-pipeline.webp",
        alt: "How a crypto wallet push notification travels in four steps: a transaction touching a watched address is included in a block; a chain watcher, either your own node or a provider webhook, sees it and the event processor verifies it, drops duplicates, spam and reorged events and matches the address to users; the push sender sends each of their devices a short alert through APNs, FCM or Web Push and removes dead registrations; the app fetches the transaction details from your API and opens the right screen",
      },
      {
        heading: "When to Alert: Pending, Confirmed and Final",
        file: "crypto-wallet-push-notifications-confirmation-stages.webp",
        alt: "Three stages of a wallet transaction and which alerts belong to each: pending, submitted but not yet in a block, for in-app status only and a push only if it is dropped or replaced; included in a block that a reorganization could still replace, for security alerts, outgoing confirmations and small incoming transfers; final, in a finalized block or past a chosen depth, for large incoming transfers and anything the business credits or acts on; if an event is removed by a reorg, the app shows a correction and nothing is credited",
      },
      {
        heading: "Privacy: What Apple, Google and Your Server Learn",
        file: "crypto-wallet-push-notifications-privacy.webp",
        alt: "What each party learns from wallet push notifications: your server links addresses to devices, accounts and IP addresses, so store the minimum, encrypt it and delete it when the user removes the address; a webhook provider sees every address you ask it to watch, in effect a list of your users; Apple and Google see which app got a notification, when, on which device and account, and the text unless it is encrypted, so send alerts without amounts or addresses or encrypt the details for the device; even an empty push can be matched to a public transaction by its timing",
      },
    ],
  },
  {
    key: "blockchain-development-company-fort-collins",
    source:
      "blockchain-development-company-fort-collins-seo/11-page-content.md",
    h1: "Blockchain Development Company for Fort Collins: Agtech Records",
    path: "/services/blockchain-development-company-fort-collins",
    navLabel: "Blockchain Development in Fort Collins",
    kicker: "Fort Collins, Colorado",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Fort Collins Blockchain Development Company",
      description:
        "Remote blockchain development for Fort Collins research, manufacturing, agtech and clean energy teams: shared records, Colorado rules, no local office.",
    },
    imageDir: "blockchain-development-company-fort-collins",
    og: "og-blockchain-development-company-fort-collins.webp",
    hero: {
      file: "blockchain-development-fort-collins-overview.webp",
      alt: "Blockchain development for Fort Collins organizations, delivered remotely by an engineering firm with no local office: shared, tamper-evident records for university research partners, manufacturers' part and test records, food lots moving between farms and buyers, and energy and environmental data that others must verify; data stays off-chain and only hashes and signatures go on the ledger",
    },
    images: [
      {
        heading: "The Fort Collins Economy and Where Blockchain Fits",
        file: "fort-collins-economy-blockchain-fit.webp",
        alt: "Fort Collins economy and where a shared ledger fits, from public data checked 10 December 2026: the Fort Collins-Loveland metro area had 187.7 thousand nonfarm jobs in October 2026 (BLS, preliminary), including 46.6 thousand in government and 14.5 thousand in manufacturing; Colorado State University reported 622 million dollars in research spending in fiscal 2025; fits are research data provenance, part and test records, food lot traceability and energy data that a verifier must trust; a database is better when one organization owns all the data",
      },
      {
        heading: "Research Data Provenance for University and Lab Partners",
        file: "research-data-provenance-ledger.webp",
        alt: "How a research data provenance record works in four steps: a partner registers a dataset, model or instrument file by recording its hash, signature, time and data-use terms on a permissioned ledger; the files stay in the partner's own storage so controlled or personal data is never published; each derived result records the hashes of its inputs; later a reviewer or sponsor rehashes a file and checks it against the ledger, where a match proves it is unchanged",
      },
      {
        heading: "Colorado Rules That Shape the Design",
        file: "colorado-blockchain-rules-2026.webp",
        alt: "Colorado rules that shape a blockchain design, checked 10 December 2026: the Colorado Digital Token Act was repealed by SB24-180, effective 7 August 2024, so token offers fall under the Colorado Securities Act and federal law; the Money Transmission Modernization Act, HB25-1201, took effect 6 August 2025, so custody of funds and keys decides licensing; the Colorado Privacy Act, SB21-190, effective 1 July 2023, gives rights to correct and delete, so personal data stays off-chain; the FDA Food Traceability Rule compliance date is 20 July 2028; not legal advice",
      },
    ],
  },
  {
    key: "blockchain-development-company-huntsville",
    source: "blockchain-development-company-huntsville-seo/11-page-content.md",
    h1: "Blockchain Development Company for Huntsville: Parts Traceability",
    path: "/services/blockchain-development-company-huntsville",
    navLabel: "Blockchain Development in Huntsville",
    kicker: "Huntsville, Alabama",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Huntsville Blockchain Development Company",
      description:
        "Remote blockchain development for Huntsville aerospace, defense supplier and research teams: part traceability, CUI kept off-chain, no local office.",
    },
    imageDir: "blockchain-development-company-huntsville",
    og: "og-blockchain-development-company-huntsville.webp",
    hero: {
      file: "blockchain-development-huntsville-overview.webp",
      alt: "Blockchain development for Huntsville organizations, delivered remotely by an engineering firm with no local office and no clearances claimed: shared, tamper-evident records for electronic part traceability across supplier tiers, test and configuration records for aerospace hardware, and research data shared with sponsors; CUI and export-controlled technical data stay in your own environment and the ledger holds only fields your security office approves",
    },
    images: [
      {
        heading: "Where Blockchain Fits in the Huntsville Economy",
        file: "huntsville-economy-blockchain-fit.webp",
        alt: "Huntsville economy and where a shared ledger fits, from public data checked 10 December 2026: the Huntsville metro area had 300.0 thousand nonfarm jobs in October 2026 (BLS, preliminary), the largest group being 72.5 thousand in professional and business services, with 61.0 thousand in government and 35.7 thousand in manufacturing; the City of Huntsville reports Redstone Arsenal's workforce at about 45,500, attributed to Arsenal officials in December 2024; UAH reports 163.1 million dollars in research spending in fiscal 2025; fits are supplier part traceability, test and configuration records, research data provenance and signed release records; a prime's portal or a database is better when one party owns the record",
      },
      {
        heading: "Electronic Part Traceability Across Supplier Tiers",
        file: "electronic-part-traceability-ledger.webp",
        alt: "How a shared electronic part traceability record works across supplier tiers in five steps: receive a part or lot from the original manufacturer or an authorized distributor and record its identifier, lot, date code and a hash of the certificate of conformance; record inspection and test results with a hash of the report; list consumed part records in each assembly so genealogy survives each hand-off; flag suspect counterfeits so every tier holding the lot sees it, while GIDEP and contracting officer reports go through their own channels; and answer a Government request for traceability documentation from each company's own files, checked against the ledger; reflects DFARS 246.870-2, 252.246-7007 and 252.246-7008",
      },
      {
        heading: "Alabama Rules That Shape the Design",
        file: "alabama-blockchain-rules-2026.webp",
        alt: "Alabama rules that shape a blockchain design, checked 10 December 2026: the Alabama Monetary Transmission Act, effective 1 August 2017 and administered by the Alabama Securities Commission, covers virtual currency, so custody of funds and keys decides licensing; the Financial Innovation and Market Expansion Act, HB259, signed 9 April 2026 and effective 1 October 2026, requires a permitted issuer for payment stablecoins; the Alabama Personal Data Protection Act, HB351, effective 1 May 2027, gives rights to correct and delete, so personal data stays off-chain; token offers are analysed under state and federal securities law; not legal advice",
      },
    ],
  },
  {
    key: "blockchain-development-company-shreveport",
    source: "blockchain-development-company-shreveport-seo/11-page-content.md",
    h1: "Blockchain Development Company for Shreveport: Royalty Records",
    path: "/services/blockchain-development-company-shreveport",
    navLabel: "Blockchain Development in Shreveport",
    kicker: "Shreveport, Louisiana",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Shreveport Blockchain Development Company",
      description:
        "Remote blockchain development for Shreveport-Bossier gas, healthcare and freight teams: royalty records, PHI kept off-chain, no local office.",
    },
    imageDir: "blockchain-development-company-shreveport",
    og: "og-blockchain-development-company-shreveport.webp",
    hero: {
      file: "blockchain-development-shreveport-overview.webp",
      alt: "Blockchain development for Shreveport-Bossier organizations, delivered remotely by an engineering firm with no local office, no clearances and no defense work: shared, tamper-evident records for natural gas measurement, allocation and royalty statements, healthcare credential and consent records, and equipment and freight custody; owner, patient and personal data stay in your own systems and the ledger holds only approved fields, hashes and signatures",
    },
    images: [
      {
        heading: "Where Blockchain Fits in the Shreveport-Bossier Economy",
        file: "shreveport-bossier-economy-blockchain-fit.webp",
        alt: "Shreveport-Bossier economy and where a shared ledger fits, from public data checked 10 December 2026: the Shreveport-Bossier City metro had 171.5 thousand nonfarm jobs in October 2026 (BLS, preliminary), with 34.4 thousand in trade, transportation and utilities and 34.1 thousand in education and health services; the Haynesville region, which spans Louisiana and Texas, averaged 14.9 billion cubic feet of gas per day in 2025 (EIA); Louisiana Economic Development reports 18 billion dollars of planned Amazon data center investment across three campuses in Caddo and Bossier parishes; fits are gas royalty records, healthcare credentials and consent, equipment hand-offs on large builds and freight custody; an owner portal or a database is better when one company issues the record",
      },
      {
        heading: "Natural Gas Allocation and Royalty Records",
        file: "natural-gas-royalty-record-ledger.webp",
        alt: "How a shared natural gas royalty record works in five steps: the meter owner records the meter, period, volume and a hash of the measurement statement; the operator records allocation factors and the method version; the sale price and each deduction are recorded with a reference to the contract or lease clause; each owner statement is fingerprinted and linked to those inputs while payment still goes through the bank; and when an owner asks about a payment, the owner view shows how the figure was built and the dates of any written notice and response are recorded, reflecting the Louisiana Mineral Code notice rule in R.S. 31:137 and 31:138",
      },
      {
        heading: "Louisiana Rules That Shape the Design",
        file: "louisiana-blockchain-rules-2026.webp",
        alt: "Louisiana rules that shape a blockchain design, checked 10 December 2026: under the Virtual Currency Businesses Act, a license from the Office of Financial Institutions has been required since 1 July 2023, so custody of funds and keys decides licensing; Act 923 of 2026, effective 1 August 2026, repealed the 1 July 2027 sunset; the Louisiana Data Privacy Act takes effect 1 January 2027 with rights to correct and delete, so personal data stays off-chain; the Mineral Code requires written royalty notice and gives the lessee thirty days to respond; token offers are analysed under state and federal securities law; not legal advice",
      },
    ],
  },
  {
    key: "blockchain-development-company-laredo",
    source: "blockchain-development-company-laredo-seo/11-page-content.md",
    h1: "Blockchain Development Company for Laredo: Cross-Border Records",
    path: "/services/blockchain-development-company-laredo",
    navLabel: "Blockchain Development in Laredo",
    kicker: "Laredo, Texas",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Laredo Blockchain Development Company",
      description:
        "Remote blockchain development for Laredo importers, carriers and forwarders: shared cross-border shipment records, USMCA origin files, no local office.",
    },
    imageDir: "blockchain-development-company-laredo",
    og: "og-blockchain-development-company-laredo.webp",
    hero: {
      file: "blockchain-development-laredo-overview.webp",
      alt: "Blockchain development for Laredo importers, exporters, carriers, freight forwarders and warehouses, delivered remotely by an engineering firm with no local office and no customs broker license: one shared, tamper-evident record per cross-border load, USMCA origin files that link each certification to its supporting evidence, and freight settlement records that tie carrier invoices to events; customs filings stay in ACE and Mexico's own systems, and prices, supplier costs and driver details stay in your own systems",
    },
    images: [
      {
        heading: "Where Blockchain Fits in the Laredo Trade Economy",
        file: "laredo-trade-economy-blockchain-fit.webp",
        alt: "Laredo trade economy and where a shared ledger fits, from public data checked 10 December 2026: the Laredo metro had 117.2 thousand nonfarm jobs in October 2026, 36.9 thousand of them in trade, transportation and utilities (BLS, preliminary); BTS border crossing data record 2,945,388 inbound truck crossings at the Laredo port of entry in 2025, 38.8% of inbound trucks on the US-Mexico border; the Texas Comptroller puts 2024 trade through Port Laredo at 339.7 billion dollars, 62 percent of Texas land port trade; fits are shared shipment records, USMCA origin files, freight settlement and warehouse hand-offs; a broker portal or database is better when one company runs the lane",
      },
      {
        heading: "One Shipment, One Record Across the Border",
        file: "cross-border-shipment-record-ledger.webp",
        alt: "How one shared record follows a northbound load through Laredo in five steps: the exporter records signed fingerprints and version numbers of the commercial invoice, packing list and certification of origin; the Mexican carrier records pickup, seal number and a reference to the Carta Porte it issued; the transfer carrier records the hand-off and bridge crossing and that the advance truck manifest was sent to CBP under 19 CFR 123.92; the importer or licensed broker files the entry in ACE and the ledger records only the reference and status; and the US carrier and receiver sign proof of delivery; filings stay in ACE and Mexico's systems, and a ledger does not shorten inspection or wait times",
      },
      {
        heading: "Texas and Cross-Border Rules That Shape the Design",
        file: "texas-cross-border-blockchain-rules-2026.webp",
        alt: "Texas and cross-border rules that shape a blockchain design, checked 10 December 2026: the Texas Money Services Modernization Act, Finance Code chapter 152, effective 1 September 2023, and the Department of Banking's Supervisory Memorandum 1037, revised 28 January 2025, make custody of money or monetary value the licensing question; the Texas Data Privacy and Security Act, effective 1 July 2024, means personal data stays off-chain; USMCA certifications under 19 CFR Part 182 are valid four years and importers keep records at least five years; entries stay in ACE and the Mexican Carta Porte stays with SAT's system; not legal, tax or customs advice",
      },
    ],
  },
  {
    key: "blockchain-development-company-corpus-christi",
    source:
      "blockchain-development-company-corpus-christi-seo/11-page-content.md",
    h1: "Blockchain Development Company for Corpus Christi: Export Records",
    path: "/services/blockchain-development-company-corpus-christi",
    navLabel: "Blockchain Development in Corpus Christi",
    kicker: "Corpus Christi, Texas",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Corpus Christi Blockchain Development Company",
      description:
        "Remote blockchain development for Corpus Christi crude and LNG exporters and terminals: shared cargo records, inspection evidence, no local office.",
    },
    imageDir: "blockchain-development-company-corpus-christi",
    og: "og-blockchain-development-company-corpus-christi.webp",
    hero: {
      file: "blockchain-development-corpus-christi-overview.webp",
      alt: "Blockchain development for Corpus Christi crude oil and LNG exporters, terminals, refiners, petrochemical plants and their buyers, delivered remotely by an engineering firm with no local office that is not a cargo inspector, laboratory or export filer: one shared, tamper-evident record per export cargo linking measurement tickets, quality certificates and document versions; LNG cargo records that link each shipment to its methane evidence; and signed custody events for refinery and plant transfers; certificates, export filings, prices and assays stay with the parties that own them",
    },
    images: [
      {
        heading:
          "Where Blockchain Fits in the Corpus Christi Energy Port Economy",
        file: "corpus-christi-energy-port-blockchain-fit.webp",
        alt: "Corpus Christi energy port economy and where a shared ledger fits, from public data checked 10 December 2026: the Port of Corpus Christi reports 203.4 million tons moved through the ship channel in 2025, of which 127.4 million tons were crude oil, and LNG exports grew 15.4 percent to 18.6 million tons; BLS counts 26.7 thousand of the metro's 203.5 thousand nonfarm jobs in mining, logging and construction in October 2026 (preliminary); fits are crude export cargo records, LNG cargo records with methane evidence, refinery and petrochemical custody transfers and buyer emissions requests; an inspection portal or database is better when one company holds every record",
      },
      {
        heading: "One Cargo, One Record From Shore Tank to Tanker",
        file: "crude-export-cargo-record-ledger.webp",
        alt: "How one shared record follows a crude oil export cargo in five steps: seller, buyer and terminal sign each version of the nomination; the terminal records hashes of tank gauge or meter tickets and the independent inspector signs that it witnessed them; the laboratory records a hash of each certificate of analysis; the inspector records the quantity and quality certificates and the ship's figures, the bill of lading reference is linked, and only the reference of the export filing made in AES under 15 CFR 30.4 is recorded; and the buyer's discharge figures and any claim are linked to the same cargo; certificates, filings, prices and assays stay where they are, and a ledger does not make a measurement more accurate",
      },
      {
        heading: "Federal, EU and Texas Rules That Shape the Design",
        file: "corpus-christi-energy-export-blockchain-rules-2026.webp",
        alt: "Federal, EU and Texas rules that shape a blockchain design for energy cargoes, checked 10 December 2026: export information is filed in AES 24 hours before loading vessel cargo, or up to five days after export for approved filers, and export documents are kept five years under 15 CFR part 30; the EU Methane Regulation 2024/1787 importer dates are being postponed, with the European Parliament endorsing a two-year delay on 26 November 2026 and Council endorsement pending; EPA's 2025 proposal to reconsider the Greenhouse Gas Reporting Program was not final; the Texas Money Services Modernization Act and Supervisory Memorandum 1037 matter only if payments are added, and under the Texas Data Privacy and Security Act personal data stays off-chain; not legal or export-control advice",
      },
    ],
  },
  {
    key: "blockchain-development-company-knoxville",
    source: "blockchain-development-company-knoxville-seo/11-page-content.md",
    h1: "Blockchain Development Company for Knoxville: Nuclear Supplier Records",
    path: "/services/blockchain-development-company-knoxville",
    navLabel: "Blockchain Development in Knoxville",
    kicker: "Knoxville, Tennessee",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Knoxville Blockchain Development Company",
      description:
        "Remote blockchain development for Knoxville nuclear suppliers and manufacturers: shared quality records, dedication evidence, no local office.",
    },
    imageDir: "blockchain-development-company-knoxville",
    og: "og-blockchain-development-company-knoxville.webp",
    hero: {
      file: "blockchain-development-knoxville-overview.webp",
      alt: "Blockchain development for Knoxville-area nuclear suppliers, fabricators, dedicating entities, construction teams and manufacturers, delivered remotely by an engineering firm with no local office that is not a nuclear quality assurance supplier or dedicating entity and takes no Department of Energy or national-security work: one shared, tamper-evident record per heat or serial number linking material test reports, inspection reports and dedication packages; and a notice trail showing which purchasers received an item and when they were told about a deviation; quality records, drawings and technical data stay in your own systems",
    },
    images: [
      {
        heading: "Where Blockchain Fits in the Knoxville Economy",
        file: "knoxville-economy-blockchain-fit.webp",
        alt: "Knoxville economy and where a shared ledger fits, from public data checked 10 December 2026: BLS counts 458.7 thousand nonfarm jobs in the Knoxville metro area in October 2026 (preliminary), 43.5 thousand of them in manufacturing; ORNL reports 7,427 employees in fiscal 2025, more than 92 percent living in the metro area; the NRC approved a construction permit for TVA's 300-megawatt small modular reactor at the Clinch River site in Oak Ridge on 29 September 2026; fits are material test reports for nuclear construction suppliers, commercial-grade dedication evidence, deviation and purchaser notice trails, and manufacturer evidence for customers; a supplier portal or document control system is better when one buyer holds every record",
      },
      {
        heading: "One Heat Number, One Record From Mill to Installation",
        file: "nuclear-supplier-heat-number-record-ledger.webp",
        alt: "How one shared record follows a component for nuclear construction in five steps: the buyer records a hash and version of the purchase order's technical and quality requirements; the mill or supplier records a hash of each certified material test report against its heat number; the fabricator records hashes of inspection, examination and test reports signed under a role key; for a commercial grade item the dedicating entity records a hash of its dedication package and signs acceptance; and the constructor or owner records receipt inspection and where the item was installed; reports, drawings, prices and technical data stay where they are, and a ledger does not make an inspection better",
      },
      {
        heading: "Federal and Tennessee Rules That Shape the Design",
        file: "knoxville-nuclear-supplier-blockchain-rules-2026.webp",
        alt: "Federal and Tennessee rules that shape a blockchain design for nuclear supplier records, checked 10 December 2026: Appendix B to 10 CFR Part 50 requires identification by heat, part or serial number and complete inspection records; 10 CFR Part 21 requires deviations to be evaluated within 60 days and records of purchasers of basic components kept 10 years; DOE's 10 CFR Part 810 means technical data stays off the ledger; Tennessee Code 47-10-202, enacted in 2018, recognizes records and signatures secured through distributed ledger technology and smart contract execution; Tennessee money transmission law matters only if payments are added, and under the Tennessee Information Protection Act, effective 1 July 2025, personal data stays off-chain; not legal or export-control advice",
      },
    ],
  },
  {
    key: "blockchain-development-company-chattanooga",
    source: "blockchain-development-company-chattanooga-seo/11-page-content.md",
    h1: "Blockchain Development Company for Chattanooga: Freight Claim Records",
    path: "/services/blockchain-development-company-chattanooga",
    navLabel: "Blockchain Development in Chattanooga",
    kicker: "Chattanooga, Tennessee",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Chattanooga Blockchain Development Company",
      description:
        "Remote blockchain development for Chattanooga carriers, shippers and cargo insurers: shared freight claim records, salvage trails, no local office.",
    },
    imageDir: "blockchain-development-company-chattanooga",
    og: "og-blockchain-development-company-chattanooga.webp",
    hero: {
      file: "blockchain-development-chattanooga-overview.webp",
      alt: "Blockchain development for Chattanooga-area carriers, shippers, third-party logistics providers, manufacturers and cargo insurers, delivered remotely by an engineering firm with no local office that is not a carrier, freight broker, claims adjuster or insurance producer: one shared, tamper-evident record per freight loss and damage claim linking the delivery exception, the written claim, the carrier's acknowledgment and its decision; overlapping claims and salvage of refused goods leave a trail every party can check; claim files, photos and payments stay in your own systems",
    },
    images: [
      {
        heading: "Where Blockchain Fits in the Chattanooga Economy",
        file: "chattanooga-economy-blockchain-fit.webp",
        alt: "Chattanooga economy and where a shared claim record fits, from public data checked 10 December 2026: BLS counts 295.3 thousand nonfarm jobs in the Chattanooga TN-GA metro area in October 2026 (preliminary), 54.3 thousand of them in trade, transportation and utilities and 38.7 thousand in manufacturing; transportation and material moving occupations were 10.4 percent of local employment in May 2025 against 8.8 percent nationally; fits are carrier claim files, shipper and 3PL OS&D evidence, refused automotive parts and salvage, and cargo insurer recovery; a claims portal is better when one company holds every claim",
      },
      {
        heading: "One Claim, One Record From Delivery Exception to Decision",
        file: "freight-claim-record-ledger-chattanooga.webp",
        alt: "How one shared record follows a freight loss and damage claim in five steps: the receiver records a hash of the signed delivery receipt with exception notes and photos against the bill of lading number; the claimant records a hash of the written claim, the amount and the supporting documents; the carrier records its claim file number, date of receipt and acknowledgment, due within 30 days under 49 CFR 370.5; the carrier records inspection reports and status letters; and the carrier records whether it paid, declined or offered a compromise, due within 120 days under 49 CFR 370.9, with the payment reference; claim letters, photos, invoices and names stay where they are, and a ledger does not decide liability",
      },
      {
        heading: "Federal and Tennessee Rules That Shape the Design",
        file: "chattanooga-freight-claim-blockchain-rules-2026.webp",
        alt: "Federal and Tennessee rules that shape a blockchain design for freight claim records, checked 10 December 2026: under the Carmack Amendment, 49 U.S.C. 14706, a carrier may not give less than 9 months to file a claim or 2 years to sue after written disallowance; 49 CFR Part 370 requires acknowledgment within 30 days and a decision within 120 days or status letters every 60 days; 49 CFR Part 379 lets records be kept by any technology that accurately reflects them; Tennessee money transmission law matters only if claims are paid in tokens; Tennessee Code 47-10-202, enacted in 2018, recognizes records and signatures secured through distributed ledger technology and smart contract execution; under the Tennessee Information Protection Act, effective 1 July 2025, personal data stays off-chain; not legal or insurance advice",
      },
    ],
  },
  {
    key: "blockchain-development-company-tallahassee",
    source: "blockchain-development-company-tallahassee-seo/11-page-content.md",
    h1: "Blockchain Development Company for Tallahassee: Contractor Records",
    path: "/services/blockchain-development-company-tallahassee",
    navLabel: "Blockchain Development in Tallahassee",
    kicker: "Tallahassee, Florida",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Tallahassee Blockchain Development Company",
      description:
        "Remote blockchain development for Tallahassee firms that act for Florida agencies: public records request and transfer trails, no local office.",
    },
    imageDir: "blockchain-development-company-tallahassee",
    og: "og-blockchain-development-company-tallahassee.webp",
    hero: {
      file: "blockchain-development-tallahassee-overview.webp",
      alt: "Blockchain development for Tallahassee-area consulting, IT, engineering and professional services firms that act on behalf of Florida public agencies, delivered remotely by an engineering firm with no local office that is not a records custodian, public records request service or law firm and claims no government contract: one shared, tamper-evident record per public records request linking the agency's notice, the contractor's search, the records produced and any exemption the custodian cites, plus a record of the transfer of records at the end of the contract; records, requesters' names and exempt material stay in your systems and the agency's",
    },
    images: [
      {
        heading: "Where Blockchain Fits in the Tallahassee Economy",
        file: "tallahassee-economy-blockchain-fit.webp",
        alt: "Tallahassee economy and where a shared public records request record fits, from public data checked 10 December 2026: BLS counts 206.1 thousand nonfarm jobs in the Tallahassee metro area in October 2026 (preliminary), 64.5 thousand of them in government, the largest supersector, and 47.8 thousand in state government; business and financial operations occupations were 11.3 percent of local employment in May 2025 against 6.8 percent nationally; fits are contractors acting for agencies, their subcontractors and contract-end transfers; student records and research data stay off this design; an agency's request system is better when it already covers the contractor",
      },
      {
        heading: "One Request, One Record From Agency Notice to Production",
        file: "public-records-request-ledger-tallahassee.webp",
        alt: "How one shared record follows a public records request that reaches a contractor in five steps: the agency's custodian records a request reference, the date and the contract; the agency signs a notice to the contractor, which signs its acknowledgment, as Florida Statutes section 119.0701 requires the agency to notify the contractor immediately when it does not hold the records; the contractor and any subcontractor record fingerprints of the records located; the custodian's exemption statement is recorded with its statutory citation under section 119.07(1)(e); and the contractor records a fingerprint of the set produced, the date and any charge; records, requesters' names and exempt material stay where they are, and a ledger does not decide exemptions",
      },
      {
        heading: "Florida Rules That Shape the Design",
        file: "tallahassee-public-records-blockchain-rules-2026.webp",
        alt: "Florida rules that shape a blockchain design for contractor public records, checked 10 December 2026: Article I, Section 24 of the Florida Constitution and Chapter 119 reach records of persons acting on behalf of public bodies in any form, so ledger entries are likely public records; section 119.0701 sets contractor duties for contracts entered into or amended on or after 1 July 2016 and an 8-business-day notice before a suit for enforcement costs; section 119.01(2) and section 257.36(6) keep the ledger exportable and the records off-chain so they follow retention schedules; Chapter 560 adds payment stablecoin issuer licensing from 1 October 2026 and the Florida Digital Bill of Rights took effect 1 July 2024, which matter only if a project adds token payments or personal data; not legal advice",
      },
    ],
  },
  {
    key: "blockchain-development-company-fort-lauderdale",
    source:
      "blockchain-development-company-fort-lauderdale-seo/11-page-content.md",
    h1: "Blockchain Development Company for Fort Lauderdale: Vessel Records",
    path: "/services/blockchain-development-company-fort-lauderdale",
    navLabel: "Blockchain Development in Fort Lauderdale",
    kicker: "Fort Lauderdale, Florida",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Blockchain Development in Fort Lauderdale, FL",
      description:
        "Remote blockchain development for Fort Lauderdale yacht brokers, yards and lenders: one shared vessel record from listing to closing, no local office.",
    },
    imageDir: "blockchain-development-company-fort-lauderdale",
    og: "og-blockchain-development-company-fort-lauderdale.webp",
    hero: {
      file: "blockchain-development-fort-lauderdale-overview.webp",
      alt: "Blockchain development for Fort Lauderdale-area yacht brokers, boat dealers, yards, marine surveyors and marine lenders, delivered remotely by an engineering firm with no local office that is not a yacht broker, marine surveyor, documentation agent, escrow agent or law firm: one shared, tamper-evident record per vessel linking its documentation or title status, liens, survey, refit work and closing, signed by each party; documents, prices and owners' names stay in your systems",
    },
    images: [
      {
        heading: "Where Blockchain Fits in the Fort Lauderdale Economy",
        file: "fort-lauderdale-economy-blockchain-fit.webp",
        alt: "Fort Lauderdale economy and where a shared vessel record fits, from public data checked 10 December 2026: BLS counts 919.3 thousand nonfarm jobs in the Fort Lauderdale metropolitan division (Broward County) in October 2026 (preliminary), 200.7 thousand of them in trade, transportation and utilities, the largest supersector; Broward County boat dealers had 1,877 jobs in 2025 with a location quotient of 8.97; Port Everglades reports 5,383,972 cruise passengers in fiscal year 2026 (preliminary); fits are brokers and dealers, surveyors, yards and lenders; port, cruise and fuel records stay off this design; a single brokerage's own file is better when it holds every document",
      },
      {
        heading: "One Vessel, One Record From Listing to Closing",
        file: "vessel-record-ledger-fort-lauderdale.webp",
        alt: "How one shared record follows a used yacht through a sale in five steps: the listing broker opens a record with the official number or hull identification number; the party that orders the abstract of title or state title search records its fingerprint and the open liens, since only listed instruments are filed and recorded at the National Vessel Documentation Center under 46 CFR 67.200; the surveyor records a fingerprint of the report and who received it; yards sign work orders, invoices and releases; and the closing agent or broker records the bill of sale, closing statement, lien satisfactions and filing references; documents, prices and owners' names stay where they are, and a ledger does not decide whether a title is clear",
      },
      {
        heading: "Federal and Florida Rules That Shape the Design",
        file: "fort-lauderdale-vessel-blockchain-rules-2026.webp",
        alt: "Federal and Florida rules that shape a blockchain design for vessel records, checked 10 December 2026: 46 CFR part 67 sets Coast Guard documentation from five net tons, bills of sale on change of ownership and the instruments filed at the National Vessel Documentation Center, so the record keeps filing references and never replaces the Center's record; Florida Statutes chapter 328 titles undocumented vessels within 30 days of a transfer and gives marinas a possessory lien; the Yacht and Ship Brokers' Act, chapter 326, licenses brokers for yachts over 32 feet and requires a trust account and an itemized closing statement; Chapter 560 adds payment stablecoin issuer licensing from 1 October 2026, which matters only if a project adds token payments; not legal or maritime advice",
      },
    ],
  },
  {
    key: "blockchain-development-company-augusta",
    source: "blockchain-development-company-augusta-seo/11-page-content.md",
    h1: "Blockchain Development Company for Augusta: Security Incident Records",
    path: "/services/blockchain-development-company-augusta",
    navLabel: "Blockchain Development in Augusta",
    kicker: "Augusta, Georgia",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Augusta Blockchain Development Company",
      description:
        "Remote blockchain development for Augusta hospitals, clinics and firms: shared security incident and breach notice records, no local office.",
    },
    imageDir: "blockchain-development-company-augusta",
    og: "og-blockchain-development-company-augusta.webp",
    hero: {
      file: "blockchain-development-augusta-overview.webp",
      alt: "Blockchain development for Augusta-area hospitals, physician practices, accounting and tax firms, manufacturers and their IT and security providers, delivered remotely by an engineering firm with no local office that is not an incident response firm, forensic examiner or breach counsel and holds no security clearances: one shared, tamper-evident record per security incident linking the first alert, each evidence hand-off, the discovery date, the risk assessment and every notice sent; logs, evidence and patient or customer data stay in your own systems",
    },
    images: [
      {
        heading: "Where Blockchain Fits in the Augusta Economy",
        file: "augusta-economy-blockchain-fit.webp",
        alt: "Augusta economy and where a shared incident record fits, from public data checked 10 December 2026: BLS counts 255.2 thousand nonfarm jobs in the Augusta-Richmond County GA-SC metro area in October 2026 (preliminary), 41.4 thousand of them in education and health services; healthcare practitioner and technical occupations were 7.9 percent of local employment in May 2025 against 6.3 percent nationally; privately owned hospitals in Richmond County averaged 10,622 jobs in 2025 with a location quotient of 2.85; fits are hospitals, physician practices and their vendors, accounting and tax firms, and manufacturers; write-once storage is better when one organization runs the whole response",
      },
      {
        heading: "One Incident, One Record From First Alert to Notice",
        file: "security-incident-record-ledger-augusta.webp",
        alt: "How one shared record follows a security incident in five steps: the security provider records a hash of the first alert and its time; each evidence hand-off is recorded with the evidence fingerprint, signed by sender and receiver; the privacy officer records the discovery date and a hash of the note explaining it; counsel records that the HIPAA risk assessment was completed and when; and each notice, from a business associate, to individuals, to HHS, to the media or to a state, is recorded with its date, within 60 calendar days of discovery under 45 CFR 164.404 and 164.410; logs, images and patient data stay where they are, and a ledger does not decide whether an incident is a breach",
      },
      {
        heading:
          "Federal, Georgia and South Carolina Rules That Shape the Design",
        file: "augusta-incident-record-blockchain-rules-2026.webp",
        alt: "Federal, Georgia and South Carolina rules that shape a blockchain design for security incident records, checked 10 December 2026: the HIPAA Breach Notification Rule, 45 CFR 164.400 to 164.414, sets notice within 60 calendar days of discovery; SEC Form 8-K Item 1.05 requires disclosure within four business days of a materiality determination; the FTC Safeguards Rule requires notice to the FTC within 30 days for events involving 500 or more consumers; CIRCIA reporting waits for a final rule; Georgia's breach statute, O.C.G.A. 10-1-912, covers information brokers and state and local agencies; South Carolina's, S.C. Code 39-1-90, covers persons conducting business in the state; not legal advice",
      },
    ],
  },
  {
    key: "blockchain-development-company-west-palm-beach",
    source:
      "blockchain-development-company-west-palm-beach-seo/11-page-content.md",
    h1: "Blockchain Development Company for West Palm Beach: Fund Records",
    path: "/services/blockchain-development-company-west-palm-beach",
    navLabel: "Blockchain Development in West Palm Beach",
    kicker: "West Palm Beach, Florida",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Blockchain Development in West Palm Beach, FL",
      description:
        "Remote blockchain development for West Palm Beach family offices, trustees and fund managers: one shared record per fund commitment, no local office.",
    },
    imageDir: "blockchain-development-company-west-palm-beach",
    og: "og-blockchain-development-company-west-palm-beach.webp",
    hero: {
      file: "blockchain-development-west-palm-beach-overview.webp",
      alt: "Blockchain development for West Palm Beach-area family offices, wealth managers, trustees and the fund managers they invest with, delivered remotely by an engineering firm with no local office that is not an investment adviser, fund administrator, trust company or custodian: one shared, tamper-evident record per fund commitment linking each capital call notice as sent and as received, the wire instruction check, the trustee's approval, the funding and the distributions and statements that follow; amounts, names and account details stay in your systems",
    },
    images: [
      {
        heading: "Where Blockchain Fits in the West Palm Beach Economy",
        file: "west-palm-beach-economy-blockchain-fit.webp",
        alt: "West Palm Beach economy and where a shared commitment record fits, from public data checked 10 December 2026: BLS counts 708.9 thousand nonfarm jobs in the West Palm Beach metropolitan division (Palm Beach County) in October 2026 (preliminary), 139.5 thousand of them in professional and business services, the largest supersector; Palm Beach County's securities, commodity contracts and investments industry had a location quotient of 1.87 in 2025 and average annual pay of $410,105; fits are family offices and wealth managers, trustees and fund administrators; aerospace and healthcare records stay off this design; an administrator's portal is better when it is the only channel",
      },
      {
        heading: "One Commitment, One Record From Capital Call to Distribution",
        file: "capital-call-commitment-record-west-palm-beach.webp",
        alt: "How one shared record follows an investor's commitment to a private fund in six steps: the family office or trustee opens a record with a commitment reference; the fund manager or administrator records the fingerprint of each capital call notice as sent and the investor's side records the fingerprint as received, so a mismatch shows before anyone acts; the person who confirms the wire instructions by calling a number already on file records who checked and when; the trustee or committee signs an approval naming the notice; the bank payment reference and the fund's receipt are recorded; distributions, statements and tax documents are recorded by fingerprint and date; amounts, names, account details and money stay off the ledger, and a ledger does not decide whether a notice is genuine",
      },
      {
        heading: "Federal and Florida Rules That Shape the Design",
        file: "west-palm-beach-family-office-blockchain-rules-2026.webp",
        alt: "Federal and Florida rules that shape a blockchain design for fund commitment records, checked 10 December 2026: the SEC family office rule, 17 CFR 275.202(a)(11)(G)-1, says a family office with only family clients that does not hold itself out to the public is not an investment adviser; the SEC custody rule, 17 CFR 275.206(4)-2, keeps client funds with a qualified custodian and has audited pooled funds distribute statements within 120 days, so money stays with banks; the Florida Family Trust Company Act, chapter 662, requires fiduciary books kept separate and bars fiduciary services to the public; Chapter 560 adds payment stablecoin issuer licensing from 1 October 2026, which matters only if a project adds token payments; not legal, tax or investment advice",
      },
    ],
  },
  {
    key: "blockchain-private-equity-venture-capital",
    source: "blockchain-private-equity-venture-capital-seo/11-page-content.md",
    h1: "Private Equity and Venture Capital Fund Tokenization: LP Interests",
    path: "/services/blockchain-private-equity-venture-capital",
    navLabel: "PE and VC Fund Tokenization",
    kicker: "Asset Tokenization",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Private Equity and VC Fund Tokenization",
      description:
        "Private equity fund tokenization for PE and VC managers: feeder-fund tokens, an LP register your administrator keeps, holder caps and transfer rules.",
    },
    imageDir: "blockchain-private-equity-venture-capital",
    og: "og-blockchain-private-equity-venture-capital.webp",
    hero: {
      file: "pe-vc-fund-tokenization-lp-register.webp",
      alt: "Private equity and venture capital fund tokenization: LP interests in a fund, or in a feeder vehicle that invests in it, issued as tokens, with four parts around the fund interest token: the administrator's LP register that maps wallets to investors and stays the official record; eligibility checks for accredited investors and qualified purchasers with expiry dates; transfer rules where the GP approves each transfer between investors, investors are counted against the holder cap and counted transfers stay within an annual budget; and record-date snapshots for distributions, consents and K-1 data; the token changes how interests are recorded, not their legal or tax position",
    },
    images: [
      {
        heading:
          "Fund Structures: Feeder Vehicle, Share Class or Direct Interests",
        file: "pe-vc-fund-token-structures.webp",
        alt: "Three ways to tokenize a private equity or venture capital fund: a tokenized feeder vehicle, where a separate feeder invests in the main fund, the main fund sees one investor and its documents and administrator stay as they are, while the feeder needs its own register, eligibility rules, holder count and tax reporting; a tokenized class of the main fund beside conventional classes, with one register for two record formats reconciled daily; and direct tokenization of every LP interest from the first close, where the ledger is part of the main record and every LP needs a wallet or a custodian; tokens work cleanly for fully funded interests, so unfunded commitments and capital calls stay with the administrator",
      },
      {
        heading:
          "Transfer Rules in the Token: Eligibility, Holder Counts and PTP Limits",
        file: "pe-vc-fund-token-transfer-rules.webp",
        alt: "How a fund interest token checks a transfer between two investors in five steps: the seller requests the transfer; the GP approves it under the partnership agreement; the contract checks that the buyer's wallet is on the administrator's register with a current accredited investor or qualified purchaser check; it counts investors, not wallets, against the holder cap counsel set, 100 for a 3(c)(1) fund or 250 for a qualifying venture capital fund up to $12 million; and it counts the transfer against the annual budget for the 2% publicly traded partnership safe harbor unless it is excluded, such as a transfer at death or between family members, with the reason recorded by hash; look-through counts and the 25% plan asset test are run off-chain by the administrator and counsel",
      },
      {
        heading: "LP Onboarding and the Fund Register",
        file: "pe-vc-lp-onboarding-fund-register.webp",
        alt: "LP onboarding and the fund register in six steps: subscription documents, questionnaire and tax forms signed by the investor; KYC, AML and sanctions screening by the administrator or compliance team; eligibility evidence, or the Rule 506(c) minimum-investment representation and digital attestation kept as a record; a wallet linked by signature or held by a qualified custodian; units issued after funds clear on the GP's closing instruction; and the register of investor IDs, classes, units and tax data with personal data encrypted off-chain, reconciled daily against the chain with transfers stopped on any difference, and record-date snapshots for distributions, consents, LPAC votes and K-1 allocations",
      },
    ],
  },
  {
    key: "digital-product-passport-software",
    source: "digital-product-passport-software-seo/11-page-content.md",
    h1: "Digital Product Passport Software Development",
    path: "/services/digital-product-passport-software",
    navLabel: "Digital Product Passport Software",
    kicker: "Enterprise Blockchain",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Digital Product Passport Software",
      description:
        "Digital Product Passport software for manufacturers and brands: custom platforms, ERP and supplier data links, access control, and when to buy instead.",
    },
    imageDir: "digital-product-passport-software",
    og: "og-digital-product-passport-software.webp",
    hero: {
      file: "digital-product-passport-software-hero.webp",
      alt: "Digital Product Passport software in three steps: ERP, PLM and supplier data goes in, the passport service checks, versions and signs it, and customers, partners and authorities each see their own view",
    },
    images: [
      {
        heading: "Build, Integrate or Buy?",
        file: "passport-software-build-integrate-buy.webp",
        alt: "Three routes to Digital Product Passport software: buy when one brand sells a standard product, integrate when the data sits in several systems, and build when the passport is part of what you sell or many partners write to it; in every route keep your own domain, signing keys and tested export",
      },
    ],
  },
  {
    key: "defi-bridge-security-advanced",
    source: "defi-bridge-security-advanced-seo/11-page-content.md",
    h1: "Cross-Chain Bridge Security",
    path: "/services/defi-bridge-security-advanced",
    navLabel: "Cross-Chain Bridge Security",
    kicker: "DeFi Security",
    dates: { published: "2026-12-31", modified: "2026-12-31" },
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Cross-Chain Bridge Security Review",
      description:
        "Cross-chain bridge security reviews for DeFi teams: verifier setup, keys, rate limits, monitoring and pause drills, built on how bridges failed in 2026.",
    },
    imageDir: "defi-bridge-security-advanced",
    og: "og-defi-bridge-security-advanced.webp",
    hero: {
      file: "cross-chain-bridge-security-review-hero.webp",
      alt: "Cross-chain bridge security review: a message leaves the source chain, passes the verifiers, keys and limits that decide whether it is accepted, and releases assets on the destination chain; the review covers the middle layer as well as the contracts on both sides",
    },
    images: [
      {
        heading: "What the 2026 Bridge Hacks Had in Common",
        file: "bridge-hacks-2026-what-failed.webp",
        alt: "What failed in three 2026 bridge incidents: at Kelp DAO in April a single verifier approved a transfer that never happened, about 292 million dollars; at the Liquid Network in September the peg paid out unbacked tokens created by a software bug, about 320 million dollars with 3,400 bitcoin returned; at AFX Trade in July five of seven validator keys were taken, 24.15 million dollars; in each case an outflow limit would have capped the loss",
      },
      {
        heading: "What a Bridge Security Review Covers",
        file: "bridge-security-review-eight-layers.webp",
        alt: "Eight layers of a bridge security review: message verification, the verifier set, the infrastructure under the verifiers, keys and signers, upgrades and admin roles, asset accounting across chains, limits and pause controls, and monitoring and response",
      },
    ],
  },
  {
    key: "defi-impermanent-loss-deep-dive",
    source: "defi-impermanent-loss-deep-dive-seo/11-page-content.md",
    h1: "Impermanent Loss",
    path: "/services/defi-impermanent-loss-deep-dive",
    navLabel: "Impermanent Loss Modelling",
    kicker: "DeFi Engineering",
    dates: { published: "2026-12-31", modified: "2026-12-31" },
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Impermanent Loss: Formula and Modelling",
      description:
        "Impermanent loss explained with the formula, checked tables for standard, weighted and concentrated pools, and loss modelling for DeFi teams.",
    },
    imageDir: "defi-impermanent-loss-deep-dive",
    og: "og-defi-impermanent-loss-deep-dive.webp",
    hero: {
      file: "impermanent-loss-pool-vs-holding-hero.webp",
      alt: "Impermanent loss shown as a comparison: a 10,000 dollar deposit of ETH and USDC is worth 15,000 dollars held in a wallet after ETH doubles and 14,142 dollars in a standard pool, a gap of 858 dollars or 5.7 percent",
    },
    images: [
      {
        heading: "The Impermanent Loss Formula",
        file: "impermanent-loss-by-price-change.webp",
        alt: "Impermanent loss by price change for a standard 50/50 pool and an 80/20 pool: 1.5 times the price gives 2.0 and 1.2 percent, 2 times gives 5.7 and 3.3 percent, 3 times gives 13.4 and 7.4 percent, 5 times gives 25.5 and 13.7 percent; a fall to half gives 5.7 and 4.3 percent",
      },
      {
        heading: "Impermanent Loss in Concentrated Liquidity",
        file: "impermanent-loss-concentrated-liquidity-multiplier.webp",
        alt: "How a price range multiplies impermanent loss compared with a full-range pool: a range from one quarter to four times the entry price gives 2.0 times the loss, half to double gives 3.4 times, a range of 1.5 either way gives 5.4 times, 1.25 either way gives 9.5 times and 1.1 either way gives about 21 times; fee income per dollar rises by the same multiple while the price stays in range",
      },
    ],
  },
  {
    key: "defi-vesting-attack-vectors",
    source: "defi-vesting-attack-vectors-seo/11-page-content.md",
    h1: "Token Vesting Contract Security",
    path: "/services/defi-vesting-attack-vectors",
    navLabel: "Token Vesting Contract Security",
    kicker: "DeFi Security",
    dates: { published: "2026-12-31", modified: "2026-12-31" },
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    meta: {
      title: "Token Vesting Contract Security Review",
      description:
        "Token vesting contract security: twelve attack vectors from real incidents, tested checks, and how we review or build vesting contracts.",
    },
    imageDir: "defi-vesting-attack-vectors",
    og: "og-defi-vesting-attack-vectors.webp",
    hero: {
      file: "token-vesting-contract-security-hero.webp",
      alt: "Token vesting contract schedule for a four-year grant of 1,000,000 tokens with a one-year cliff: nothing can be claimed on day 364, 250,000 tokens are vested on day 365, 500,000 on day 730 and the full amount on day 1,460",
    },
    images: [
      {
        heading: "Token Vesting Contract Failures: What the Record Shows",
        file: "token-vesting-contract-failures-causes.webp",
        alt: "Where token vesting contracts have failed, from reported incidents: an unprotected init function at DAO Maker in 2021, missing input validation at Hedgey in 2024 with 44.7 million dollars lost, misused owner rights on the DxSale legacy locker in 2026, and a share accounting error in the UNCX shared vesting pool in October 2026",
      },
      {
        heading: "Twelve Attack Vectors for a Token Vesting Contract",
        file: "token-vesting-contract-twelve-attack-vectors.webp",
        alt: "Twelve attack vectors for a token vesting contract in four groups: access (open initialiser, single owner key, owner reaching locked tokens), accounting (revoke taking vested tokens, shared pool shares, rounding), inputs and tokens (missing input checks, fee and rebasing tokens, top-ups after start) and calls (reentrancy on release, griefing by outsiders, transfer of the grant)",
      },
    ],
  },
  {
    key: "blockchain-content-library",
    source: "blockchain-content-library-seo/11-page-content.md",
    h1: "Blockchain Content Library",
    path: "/services/resources/blockchain-content-library",
    navLabel: "Blockchain Content Library",
    kicker: "Library Index",
    schema: "article",
    dates: { published: "2026-12-31", modified: "2026-12-31" },
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
    ],
    meta: {
      title: "Blockchain Content Library: Guides and Tools",
      description:
        "The blockchain content library: about 600 guides, cost pages, comparisons, templates and checklists, indexed by the question you need answered.",
    },
    imageDir: "blockchain-content-library",
    og: "og-blockchain-content-library.webp",
    hero: {
      file: "blockchain-content-library-by-question-hero.webp",
      alt: "Blockchain content library organised by question: should we use blockchain, what will it cost, how do we build it, how do we keep it secure and compliant, who should build it, and what has changed recently",
    },
    images: [
      {
        heading: "What Is in the Blockchain Content Library",
        file: "blockchain-content-library-sections-and-counts.webp",
        alt: "What is in the blockchain content library, counted on 31 December 2026: 114 service pages, 100 blog guides, 57 comparisons, 30 how-to guides, 28 templates, 20 case studies, 18 industry pages, 12 glossaries, 11 calculators and 10 cost guides, about 600 pages in 20 sections",
      },
      {
        heading: "How the Blockchain Content Library Is Written and Checked",
        file: "blockchain-content-library-editorial-rules.webp",
        alt: "How the blockchain content library is written and checked: dates are shown, sources are linked, cost figures are ranges, illustrative material is labelled, code samples say whether they were tested, and uncertain facts are stated as uncertain",
      },
    ],
  },
  {
    key: "blockchain-data-marketplace-platform",
    source: "blockchain-data-marketplace-platform-seo/11-page-content.md",
    h1: "Blockchain Data Marketplace Development: Licences and Compute-to-Data",
    path: "/services/blockchain-data-marketplace-platform",
    navLabel: "Blockchain Data Marketplace",
    kicker: "Enterprise Blockchain",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Blockchain Data Marketplace Development",
      description:
        "Blockchain data marketplace development: dataset licences and stablecoin payments on-chain, compute-to-data access, personal data kept off the chain.",
    },
    imageDir: "blockchain-data-marketplace-platform",
    og: "og-blockchain-data-marketplace-platform.webp",
    hero: {
      file: "blockchain-data-marketplace-licences-hub.webp",
      alt: "Blockchain data marketplace development: a shared ledger records four things, listings with a dataset manifest hash and licence terms hash, time-limited licences paid in a stablecoin, key release or compute jobs that run only after a licence check, and revenue shares owed to each seller; the datasets stay encrypted off-chain or in the seller's environment and no personal data goes on the chain",
    },
    images: [
      {
        heading:
          "Architecture: Listings, Licences, Key Release and Compute-to-Data",
        file: "data-marketplace-architecture-key-release.webp",
        alt: "Blockchain data marketplace architecture in six parts: the seller is verified off-chain and lists a dataset with a manifest hash, licence terms hash, price and period; files are encrypted with a key per version and stored where the seller chooses, or stay with the seller for compute-only listings; the buyer pays in a stablecoin and confirms the terms hash, and the licence contract records the expiry and the amounts owed; a key service or compute gateway checks that the licence is valid, not revoked and not paused before releasing a short-lived key or running an approved job; the buyer checks the file against the manifest hash or receives only results; and an indexer builds seller reports while sellers withdraw what they are owed",
      },
      {
        heading:
          "Three Access Models: Download, Compute-to-Data and Aggregated Results",
        file: "data-marketplace-access-models.webp",
        alt: "Three access models for a blockchain data marketplace: a licensed download, where the buyer gets an encrypted file and a short-lived key and checks it against the manifest hash, suited to non-personal data but unable to stop copying after decryption; compute-to-data, where an approved algorithm runs where the data sits and only checked results leave, suited to sensitive data; and aggregated or synthetic results prepared by the seller for wide distribution without record-level detail; the licence decides who may access a dataset and the access model decides what the buyer gets",
      },
      {
        heading: "Personal Data, GDPR and US Privacy Laws",
        file: "data-marketplace-personal-data-off-chain.webp",
        alt: "How a blockchain data marketplace keeps personal data off the chain: the ledger holds only listing IDs, hashes of non-personal manifests and licence terms, prices and dates; identities, consent records and datasets live in stores that can delete; a deletion request leads the seller to remove the records, publish a new dataset version with a new manifest hash and destroy the old version's keys; rules checked on 10 December 2026 include the GDPR and EDPB Guidelines 02/2025 version 2.0, under which keyed or salted hashes of personal data are still personal data, the California Consumer Privacy Act, the California Delete Act DROP platform and the DOJ data brokerage rules at 28 CFR Part 202",
      },
    ],
  },
  {
    key: "blockchain-real-estate-crowdfunding",
    source: "blockchain-real-estate-crowdfunding-seo/11-page-content.md",
    h1: "Blockchain Real Estate Crowdfunding: Reg CF and Reg A+ Platforms",
    path: "/services/blockchain-real-estate-crowdfunding",
    navLabel: "Real Estate Crowdfunding on Blockchain",
    kicker: "Asset Tokenization",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Blockchain Real Estate Crowdfunding Platform",
      description:
        "Blockchain real estate crowdfunding for Reg CF and Reg A+ raises: investment limits, a one-year resale lock in the token and on-chain investor records.",
    },
    imageDir: "blockchain-real-estate-crowdfunding",
    og: "og-blockchain-real-estate-crowdfunding.webp",
    hero: {
      file: "real-estate-crowdfunding-reg-cf-reg-a-records.webp",
      alt: "Blockchain real estate crowdfunding: a property raise from the public under Regulation Crowdfunding or Regulation A+, with four parts around the property interest token: the offering run by one registered funding portal or broker-dealer, with investor funds held by a qualified third party until the close; investment limits per investor across all Reg CF offerings in 12 months; a one-year resale restriction enforced by the token with Rule 501 exceptions recorded; and an investor register kept by the issuer or a registered transfer agent for annual reports and holder counts; the ledger records the investment, it does not replace the intermediary",
    },
    images: [
      {
        heading:
          "The Offering Flow on a Ledger: Commitments, Escrow and Closing",
        file: "reg-cf-offering-flow-commitments-escrow-close.webp",
        alt: "A Regulation Crowdfunding property offering in six steps: the issuer's Form C information is listed on the platform and starts the 21-day clock; the investor gives income, net worth and other Reg CF purchases and the platform sets their limit; the investor commits and sends funds directly to a qualified third party, a bank, credit union or registered broker-dealer, and can cancel until 48 hours before the deadline; a material change needs reconfirmation within five business days; at the close the third party releases funds to the issuer, or refunds everyone if the target is missed; only then are tokens issued to registered wallets with the date their one-year restriction ends; before the close the ledger adds little, after it the ledger holds the record",
      },
      {
        heading: "The One-Year Resale Restriction in the Token",
        file: "reg-cf-one-year-resale-restriction-token.webp",
        alt: "How a Regulation Crowdfunding interest token enforces the Rule 501 resale restriction: for one year from issuance an ordinary transfer from the holder fails; a transfer inside the year goes through the issuer's record keeper only under one of the exceptions, to the issuer, to an accredited investor, as part of a registered offering, to a family member or a trust the purchaser controls, or on death or divorce, with the evidence referenced by hash; after the year transfers between registered investors are allowed, but matching buyers and sellers still needs a registered broker-dealer or ATS, because a funding portal may not run that market",
      },
      {
        heading:
          "Investor Records After the Raise: Register, Annual Reports and the 12(g) Count",
        file: "reg-cf-investor-register-annual-reports-12g.webp",
        alt: "Investor records after a crowdfunding raise: a register of investor IDs, units, restriction dates and tax data kept by the issuer or a registered transfer agent, with personal data encrypted off-chain and a daily reconciliation that stops transfers on any difference; holders of record counted by investor, not wallet, for the 300-holder test that can end annual reports and for the Section 12(g) count; Form C annual report data within 120 days after year end; record-date snapshots for distributions; Rule 12g-6 leaves Reg CF holders out of the 12(g) count only if the issuer is current in annual reports, has total assets of 25 million dollars or less and uses a registered transfer agent",
      },
    ],
  },
  {
    key: "blockchain-development-company-greensboro",
    source: "blockchain-development-company-greensboro-seo/11-page-content.md",
    h1: "Blockchain Development Company for Greensboro: Fiber Claim Records",
    path: "/services/blockchain-development-company-greensboro",
    navLabel: "Blockchain Development in Greensboro",
    kicker: "Greensboro, North Carolina",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Greensboro Blockchain Development Company",
      description:
        "Remote blockchain development for Greensboro yarn mills, finishers and apparel brands: one shared record per fiber claim, lot to label. No local office.",
    },
    imageDir: "blockchain-development-company-greensboro",
    og: "og-blockchain-development-company-greensboro.webp",
    hero: {
      file: "blockchain-development-greensboro-overview.webp",
      alt: "Blockchain development for Greensboro-area yarn spinners, textile mills, finishers and apparel brands, delivered remotely by an engineering firm with no local office that is not a testing lab, certification body or customs broker: one shared, tamper-evident record per fiber claim linking the yarn lot's fiber content declaration and recycled content evidence, the supplier's guaranty, the fabric and cut lots built from it and the label and marketing wording; documents, test reports and prices stay in your systems",
    },
    images: [
      {
        heading: "Where Blockchain Fits in the Greensboro Economy",
        file: "greensboro-economy-blockchain-fit.webp",
        alt: "Greensboro economy and where a shared fiber claim record fits, from public data checked 10 December 2026: BLS counts 378.7 thousand nonfarm jobs in the Greensboro-High Point metro area in October 2026 (preliminary), 83.8 thousand of them in trade, transportation and utilities, the largest supersector; in 2025 Guilford County's textile mills had a location quotient of 7.23 and Rockingham County's fiber, yarn and thread mills a location quotient of 261; fits are yarn spinners, mills and finishers, and apparel brands; aviation, parcel and furniture records stay off this design; a supplier portal is better when suppliers will not sign",
      },
      {
        heading: "One Fiber Claim, One Record From Yarn Lot to Garment Label",
        file: "fiber-claim-record-yarn-lot-to-label-greensboro.webp",
        alt: "How one shared record follows a textile fiber claim in six steps: the yarn spinner records each lot's fiber content declaration and, for recycled fiber, fingerprints of the feedstock evidence; the supplier's Textile Act guaranty is linked to the lots it covers; the mill or finisher records which yarn lots went into each fabric lot, so a claim the inputs cannot support shows before shipping; the garment maker and brand tie the label text to the lots; the brand records the exact marketing claim; and the chain is exported when a retailer, certifier or regulator asks, with records kept at least three years; prices and reports stay off the ledger, and a ledger does not decide whether a fiber is recycled",
      },
      {
        heading: "Federal and North Carolina Rules That Shape the Design",
        file: "greensboro-textile-claim-blockchain-rules-2026.webp",
        alt: "Federal and North Carolina rules that shape a blockchain design for textile fiber claim records, checked 10 December 2026: the FTC's Textile Act rules, 16 CFR part 303, require fiber content, maker and country of origin records kept at least three years and allow supplier guaranties; the FTC Green Guides, 16 CFR part 260, cover business-to-business recycled content claims and ask for qualified partial claims; North Carolina's G.S. 75-1.1 makes unfair or deceptive practices unlawful, and good faith is not a defense; North Carolina's Money Transmitters Act covers virtual currency, which a fiber claim record does not use; not legal advice",
      },
    ],
  },
  {
    key: "blockchain-development-company-winston-salem",
    source:
      "blockchain-development-company-winston-salem-seo/11-page-content.md",
    h1: "Blockchain Development Company for Winston-Salem: Specimen Records",
    path: "/services/blockchain-development-company-winston-salem",
    navLabel: "Blockchain Development in Winston-Salem",
    kicker: "Winston-Salem, North Carolina",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Winston-Salem Blockchain Development Company",
      description:
        "Remote blockchain development for Winston-Salem hospitals, biobanks and labs: one shared record per research specimen, consent to use. No local office.",
    },
    imageDir: "blockchain-development-company-winston-salem",
    og: "og-blockchain-development-company-winston-salem.webp",
    hero: {
      file: "blockchain-development-winston-salem-overview.webp",
      alt: "Blockchain development for Winston-Salem-area hospitals, biorepositories, research labs and life sciences companies, delivered remotely by an engineering firm with no local office that is not a CRO, IRB, biorepository or validation firm: one shared, tamper-evident record per research specimen linking the consent form version and choices the participant signed, the collection, every aliquot and derivative, each hand-off, each use checked against consent and any withdrawal; names, medical records and results stay in your systems",
    },
    images: [
      {
        heading: "Where Blockchain Fits in the Winston-Salem Economy",
        file: "winston-salem-economy-blockchain-fit.webp",
        alt: "Winston-Salem economy and where a shared research specimen record fits, from public data checked 10 December 2026: BLS counts 284.8 thousand nonfarm jobs in the Winston-Salem metro area in October 2026 (preliminary), 66.7 thousand of them in education and health services, the largest supersector; in 2025 Forsyth County's private hospitals had 25,208 jobs and a location quotient of 3.70, while scientific research and development services sat below the national share at 0.41; fits are collecting hospitals and clinics, biorepositories and core labs, and receiving labs and companies; banking, tobacco and apparel records stay off this design; a LIMS is better when one institution holds every specimen",
      },
      {
        heading: "One Specimen, One Record From Signed Consent to Last Aliquot",
        file: "research-specimen-record-consent-to-aliquot-winston-salem.webp",
        alt: "How one shared record follows a research specimen in six steps: the collecting site records a coded participant ID, the signed form's fingerprint, the IRB-approved version and the choices it offered, including refusals of broad consent; the specimen is collected and recorded; the biorepository records receipt and every aliquot and derivative with a link to its parent; a release request is checked against the consent choices for each aliquot and a mismatch goes to a person; a withdrawal or re-consent lists every affected aliquot and its holder, who records the disposition; and the chain is exported for an IRB, sponsor, auditor or inspector, with IRB records kept at least three years after the research; names and results stay off the ledger, and the ledger does not decide whether a use is allowed",
      },
      {
        heading: "Federal and North Carolina Rules That Shape the Design",
        file: "winston-salem-specimen-record-blockchain-rules-2026.webp",
        alt: "Federal and North Carolina rules that shape a blockchain design for research specimen records, checked 10 December 2026: the Common Rule, 45 CFR part 46, asks consent forms to state future use, commercial and genome sequencing choices for identifiable biospecimens and bars an IRB from waiving consent after a refused broad consent; FDA's rules in 21 CFR parts 50, 56 and 312 require signed, IRB-approved consent and keep records for set periods; 21 CFR part 11 asks for time-stamped audit trails that do not obscure earlier entries, a design input only, with validation left to your quality team; North Carolina's G.S. 75-65 requires breach notice without unreasonable delay; not legal or regulatory advice",
      },
    ],
  },
  {
    key: "blockchain-development-company-columbia-sc",
    source: "blockchain-development-company-columbia-sc-seo/11-page-content.md",
    h1: "Blockchain Development Company for Columbia, SC: Insurance TPA Records",
    path: "/services/blockchain-development-company-columbia-sc",
    navLabel: "Blockchain Development in Columbia, SC",
    kicker: "Columbia, South Carolina",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Columbia, SC Blockchain Development Company",
      description:
        "Remote blockchain development for Columbia, SC insurers and third-party administrators: one shared record, premium in to claim paid. No local office.",
    },
    imageDir: "blockchain-development-company-columbia-sc",
    og: "og-blockchain-development-company-columbia-sc.webp",
    hero: {
      file: "blockchain-development-columbia-sc-overview.webp",
      alt: "Blockchain development for Columbia, South Carolina-area insurers, third-party administrators and self-funded plan sponsors, delivered remotely by an engineering firm with no local office that is not an insurer, administrator, producer or law firm: one shared, tamper-evident record per administration account linking the written agreement, each premium received, each fiduciary account deposit and withdrawal with its permitted purpose, each claim batch the insurer or plan authorized, and the payment and remittance that settled it; member, claim and bank data stay in your systems",
    },
    images: [
      {
        heading: "Where Blockchain Fits in the Columbia, SC Economy",
        file: "columbia-sc-economy-blockchain-fit.webp",
        alt: "Columbia, South Carolina economy and where a shared administrator record fits, from public data checked 10 December 2026: BLS counts 443.1 thousand nonfarm jobs in the Columbia metro area in October 2026 (preliminary), 34.3 thousand of them in financial activities; in 2025 Richland County's insurance carriers had 13,342 jobs and a location quotient of 7.56, while Lexington County's sat below the national share at 0.45; fits are life and health insurers using outside administrators, third-party administrators and employers with self-funded plans; state agency, manufacturing and retail records stay off this design; the insurer's own systems are better when it administers its own business",
      },
      {
        heading: "One Account, One Record From Premium Received to Claim Paid",
        file: "administrator-record-premium-to-claim-paid-columbia-sc.webp",
        alt: "How one shared record follows an administration account in six steps: the written agreement between the administrator and the insurer or plan sponsor is recorded as a fingerprint with its delegated functions; each premium received is recorded with its insurer or plan, period and total; each deposit to the fiduciary account is recorded with the bank reference and each insurer's share; each withdrawal carries one of the six purposes South Carolina law permits and a withdrawal without one is flagged; each claim batch is authorized by the insurer or funded by the plan sponsor before payment; and each payment trace number is matched to its remittance advice and batch, with agreements and books kept for the agreement's duration and five years after; member, claim and bank data stay off the ledger, and the ledger does not decide whether a payment was proper",
      },
      {
        heading: "South Carolina and Federal Rules That Shape the Design",
        file: "columbia-sc-administrator-record-blockchain-rules-2026.webp",
        alt: "South Carolina and federal rules that shape a blockchain design for third-party administrator records, checked 10 December 2026: South Carolina Code Title 38 Chapter 51 licenses administrators, requires premiums to be held in a fiduciary capacity with six permitted withdrawals, bars paying claims from the fiduciary account and requires claims to be paid as the insurer authorizes, with records kept for the agreement plus five years; the Insurance Data Security Act, Chapter 99, lists audit trails that can reconstruct material financial transactions and keeps cybersecurity event records five years, a design input only; S.C. Code 39-1-90 requires breach notice without unreasonable delay; HIPAA business associate rules and the 835 remittance standard apply to group health plan work; the Uniform Money Services Act does not reach a record that moves no money; not legal or regulatory advice",
      },
    ],
  },
  {
    key: "blockchain-development-company-savannah",
    source: "blockchain-development-company-savannah-seo/11-page-content.md",
    h1: "Blockchain Development Company for Savannah: Demurrage Records",
    path: "/services/blockchain-development-company-savannah",
    navLabel: "Blockchain Development in Savannah",
    kicker: "Savannah, Georgia",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Savannah Blockchain Development Company",
      description:
        "Remote blockchain development for Savannah importers and port users: one shared record per container, free time to demurrage invoice. No local office.",
    },
    imageDir: "blockchain-development-company-savannah",
    og: "og-blockchain-development-company-savannah.webp",
    hero: {
      file: "blockchain-development-savannah-overview.webp",
      alt: "Blockchain development for Savannah-area importers, exporters, distribution centers and truckers whose containers move through the Port of Savannah, delivered remotely by an engineering firm with no local office that is not an ocean carrier, terminal operator, forwarder, NVOCC, customs broker or law firm: one shared, tamper-evident record per container linking the free time and rate terms, the availability date and any holds, each gate move and refused empty return, the demurrage or detention invoice with each field federal rules require, and the dispute and outcome; contracts, rates and bank details stay in your systems",
    },
    images: [
      {
        heading: "Where Blockchain Fits in the Savannah Economy",
        file: "savannah-economy-blockchain-fit.webp",
        alt: "Savannah economy and where a shared container charge record fits, from public data checked 10 December 2026: BLS counts 219.2 thousand nonfarm jobs in the Savannah metro area in October 2026 (preliminary); transportation and material moving occupations were 13.1 percent of local employment in May 2025 against 8.8 percent nationally; in 2025 Chatham County's marine cargo handling had 2,386 jobs and a location quotient of 34.92; the Georgia Ports Authority reports 5.67 million TEUs in fiscal year 2026; fits are importers and exporters, distribution centers and truckers, with billing parties invited to join; aircraft, vehicle, tourism and film records stay off this design; a freight audit tool is better when charges are rare",
      },
      {
        heading: "One Container, One Record From Free Time to Invoice",
        file: "container-charge-record-free-time-to-invoice-savannah.webp",
        alt: "How one shared record follows a container in six steps: the free time and rate terms are recorded as a fingerprint of the tariff rule or contract section; the availability date or earliest return date is recorded with any customs or carrier hold and its source; each gate-out, refused empty return and gate-in is signed by the trucker; the demurrage or detention invoice is checked field by field against 46 CFR 541.6 and its date against the 30-day issuing clock; a mitigation, refund or waiver request is recorded inside the at-least-30-day window and the billing party's 30 days to respond are counted; and the outcome is recorded with its reference; contracts, rates and bank details stay off the ledger, and the ledger does not decide whether a charge is owed",
      },
      {
        heading: "Federal and Georgia Rules That Shape the Design",
        file: "savannah-container-charge-blockchain-rules-2026.webp",
        alt: "Federal and Georgia rules that shape a blockchain design for container demurrage and detention records, checked 10 December 2026: the Federal Maritime Commission's billing rule, 46 CFR part 541, in effect since 28 May 2024, lists the information every invoice must carry, says a missing item ends the obligation to pay, and sets 30-day clocks for issuing and disputing invoices; section 541.4 on who may be billed was set aside by the D.C. Circuit and removed on 29 December 2025; the interpretive rule at 46 CFR 545.5 and charge complaints under 46 U.S.C. 41310 look at availability, empty returns and inspections; Georgia's electronic transactions act, breach statute, lack of a privacy law and money transmission rules sit last because the record holds no personal data and moves no money; not legal advice",
      },
    ],
  },
  {
    key: "blockchain-development-company-brownsville",
    source: "blockchain-development-company-brownsville-seo/11-page-content.md",
    h1: "Blockchain Development Company for Brownsville: Ship Recycling Records",
    path: "/services/blockchain-development-company-brownsville",
    navLabel: "Blockchain Development in Brownsville",
    kicker: "Brownsville, Texas",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Brownsville Blockchain Development Company",
      description:
        "Remote blockchain development for Brownsville ship recyclers: one shared record per vessel, hazardous materials to scrap steel sale. No local office.",
    },
    imageDir: "blockchain-development-company-brownsville",
    og: "og-blockchain-development-company-brownsville.webp",
    hero: {
      file: "blockchain-development-brownsville-overview.webp",
      alt: "Blockchain development for Brownsville-area ship recycling yards and the vessel sellers, marine chemists, surveyors, waste haulers and scrap metal buyers who work with them, delivered remotely by an engineering firm with no local office that is not a ship recycler, marine chemist, surveyor, environmental consultant, waste hauler, scrap dealer or law firm: one shared, tamper-evident record per end-of-life vessel linking its hazardous materials inventory, each removal and waste manifest, each hot work certificate and each scrap steel lot sold; prices, contracts and worker records stay in your systems",
    },
    images: [
      {
        heading: "Where Blockchain Fits in the Brownsville Economy",
        file: "brownsville-economy-blockchain-fit.webp",
        alt: "Brownsville economy and where a shared ship recycling record fits, from public data checked 10 December 2026: BLS counts 159.7 thousand nonfarm jobs in the Brownsville-Harlingen metro area in October 2026 (preliminary); in 2025 Cameron County's ship and boat building had 749 jobs and a location quotient of 5.09, and recyclable material merchant wholesalers, which include scrap metal dealers, had 519 jobs and a location quotient of 5.21; the Texas Comptroller reports 22.7 billion dollars of trade through the Port of Brownsville in 2024; fits are recycling yards, vessel sellers, marine chemists and surveyors, waste haulers and scrap buyers; health care, space and defense records stay off this design; a yard system is better when vessels are few",
      },
      {
        heading: "One Vessel, One Record From Arrival to Last Scrap Load",
        file: "ship-recycling-record-hazardous-materials-to-scrap-brownsville.webp",
        alt: "How one shared record follows an end-of-life vessel in six steps: the vessel's identity, flag, sale reference and any hazardous materials inventory and recycling plan are recorded as fingerprints; survey findings are recorded by location and type and signed by the surveyor's organization; each removal of asbestos, PCBs, fuel or oil is recorded with its weight and manifest reference, signed by the hauler and the disposal facility; each space certified Safe for Hot Work is recorded with the certificate's fingerprint before cutting; steel lots are recorded by grade and scale ticket; and each lot sold is signed by the buyer before the vessel record closes; prices and worker records stay off the ledger, and the ledger does not decide whether a space is safe",
      },
      {
        heading: "Federal, International and Texas Rules That Shape the Design",
        file: "brownsville-ship-recycling-blockchain-rules-2026.webp",
        alt: "Federal, international and Texas rules that shape a blockchain design for ship recycling records, checked 10 December 2026: OSHA's shipyard standards in 29 CFR part 1915 cover shipbreaking and require Safe for Hot Work certificates kept at least three months, and asbestos exposure records with employee names kept at least 30 years; EPA's PCB rules bar export of PCBs for disposal without an exemption and require manifests with removal dates and weights; the Hong Kong Convention has been in force since 26 June 2025 but the United States is not listed as a Party, and EU-flagged ships use the European List, which has one US facility; Texas metal recycling, privacy and money transmission rows sit last because the record holds no personal data and moves no money; not legal advice",
      },
    ],
  },
  {
    key: "blockchain-development-company-huntington-beach",
    source:
      "blockchain-development-company-huntington-beach-seo/11-page-content.md",
    h1: "Blockchain Development Company for Huntington Beach: Oil Well Records",
    path: "/services/blockchain-development-company-huntington-beach",
    navLabel: "Blockchain Development in Huntington Beach",
    kicker: "Huntington Beach, California",
    breadcrumb: [
      {
        name: "Home",
        path: "/",
      },
      {
        name: "Services",
        path: "/services",
      },
    ],
    meta: {
      title: "Blockchain Development in Huntington Beach",
      description:
        "Remote blockchain development for Huntington Beach: one shared record per old oil well, from plugging to leak tests and construction. No local office.",
    },
    imageDir: "blockchain-development-company-huntington-beach",
    og: "og-blockchain-development-company-huntington-beach.webp",
    hero: {
      file: "blockchain-development-huntington-beach-overview.webp",
      alt: "Blockchain development for the well operators, plugging contractors, environmental consultants, methane testing firms, developers and property owners who deal with Huntington Beach's old oil wells, delivered remotely by an engineering firm with no local office that is not a well operator, plugging contractor, petroleum engineer, environmental consultant, testing firm, title company or law firm and does no aerospace or defense work: one shared, tamper-evident record per well linking its abandonment history, any site review and re-abandonment, each leak test, the construction that followed and each change of owner; owner details, prices and reports stay in your systems",
    },
    images: [
      {
        heading: "Where Blockchain Fits in the Huntington Beach Economy",
        file: "huntington-beach-economy-blockchain-fit.webp",
        alt: "Huntington Beach economy and where a shared well site record fits, from public data checked 11 December 2026: BLS counts 1,708.7 thousand nonfarm jobs in the Anaheim-Santa Ana-Irvine metropolitan division, which is Orange County, in October 2026 (preliminary); in 2025 the county's private mining sector had a location quotient of 0.05, while environmental consulting services had a location quotient of 2.32 and remediation services 1.64; fits are well operators, plugging contractors, environmental consultants and testing firms, and developers and owners; aerospace, medical device and health care records stay off this design; a well file is better when one company holds everything",
      },
      {
        heading: "One Well, One Record From Plugging to Building Permit",
        file: "oil-well-plugging-to-building-record-huntington-beach.webp",
        alt: "How one shared record follows an old oil well in six steps: the well's identifier, location, operator of record and abandonment date are recorded with fingerprints of the state's file copies; any request for the state's opinion before construction and the opinion received are recorded with dates; a re-abandonment is recorded with the contractor's work report and the operator's filing reference; each leak test or methane survey is recorded with its date and the testing firm's signature; permit references, the site plan and as-built drawings are recorded by the developer; and each sale is recorded as a handover so the buyer receives the whole record; owner details and prices stay off the ledger, and the ledger does not decide who is responsible",
      },
      {
        heading: "California and City Rules That Shape the Design",
        file: "huntington-beach-oil-well-blockchain-rules-2026.webp",
        alt: "California and City rules that shape a blockchain design for old oil well records, checked 11 December 2026: Public Resources Code section 3208 sets when a well is properly abandoned; section 3208.1 lets the state order re-abandonment and shifts responsibility from the plugging operator to owners or developers in three cases, including construction from 1 January 1988 without the state's opinion; section 3215 requires well records filed within 60 days of abandonment; 14 CCR 1723 sets general plugging requirements; CalGEM's construction site well review and the City's oil code tie building permits to well review; privacy and digital asset licensing rows sit last because the record holds no personal data and moves no money; not legal advice",
      },
    ],
  },
  {
    key: "listicle-best-blockchain-platforms-enterprise",
    source: "best-blockchain-platforms-enterprise-seo/11-page-content.md",
    h1: "Best Enterprise Blockchain Platforms in 2026, Compared",
    path: "/listicles/best-blockchain-platforms-enterprise",
    navLabel: "Best Enterprise Blockchain Platforms",
    kicker: "Listicle",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Listicles", path: "/listicles" },
    ],
    meta: {
      title: "Best Enterprise Blockchain Platforms 2026",
      description:
        "Fabric, Besu, Corda, Canton and Ethereum L2s compared on privacy, consensus, languages, governance and operations, with sources and a fit guide.",
    },
    dates: { published: "2026-11-28", modified: "2026-12-11" },
    schema: "article",
    imageDir: "listicles/best-blockchain-platforms-enterprise",
    og: "og-best-blockchain-platforms-enterprise.webp",
    hero: {
      file: "best-enterprise-blockchain-platforms-hero.webp",
      alt: "Best enterprise blockchain platforms in 2026, compared: Hyperledger Fabric, a permissioned framework; Besu, an Ethereum client for private networks; R3 Corda, a permissioned platform; the Canton Network, a privacy-focused network; and Ethereum layer 2s, public networks; compared on privacy, consensus, languages, governance and operations, checked 11 December 2026",
    },
    images: [
      {
        heading: "The Shortlist at a Glance",
        file: "enterprise-blockchain-platforms-shortlist-2026.webp",
        alt: "Enterprise blockchain platform shortlist for 2026: Hyperledger Fabric is best for consortiums that partition data by channel; Besu for private networks that want Ethereum tooling; R3 Corda for bilateral financial agreements; the Canton Network for institutional tokenization with sub-transaction privacy; Ethereum layer 2s for assets that must reach public wallets and liquidity; with when to look elsewhere for each",
      },
      {
        heading: "Enterprise Blockchain Platforms Comparison Matrix",
        file: "enterprise-blockchain-privacy-models-compared.webp",
        alt: "How enterprise blockchain platforms keep data private, checked 11 December 2026: Hyperledger Fabric uses channels and private data collections; Besu uses network-level permissioning and every member sees the network's transactions since Tessera was removed; R3 Corda sends each transaction only to its parties; Canton gives sub-transaction privacy so each party sees only its part; Ethereum layer 2s are public by default with access rules in contracts such as ERC-3643",
      },
      {
        heading: "Which Platform for Which Industry",
        file: "enterprise-blockchain-platform-by-industry.webp",
        alt: "Which enterprise blockchain platform for which industry: banking and financial services start with Canton or Corda; supply chain and logistics with Hyperledger Fabric; healthcare with Fabric and no patient data on-chain; insurance with Corda; digital asset tokenization with Canton, Besu or an Ethereum layer 2 depending on custody; identity and document verification with Fabric or Besu, storing only hashes and revocation status",
      },
    ],
  },
  {
    key: "listicle-best-crypto-payment-gateways",
    source: "best-crypto-payment-gateways-seo/11-page-content.md",
    h1: "Best Crypto Payment Gateways for US Businesses",
    path: "/listicles/best-crypto-payment-gateways",
    navLabel: "Best Crypto Payment Gateways",
    kicker: "Listicle",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Listicles", path: "/listicles" },
    ],
    meta: {
      title: "Best Crypto Payment Gateway for US Business",
      description:
        "Compare crypto payment gateways for US businesses, including fees, supported cryptocurrencies, fiat settlement, custody, integrations and custom options.",
    },
    dates: { published: "2025-06-23", modified: "2026-12-11" },
    schema: "article",
    imageDir: "listicles/best-crypto-payment-gateways",
    og: "og-best-crypto-payment-gateways.webp",
    hero: {
      file: "best-crypto-payment-gateways-hero.webp",
      alt: "Best crypto payment gateways for US businesses, checked 11 December 2026: hosted processors that settle in dollars (BitPay, Coinbase Business, Stripe stablecoin payments, PayPal Pay with Crypto), a bitcoin and Lightning processor (OpenNode), self-hosted software that keeps bitcoin (BTCPay Server), and a custom gateway for high volume or B2B stablecoin flows",
    },
    images: [
      {
        heading: "Five Kinds of Crypto Payment Setup",
        file: "crypto-payment-setup-models.webp",
        alt: "Five kinds of crypto payment setup: a hosted custodial processor holds funds until it pays you; a non-custodial hosted processor forwards payments to your wallet; a crypto payment method inside a card or wallet processor (Stripe, PayPal) settles you in fiat; self-hosted software sends funds to your own wallet and leaves the server and keys to you; a custom gateway is built to your design and you carry its security and operations",
      },
    ],
  },
  {
    key: "resource-top-blockchain-conferences",
    source: "top-blockchain-conferences-seo/11-page-content.md",
    h1: "Top Blockchain Conferences to Attend in 2027",
    path: "/resources/top-blockchain-conferences",
    navLabel: "Top Blockchain Conferences 2027",
    kicker: "Resource",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
    ],
    meta: {
      title: "Top Blockchain Conferences in 2027",
      description:
        "Top blockchain conferences in 2027 with dates and cities checked on organizer sites: Consensus, ETHDenver, EthCC, TOKEN2049, Devcon, DAS and more.",
    },
    dates: { published: "2025-06-23", modified: "2026-12-11" },
    schema: "article",
    imageDir: "resources/top-blockchain-conferences",
    og: "og-top-blockchain-conferences.webp",
    hero: {
      file: "top-blockchain-conferences-2027-hero.webp",
      alt: "Top blockchain conferences to attend in 2027: Consensus Hong Kong and Miami, ETHDenver, Digital Asset Summit New York, EthCC Cannes, TOKEN2049 Dubai and Singapore, Signal Week Paris, Solana Breakpoint San Francisco and Devcon Lisbon, with dates checked on organizer sites on 11 December 2026",
    },
    images: [
      {
        heading: "Blockchain Conferences 2027 Calendar",
        file: "blockchain-conferences-2027-timeline.webp",
        alt: "Blockchain conferences 2027 timeline by month, dates as published by organizers and checked 11 December 2026: January CfC St. Moritz; February Consensus Hong Kong and Digital Assets Week Dubai; March Digital Assets Week Asia, ETHDenver and Digital Asset Summit New York; April EthCC Cannes and TOKEN2049 Dubai; May Consensus Miami; June Point Zero Forum Zurich; July Signal Week Paris and Bitcoin 2027 Nashville; September Solana Breakpoint San Francisco, Sibos Singapore and European Blockchain Convention Barcelona; October TOKEN2049 Singapore and Devcon Lisbon",
      },
      {
        heading: "How to Choose the Right Blockchain Conference in 2027",
        file: "choose-blockchain-conference-by-goal-2027.webp",
        alt: "How to choose a blockchain conference in 2027 by goal: hiring or evaluating developers, ETHDenver, EthCC, Devcon and Breakpoint; finding enterprise partners, Signal Week, European Blockchain Convention and Consensus; meeting banks and asset managers, Digital Asset Summit, Digital Assets Week, Sibos and Point Zero Forum; raising capital, TOKEN2049, Consensus and Breakpoint; regulation, Point Zero Forum, Consensus and Signal Week; regional markets, TOKEN2049 Dubai, Korea Blockchain Week, EBC and Money20/20",
      },
      {
        heading: "Blockchain Conferences by Region",
        file: "blockchain-conferences-2027-by-region.webp",
        alt: "Blockchain conferences in 2027 by region: North America with ETHDenver, Digital Asset Summit New York, Consensus Miami, Bitcoin 2027 Nashville, Breakpoint San Francisco and Money20/20 USA; Europe with CfC St. Moritz, EthCC Cannes, Money20/20 Europe, Point Zero Forum Zurich, Signal Week Paris, European Blockchain Convention Barcelona and Devcon Lisbon; Asia-Pacific with Consensus Hong Kong, Digital Assets Week Asia, Money20/20 Asia, Sibos and TOKEN2049 Singapore; Middle East with Digital Assets Week Dubai, TOKEN2049 Dubai and Money20/20 Middle East",
      },
    ],
  },
  {
    key: "comparison-hardhat-vs-foundry",
    source: "hardhat-vs-foundry-seo/11-page-content.md",
    h1: "Hardhat vs Foundry: Which Solidity Framework Should You Choose?",
    path: "/comparison/hardhat-vs-foundry",
    navLabel: "Hardhat vs Foundry",
    kicker: "Comparison",
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Comparisons", path: "/comparison" },
    ],
    meta: {
      title: "Hardhat vs Foundry: 2026 Solidity Comparison",
      description:
        "Compare Hardhat 3 and Foundry for Solidity testing, fuzzing, deployment, debugging and team workflows, and find the right framework for your project.",
    },
    dates: { published: "2025-06-23", modified: "2026-12-18" },
    schema: "article",
    imageDir: "comparison/hardhat-vs-foundry",
    og: "og-hardhat-vs-foundry.webp",
    hero: {
      file: "hardhat-vs-foundry-hero.webp",
      alt: "Hardhat vs Foundry for Solidity development in 2026: Hardhat 3 runs Solidity and TypeScript tests with plugins and Hardhat Ignition deployments; Foundry runs Solidity tests and scripts with forge, cast, anvil and chisel; both include fuzzing, invariant testing, coverage, gas reports and forking; checked 11 December 2026 against Hardhat 3.25.0 and Foundry 1.10.1",
    },
    images: [
      {
        heading: "Hardhat vs Foundry Comparison Table",
        file: "hardhat-vs-foundry-feature-map.webp",
        alt: "Hardhat 3 and Foundry feature map: both have built-in Solidity tests, fuzz testing, invariant testing, mainnet forking, execution traces, gas reports, code coverage and contract verification; only Hardhat 3 has TypeScript tests, a plugin system and Hardhat Ignition declarative deployments; only Foundry has Solidity deployment scripts, the cast command-line tool, the anvil local node and the chisel Solidity REPL",
      },
      {
        heading: "Fuzz Testing and Invariant Testing",
        file: "solidity-fuzz-vs-invariant-testing.webp",
        alt: "Fuzz testing compared with invariant testing for Solidity: a fuzz test calls one function many times with generated inputs and checks the result; an invariant test calls contracts in random sequences through a handler and checks rules such as vault solvency, token supply consistency and access control after every call; both shrink failures to a smaller counterexample and neither proves a contract is secure",
      },
      {
        heading: "Deployment and Scripting",
        file: "foundry-script-vs-hardhat-ignition.webp",
        alt: "Foundry deployment scripts compared with Hardhat Ignition: a forge script is imperative Solidity between vm.startBroadcast and vm.stopBroadcast, simulated then broadcast, saved in the broadcast folder and resumable with --resume; an Ignition module is declarative TypeScript where Ignition plans the order from contract dependencies, journals each step in ignition/deployments and resumes after failures",
      },
      {
        heading: "Hardhat vs Foundry: Which Should You Choose?",
        file: "hardhat-vs-foundry-decision-guide.webp",
        alt: "Hardhat vs Foundry decision guide: choose Foundry for Solidity-first teams, security-focused protocols and DAO contracts; choose Hardhat 3 for TypeScript-heavy teams, NFT marketplaces, enterprise integrations and products with heavy front-end and backend integration; either works for standard tokens; use both when the project needs Foundry's Solidity testing and Hardhat's TypeScript tests and Ignition deployments",
      },
    ],
  },
];
