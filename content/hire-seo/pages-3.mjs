// Hire pages, group 3: enterprise, Hyperledger, Polkadot, Solana and security tokens.

const CTA_SECONDARY = "Browse All Hiring Guides";

export default [
  {
    slug: "hire-hyperledger-developer",
    roleName: "Hyperledger Developer",
    title: "Hire Hyperledger Developers — Fabric, Besu or FireFly?",
    excerpt:
      "\"Hyperledger\" now means several LF Decentralized Trust projects that need different developers. How to tell whether you need Fabric, Besu or FireFly skills, and what each role builds.",
    readTime: "6 min read",
    hero: {
      badge: "HIRE",
      title: "Hire Hyperledger Developers — Fabric, Besu or FireFly?",
      description:
        "Hyperledger projects now sit under LF Decentralized Trust, and they are not interchangeable. Fabric is a permissioned ledger with Go, Java or JavaScript chaincode; Besu is an Ethereum client for private EVM networks; FireFly is a middleware layer for building on top of chains. Each needs a different developer.",
    },
    credibility: [
      "Fabric vs Besu",
      "LF Decentralized Trust",
      "Private EVM networks",
      "Stack-first hiring",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Decide the stack before you hire. Hyperledger Fabric needs chaincode developers (Go, Java or JavaScript) and network engineers who manage certificate authorities, channels and orderers. Hyperledger Besu needs Ethereum skills: Solidity contracts, QBFT consensus and network permissioning. Hyperledger FireFly needs integration developers who connect business systems to a chain. A developer strong in one is not automatically productive in the others.",
      },
      {
        type: "heading",
        text: "Which Hyperledger Stack Fits Your Project?",
      },
      {
        type: "table",
        headers: ["Project", "Developer skills", "Typical use"],
        rows: [
          ["Hyperledger Fabric", "Go, Java or JavaScript chaincode; Fabric CA, MSPs, channels; Fabric Gateway client API", "Consortium ledgers with private data between named organisations"],
          ["Hyperledger Besu", "Solidity, EVM tooling, QBFT or IBFT 2.0 consensus, node permissioning", "Private or consortium EVM networks, and public Ethereum nodes"],
          ["Hyperledger FireFly", "API and event integration, TypeScript or Go, connectors to chains and storage", "A supernode layer for building apps across chains and business systems"],
          ["Hiero (Hedera's codebase)", "Java and the Hedera services model", "Work on the Hedera network stack"],
        ],
      },
      {
        type: "heading",
        text: "What a Besu Developer Should Know",
      },
      {
        type: "paragraph",
        text: "Besu runs standard Ethereum smart contracts, so contract skills transfer directly from public EVM work. The enterprise-specific skills are consensus and permissioning: QBFT is the recommended proof-of-authority protocol, and Clique is no longer supported. Privacy has changed too: Besu's Tessera-based private transactions are deprecated, and its documentation now points to Paladin for private transactions on EVM networks. Check that candidates are working from current docs.",
      },
      {
        type: "heading",
        text: "What a Fabric Developer Should Know",
      },
      {
        type: "paragraph",
        text: "Fabric work splits into chaincode, network operations and client integration, and each is usually a separate person on production projects. Our Hyperledger Fabric developer guide covers those roles, current Fabric versions and a screening exercise in detail.",
      },
      {
        type: "heading",
        text: "Skills That Transfer, and Ones That Do Not",
      },
      {
        type: "list",
        items: [
          "Transfer well: Go or Java backend skills, Kubernetes operations, PKI and certificate management, enterprise integration",
          "Transfer partly: Solidity skills into Besu (yes) but not into Fabric chaincode",
          "Do not transfer: public-chain token economics, which rarely apply to permissioned networks",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Hyperledger the same as Hyperledger Fabric?",
        answer:
          "No. Fabric is one project. Hyperledger has become a family of projects under LF Decentralized Trust, including Besu, FireFly, Indy and Cacti. In job ads, \"Hyperledger developer\" usually means Fabric, so confirm which project the role is for.",
      },
      {
        question: "Should we choose Fabric or Besu for a consortium network?",
        answer:
          "Choose Fabric when organisations need private data shared only with named parties and fine-grained endorsement rules. Choose Besu when you want EVM compatibility, Solidity tooling and a path to public Ethereum. The developer pool and audit tooling differ, so the choice also affects hiring.",
      },
      {
        question: "Are older Hyperledger projects still maintained?",
        answer:
          "Some are not. Projects such as Sawtooth and Burrow no longer appear on LF Decentralized Trust's current project list. Check a project's status on the foundation's site before building on it or hiring for it.",
      },
    ],
    services: [
      { label: "Enterprise blockchain solutions", href: "/services/enterprise-blockchain-solutions", note: "Permissioned networks on Fabric or Besu." },
      { label: "Hyperledger Fabric network setup", href: "/services/hyperledger-fabric-network-setup", note: "CAs, channels, orderers and peers in production." },
      { label: "Enterprise blockchain governance", href: "/services/enterprise-blockchain-governance", note: "Consortium membership and change rules." },
      { label: "Blockchain consulting", href: "/services/blockchain-consulting", note: "Choosing the stack before hiring for it." },
    ],
    links: [
      { label: "Hyperledger development", href: "/technologies/hyperledger-development", note: "Technology" },
      { label: "Hyperledger vs Corda", href: "/comparison/hyperledger-vs-corda", note: "Comparison" },
      { label: "Ethereum vs Hyperledger", href: "/comparison/ethereum-vs-hyperledger", note: "Comparison" },
    ],
    relatedSlugs: [
      "hire-hyperledger-fabric-developer",
      "hire-enterprise-blockchain-developer",
      "hire-solidity-developer",
    ],
    cta: {
      title: "Not Sure Which Hyperledger Stack You Need?",
      description: "We can compare Fabric and Besu for your consortium and plan the team.",
      primaryText: "Discuss Your Project",
      secondaryText: CTA_SECONDARY,
    },
  },
  {
    slug: "hire-hyperledger-fabric-developer",
    roleName: "Hyperledger Fabric Developer",
    title: "Hire Hyperledger Fabric Developers — Chaincode, Network and Gateway Roles",
    excerpt:
      "The three Fabric roles (chaincode, network operations, client integration), the Fabric 2.5 and 3.x versions to test on, and a screening exercise that shows production experience.",
    readTime: "7 min read",
    hero: {
      badge: "HIRE",
      title: "Hire Hyperledger Fabric Developers — Chaincode, Network and Gateway Roles",
      description:
        "Production Fabric networks need three kinds of engineer: chaincode developers, network engineers who run the certificate authorities, orderers and peers, and integration developers who connect applications through the Fabric Gateway. Here is what each does and how to screen for it.",
    },
    credibility: [
      "Go, Java and Node.js chaincode",
      "Fabric 2.5 LTS and 3.x",
      "Fabric Gateway API",
      "Private data and endorsement",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Hire Fabric developers for three roles. Chaincode developers write deterministic business logic in Go, Java or JavaScript. Network engineers run certificate authorities, MSPs, channels, orderers and peers, usually on Kubernetes. Integration developers connect applications through the Fabric Gateway API. Test candidates on the release you will run: v2.5 is the long-term-support line, and v3.x adds SmartBFT ordering.",
      },
      {
        type: "heading",
        text: "The Three Fabric Roles",
      },
      {
        type: "heading",
        text: "Chaincode developer:",
        level: 3,
      },
      {
        type: "list",
        items: [
          "Fabric contract API in Go, Java or JavaScript/TypeScript",
          "Deterministic code: no random numbers, clocks or external calls inside chaincode",
          "World-state design, CouchDB rich queries and history queries",
          "Private data collections and attribute-based access control from client certificates",
        ],
      },
      {
        type: "heading",
        text: "Network engineer:",
        level: 3,
      },
      {
        type: "list",
        items: [
          "Fabric CA, MSP configuration and certificate renewal before expiry",
          "Channel creation with the channel participation API (the old system channel is deprecated)",
          "Raft ordering, or SmartBFT on Fabric v3 when organisations do not trust a single orderer operator",
          "Peers and orderers on Kubernetes, with backups, monitoring and upgrade runbooks",
        ],
      },
      {
        type: "heading",
        text: "Integration developer:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "New applications should use the Fabric Gateway client API. The legacy Node.js SDK was deprecated as of Fabric 2.5 and its repository is archived, so a candidate whose experience is only with the old SDK will need to update. Integration work also covers listening to chaincode events, retry handling and mapping Fabric identities to your users.",
      },
      {
        type: "heading",
        text: "Versions to Test On",
      },
      {
        type: "paragraph",
        text: "Fabric v2.5 remains the long-term-support release, with v2.5.16 and v3.1.5 the latest patches as of June 2026. Fabric v3 introduced SmartBFT ordering and Ed25519 keys, and dropped deprecated features such as the system channel, Solo and Kafka ordering and the legacy chaincode lifecycle. Confirm which line your network runs, and ask candidates which upgrade problems they have handled.",
      },
      {
        type: "heading",
        text: "A Screening Exercise",
      },
      {
        type: "list",
        items: [
          "Write a small asset-transfer chaincode with an owner check from the client certificate",
          "Keep the asset's price in a private data collection shared by two of three organisations",
          "Propose an endorsement policy and explain what happens if one organisation goes offline",
          "Describe how the client application would submit the transaction through the Gateway",
        ],
      },
      {
        type: "paragraph",
        text: "Review the answer together. How a candidate explains the endorsement and private data trade-offs is the clearest sign of production experience.",
      },
    ],
    faqs: [
      {
        question: "Is Hyperledger Fabric chaincode written in Go or Node.js?",
        answer:
          "Fabric supports chaincode in Go, Java and Node.js (JavaScript or TypeScript). Go is common in production, but the best choice is the language your team will maintain. All three use the same contract model and must stay deterministic.",
      },
      {
        question: "Should we hire a Fabric network engineer separately from chaincode developers?",
        answer:
          "For production, yes. Certificate management, channel configuration and node operations are a different skill from writing chaincode, and certificate expiry alone has taken networks offline. Small pilots can combine the roles if someone owns operations.",
      },
      {
        question: "Which Fabric version should a new project use?",
        answer:
          "Start from the current long-term-support release unless you need a v3 feature such as SmartBFT ordering. Check the Fabric release notes before deciding, and make sure your hosting and tooling support the version you choose.",
      },
    ],
    services: [
      { label: "Hyperledger Fabric network setup", href: "/services/hyperledger-fabric-network-setup", note: "Production networks with CA, ordering and peers." },
      { label: "Enterprise blockchain solutions", href: "/services/enterprise-blockchain-solutions", note: "Chaincode and integration for consortium use cases." },
      { label: "Blockchain disaster recovery planning", href: "/services/blockchain-disaster-recovery-planning", note: "Backups and restore drills for Fabric nodes." },
      { label: "Enterprise blockchain for banking", href: "/services/enterprise-blockchain-banking", note: "Fabric networks for financial institutions." },
    ],
    links: [
      { label: "How to set up Hyperledger Fabric", href: "/howto/how-to-set-up-hyperledger-fabric", note: "How-to" },
      { label: "Hyperledger Fabric vs Ethereum", href: "/comparison/hyperledger-fabric-vs-ethereum", note: "Comparison" },
      { label: "Running Fabric on AWS after Managed Blockchain", href: "/partners/partners-aws-blockchain", note: "Partner" },
    ],
    relatedSlugs: [
      "hire-hyperledger-developer",
      "hire-enterprise-blockchain-developer",
      "hire-smart-contract-developer",
    ],
    cta: {
      title: "Building on Hyperledger Fabric?",
      description: "We can staff chaincode, network and integration work for your Fabric network.",
      primaryText: "Discuss Your Project",
      secondaryText: CTA_SECONDARY,
    },
  },
  {
    slug: "hire-enterprise-blockchain-developer",
    roleName: "Enterprise Blockchain Developer",
    title: "Hire Enterprise Blockchain Developers — Platform, Integration and Governance",
    excerpt:
      "Enterprise blockchain developers choose between permissioned platforms and private EVM networks, integrate with ERP and identity systems, and design for privacy and consortium governance.",
    readTime: "6 min read",
    hero: {
      badge: "HIRE",
      title: "Hire Enterprise Blockchain Developers — Platform, Integration and Governance",
      description:
        "Enterprise blockchain projects succeed or fail on things outside the ledger: which platform fits the consortium, how the chain connects to ERP and identity systems, what data stays off-chain, and who can change the rules. The developer you hire should be strong on all of them.",
    },
    credibility: [
      "Platform selection",
      "ERP and identity integration",
      "Privacy by design",
      "Consortium governance",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "An enterprise blockchain developer should help choose the platform (Hyperledger Fabric, Hyperledger Besu, Corda or a public chain with privacy), integrate it with ERP, identity and key-management systems, keep personal and confidential data off-chain, and build the governance that lets several organisations change the network safely. Platform-specific skills come after that choice.",
      },
      {
        type: "heading",
        text: "Choosing the Platform",
      },
      {
        type: "table",
        headers: ["Platform", "Fits when", "Developer skills"],
        rows: [
          ["Hyperledger Fabric", "Named organisations need private data and custom endorsement rules", "Go, Java or JavaScript chaincode; Fabric operations"],
          ["Hyperledger Besu", "You want EVM tooling, Solidity and a route to public Ethereum", "Solidity, QBFT consensus, permissioning"],
          ["Corda", "Regulated financial workflows with point-to-point data sharing", "Kotlin or Java CorDapps"],
          ["Public chain or L2", "Assets or proofs must be publicly verifiable", "Solidity, privacy patterns, key custody"],
        ],
      },
      {
        type: "heading",
        text: "Integration Work",
      },
      {
        type: "list",
        items: [
          "ERP and line-of-business systems: event-driven connectors so ledger events update orders, invoices or shipments",
          "Identity: mapping corporate identities to ledger certificates or accounts, and revoking them when people leave",
          "Keys: storing signing keys in HSMs or cloud key management, not on application servers",
          "Reporting: feeding ledger data into existing analytics and audit tools",
        ],
      },
      {
        type: "heading",
        text: "Privacy and Data Protection",
      },
      {
        type: "paragraph",
        text: "Ledgers are hard to delete from, while data protection laws give people rights over their personal data. Enterprise developers keep personal data off-chain, store only hashes or references on the ledger, and use private data collections or private transactions for confidential business terms. Getting this wrong is expensive to fix after go-live.",
      },
      {
        type: "heading",
        text: "Governance and Operations",
      },
      {
        type: "paragraph",
        text: "A consortium network needs agreed rules for adding members, upgrading code, rotating certificates and handling disputes. The developer should build those rules into the network configuration and write runbooks for them, so the network can operate after the project team leaves.",
      },
      {
        type: "heading",
        text: "From Pilot to Production",
      },
      {
        type: "paragraph",
        text: "Many enterprise pilots never reach production because they were built without real integrations, governance or operations. Look for developers who can describe a network they kept running, not only one they demonstrated.",
      },
    ],
    faqs: [
      {
        question: "Can a senior Solidity developer work on enterprise blockchain?",
        answer:
          "On Besu or a public chain, yes: the contract skills transfer directly. On Fabric or Corda, the language and data model differ, so expect a learning period and pair them with someone who has run that platform in production.",
      },
      {
        question: "Does an enterprise project need a permissioned blockchain?",
        answer:
          "Not always. If the goal is public verifiability, a public chain or L2 with data kept off-chain may fit better. Permissioned networks suit cases where only known organisations should run nodes and see data.",
      },
      {
        question: "What should we ask about a candidate's enterprise experience?",
        answer:
          "Ask which systems they integrated the ledger with, how identities and keys were managed, how many organisations ran nodes, and how upgrades were agreed. Production answers include operational detail; pilot-only experience usually does not.",
      },
    ],
    services: [
      { label: "Enterprise blockchain solutions", href: "/services/enterprise-blockchain-solutions", note: "Platform selection through production." },
      { label: "Enterprise blockchain governance", href: "/services/enterprise-blockchain-governance", note: "Consortium rules built into the network." },
      { label: "Enterprise blockchain for banking", href: "/services/enterprise-blockchain-banking", note: "Ledgers for financial institutions." },
      { label: "Blockchain consulting for banks", href: "/services/blockchain-consulting-banks", note: "Assessing fit before a build." },
    ],
    links: [
      { label: "Enterprise blockchain vendor evaluation", href: "/resources/enterprise-blockchain-vendor-evaluation", note: "Guide" },
      { label: "Public vs private blockchain for enterprise", href: "/comparison/public-vs-private-blockchain-enterprise", note: "Comparison" },
      { label: "Enterprise blockchain proof of concept", href: "/blogs/enterprise-blockchain-proof-of-concept", note: "Article" },
    ],
    relatedSlugs: [
      "hire-hyperledger-fabric-developer",
      "hire-hyperledger-developer",
      "hire-security-token-developer",
    ],
    cta: {
      title: "Planning an Enterprise Blockchain Project?",
      description: "We can help choose the platform and build the integrations and governance around it.",
      primaryText: "Discuss Your Project",
      secondaryText: CTA_SECONDARY,
    },
  },
  {
    slug: "hire-polkadot-developer",
    roleName: "Polkadot Developer",
    title: "Hire Polkadot Developers — Polkadot SDK Runtimes, Hub Contracts and XCM",
    excerpt:
      "Polkadot work splits into runtime engineering with the Polkadot SDK, Solidity contracts on Polkadot Hub, and XCM messaging. Which role you need, and what changed with coretime and ink!.",
    readTime: "6 min read",
    hero: {
      badge: "HIRE",
      title: "Hire Polkadot Developers — Polkadot SDK Runtimes, Hub Contracts and XCM",
      description:
        "Polkadot development has changed a lot. Slot auctions gave way to Agile Coretime, smart contracts now run on Polkadot Hub with Solidity, and ink! is no longer actively developed. The right hire depends on whether you are building a chain or building on one.",
    },
    credibility: [
      "Polkadot SDK and FRAME",
      "Polkadot Hub contracts",
      "XCM v5",
      "Agile Coretime",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Hire a runtime engineer (Rust, the Polkadot SDK and its FRAME pallets) if you are building your own chain, a smart contract developer (Solidity on Polkadot Hub) if you are deploying applications, and an XCM specialist if assets or messages must move between chains. Do not hire for ink! on a new project: its development has been deprioritised, and Polkadot Hub contracts use Solidity with standard Ethereum tools.",
      },
      {
        type: "heading",
        text: "Build a Chain or Build on One?",
      },
      {
        type: "paragraph",
        text: "A custom chain gives control over fees, governance and runtime logic, but means owning a runtime, its upgrades and its operations. Since slot auctions ended in 2024, chains buy blockspace through Agile Coretime instead of locking tokens for a lease. If your application can run as contracts, Polkadot Hub is far less work and the hiring pool is much larger.",
      },
      {
        type: "heading",
        text: "Runtime Engineer",
      },
      {
        type: "list",
        items: [
          "Rust and the Polkadot SDK, which brings together Substrate (including FRAME), Polkadot and Cumulus",
          "Writing and benchmarking pallets, with weights that reflect real execution cost",
          "Forkless runtime upgrades and storage migrations that run safely on a live chain",
          "Tracking the SDK's stable releases, which ship roughly every three months with a year of support each",
        ],
      },
      {
        type: "heading",
        text: "Smart Contract Developer on Polkadot Hub",
      },
      {
        type: "paragraph",
        text: "Polkadot Hub runs contracts on two back ends: REVM for standard EVM compatibility and PVM, a RISC-V based virtual machine. Solidity works on both, and tools such as MetaMask, Hardhat, Foundry and Remix work too. An experienced Solidity developer is productive here quickly, but should test gas and storage behaviour on the back end you deploy to.",
      },
      {
        type: "heading",
        text: "XCM Specialist",
      },
      {
        type: "paragraph",
        text: "XCM is Polkadot's cross-consensus message format, now at version 5. An XCM specialist configures how a chain accepts and sends assets and instructions, sets up fee payment for remote execution, and tests what happens when a message fails part-way. This is narrow, high-risk work, so look for someone who has shipped XCM integrations and can explain failure handling.",
      },
    ],
    faqs: [
      {
        question: "Should we still use ink! for Polkadot smart contracts?",
        answer:
          "Not for new projects. ink! development has been deprioritised and the v6 line did not reach production. Polkadot Hub supports Solidity with standard Ethereum tools, which is the more maintainable choice today.",
      },
      {
        question: "Is a Polkadot SDK runtime developer the same as a Solana Rust developer?",
        answer:
          "Both use Rust, but the frameworks and security models are different. Runtime work involves pallets, weights and on-chain upgrades; Solana work involves programs, accounts and compute budgets. Hire for the framework, not just the language.",
      },
      {
        question: "Do we need our own chain on Polkadot?",
        answer:
          "Only if you need control that contracts cannot give, such as custom fee logic, specialised runtime functions or your own governance. Otherwise contracts on Polkadot Hub cost less to build and run.",
      },
    ],
    services: [
      { label: "Blockchain engineering", href: "/services/blockchain-engineering", note: "Runtime and node work for custom chains." },
      { label: "Smart contract development", href: "/services/smart-contract-development", note: "Solidity contracts on Polkadot Hub and other EVM targets." },
      { label: "Cosmos SDK appchain development", href: "/services/cosmos-sdk-appchain-development", note: "The main alternative when comparing appchain frameworks." },
      { label: "Blockchain technology stack", href: "/services/blockchain-technology-stack", note: "Choosing between building a chain and building on one." },
    ],
    links: [
      { label: "Polkadot development", href: "/technologies/polkadot-development", note: "Technology" },
      { label: "Cosmos blockchain development", href: "/technologies/cosmos-blockchain-development", note: "Technology" },
      { label: "Solidity vs Rust for smart contracts", href: "/comparison/solidity-vs-rust-smart-contracts", note: "Comparison" },
    ],
    relatedSlugs: [
      "hire-solana-developer",
      "hire-smart-contract-developer",
      "hire-solidity-developer",
    ],
    cta: {
      title: "Building on Polkadot?",
      description: "We can help decide between a runtime and Hub contracts, and staff the work.",
      primaryText: "Discuss Your Project",
      secondaryText: CTA_SECONDARY,
    },
  },
  {
    slug: "hire-solana-developer",
    roleName: "Solana Developer",
    title: "Hire Solana Developers — Rust, Anchor 1.x and the Account Model",
    excerpt:
      "What a Solana developer needs: Rust and Anchor 1.x, account validation, PDAs and CPIs, compute budgets and priority fees, Token-2022 extensions, testing and verified builds.",
    readTime: "7 min read",
    hero: {
      badge: "HIRE",
      title: "Hire Solana Developers — Rust, Anchor 1.x and the Account Model",
      description:
        "Solana programs hold no state of their own; they read and write accounts passed into each instruction. Most Solana bugs come from not validating those accounts. A strong Solana developer thinks in accounts, compute units and fees, not just in Rust.",
    },
    credibility: [
      "Anchor 1.x",
      "Account validation",
      "Compute and priority fees",
      "Token-2022 extensions",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "A Solana developer should know Rust and Anchor (1.0 was released in April 2026), validate every account an instruction receives, use program-derived addresses (PDAs) and cross-program invocations safely, budget compute units and priority fees, and choose between the original Token Program and Token-2022 extensions. Ask for program IDs and check whether the deployed code matches its source with a verified build.",
      },
      {
        type: "heading",
        text: "The Account Model",
      },
      {
        type: "paragraph",
        text: "On Solana, programs are stateless. Each instruction lists the accounts it reads or writes, and the program must check that each one is the account it expects: the right owner, the right seeds, signer where required. Developers coming from Ethereum often miss a check, and a missing owner or signer check is a classic Solana vulnerability. Anchor's account constraints automate many checks, but only if they are written correctly.",
      },
      {
        type: "heading",
        text: "Skills to Test",
      },
      {
        type: "list",
        items: [
          "Anchor 1.x account constraints (`has_one`, `seeds`, `constraint`) and what each one actually verifies",
          "PDAs: deriving addresses, storing bumps, and signing for CPIs with seeds",
          "Cross-program invocations, and the risk of calling an arbitrary program passed in by the user",
          "Compute budget: the default per-instruction and per-transaction limits, and how priority fees are charged on the requested limit",
          "Token-2022 extensions such as transfer hooks and confidential transfers, and their compatibility with wallets and DEXs",
        ],
      },
      {
        type: "heading",
        text: "Tooling and Testing",
      },
      {
        type: "paragraph",
        text: "Anchor 1.0 needs the Solana 3.x toolchain, changed how on-chain IDLs are stored, and runs tests on Surfpool by default. Experienced developers also write fast unit tests against an in-process runtime, test against mainnet state where integrations matter, and know when a framework such as Pinocchio is worth using for compute-heavy programs.",
      },
      {
        type: "heading",
        text: "Verifying Shipped Work",
      },
      {
        type: "list",
        items: [
          "Ask for program IDs and check the upgrade authority: who can change the program today?",
          "Check whether the program has a verified build that matches public source",
          "Ask what an audit found in their program and how they fixed it",
        ],
      },
    ],
    faqs: [
      {
        question: "Can an Ethereum developer build on Solana?",
        answer:
          "Yes, with time. Rust and Solana's account model are the big changes. Pair them with an experienced Solana developer for the first program, and make account validation a review checklist item for every instruction.",
      },
      {
        question: "Should our Solana program be upgradeable?",
        answer:
          "Most programs start upgradeable so bugs can be fixed. Put the upgrade authority behind a multisig, publish who holds it, and consider making the program immutable once it is stable.",
      },
      {
        question: "Do Solana programs need an audit?",
        answer:
          "Yes, if they hold or move user funds. Choose auditors with published Solana reviews, since the vulnerability classes differ from EVM audits.",
      },
    ],
    services: [
      { label: "Smart contract development", href: "/services/smart-contract-development", note: "Solana programs in Rust and Anchor." },
      { label: "DeFi development", href: "/services/defi-development-company", note: "Solana DeFi products and integrations." },
      { label: "NFT development", href: "/services/nft-development-company", note: "Solana collections and Token-2022 assets." },
      { label: "Crypto wallet development", href: "/services/crypto-wallet-development", note: "Wallet flows for Solana users." },
    ],
    links: [
      { label: "Solana development", href: "/technologies/solana-development", note: "Technology" },
      { label: "Ethereum vs Solana", href: "/comparison/ethereum-vs-solana", note: "Comparison" },
      { label: "Solidity vs Rust for smart contracts", href: "/comparison/solidity-vs-rust-smart-contracts", note: "Comparison" },
    ],
    relatedSlugs: [
      "hire-smart-contract-developer",
      "hire-polkadot-developer",
      "hire-defi-developer",
    ],
    cta: {
      title: "Building on Solana?",
      description: "We can design and test your Solana programs and the clients that call them.",
      primaryText: "Discuss Your Project",
      secondaryText: CTA_SECONDARY,
    },
  },
  {
    slug: "hire-security-token-developer",
    roleName: "Security Token Developer",
    title: "Hire Security Token Developers — ERC-3643, Transfer Rules and Investor Records",
    excerpt:
      "Security token developers enforce who may hold a token: ERC-3643 identity checks, transfer restrictions, forced transfers and recovery, distributions, and records a transfer agent can rely on.",
    readTime: "6 min read",
    hero: {
      badge: "HIRE",
      title: "Hire Security Token Developers — ERC-3643, Transfer Rules and Investor Records",
      description:
        "A security token is a regulated instrument whose rules are enforced in code: who may hold it, when it may move, and how errors are corrected. The developer works from counsel's requirements and builds records that transfer agents and regulators can rely on.",
    },
    credibility: [
      "ERC-3643 (T-REX)",
      "Identity-gated transfers",
      "Recovery and forced transfers",
      "Distribution engines",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "A security token developer should know ERC-3643 (a Final Ethereum standard, also called T-REX), which checks every holder against an on-chain identity registry and a compliance module before a transfer. They also build the issuer controls regulators expect, such as freezing, forced transfers and recovery of lost wallets, plus distributions and an investor record that matches the transfer agent's books. ERC-1400 never became a final standard.",
      },
      {
        type: "heading",
        text: "What Makes Security Tokens Different",
      },
      {
        type: "list",
        items: [
          "Every transfer checks that the receiver is eligible, using identity claims from KYC providers",
          "Rules such as holding periods, investor caps and jurisdiction limits are enforced by compliance modules",
          "The issuer or its agent can freeze, force-transfer and recover tokens, because courts and regulators may require it",
          "The on-chain record must reconcile with the official shareholder or investor register",
        ],
      },
      {
        type: "heading",
        text: "ERC-3643 in Practice",
      },
      {
        type: "paragraph",
        text: "ERC-3643 splits the system into the token, an identity registry that links wallets to identities (often via ONCHAINID), trusted claim issuers and a modular compliance contract. A developer should be able to add a new rule as a compliance module without redeploying the token, and explain how a lost-wallet recovery keeps the investor's position and history intact. The ERC3643 Association, a Luxembourg non-profit, maintains resources around the standard.",
      },
      {
        type: "heading",
        text: "Distributions and Corporate Actions",
      },
      {
        type: "paragraph",
        text: "Dividends, interest and redemptions must reach the holders on record at a given time. Developers use snapshots or claim-based distribution contracts rather than looping over every holder, and reconcile payouts against the register.",
      },
      {
        type: "heading",
        text: "Working With Counsel and Transfer Agents",
      },
      {
        type: "paragraph",
        text: "The offering structure, investor eligibility and resale rules come from securities counsel, not the developer. Record-keeping obligations sit with the transfer agent. In September 2026 the SEC proposed modernising its transfer agent rules, including for distributed ledgers and tokenized securities. A good developer designs records so they can adapt as those rules settle.",
      },
    ],
    faqs: [
      {
        question: "Should we use ERC-3643 or a simpler allowlist token?",
        answer:
          "An allowlist ERC-20 works for a single offering with simple rules. ERC-3643 suits issuers who need several rule sets, reusable investor identities and recovery features, and it has wider tooling and industry support.",
      },
      {
        question: "Can security tokens trade on regular crypto exchanges?",
        answer:
          "Generally not. Security tokens can only move to eligible holders and usually trade on regulated venues for digital securities. Your counsel decides which venues are allowed, and the token's compliance rules must match.",
      },
      {
        question: "Who can force-transfer or freeze a security token?",
        answer:
          "Only roles defined in the contract, usually the issuer or its transfer agent, ideally acting through a multisig with every action logged on-chain. Counsel should define when those powers may be used.",
      },
    ],
    services: [
      { label: "Asset tokenization platform", href: "/services/asset-tokenization-platform", note: "Issuance and investor management for tokenized assets." },
      { label: "Real estate tokenization", href: "/services/real-estate-tokenization-platform", note: "Property tokens with transfer restrictions." },
      { label: "Private credit tokenization", href: "/services/private-credit-tokenization", note: "Interest distributions and investor records." },
      { label: "Multi-tranche tokenization architecture", href: "/services/asset-tokenization-multi-tranche-architecture", note: "Several share classes with different rules." },
    ],
    links: [
      { label: "Legal structure for asset tokenization", href: "/process/asset-tokenization-legal-structure", note: "Process" },
      { label: "Regulation D vs Regulation A+ vs Crowdfunding", href: "/comparison/regulation-d-vs-regulation-a-plus-vs-cf", note: "Comparison" },
      { label: "Blockchain legal counsel", href: "/partners/partners-blockchain-legal-counsel", note: "Partner" },
    ],
    relatedSlugs: [
      "hire-enterprise-blockchain-developer",
      "hire-solidity-developer",
      "hire-smart-contract-auditor",
    ],
    cta: {
      title: "Issuing a Security Token?",
      description: "We can build the token, compliance rules and investor records to match counsel's structure.",
      primaryText: "Discuss Your Project",
      secondaryText: CTA_SECONDARY,
    },
  },
];
