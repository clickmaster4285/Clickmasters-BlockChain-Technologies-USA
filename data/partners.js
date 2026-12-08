const partnersData = [
  {
    id: 1,
    slug: "partners-trail-of-bits",
    title: "Trail of Bits Partnership — Smart Contract Security Audits",
    excerpt:
      "Our Trail of Bits partnership: what the security firm offers, when an independent audit fits, and how we coordinate audit readiness and fixes.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "5 min read",
    image: "/assets/trail-of-bits-partner.webp",
    hero: {
      badge: "PARTNER",
      title: "Trail of Bits Partnership — Smart Contract Security Audits",
      description:
        "Trail of Bits is a security research and audit firm whose team built open-source Solidity tools such as Slither and Echidna. We partner with Trail of Bits for independent smart contract audits. This page covers why we work with them, when an independent audit fits your launch, and how the partnership works.",
    },
    credibility: [
      "Slither creators",
      "Echidna fuzzer",
      "Published research",
      "Independent review",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Trail of Bits is an independent security firm and our smart contract audit partner. It audits smart contracts and publishes open-source analysis tools, including Slither (Solidity static analysis) and Echidna (property-based fuzzing). For clients who need an external audit, we coordinate the Trail of Bits engagement: scope, audit readiness, questions from the auditors, and fixes after the findings.",
      },
      {
        type: "heading",
        text: "Why We Partner with Trail of Bits",
      },
      {
        type: "heading",
        text: "Open-source tooling:",
      },
      {
        type: "paragraph",
        text: "Trail of Bits built Slither, a static analyzer for Solidity, and Echidna, a property-based fuzzer for EVM contracts. Both are open source, so your team can run them in CI before any audit starts.",
      },
      {
        type: "heading",
        text: "Published research:",
      },
      {
        type: "paragraph",
        text: "Trail of Bits publishes audit reports (with client consent), research posts and testing guides. Reading a few of their public reports is a practical way to see what a thorough audit report contains before you choose a firm.",
      },
      {
        type: "heading",
        text: "When an Independent Audit Firm Fits",
      },
      {
        type: "list",
        items: [
          "Contracts that will hold user funds or control token supply",
          "Upgradeable systems where an admin key can change logic",
          "Novel mechanisms (custom AMM curves, liquidation logic, bridges) with little prior art",
          "Projects whose investors, exchanges or regulated counterparties ask for a third-party audit report",
        ],
      },
      {
        type: "heading",
        text: "When We'd Recommend Another Audit Firm",
      },
      {
        type: "paragraph",
        text: "If Trail of Bits' schedule does not fit your launch date, or another team has more experience with your contract type, we will say so. Other established firms include OpenZeppelin, Spearbit, ConsenSys Diligence and Cyfrin, and competitive audit platforms such as Code4rena and Cantina add many reviewers on a fixed timeline. We compare lead time, experience with your contract type, and whether a fix review is included.",
      },
      {
        type: "heading",
        text: "How the Partnership Works",
      },
      {
        type: "paragraph",
        text: "For clients who need a security audit, we coordinate the Trail of Bits engagement. We define the scope and prepare the audit request, freeze the commit to be audited, write the architecture notes, list known risks and invariants, make sure tests and coverage reports run cleanly, act as the link between your team and the auditors during the review, and fix findings for Trail of Bits' follow-up review.",
      },
      {
        type: "paragraph",
        text: "Timing and cost depend on lines of code, complexity and the audit schedule. Established audit firms are often booked weeks ahead, so we request a quote before the code is final. Our standard is an independent audit before mainnet launch.",
      },
    ],
    faqs: [],
    cta: {
      title: "Ready to Secure Your Smart Contracts?",
      description:
        "Let's coordinate your Trail of Bits audit engagement.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Audit Services",
    },
  },
  {
    id: 2,
    slug: "partners-certora",
    title: "Certora Partnership — Formal Verification for Smart Contracts",
    excerpt:
      "Our Certora partnership: how the Certora Prover checks contract properties against all inputs, when formal verification is worth it, and how specs are written.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "6 min read",
    image: "/assets/certora-partner.webp",
    hero: {
      badge: "PARTNER",
      title: "Certora Partnership — Formal Verification for Smart Contracts",
      description:
        "Certora is our formal verification partner. The Certora Prover checks whether a smart contract satisfies rules written in its specification language (CVL), and Certora open-sourced the Prover in February 2025. This page covers when formal verification is worth the effort, how it compares to a manual audit, and how the partnership works.",
    },
    credibility: [
      "Formal verification",
      "Open-source prover",
      "CVL specifications",
      "Invariant checking",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "A manual audit finds the issues reviewers know to look for. Formal verification checks stated properties against every possible input and execution path, for example: 'total supply never exceeds max supply' or 'the sum of all balances equals total supply.' It is only as good as the properties you write, so it complements an audit rather than replacing it.",
      },
      {
        type: "heading",
        text: "Formal Verification vs Manual Audit",
      },
      {
        type: "table",
        headers: ["Factor", "Manual Audit", "Formal Verification (e.g., Certora)"],
        rows: [
          [
            "Approach",
            "Expert code review plus tools",
            "Machine-checked proofs of written properties",
          ],
          [
            "Coverage",
            "What reviewers and tests exercise",
            "All inputs and paths, for the properties specified",
          ],
          [
            "Time",
            "Set by code size and reviewer schedule",
            "Usually longer: properties must be specified first",
          ],
          [
            "Main limitation",
            "Can miss issues nobody thought of",
            "Cannot catch a bug no property describes",
          ],
          [
            "Best for",
            "Any contract that holds value",
            "High-value lending, stablecoin and bridge logic",
          ],
        ],
      },
      {
        type: "heading",
        text: "When to Use Certora",
      },
      {
        type: "heading",
        text: "Strong case:",
      },
      {
        type: "paragraph",
        text: "Protocols expected to hold large balances. Bridges and vaults that pool user funds. Lending protocols with complex collateral and liquidation math.",
      },
      {
        type: "heading",
        text: "Consider:",
      },
      {
        type: "paragraph",
        text: "DeFi mechanisms without prior art to compare against. Upgradeable contracts where key properties must hold across every implementation version.",
      },
      {
        type: "heading",
        text: "Usually not needed:",
      },
      {
        type: "paragraph",
        text: "Standard token contracts built on audited libraries. MVP-stage protocols. Projects where the verification effort exceeds the value at risk.",
      },
      {
        type: "heading",
        text: "Complements and Other Tools",
      },
      {
        type: "paragraph",
        text: "Formal verification works alongside other testing, not instead of it. Property-based fuzzers such as Echidna and Foundry invariant tests are cheaper first steps that often surface the properties worth proving formally. Where the Certora Prover is not the right fit, for example a team that wants to reuse its Foundry tests, we would look at Halmos, Kontrol from Runtime Verification or the Solidity compiler's built-in SMTChecker.",
      },
      {
        type: "heading",
        text: "How the Partnership Works",
      },
      {
        type: "paragraph",
        text: "Formal verification starts with a specification: the list of properties the contract must always satisfy. Writing it takes input from the developers who designed the system. Through our Certora partnership, we scope which properties are worth proving and coordinate the verification work. The Prover is run against those rules, and failures lead either to code fixes or to corrected specifications. The specifications and results stay in your repository, so your team can keep re-running them as the code changes.",
      },
    ],
    faqs: [],
    cta: {
      title: "Considering Formal Verification?",
      description:
        "We can help you decide which properties to prove and coordinate verification with Certora.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Security Services",
    },
  },
  {
    id: 3,
    slug: "partners-blockchain-legal-counsel",
    title:
      "Cooley LLP Partnership — Blockchain Legal Counsel",
    excerpt:
      "Our Cooley LLP partnership: when a blockchain project needs legal counsel (tokens, exchanges, DAOs) and why legal structure should drive the technical design.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "6 min read",
    image: "/assets/legal-partner.webp",
    hero: {
      badge: "PARTNER",
      title:
        "Cooley LLP Partnership — Blockchain Legal Counsel",
      description:
        "Token issuance, exchange operation and DAO formation all raise legal questions that must be answered before the contracts are written. We partner with Cooley LLP so legal and technical scoping happen together. We are engineers, not lawyers: legal advice comes from counsel, and we make sure the technical design matches the legal structure.",
    },
    credibility: [
      "Token issuance",
      "Exchange licensing",
      "DAO formation",
      "Regulatory compliance",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Define the legal scope and the technical scope in parallel, not one after the other. The legal structure determines the technical design: for example, a Reg D 506(c) offering leads to transfer-restricted token contracts and a KYC allowlist. Building the technology before the legal structure is settled usually means rebuilding it.",
      },
      {
        type: "heading",
        text: "When You Need Blockchain Legal Counsel",
      },
      {
        type: "heading",
        text: "Token issuance (any type):",
      },
      {
        type: "paragraph",
        text: "Before issuing any token (utility, governance or security), counsel should answer: Is this a security? Which exemption or registration path applies? What disclosures are required? Who can receive the tokens, and from which jurisdictions?",
      },
      {
        type: "heading",
        text: "Exchange operation:",
      },
      {
        type: "paragraph",
        text: "FinCEN MSB registration, state money transmitter licenses and New York's BitLicense all need licensed counsel. Operating a money transmitting business without required registration or licenses can be a federal crime under 18 U.S.C. § 1960.",
      },
      {
        type: "heading",
        text: "DeFi protocol governance:",
      },
      {
        type: "paragraph",
        text: "DAO legal wrappers, governance token distribution, smart contract liability and CFTC commodity questions.",
      },
      {
        type: "heading",
        text: "How the Partnership Works",
      },
      {
        type: "paragraph",
        text: "We define the legal scope and the technical scope in parallel. Where a client needs blockchain counsel, we bring in Cooley LLP; legal advice is given under the client's own engagement with the firm. Once counsel sets the structure, we translate it into technical requirements, such as transfer restrictions, allowlists, vesting schedules, admin roles and pause controls, and we document how the contracts enforce each requirement so counsel can review it.",
      },
      {
        type: "heading",
        text: "If You Already Have Counsel",
      },
      {
        type: "paragraph",
        text: "If your company already works with a law firm that has a digital asset or fintech practice, we work with that firm instead. What matters is that counsel:",
      },
      {
        type: "list",
        items: [
          "Has a dedicated digital asset or fintech practice, not a general corporate team learning on your project",
          "Has handled similar matters (token offerings, MSB registrations, DAO structures)",
          "Covers every jurisdiction where you will have users or entities",
          "Is clear about how the work is priced: fixed fee for defined deliverables or hourly",
        ],
      },
      {
        type: "heading",
        text: "What Drives Legal Cost",
      },
      {
        type: "list",
        items: [
          "Number of jurisdictions and regulators involved",
          "Whether a token is treated as a security and which exemption is used",
          "Licensing work (state-by-state money transmitter applications take the longest)",
          "Governance and entity documents for DAOs or foundations",
        ],
      },
    ],
    faqs: [],
    cta: {
      title: "Ready to Navigate Blockchain Legal Questions?",
      description:
        "Let's align your legal and technical strategy.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Consulting Services",
    },
  },
  {
    id: 4,
    slug: "partners-aws-blockchain",
    title: "AWS Blockchain Partnership — Fabric, CloudHSM and KMS",
    excerpt:
      "Our AWS partnership for blockchain: Managed Blockchain's end of support, self-managed Hyperledger Fabric on EC2 or EKS, and CloudHSM or KMS for keys.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "6 min read",
    image: "/assets/aws-partner.webp",
    hero: {
      badge: "PARTNER",
      title: "AWS Blockchain Partnership — Fabric, CloudHSM and KMS",
      description:
        "AWS is our cloud infrastructure partner for enterprise blockchain deployments. AWS has announced end of support for Amazon Managed Blockchain (AMB), so new Hyperledger Fabric networks on AWS are now self-managed on EC2 or EKS, with CloudHSM or AWS KMS protecting signing keys. The AWS account stays in your name.",
    },
    credibility: [
      "Self-managed Fabric",
      "CloudHSM key storage",
      "KMS secp256k1 keys",
      "EC2 and EKS hosting",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Amazon Managed Blockchain stopped accepting new customers on October 29, 2026, and existing customers lose access after September 29, 2027 (per AWS's end-of-support notice). For Hyperledger Fabric on AWS, the practical path is now a self-managed network on Amazon EC2 or Amazon EKS, with AWS CloudHSM or AWS KMS protecting the keys.",
      },
      {
        type: "heading",
        text: "Amazon Managed Blockchain: End of Support",
      },
      {
        type: "paragraph",
        text: "AWS's notice covers AMB Access (Hyperledger Fabric, Ethereum, Bitcoin, Polygon) and AMB Query. AWS lists three migration paths for Fabric users: another managed Fabric network, self-managed Fabric on EC2 or EKS, or an AWS database if a distributed ledger is no longer needed. Fabric migrations rebuild identities and replay ledger state, so all member organizations need to plan the cutover together.",
      },
      {
        type: "heading",
        text: "Self-Managed Hyperledger Fabric on AWS",
      },
      {
        type: "heading",
        text: "What you run:",
      },
      {
        type: "list",
        items: [
          "Certificate authorities and membership service providers",
          "Peer nodes and the ordering service (Raft)",
          "Channel configuration and chaincode lifecycle",
          "Monitoring, backups and TLS certificate rotation",
          "Fabric version upgrades on your own schedule",
        ],
      },
      {
        type: "heading",
        text: "Trade-offs vs a managed service:",
      },
      {
        type: "list",
        items: [
          "Full control of CAs, identities and upgrade timing",
          "More operational work: you own uptime, patching and backups",
          "Infrastructure as code (Terraform or CloudFormation) keeps the network reproducible",
          "Ethereum and other public-chain nodes can use AWS Blockchain Node Runners templates or a third-party RPC provider",
        ],
      },
      {
        type: "heading",
        text: "Key Management: CloudHSM or KMS",
      },
      {
        type: "paragraph",
        text: "AWS CloudHSM gives you dedicated hardware security modules. The current hsm2m.medium type is validated to FIPS 140-3 Level 3, according to AWS's CloudHSM compliance documentation. AWS KMS is a managed alternative that supports secp256k1 (ECC_SECG_P256K1) keys, so it can sign Ethereum transactions without the key ever leaving the service.",
      },
      {
        type: "heading",
        text: "Use cases:",
      },
      {
        type: "list",
        items: [
          "Fabric CA, peer and orderer private keys",
          "Application wallet keys for automated transactions",
          "Admin keys for smart contract upgrades, combined with multisig approval",
        ],
      },
      {
        type: "paragraph",
        text: "Both services are billed by AWS to your account; check current regional pricing on the AWS pricing pages. For production, AWS recommends at least two HSMs in different Availability Zones per CloudHSM cluster.",
      },
      {
        type: "heading",
        text: "How the Partnership Works",
      },
      {
        type: "paragraph",
        text: "As an AWS partner, we build in your AWS account, not ours. You own the account, the IAM roles and the keys; we deliver the infrastructure code, runbooks and monitoring so your team or another vendor can operate the network after handover.",
      },
    ],
    faqs: [],
    cta: {
      title: "Running Blockchain Workloads on AWS?",
      description:
        "We can plan an AMB migration or a self-managed Fabric network in your AWS account.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Enterprise Services",
    },
  },
  {
    id: 5,
    slug: "blockchain-partner-alchemy",
    title: "Alchemy Partnership — Our Primary RPC Infrastructure",
    excerpt:
      "Alchemy is our primary RPC partner. What it provides beyond basic RPC, how we set it up with a fallback, and when Infura or QuickNode fit better.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "6 min read",
    image: "/assets/alchemy-partner.webp",
    hero: {
      badge: "PARTNER",
      title: "Alchemy Partnership — Our Primary RPC Infrastructure",
      description:
        "Alchemy is our technology partner and our primary blockchain RPC provider for production Web3 applications, chosen for its developer tools and APIs that go beyond basic RPC. This page covers why we chose Alchemy, what it provides, and how we wire it with a fallback so one outage does not take your app down.",
    },
    credibility: [
      "Enhanced APIs",
      "Webhook support",
      "Multi-chain RPC",
      "Fallback-ready setup",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Alchemy provides hosted RPC endpoints for Ethereum and many other networks, plus indexed APIs (token balances, transfer history, NFTs, transaction simulation) and webhooks. It is our primary RPC provider by default for the production apps we build. We still configure a second provider as a fallback, and we use a different primary where a client's chains, rate limits or pricing call for it.",
      },
      {
        type: "heading",
        text: "Why We Partner with Alchemy",
      },
      {
        type: "heading",
        text: "Beyond basic RPC:",
      },
      {
        type: "paragraph",
        text: "Alchemy offers enhanced methods that would otherwise need your own indexer: `alchemy_getAssetTransfers` (token transfer history for an address), `alchemy_getTokenBalances` (ERC-20 balances in one call), an NFT API for ownership and metadata, transaction simulation, and webhooks for address activity.",
      },
      {
        type: "heading",
        text: "When We'd Recommend Something Else",
      },
      {
        type: "list",
        items: [
          "Infura: long-running Ethereum RPC provider from Consensys, with MetaMask integration",
          "QuickNode: wide chain coverage and add-on marketplace",
          "Self-hosted nodes: full control and no per-request pricing, but you run the hardware and upgrades",
          "What decides it: chain support, rate limits, archive data access, pricing at your volume and status-page history",
        ],
      },
      {
        type: "paragraph",
        text: "Provider-specific APIs save build time but tie that part of your app to one vendor. We keep standard JSON-RPC calls provider-neutral and isolate enhanced API calls behind a small adapter, so switching providers later is a contained change.",
      },
      {
        type: "heading",
        text: "Our Standard Alchemy Integration",
      },
      {
        type: "paragraph",
        text: "The Alchemy account and API keys are in your company's name; we store the keys in your secrets manager, not in code. Alchemy has deprecated its standalone JavaScript SDK and points developers to viem, so we connect through viem with a fallback transport:",
      },
      {
        type: "code",
        text: "import { createPublicClient, fallback, http } from 'viem';\nimport { mainnet } from 'viem/chains';\n\n// Primary and secondary RPC URLs come from environment config,\n// e.g. Alchemy as primary and Infura or QuickNode as fallback.\nexport const client = createPublicClient({\n  chain: mainnet,\n  transport: fallback([\n    http(process.env.RPC_URL_PRIMARY, { retryCount: 3 }),\n    http(process.env.RPC_URL_SECONDARY, { retryCount: 3 }),\n  ]),\n});\n\nconst blockNumber = await client.getBlockNumber();",
      },
    ],
    faqs: [
      {
        question: "Can we switch RPC providers later?",
        answer:
          "Yes. Standard JSON-RPC calls work with any provider, so switching is mostly a configuration change. Provider-specific APIs (enhanced transfer queries, webhooks) need an adapter or a replacement service, which is why we keep them isolated in the code.",
      },
    ],
    cta: {
      title: "Ready to Build on Alchemy?",
      description:
        "Let's build your production Web3 application on Alchemy infrastructure.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Web3 Services",
    },
  },
  {
    id: 6,
    slug: "blockchain-partner-magic-privy",
    title:
      "Magic and Privy Partnerships — Embedded Web3 Wallets",
    excerpt:
      "Our Magic and Privy partnerships: how each creates wallets from email or social login, how their key security differs, and how we help you choose.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "7 min read",
    image: "/assets/magic-privy-partner.webp",
    hero: {
      badge: "PARTNER",
      title:
        "Magic and Privy Partnerships — Embedded Web3 Wallets",
      description:
        "Wallet setup is a common drop-off point for users new to crypto. Our wallet partners Magic and Privy create a wallet from an email or social login, with no seed phrase or browser extension. We integrate both and advise which fits your use case.",
    },
    credibility: [
      "Social login wallets",
      "No seed phrases",
      "Key export options",
      "Multi-chain support",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Magic and Privy both create a non-custodial wallet when a user signs in with email or a social account. Magic protects keys with its TEE Key Management System (TKMS), which combines trusted execution environments, key sharding and AWS KMS. Privy splits each key with Shamir's secret sharing and reconstructs it only inside a trusted execution environment (AWS Nitro Enclaves) to sign. Both let users export their private key.",
      },
      {
        type: "heading",
        text: "Magic",
      },
      {
        type: "paragraph",
        text: "Passwordless authentication that creates a wallet tied to the user's email address or social account. Users can reveal and export their EVM private key through the SDK's `revealEVMPrivateKey()` method.",
      },
      {
        type: "heading",
        text: "Best for:",
      },
      {
        type: "list",
        items: [
          "Consumer applications whose users are not crypto-native",
          "Applications where a branded sign-in matters more than wallet choice",
          "Products that pair embedded wallets with sponsored (gasless) transactions",
        ],
      },
      {
        type: "heading",
        text: "Privy",
      },
      {
        type: "paragraph",
        text: "Privy offers embedded wallets created at login and connection of external wallets (such as MetaMask or WalletConnect wallets) in the same SDK. Users can start with social login and link an external wallet later. Users can export an embedded wallet key through Privy's export modal.",
      },
      {
        type: "heading",
        text: "Best for:",
      },
      {
        type: "list",
        items: [
          "Apps serving both crypto-native users with existing wallets and mainstream users",
          "Apps that want users to move to full self-custody over time",
          "Multi-chain apps that want one authentication layer across EVM and Solana",
        ],
      },
      {
        type: "heading",
        text: "Magic vs Privy: How to Choose",
      },
      {
        type: "table",
        headers: ["Question", "Why it matters"],
        rows: [
          [
            "Do users need to connect existing wallets?",
            "Privy combines embedded and external wallets in one flow; confirm current external wallet support with Magic",
          ],
          [
            "Which chains do you need?",
            "Check each provider's current chain list against your roadmap",
          ],
          [
            "Who controls key recovery?",
            "Review each provider's security architecture and recovery flow",
          ],
          [
            "What happens if you change providers?",
            "Key export lets users move funds; plan a migration path before launch",
          ],
          [
            "What does it cost at your user volume?",
            "Both price by monthly active wallets or users; compare current published pricing",
          ],
        ],
      },
      {
        type: "heading",
        text: "When We'd Recommend Something Else",
      },
      {
        type: "paragraph",
        text: "If neither fits your chain or custody model, other embedded wallet options include Dynamic, Web3Auth, Turnkey and Coinbase's embedded wallets. Smart accounts (ERC-4337) can sit on top of any of these to add gas sponsorship, batched transactions and session keys.",
      },
      {
        type: "heading",
        text: "How the Partnership Works",
      },
      {
        type: "paragraph",
        text: "We integrate Magic or Privy into your sign-in flow, connect it to your contracts and any gas sponsorship setup, and document how users export keys and recover accounts. The app account and credentials are held in your company's name.",
      },
    ],
    faqs: [
      {
        question: "Can users export their key from Magic or Privy to MetaMask?",
        answer:
          "Yes, both support it. Magic exposes `revealEVMPrivateKey()` in its SDK, and Privy provides an export flow for embedded wallets. In both cases the key is shown only to the user. For smart wallets, the exported key is the signer key, not a separate key for the smart account.",
      },
    ],
    cta: {
      title: "Ready to Simplify Web3 Onboarding?",
      description:
        "Let's integrate social login wallets for your Web3 application.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Web3 Services",
    },
  },
  {
    id: 7,
    slug: "blockchain-partner-fireblocks",
    title: "Fireblocks Partnership — MPC Custody for Exchanges",
    excerpt:
      "Fireblocks is our recommended custody partner for exchanges and custodians. How its MPC wallets and policy engine work, and how we integrate them.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "6 min read",
    image: "/assets/fireblocks-partner.webp",
    hero: {
      badge: "PARTNER",
      title:
        "Fireblocks Partnership — MPC Custody for Exchanges",
      description:
        "Fireblocks is our custody technology partner and our recommended solution for exchanges and custodians that need institutional key management without running their own HSM infrastructure. It provides MPC-based wallets with a transaction policy engine. This page explains how it works, how we integrate it, and when another custody model fits better.",
    },
    credibility: [
      "MPC-CMP protocol",
      "Policy engine",
      "Multi-chain support",
      "API and SDK access",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "With multi-party computation (MPC), the signing key is split into shares held by separate parties, and a complete key is never assembled in one place. Fireblocks uses its MPC-CMP protocol, with shares split between Fireblocks' infrastructure and the client's own devices or co-signers. A policy engine decides which transactions sign automatically and which need human approval.",
      },
      {
        type: "heading",
        text: "Why We Partner with Fireblocks",
      },
      {
        type: "heading",
        text: "MPC wallets:",
      },
      {
        type: "paragraph",
        text: "Key shares are generated and used without ever being combined, so no single server or person holds the full key. Signing requires the participating shares to run a joint computation.",
      },
      {
        type: "heading",
        text: "Policy engine:",
      },
      {
        type: "paragraph",
        text: "Rules for automated vs human-approved transfers. Example: 'Transfers under $10,000 to allowlisted addresses: auto-approve. Transfers over $100,000: require two human approvers.'",
      },
      {
        type: "heading",
        text: "Multi-chain support:",
      },
      {
        type: "paragraph",
        text: "Bitcoin, Ethereum and EVM networks, Solana and other chains through one API. Check Fireblocks' current asset list for the specific tokens and networks you plan to support.",
      },
      {
        type: "heading",
        text: "When We'd Recommend Something Else",
      },
      {
        type: "list",
        items: [
          "Copper, BitGo and Anchorage Digital: institutional custody with different regulatory status and settlement networks",
          "Self-managed MPC or HSM setups: full control, but you build and maintain key ceremonies, backups and policy logic",
          "Multisig smart accounts (such as Safe): on-chain approval rules, suited to treasuries more than high-volume exchange flows",
        ],
      },
      {
        type: "heading",
        text: "How the Partnership Works",
      },
      {
        type: "paragraph",
        text: "The Fireblocks workspace, API keys and policy configuration are held in your company's name. We build your platform's deposit, withdrawal and reconciliation flows against the Fireblocks API, using the TypeScript SDK:",
      },
      {
        type: "code",
        text: "import { readFileSync } from 'fs';\nimport { Fireblocks, BasePath } from '@fireblocks/ts-sdk';\n\nconst fireblocks = new Fireblocks({\n  apiKey: process.env.FIREBLOCKS_API_KEY,\n  secretKey: readFileSync(process.env.FIREBLOCKS_SECRET_KEY_PATH, 'utf8'),\n  basePath: BasePath.Sandbox, // switch to production only after testing\n});\n\n// Create a vault account for a user and add assets to it\nasync function createUserVault(userId) {\n  const vault = await fireblocks.vaults.createVaultAccount({\n    createVaultAccountRequest: { name: `user_${userId}`, hiddenOnUI: false },\n  });\n\n  for (const assetId of ['ETH', 'BTC']) {\n    await fireblocks.vaults.createVaultAccountAsset({\n      vaultAccountId: vault.data.id,\n      assetId,\n    });\n  }\n\n  return vault.data;\n}",
      },
      {
        type: "heading",
        text: "Cost Considerations",
      },
      {
        type: "paragraph",
        text: "Fireblocks does not publish full pricing; quotes depend on transaction volume, number of vaults and features. Compare that against the cost of building and auditing your own MPC or HSM key management, plus the ongoing staff needed to run key ceremonies and incident response.",
      },
    ],
    faqs: [
      {
        question:
          "Can users on our exchange withdraw directly to hardware wallets?",
        answer:
          "Yes. A withdrawal goes to a blockchain address, and a hardware wallet address is no different on-chain from any other address. Your Fireblocks policy rules can require extra approval above set thresholds, whatever the destination.",
      },
    ],
    cta: {
      title: "Ready to Integrate Fireblocks Custody?",
      description:
        "Let's build institutional custody for your exchange.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Exchange Services",
    },
  },
  {
    id: 8,
    slug: "blockchain-partner-chainlink",
    title: "Chainlink Partnership — Price Feeds, VRF and Automation",
    excerpt:
      "Chainlink is our standard oracle for DeFi protocols. How we integrate price feeds and VRF safely, with staleness and L2 sequencer checks.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "5 min read",
    image: "/assets/chainlink-partner.webp",
    hero: {
      badge: "PARTNER",
      title:
        "Chainlink Partnership — Price Feeds, VRF and Automation",
      description:
        "Chainlink is our oracle partner: by default, the DeFi protocols we build use Chainlink Data Feeds for prices and Chainlink VRF for verifiable randomness. Oracle design is a frequent source of DeFi exploits, so this page covers the validation checks we add and when another oracle fits better.",
    },
    credibility: [
      "Price feeds",
      "VRF randomness",
      "Automation",
      "CCIP cross-chain",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Price oracle manipulation has caused large DeFi losses, including the Mango Markets exploit in October 2022. Chainlink Data Feeds aggregate reports from multiple independent node operators and update when the price moves past a deviation threshold or a heartbeat interval passes. That is why Chainlink is our default oracle for lending and derivatives protocols, with the consuming contract validating every answer.",
      },
      {
        type: "heading",
        text: "Why Chainlink Is Our Standard",
      },
      {
        type: "paragraph",
        text: "Spot prices read from a single AMM pool can be moved within one transaction using a flash loan. Chainlink feeds draw on many data sources and node operators, so they are much harder to move. They still need checks in your contract: a feed can go stale, and on Layer 2 networks a sequencer outage can leave prices outdated.",
      },
      {
        type: "heading",
        text: "Validation checks we add:",
      },
      {
        type: "code",
        text: 'function getValidatedPrice(AggregatorV3Interface priceFeed)\n    internal view returns (int256)\n{\n    (, int256 answer, , uint256 updatedAt, ) = priceFeed.latestRoundData();\n\n    require(answer > 0, "Oracle: invalid price");\n    require(updatedAt != 0, "Oracle: incomplete round");\n    require(block.timestamp - updatedAt < HEARTBEAT_INTERVAL, "Oracle: stale price");\n\n    return answer;\n}\n\n// On L2s, also read the Chainlink L2 Sequencer Uptime Feed and reject\n// prices while the sequencer is down or within a grace period after restart.',
      },
      {
        type: "heading",
        text: "What we avoid:",
      },
      {
        type: "list",
        items: [
          "Spot prices from a single AMM pool (flash-loan manipulable)",
          "Reading feeds without staleness checks",
          "The deprecated `latestAnswer()` call, which returns no timestamp",
          "Ignoring sequencer status on Layer 2 networks",
        ],
      },
      {
        type: "heading",
        text: "Chainlink Products We Integrate",
      },
      {
        type: "heading",
        text: "Data Feeds:",
      },
      {
        type: "paragraph",
        text: "Push-based price data and our standard price source for lending, AMM and perpetuals protocols. Check Chainlink's feed directory for the exact pair, network, deviation threshold and heartbeat before designing around a feed.",
      },
      {
        type: "heading",
        text: "Chainlink VRF (Verifiable Random Function):",
      },
      {
        type: "paragraph",
        text: "Provable randomness for NFT trait assignment, lotteries and game mechanics. Each request is billed in LINK or the network's native token, depending on how the subscription is set up.",
      },
      {
        type: "heading",
        text: "Chainlink Automation:",
      },
      {
        type: "paragraph",
        text: "Scheduled or condition-based contract calls, such as harvesting yield, triggering liquidations or rebalancing. Cost depends on gas used plus a service premium.",
      },
      {
        type: "heading",
        text: "When We'd Use Another Oracle",
      },
      {
        type: "paragraph",
        text: "Where Chainlink does not cover an asset on your target chain, or the protocol needs pull-based, low-latency updates, we look at Pyth (pull-based, with wide coverage on Solana and many EVM chains), RedStone or Chronicle, and some protocols combine two sources with a deviation check. The deciding factors are asset coverage, update model (push or pull), latency needs and the oracle's track record for that asset.",
      },
    ],
    faqs: [
      {
        question: "Does Chainlink have price feeds for every token?",
        answer:
          "No. Coverage varies by network, so check Chainlink's feed directory for each asset. For long-tail tokens without a feed, options include another oracle provider or a Uniswap V3 TWAP with a long enough window to resist manipulation. Assets with no reliable price source should not be accepted as lending collateral.",
      },
    ],
    cta: {
      title: "Ready to Integrate Chainlink?",
      description:
        "Let's build secure oracle architecture for your DeFi protocol.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our DeFi Services",
    },
  },
  {
    id: 9,
    slug: "blockchain-partner-openzeppelin",
    title: "OpenZeppelin Partnership — Audited Smart Contract Libraries",
    excerpt:
      "OpenZeppelin Contracts is our standard base for production smart contracts. What v5 provides, common mistakes when extending it, and when Solady fits.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "6 min read",
    image: "/assets/openzeppelin-partner.webp",
    hero: {
      badge: "PARTNER",
      title:
        "OpenZeppelin Partnership — Audited Smart Contract Libraries",
      description:
        "OpenZeppelin is our smart contract library partner. By default, the production contracts we deliver start from OpenZeppelin Contracts, an open-source library of audited Solidity building blocks, rather than standard logic written from scratch. This page covers why, what it provides, common mistakes, and when Solady or Solmate fit better.",
    },
    credibility: [
      "Token standards",
      "Access control",
      "Security utilities",
      "Governance",
      "Proxy patterns",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "OpenZeppelin Contracts provides audited implementations of token standards (ERC-20, ERC-721, ERC-1155, ERC-2981), access control (Ownable, AccessControl, AccessManager), security utilities (ReentrancyGuard, Pausable), governance (Governor, TimelockController) and proxy patterns (UUPS, Transparent, Beacon). Building on an audited library reduces the amount of custom code that needs review, the same way a web team builds on a mature framework.",
      },
      {
        type: "heading",
        text: "Why We Build on OpenZeppelin",
      },
      {
        type: "heading",
        text: "Token standards:",
      },
      {
        type: "list",
        items: [
          "ERC-20 (extensions include ERC20Votes, ERC20Permit, ERC20Burnable, ERC20Capped)",
          "ERC-721 (extensions include ERC721URIStorage, ERC721Enumerable, ERC721Royalty)",
          "ERC-1155 (multi-token standard)",
          "ERC-2981 (royalty info standard)",
        ],
      },
      {
        type: "heading",
        text: "Access control:",
      },
      {
        type: "list",
        items: [
          "Ownable and Ownable2Step (single owner, with two-step transfer)",
          "AccessControl (role-based, multiple roles and role admins)",
          "AccessManager (central permission contract with execution delays, added in v5)",
        ],
      },
      {
        type: "heading",
        text: "Security utilities:",
      },
      {
        type: "list",
        items: [
          "ReentrancyGuard and ReentrancyGuardTransient (reentrancy protection)",
          "Pausable (emergency stop)",
          "SafeERC20 (handles tokens that do not return a boolean)",
        ],
      },
      {
        type: "heading",
        text: "Why 'Build on OpenZeppelin' Is Not 'Just Copy-Paste'",
      },
      {
        type: "paragraph",
        text: "Starting from an audited library is sound engineering, but using it incorrectly still introduces vulnerabilities. Most real-world bugs are in the custom logic and in how library components are combined.",
      },
      {
        type: "heading",
        text: "Common mistakes with OpenZeppelin:",
      },
      {
        type: "list",
        items: [
          "Calling `_mint()` without enforcing a supply cap (use ERC20Capped or add a check)",
          "Using `Ownable` where a mistyped `transferOwnership()` is unrecoverable (Ownable2Step prevents this)",
          "Breaking storage layout in upgradeable contracts (v5 uses ERC-7201 namespaced storage; v4 needed `__gap` arrays)",
          "Calling `_safeMint()` in a loop without reentrancy protection (it calls back into contract recipients)",
          "Missing a `supportsInterface()` override when inheriting from multiple standards",
          "Mixing v4 and v5 imports or following v4 tutorials on a v5 codebase",
        ],
      },
      {
        type: "heading",
        text: "When We'd Use Something Else",
      },
      {
        type: "paragraph",
        text: "Solady and Solmate offer gas-optimized implementations of many of the same standards, at the cost of fewer safety checks and, in places, inline assembly. We use them where gas cost matters more than conservative defaults, and often mix them, for example OpenZeppelin for access control and proxies and Solady for gas-heavy math.",
      },
      {
        type: "heading",
        text: "Our Standard OpenZeppelin v5 Imports",
      },
      {
        type: "code",
        text: '// Governance token\nimport "@openzeppelin/contracts/token/ERC20/ERC20.sol";\nimport "@openzeppelin/contracts/token/ERC20/extensions/ERC20Votes.sol";\nimport "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";\nimport "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";\nimport "@openzeppelin/contracts/access/Ownable2Step.sol";\n\n// Upgradeable DeFi protocol\nimport "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";\nimport "@openzeppelin/contracts-upgradeable/access/AccessControlUpgradeable.sol";\nimport "@openzeppelin/contracts-upgradeable/utils/ReentrancyGuardUpgradeable.sol";\nimport "@openzeppelin/contracts-upgradeable/utils/PausableUpgradeable.sol";',
      },
    ],
    faqs: [
      {
        question:
          "Does using OpenZeppelin mean our code is automatically safe?",
        answer:
          "No. OpenZeppelin provides audited base implementations. The code that extends those bases, and the way the pieces are combined, needs its own independent audit before launch.",
      },
    ],
    cta: {
      title: "Ready to Build on OpenZeppelin?",
      description:
        "Let's build your smart contracts on audited foundations and prepare them for an independent audit.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Smart Contract Services",
    },
  },
];

export default partnersData;
