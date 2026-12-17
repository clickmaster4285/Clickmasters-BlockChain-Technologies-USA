const partnersData = [
  {
    id: 1,
    slug: "partners-trail-of-bits",
    title: "Trail of Bits Partnership — Smart Contract Security Audits",
    excerpt:
      "Trail of Bits audits smart contracts and maintains Slither, Echidna and Medusa. When an independent review fits, how to prepare code for it, and its limits.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "5 min read",
    image: "/assets/trail-of-bits-partner.webp",
    hero: {
      badge: "PARTNER",
      title: "Trail of Bits Partnership — Smart Contract Security Audits",
      description:
        "Trail of Bits is an independent security research firm. Its blockchain reviews pair manual analysis with tools its own team maintains: Slither, Echidna and Medusa. When a client needs an external audit, the client engages Trail of Bits directly, and we prepare the code, answer the auditors' questions and fix what they find.",
    },
    credibility: [
      "Slither and Echidna authors",
      "Medusa fuzzer",
      "Consent-based public reports",
      "Independent review",
    ],
    relationship: {
      label: "Independent audit firm",
      access:
        "Your company signs its own engagement with Trail of Bits. The audit report is theirs and stays independent of our work; we do not resell or subcontract the review.",
      role: "We prepare the frozen commit, architecture notes and invariants, act as the technical contact during the review, and fix findings ahead of Trail of Bits' follow-up check.",
    },
    services: [
      {
        label: "Smart contract development",
        href: "/services/smart-contract-development",
        reason:
          "Code written with tests, invariants and documentation that an outside auditor can review quickly.",
      },
      {
        label: "Blockchain QA and testing strategy",
        href: "/services/blockchain-qa-testing-strategy",
        reason:
          "Coverage, fuzzing and Slither triage before the audit window opens, so auditor time goes to logic rather than basics.",
      },
      {
        label: "Flash loan attack simulation",
        href: "/services/flash-loan-attack-simulation",
        reason:
          "Forked-mainnet attack scenarios for DeFi code, run before the external review.",
      },
      {
        label: "Blockchain security advisory",
        href: "/services/blockchain-advisory-security",
        reason:
          "Threat modelling and audit scoping when you are unsure what the review should cover.",
      },
    ],
    links: [
      {
        label: "Smart contract audit preparation",
        href: "/resources/smart-contract-audit-preparation",
        kind: "Guide",
      },
      {
        label: "How to conduct a smart contract audit",
        href: "/howto/how-to-conduct-smart-contract-audit",
        kind: "How-to",
      },
      {
        label: "Top smart contract auditors",
        href: "/listicles/top-smart-contract-auditors",
        kind: "Comparison",
      },
    ],
    relatedSlugs: [
      "partners-certora",
      "blockchain-partner-openzeppelin",
      "blockchain-partner-chainlink",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Trail of Bits is an independent security firm that audits smart contracts and maintains open-source analysis tools: Slither (static analysis for Solidity and Vyper), Echidna (property-based fuzzing) and Medusa (a parallel, coverage-guided fuzzer). Its blockchain reviews can also cover nodes, bridges and off-chain components. The client engages Trail of Bits directly. We get the code ready for review and fix the findings.",
      },
      {
        type: "heading",
        text: "What Trail of Bits Brings to a Review",
      },
      {
        type: "heading",
        text: "Tools your team can run first:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Slither, Echidna and Medusa are open source under AGPL-3.0, so they can run in CI long before an audit is booked. Trail of Bits says its reviews use the same tools and can deliver custom Slither detectors and fuzzing harnesses that stay with your repository.",
      },
      {
        type: "heading",
        text: "Scope beyond the contracts:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Many incidents start outside the Solidity code: a relayer that trusts unchecked messages, a bridge validator, or a key-handling service. Trail of Bits lists node software, bridges and off-chain components within the scope of its blockchain reviews, which matters for systems with significant off-chain logic.",
      },
      {
        type: "heading",
        text: "Public guidance:",
        level: 3,
      },
      {
        type: "paragraph",
        text: 'Its free "Building Secure Smart Contracts" guide covers development guidelines and tool tutorials. In November 2025 it released Slither-MCP, which exposes Slither\'s analysis to LLM-based tooling. Its public publications list includes reviews only where the client agreed to publication, so the absence of a report proves nothing either way.',
      },
      {
        type: "heading",
        text: "When an Independent Audit Fits",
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
        text: "Preparing Code for a Trail of Bits Review",
      },
      {
        type: "list",
        items: [
          "Freeze the commit to be audited and tag it; later changes need a separate review",
          "Run Slither and record a decision for every finding: fixed, accepted with a reason, or false positive",
          "Write the system's invariants in plain language, then encode the critical ones as Echidna or Medusa properties",
          "Provide architecture notes covering roles, privileged functions, external calls and trust assumptions",
          "Make sure the test suite and coverage report run from a clean checkout with one command",
        ],
      },
      {
        type: "heading",
        text: "Limits to Plan Around",
      },
      {
        type: "paragraph",
        text: "An audit is a time-boxed review of one commit, not a guarantee. Trail of Bits does not publish a price list: cost depends on code size, complexity and scope, and well-known firms can be booked weeks ahead, so we request a quote before the code is final. If the schedule or specialisation does not fit your launch, we compare other firms and competitive audit contests on lead time, experience with your contract type and whether a fix review is included.",
      },
    ],
    faqs: [
      {
        question: "Is running Slither ourselves a substitute for an audit?",
        answer:
          "No. Slither flags known code patterns quickly, which is why we run it in CI, but it does not reason about whether your business logic is correct. An audit adds people who model how the system can be abused. Clearing Slither findings first means auditors spend their time on that logic.",
      },
      {
        question: "Do we contract with Trail of Bits or with ClickMasters?",
        answer:
          "With Trail of Bits. Your company signs the audit engagement and receives the report directly. We work alongside them as your development team, but we do not resell the audit or influence its findings.",
      },
      {
        question: "Will our audit report be made public?",
        answer:
          "Only if you agree. Trail of Bits publishes reports where the client consents. Many teams publish after fixes are verified, because exchanges and investors often ask for the report.",
      },
    ],
    cta: {
      title: "Planning an Independent Audit?",
      description:
        "We can get your contracts audit-ready and handle fixes once Trail of Bits reports.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Audit Services",
    },
  },
  {
    id: 2,
    slug: "partners-certora",
    title: "Certora Partnership — Formal Verification for Smart Contracts",
    excerpt:
      "How the open-source Certora Prover checks contract rules written in CVL, what a passing result does and does not prove, and when formal verification pays off.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "6 min read",
    image: "/assets/certora-partner.webp",
    hero: {
      badge: "PARTNER",
      title: "Certora Partnership — Formal Verification for Smart Contracts",
      description:
        "The Certora Prover checks whether a contract satisfies rules written in the Certora Verification Language (CVL). Certora open-sourced the Prover in February 2025, so any team can run it. Certora also sells hosted plans and verification services. We write and maintain specifications with your developers and decide which properties are worth proving.",
    },
    credibility: [
      "Open-source Prover",
      "CVL specifications",
      "EVM, Solana and Move provers",
      "Mutation-tested specs",
    ],
    relationship: {
      label: "Formal verification tools and services",
      access:
        "The Prover is open source under GPL-3.0 and free to run locally. Certora's cloud runs need an API key on a paid plan, and its verification services are a separate contract between your company and Certora.",
      role: "We scope the properties, write and maintain the CVL specs in your repository, and fix code or specs when a rule fails. Where an independent verification engagement is needed, we coordinate it with Certora.",
    },
    services: [
      {
        label: "DeFi development",
        href: "/services/defi-development-company",
        reason:
          "Lending, vault and AMM logic where solvency properties are worth proving.",
      },
      {
        label: "Stablecoin mechanisms",
        href: "/services/defi-stablecoin-mechanisms",
        reason:
          "Collateral, mint and redemption rules that can be stated as invariants.",
      },
      {
        label: "Smart contract development",
        href: "/services/smart-contract-development",
        reason:
          "Contracts designed with the invariants written down, which makes specs cheaper to write.",
      },
      {
        label: "Blockchain QA and testing strategy",
        href: "/services/blockchain-qa-testing-strategy",
        reason:
          "Fuzzing and invariant tests that find the properties worth proving formally.",
      },
    ],
    links: [
      {
        label: "Our smart contract audit process",
        href: "/process/smart-contract-audit-process",
        kind: "Process",
      },
      {
        label: "Smart contract security checklist",
        href: "/tools/smart-contract-security-checklist",
        kind: "Checklist",
      },
      {
        label: "Upgradeable vs immutable smart contracts",
        href: "/comparison/upgradeable-vs-immutable-smart-contracts",
        kind: "Comparison",
      },
    ],
    relatedSlugs: [
      "partners-trail-of-bits",
      "blockchain-partner-openzeppelin",
      "blockchain-partner-chainlink",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "A manual audit finds the issues reviewers know to look for. Formal verification proves that stated rules hold for every input the Prover considers. The Certora Prover takes rules written in CVL and either proves them or returns a counterexample. Certora open-sourced the Prover under GPL-3.0 on 24 February 2025. A proof covers only the rules written, within the bounds the run is configured with.",
      },
      {
        type: "heading",
        text: "Formal Verification vs Manual Audit",
      },
      {
        type: "table",
        headers: ["Factor", "Manual Audit", "Formal Verification (Certora)"],
        rows: [
          [
            "Approach",
            "Expert code review plus tools",
            "Machine-checked proofs of written rules",
          ],
          [
            "Coverage",
            "What reviewers and tests exercise",
            "All inputs for the stated rules, within configured bounds such as loop unrolling",
          ],
          [
            "Time",
            "Set by code size and reviewer schedule",
            "Usually longer: rules must be specified first",
          ],
          [
            "Main limitation",
            "Can miss issues nobody thought of",
            "Cannot catch a bug no rule describes",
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
        text: "What the Prover Covers",
      },
      {
        type: "paragraph",
        text: "Certora's documentation covers the EVM Prover for Solidity, a Solana Prover, Sunbeam for Soroban contracts on Stellar and a Sui Prover for Move. It also ships Gambit, which generates mutated versions of your Solidity code. If a mutant still passes every rule, the spec is too weak to catch that change.",
      },
      {
        type: "heading",
        text: "Reading a Verification Result",
      },
      {
        type: "paragraph",
        text: "By default the Prover unrolls each loop only a small number of times (`--loop_iter`, default 1) and treats longer paths pessimistically, which keeps results sound. The `--optimistic_loop` flag assumes loops exit within the bound; Certora documents it as unsound, so it can hide real bugs. When reviewing a result, ask which flags were used and which rules were checked for vacuity (rules that pass because no execution reaches them).",
      },
      {
        type: "heading",
        text: "When to Use Certora",
      },
      {
        type: "heading",
        text: "Strong case:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Protocols expected to hold large balances. Bridges and vaults that pool user funds. Lending protocols with complex collateral and liquidation math.",
      },
      {
        type: "heading",
        text: "Consider:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "DeFi mechanisms without prior art to compare against. Upgradeable contracts where key properties must hold across every implementation version.",
      },
      {
        type: "heading",
        text: "Usually not needed:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Standard token contracts built on audited libraries. MVP-stage protocols. Projects where the verification effort exceeds the value at risk.",
      },
      {
        type: "heading",
        text: "Cost and Complementary Tools",
      },
      {
        type: "paragraph",
        text: "Running the open-source Prover locally is free. As of December 2026, Certora's pricing page lists AutoProver Pro at $120 per month plus usage and Enterprise from $3,000 per month, and quotes audit and verification services by scope. Formal verification works alongside other testing, not instead of it: Echidna and Foundry invariant tests are cheaper first steps that often show which properties are worth proving, and the Solidity compiler's built-in SMTChecker can catch simple assertion failures at compile time.",
      },
    ],
    faqs: [
      {
        question: "Is the Certora Prover free to use?",
        answer:
          "The Prover is open source under GPL-3.0 and can be built and run locally on macOS or Linux. Running jobs on Certora's cloud needs an API key and a paid plan, and Certora's own verification services are quoted per project.",
      },
      {
        question:
          "If our contracts are formally verified, do we still need an audit?",
        answer:
          "Yes. Verification proves the rules you wrote. An audit looks for problems nobody wrote a rule for, such as a missing access check, an economic attack or an unsafe external call. High-value protocols typically use both.",
      },
      {
        question: "Who writes the CVL specifications?",
        answer:
          "The rules need input from the people who designed the system, because they state what must always be true. We draft the specs with your developers, keep them in your repository and re-run them in CI as the code changes.",
      },
    ],
    cta: {
      title: "Considering Formal Verification?",
      description:
        "We can help you decide which properties to prove and write the specs with your team.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Security Services",
    },
  },
  {
    id: 3,
    slug: "partners-blockchain-legal-counsel",
    title: "Cooley LLP Partnership — Blockchain Legal Counsel",
    excerpt:
      "When a blockchain project needs legal counsel, which questions to settle before contracts are written, and how legal requirements become contract controls.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "6 min read",
    image: "/assets/legal-partner.webp",
    hero: {
      badge: "PARTNER",
      title: "Cooley LLP Partnership — Blockchain Legal Counsel",
      description:
        "Token offerings, exchange licensing and governance structures raise legal questions that should be settled before any contract is deployed. Cooley LLP runs a Blockchain Technology and Tokenization practice. We are engineers, not lawyers: advice comes from counsel under your own engagement, and we build the contracts to match the structure counsel sets.",
    },
    credibility: [
      "Blockchain and tokenization practice",
      "Former SEC lawyers on team",
      "Chambers FinTech 2027 ranked",
      "Client-engaged counsel",
    ],
    relationship: {
      label: "Legal counsel (client-engaged)",
      access:
        "Your company engages Cooley directly, so advice and privilege sit with you. We are not a law firm and do not give legal advice. If you already have counsel with a digital asset practice, we work with them instead.",
      role: "We turn counsel's decisions into technical requirements, such as transfer restrictions, allowlists, vesting and admin controls, and document how the contracts enforce each one so counsel can review it.",
    },
    services: [
      {
        label: "Crypto exchange regulatory strategy",
        href: "/services/crypto-exchange-regulatory-strategy",
        reason:
          "Technical planning for licensing, reporting and controls once counsel sets the path.",
      },
      {
        label: "Asset tokenization platforms",
        href: "/services/asset-tokenization-platform",
        reason:
          "Security-token contracts with transfer restrictions that follow the offering structure.",
      },
      {
        label: "Exchange KYC and AML",
        href: "/services/crypto-exchange-kyc-aml",
        reason:
          "Identity checks and monitoring wired into onboarding and withdrawals.",
      },
      {
        label: "Smart contract development",
        href: "/services/smart-contract-development",
        reason:
          "Contracts whose admin roles and pause controls match what counsel requires.",
      },
    ],
    links: [
      {
        label: "Legal structure for asset tokenization",
        href: "/process/asset-tokenization-legal-structure",
        kind: "Process",
      },
      {
        label: "Regulation D vs Regulation A+ vs Crowdfunding",
        href: "/comparison/regulation-d-vs-regulation-a-plus-vs-cf",
        kind: "Comparison",
      },
      {
        label: "DAO governance design",
        href: "/process/dao-governance-design",
        kind: "Process",
      },
    ],
    relatedSlugs: [
      "blockchain-partner-fireblocks",
      "partners-trail-of-bits",
      "blockchain-partner-magic-privy",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Settle the legal structure and the technical scope together, not one after the other. The legal structure decides the technical design: a Reg D 506(c) offering, for example, leads to transfer-restricted token contracts and a verified-investor allowlist. Deployed contracts are hard to change, so building before the structure is settled usually means redeploying.",
      },
      {
        type: "heading",
        text: "About Cooley's Blockchain Practice",
      },
      {
        type: "paragraph",
        text: 'Cooley\'s Blockchain Technology and Tokenization practice says its lawyers have worked in the space since its early days and that the team includes former SEC lawyers. Its Financial Services Regulatory practice advises on digital currency activities, and in December 2025 the firm expanded its crypto and fintech litigation capability. Chambers FinTech 2027 (announced 3 December 2026) recognised Cooley lawyers in its "Blockchain & Cryptocurrencies" rankings.',
      },
      {
        type: "heading",
        text: "Questions to Settle Before Contracts Are Written",
      },
      {
        type: "heading",
        text: "Token issuance:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Is the token a security? Which exemption or registration path applies? What disclosures are required? Who can receive the tokens, from which jurisdictions, and when can they be resold?",
      },
      {
        type: "heading",
        text: "Exchange and custody operations:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "FinCEN money services business registration, state money transmitter licences and New York's BitLicense all need licensed counsel. Running a money transmitting business without the required registration or licences can be a federal crime under 18 U.S.C. § 1960.",
      },
      {
        type: "heading",
        text: "Governance structures:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "If a DAO or foundation will control upgrades or treasury funds, ask counsel early about the legal wrapper, liability of token holders, how governance tokens are distributed, and whether any token could be treated as a commodity.",
      },
      {
        type: "heading",
        text: "From Legal Requirement to Contract Control",
      },
      {
        type: "table",
        headers: ["Requirement counsel sets", "How the contract enforces it"],
        rows: [
          [
            "Only verified investors may hold the token",
            "Allowlist check in the transfer hook, fed by KYC attestations",
          ],
          [
            "Resale lock-up period",
            "Time-locked transfers or a vesting contract per holder",
          ],
          [
            "Ability to freeze assets on a court order",
            "Freeze role held by a multisig, with every use logged on-chain",
          ],
          [
            "Jurisdiction or holder-count limits",
            "Per-region allowlists and a cap checked on each transfer",
          ],
        ],
      },
      {
        type: "heading",
        text: "If You Already Have Counsel",
      },
      {
        type: "paragraph",
        text: "If your company already works with a law firm that has a digital asset or fintech practice, we work with that firm. Check that counsel:",
      },
      {
        type: "list",
        items: [
          "Has a dedicated digital asset or fintech practice, not a general corporate team learning on your project",
          "Has handled similar matters (token offerings, MSB registrations, DAO structures)",
          "Covers every jurisdiction where you will have users or entities",
          "Is clear about pricing: a fixed fee for defined deliverables, or hourly",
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
    faqs: [
      {
        question: "Does ClickMasters give legal advice?",
        answer:
          "No. We are a development company. Legal advice comes from counsel your company engages, whether Cooley or your existing firm. Our part is the technical design and documentation that show counsel how the contracts enforce their requirements.",
      },
      {
        question:
          "Why involve counsel before smart contract development starts?",
        answer:
          "Because the legal structure sets the contract's rules: who may hold the token, when it can move and who can freeze it. Changing those rules after deployment usually means a new contract and a token migration, which costs far more than settling them first.",
      },
      {
        question:
          "Can our current law firm work with your team instead of Cooley?",
        answer:
          "Yes. We need counsel with digital asset experience who can review a plain-language description of the contract controls. The firm you already trust is often the better choice for continuity.",
      },
    ],
    cta: {
      title: "Need Legal and Technical Scoping Together?",
      description:
        "We can map your legal structure to contract controls alongside your counsel.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Consulting Services",
    },
  },
  {
    id: 4,
    slug: "partners-aws-blockchain",
    title: "AWS Blockchain Partnership — Fabric, CloudHSM and KMS",
    excerpt:
      "Amazon Managed Blockchain is ending. Migration paths for Fabric, public-chain nodes and AMB Query, plus CloudHSM and KMS trade-offs for signing keys.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "6 min read",
    image: "/assets/aws-partner.webp",
    hero: {
      badge: "PARTNER",
      title: "AWS Blockchain Partnership — Fabric, CloudHSM and KMS",
      description:
        "We build enterprise blockchain infrastructure on AWS, in an account your company owns. AWS has announced end of support for Amazon Managed Blockchain (AMB), so Hyperledger Fabric on AWS now means a self-managed network on EC2 or EKS. Signing keys go in CloudHSM or AWS KMS.",
    },
    credibility: [
      "AMB migration planning",
      "Self-managed Fabric",
      "CloudHSM and KMS keys",
      "Infrastructure as code",
    ],
    relationship: {
      label: "Cloud platform we build on",
      access:
        "AWS is available to anyone. The account, IAM roles, HSM clusters and KMS keys are created in your company's AWS account and billed to it by AWS. We do not claim AWS Partner Network status or any AWS endorsement.",
      role: "We design and deploy the network, write the infrastructure code and runbooks, and hand over operation to your team or another vendor.",
    },
    services: [
      {
        label: "Hyperledger Fabric network setup",
        href: "/services/hyperledger-fabric-network-setup",
        reason: "Self-managed Fabric on EC2 or EKS, including AMB migrations.",
      },
      {
        label: "Enterprise blockchain solutions",
        href: "/services/enterprise-blockchain-solutions",
        reason:
          "Permissioned networks where the cloud and identity design matter as much as the chaincode.",
      },
      {
        label: "Blockchain disaster recovery planning",
        href: "/services/blockchain-disaster-recovery-planning",
        reason:
          "Backups, multi-AZ layouts and restore drills for nodes and key material.",
      },
      {
        label: "Exchange cold storage",
        href: "/services/crypto-exchange-cold-storage",
        reason: "HSM-backed key storage and signing for exchange treasuries.",
      },
    ],
    links: [
      {
        label: "How to set up Hyperledger Fabric",
        href: "/howto/how-to-set-up-hyperledger-fabric",
        kind: "How-to",
      },
      {
        label: "Ethereum vs Hyperledger Fabric for enterprise",
        href: "/comparison/ethereum-vs-hyperledger-fabric-enterprise",
        kind: "Comparison",
      },
      {
        label: "Enterprise blockchain vendor evaluation",
        href: "/resources/enterprise-blockchain-vendor-evaluation",
        kind: "Guide",
      },
    ],
    relatedSlugs: [
      "blockchain-partner-alchemy",
      "blockchain-partner-fireblocks",
      "blockchain-partner-chainlink",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "According to AWS's end-of-support documentation, Amazon Managed Blockchain stopped accepting new customers on 29 October 2026, and existing customers lose access after 29 September 2027. For Hyperledger Fabric on AWS, the practical path is now a self-managed network on Amazon EC2 or Amazon EKS, with AWS CloudHSM or AWS KMS protecting the keys.",
      },
      {
        type: "heading",
        text: "Migration Paths Off Amazon Managed Blockchain",
      },
      {
        type: "table",
        headers: ["AMB product", "Options AWS lists", "What makes it hard"],
        rows: [
          [
            "AMB Access: Hyperledger Fabric",
            "Another managed Fabric service, self-managed Fabric on EC2 or EKS, or an AWS database if a shared ledger is no longer needed",
            "Identities are rebuilt and ledger state replayed, so all member organisations must plan the cutover together",
          ],
          [
            "AMB Access: Ethereum, Bitcoin, Polygon",
            "Self-run nodes (for example from AWS Blockchain Node Runners) or managed RPC from providers such as Alchemy, QuickNode or Kaleido",
            "Mostly endpoint and credential changes, plus rate-limit testing",
          ],
          [
            "AMB Query",
            "Indexed data providers such as QuickNode or Allium",
            "Not an endpoint-only change: a standard node lacks AMB Query's indexed queries",
          ],
        ],
      },
      {
        type: "heading",
        text: "Running Hyperledger Fabric Yourself",
      },
      {
        type: "heading",
        text: "What you operate:",
        level: 3,
      },
      {
        type: "list",
        items: [
          "Certificate authorities and membership service providers",
          "Peer nodes and the ordering service (Raft, or SmartBFT in Fabric v3)",
          "Channel configuration and the chaincode lifecycle",
          "Monitoring, backups and TLS certificate rotation",
          "Fabric version upgrades on your own schedule",
        ],
      },
      {
        type: "heading",
        text: "Trade-offs against a managed service:",
        level: 3,
      },
      {
        type: "list",
        items: [
          "Full control of CAs, identities and upgrade timing",
          "More operational work: your team owns uptime, patching and backups",
          "Infrastructure as code (Terraform or CloudFormation) keeps the network reproducible",
          "AWS Blockchain Node Runners provides CDK blueprints for public-chain nodes, but it is an aws-samples project offered as-is with no SLA, so treat it as a starting point",
        ],
      },
      {
        type: "heading",
        text: "Signing Keys: CloudHSM or KMS",
      },
      {
        type: "table",
        headers: ["Factor", "AWS CloudHSM", "AWS KMS (ECC_SECG_P256K1)"],
        rows: [
          [
            "Model",
            "Dedicated HSMs in a cluster you manage",
            "Managed keys; the private key never leaves the service",
          ],
          [
            "Assurance",
            "hsm2m.medium is FIPS 140-3 Level 3 when the cluster runs in FIPS mode",
            "AWS-managed HSMs behind the KMS API",
          ],
          [
            "Billing",
            "Hourly per HSM, no free tier",
            "$1 per key per month; sign requests billed separately and excluded from the free tier",
          ],
          [
            "Watch for",
            "Run at least two HSMs in different Availability Zones (three for mission-critical workloads); login latency on hsm2m.medium is higher",
            "Sign and verify only; the key spec cannot change after creation",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "KMS returns ECDSA signatures in DER format. To use one for an Ethereum transaction, the application must decode r and s, convert s to its low form where needed, and recover the `v` value by testing which recovery ID matches the key's address. We wrap this in a small, tested signer module so the rest of the application never handles raw signatures. Pricing is from AWS's pricing pages as of December 2026; check current regional rates.",
      },
    ],
    faqs: [
      {
        question: "What happens to our AMB network after 29 September 2027?",
        answer:
          "AWS's end-of-support notice says existing customers lose access after that date. A Fabric network needs a planned migration, with every member organisation involved. Public-chain node users mainly need to switch endpoints, while AMB Query users must move to an indexed data provider.",
      },
      {
        question: "Should Ethereum signing keys go in KMS or CloudHSM?",
        answer:
          "KMS suits most application wallets: it is cheaper to start, fully managed and supports secp256k1. CloudHSM suits teams that need dedicated hardware, FIPS 140-3 Level 3 in FIPS mode, or key operations that KMS does not offer, and it has a higher fixed hourly cost.",
      },
      {
        question: "Whose AWS account does the network run in?",
        answer:
          "Yours. We work through IAM roles you grant, and the infrastructure code, keys and billing stay with your company. That keeps you free to change operators later.",
      },
    ],
    cta: {
      title: "Moving Off Amazon Managed Blockchain?",
      description:
        "We can plan the migration or a self-managed Fabric network in your AWS account.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Enterprise Services",
    },
  },
  {
    id: 5,
    slug: "blockchain-partner-alchemy",
    title: "Alchemy Partnership — Our Primary RPC Infrastructure",
    excerpt:
      "Alchemy is our default RPC provider. Its enhanced APIs and webhooks, compute-unit pricing, and how we add a fallback provider so one outage does not stop your app.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "6 min read",
    image: "/assets/alchemy-partner.webp",
    hero: {
      badge: "PARTNER",
      title: "Alchemy Partnership — Our Primary RPC Infrastructure",
      description:
        "Alchemy is our default RPC provider for production Web3 applications. Beyond standard JSON-RPC, it offers indexed APIs for transfers, tokens, NFTs and simulation, plus webhooks. We set it up in your company's account, alongside a second provider that takes over when Alchemy is slow or down.",
    },
    credibility: [
      "Enhanced APIs",
      "Address activity webhooks",
      "Compute-unit pricing",
      "Fallback-ready setup",
    ],
    relationship: {
      label: "Default RPC provider",
      access:
        "Your company opens the Alchemy account and pays for its plan directly. Alchemy runs a Startup Program for eligible companies; we are not an Alchemy reseller.",
      role: "We choose the plan, set up API keys in your secrets manager, wire a fallback provider and keep Alchemy-specific API calls behind an adapter so switching later is contained.",
    },
    services: [
      {
        label: "dApp development",
        href: "/services/dapp-development",
        reason:
          "Front ends and back ends that read chain data through RPC and indexed APIs.",
      },
      {
        label: "Crypto wallet development",
        href: "/services/crypto-wallet-development",
        reason:
          "Balances, transfer history and transaction simulation shown before users sign.",
      },
      {
        label: "NFT development",
        href: "/services/nft-development-company",
        reason:
          "Ownership and metadata lookups without running your own indexer.",
      },
      {
        label: "Web3 development",
        href: "/services/web3-development-company",
        reason:
          "Production apps that need monitored, multi-provider chain access.",
      },
    ],
    links: [
      {
        label: "How to build a Web3 app",
        href: "/howto/how-to-build-web3-app",
        kind: "How-to",
      },
      {
        label: "Ethereum vs Solana for dApps",
        href: "/comparison/ethereum-vs-solana-dapp",
        kind: "Comparison",
      },
      {
        label: "Blockchain infrastructure costs",
        href: "/listicles/blockchain-infrastructure-cost-calculator",
        kind: "Guide",
      },
    ],
    relatedSlugs: [
      "partners-aws-blockchain",
      "blockchain-partner-magic-privy",
      "blockchain-partner-chainlink",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Alchemy provides hosted RPC endpoints for Ethereum and many other networks, plus indexed APIs (token balances, transfer history, NFTs, transaction simulation) and webhooks. It is our default RPC provider for production apps. We still configure a second provider as a fallback, and pick a different primary where a client's chains, rate limits or pricing call for it.",
      },
      {
        type: "heading",
        text: "What Alchemy Adds Beyond JSON-RPC",
      },
      {
        type: "list",
        items: [
          "`alchemy_getAssetTransfers`: transfer history for an address without running an indexer",
          "`alchemy_getTokenBalances`: ERC-20 balances in one call",
          "NFT API: ownership and metadata lookups",
          "`alchemy_simulateAssetChanges`: show users what a transaction will move before they sign",
          "Webhooks: Address Activity covers ETH, ERC-20, ERC-721 and ERC-1155 transfers for up to 100,000 addresses per webhook; custom webhooks cover other contract activity",
        ],
      },
      {
        type: "paragraph",
        text: "Chain coverage differs per product, so we check Alchemy's chain list for each API before designing around it. AWS's own Managed Blockchain end-of-support guide names Alchemy as one option for teams moving public-chain node access off AMB.",
      },
      {
        type: "heading",
        text: "How Alchemy Pricing Works",
      },
      {
        type: "paragraph",
        text: "Alchemy bills in compute units (CUs), and each method costs a different number of CUs, so cost depends on your method mix, not only request count. As of December 2026 the free tier includes 30M CUs per month. Pay As You Go costs $0.50 per million CUs for the first 300M each month and $0.45 per million after that, and Enterprise plans are custom with signed SLAs. We estimate monthly CUs from the app's expected calls before choosing a plan.",
      },
      {
        type: "heading",
        text: "Failover and Rate Limits",
      },
      {
        type: "paragraph",
        text: "Alchemy deprecated and archived its JavaScript SDK and points developers to viem. We connect through viem's fallback transport with one retry per provider, so a slow or rate-limited primary hands over quickly instead of retrying several times. A 429 response is treated as a signal to back off and fail over, not as an application error:",
      },
      {
        type: "code",
        text: "import { createPublicClient, fallback, http } from 'viem';\nimport { mainnet } from 'viem/chains';\n\n// Primary (Alchemy) and secondary provider URLs come from environment config.\nexport const client = createPublicClient({\n  chain: mainnet,\n  transport: fallback([\n    http(process.env.RPC_URL_PRIMARY, { retryCount: 1, timeout: 10_000 }),\n    http(process.env.RPC_URL_SECONDARY, { retryCount: 1, timeout: 10_000 }),\n  ]),\n});\n\nconst blockNumber = await client.getBlockNumber();",
      },
      {
        type: "heading",
        text: "Alternatives to Alchemy",
      },
      {
        type: "list",
        items: [
          "Infura: long-running Ethereum RPC provider from Consensys",
          "QuickNode: managed RPC across many chains, also named in AWS's AMB migration guide",
          "Self-hosted nodes: full control and no per-request pricing, but you run the hardware and upgrades",
          "What decides it: chain support, rate limits, archive data access, pricing at your volume and status-page history",
        ],
      },
      {
        type: "paragraph",
        text: "Provider-specific APIs save build time but tie that part of your app to one vendor. We keep standard JSON-RPC calls provider-neutral and put enhanced API calls behind a small adapter, so switching providers later is a contained change.",
      },
    ],
    faqs: [
      {
        question: "Can we switch RPC providers later?",
        answer:
          "Yes. Standard JSON-RPC calls work with any provider, so switching is mostly a configuration change. Alchemy-specific APIs such as transfer queries and webhooks need an adapter or a replacement service, which is why we keep them isolated in the code.",
      },
      {
        question: "What happens when our app hits Alchemy's rate limit?",
        answer:
          "Alchemy returns HTTP 429. Our setup backs off and sends the request to the secondary provider, so users see a slower response rather than an error. Repeated 429s are a sign to move up a plan or reduce expensive calls.",
      },
      {
        question: "How do we estimate Alchemy costs before launch?",
        answer:
          "List the calls each screen or job makes, multiply by expected daily users, and apply each method's compute-unit cost from Alchemy's pricing docs. Indexed APIs and webhooks often cost less overall than polling standard RPC.",
      },
    ],
    cta: {
      title: "Building on Alchemy?",
      description:
        "We can set up Alchemy with a fallback provider for your production Web3 app.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Web3 Services",
    },
  },
  {
    id: 6,
    slug: "blockchain-partner-magic-privy",
    title: "Magic and Privy Partnerships — Embedded Web3 Wallets",
    excerpt:
      "Magic and Privy create wallets from email or social login. How their key security, pricing models and external-wallet support differ, and how to choose.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "7 min read",
    image: "/assets/magic-privy-partner.webp",
    hero: {
      badge: "PARTNER",
      title: "Magic and Privy Partnerships — Embedded Web3 Wallets",
      description:
        "Wallet setup is a common drop-off point for users new to crypto. Magic and Privy each create a wallet when a user signs in with email or a social account, with no seed phrase or browser extension. We integrate either one and help you pick based on users, chains and cost.",
    },
    credibility: [
      "Social login wallets",
      "TEE-protected keys",
      "User key export",
      "MAW vs MAU pricing",
    ],
    relationship: {
      label: "Embedded wallet providers",
      access:
        "Your company holds the Magic or Privy app and plan, and pays the provider directly. Neither runs a public agency programme that we belong to.",
      role: "We integrate the SDK into your sign-in flow, connect it to your contracts and gas sponsorship, and document key export and account recovery for your support team.",
    },
    services: [
      {
        label: "Crypto wallet development",
        href: "/services/crypto-wallet-development",
        reason:
          "Wallet flows built around an embedded provider or your own key management.",
      },
      {
        label: "Web3 mobile app development",
        href: "/services/web3-mobile-app-development",
        reason:
          "Native apps where social login replaces the browser-extension step.",
      },
      {
        label: "Social recovery wallets",
        href: "/services/social-recovery-wallet",
        reason:
          "Recovery designs for users who will never write down a seed phrase.",
      },
      {
        label: "Biometric wallet authentication",
        href: "/services/biometric-wallet-authentication",
        reason:
          "Passkey and device biometrics on top of embedded wallet sign-in.",
      },
    ],
    links: [
      {
        label: "Custodial vs non-custodial wallets",
        href: "/comparison/custodial-vs-non-custodial-wallet",
        kind: "Comparison",
      },
      {
        label: "How to build a crypto wallet",
        href: "/howto/how-to-build-crypto-wallet",
        kind: "How-to",
      },
      {
        label: "Crypto wallet security testing checklist",
        href: "/blogs/crypto-wallet-security-testing-checklist",
        kind: "Checklist",
      },
    ],
    relatedSlugs: [
      "blockchain-partner-alchemy",
      "blockchain-partner-fireblocks",
      "blockchain-partner-openzeppelin",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Magic and Privy both create a non-custodial wallet when a user signs in with email or a social account. Magic protects keys with its TEE Key Management System (TKMS), which combines trusted execution environments, key sharding and AWS KMS. Privy splits each key with Shamir's secret sharing and reconstructs it only inside an AWS Nitro Enclave to sign. Both let users export their private key.",
      },
      {
        type: "heading",
        text: "Magic",
      },
      {
        type: "paragraph",
        text: "Magic offers passwordless email OTP, SMS and social logins, and also accepts your existing auth provider such as Auth0 or Firebase. Magic's documentation says no single party, Magic included, holds a complete usable key outside the enclave. Users export their EVM key with `revealEVMPrivateKey()`, which replaced `revealPrivateKey()` in JS SDK v31. Magic documents gasless transactions using EIP-7702 with Alchemy's Gas Manager.",
      },
      {
        type: "heading",
        text: "Best fit for Magic:",
        level: 3,
      },
      {
        type: "list",
        items: [
          "Consumer apps whose users are not crypto-native",
          "Products that already run Auth0, Firebase or another identity provider",
          "Apps that pair embedded wallets with sponsored (gasless) transactions",
        ],
      },
      {
        type: "heading",
        text: "Privy",
      },
      {
        type: "paragraph",
        text: "Privy creates embedded wallets at login and connects external wallets such as MetaMask in the same SDK, so users can start with email and link a wallet later. Privy states it is SOC 2 Type I and Type II compliant and has been audited by Cure53, Zellic and Doyensec, and its Shamir library is open source. Stripe announced its acquisition of Privy in June 2025, according to press coverage.",
      },
      {
        type: "heading",
        text: "Best fit for Privy:",
        level: 3,
      },
      {
        type: "list",
        items: [
          "Apps serving both crypto-native users with existing wallets and mainstream users",
          "Apps that want users to move to full self-custody over time",
          "Multi-chain apps using one authentication layer across EVM and Solana, allowing for Solana's extra configuration",
        ],
      },
      {
        type: "heading",
        text: "Pricing Models Compared",
      },
      {
        type: "table",
        headers: ["", "Magic", "Privy"],
        rows: [
          [
            "Billing unit",
            "Monthly active wallets (MAW) plus signatures",
            "Monthly active users (MAU) plus signatures above an allowance",
          ],
          [
            "Free tier",
            "Developer: 1,000 MAW and 50,000 signatures",
            "Up to 499 MAU",
          ],
          [
            "Entry paid plan",
            "Startup: $99 per month for 2,500 MAW",
            "Core: $299 per month (500 to 2,499 MAU); Scale: $499 per month (to 9,999 MAU)",
          ],
          [
            "Large volume",
            "Enterprise, custom",
            "Above 10,000 MAU: $2,000 base plus $0.05 per MAU; Enterprise custom",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Prices are from each provider's pricing page as of December 2026. Because one counts active wallets and the other active users, compare them using your own expected activity, not list price.",
      },
      {
        type: "heading",
        text: "Limitations and Alternatives",
      },
      {
        type: "paragraph",
        text: "Privy's Solana external wallets and Solana embedded-wallet UI need extra setup, and mobile browsers do not show QR-code wallet options. If neither provider fits your chain or custody model, alternatives include MetaMask Embedded Wallets (formerly Web3Auth), Dynamic (acquired by Fireblocks in October 2025), Turnkey and Coinbase's embedded wallets. ERC-4337 smart accounts can sit on top of any of them to add gas sponsorship, batched transactions and session keys.",
      },
    ],
    faqs: [
      {
        question: "Can users export their key from Magic or Privy to MetaMask?",
        answer:
          "Yes. Magic exposes `revealEVMPrivateKey()` in its SDK, and Privy provides an export flow for embedded wallets. In both cases the key is shown only to the user. For smart wallets, the exported key is the signer key, not a separate key for the smart account.",
      },
      {
        question: "Are embedded wallets custodial?",
        answer:
          "Both providers describe their wallets as non-custodial: keys are split or sealed so that neither the provider nor your app can sign alone. Your users still rely on the provider being available to sign, which is why key export and a migration plan matter.",
      },
      {
        question:
          "Can we move users from one embedded wallet provider to another?",
        answer:
          "Not automatically, because each provider controls its own key shares. Users either export their keys or move assets to a wallet created by the new provider. Decide the migration path before launch, while the user base is small.",
      },
    ],
    cta: {
      title: "Choosing an Embedded Wallet?",
      description:
        "We can compare Magic and Privy for your users and integrate the one that fits.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Web3 Services",
    },
  },
  {
    id: 7,
    slug: "blockchain-partner-fireblocks",
    title: "Fireblocks Partnership — MPC Custody for Exchanges",
    excerpt:
      "Fireblocks MPC wallets for exchanges and custodians: how key shares, the Transaction Authorization Policy and API Co-Signer work, and what integration involves.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "6 min read",
    image: "/assets/fireblocks-partner.webp",
    hero: {
      badge: "PARTNER",
      title: "Fireblocks Partnership — MPC Custody for Exchanges",
      description:
        "Fireblocks gives exchanges and custodians MPC-based wallets and a policy engine without running their own HSM infrastructure. It suits high-volume deposit and withdrawal flows that need approval rules. We build those flows against the Fireblocks API in the workspace your company holds.",
    },
    credibility: [
      "MPC-CMP signing",
      "Transaction Authorization Policy",
      "API Co-Signer",
      "Sandbox-first integration",
    ],
    relationship: {
      label: "Custody platform we integrate",
      access:
        "Your company signs the Fireblocks plan and owns the workspace, API keys and policies. Fireblocks runs public partner programmes; we do not claim membership in them.",
      role: "We build deposit, withdrawal and reconciliation flows against the Fireblocks API, configure policies with your operations team, and test everything in the Sandbox before production.",
    },
    services: [
      {
        label: "Crypto exchange development",
        href: "/services/crypto-exchange-development",
        reason:
          "Exchange back ends whose deposit and withdrawal flows run through MPC custody.",
      },
      {
        label: "Exchange cold storage",
        href: "/services/crypto-exchange-cold-storage",
        reason:
          "Hot, warm and cold wallet tiers with policy-based movement between them.",
      },
      {
        label: "Crypto payment gateway development",
        href: "/services/crypto-payment-gateway-development",
        reason:
          "Merchant settlement and payout flows with automated approval rules.",
      },
      {
        label: "Exchange AML compliance",
        href: "/services/crypto-exchange-aml-compliance",
        reason:
          "Screening and monitoring alongside custody policies for withdrawals.",
      },
    ],
    links: [
      {
        label: "Multisig vs hardware vs MPC wallets",
        href: "/comparison/multisig-vs-hardware-vs-mpc-wallet",
        kind: "Comparison",
      },
      {
        label: "White-label vs custom crypto exchange",
        href: "/comparison/crypto-exchange-white-label-vs-custom",
        kind: "Comparison",
      },
      {
        label: "Integrating Ledger and Trezor in a Web3 app",
        href: "/blogs/integrate-ledger-trezor-web3-app",
        kind: "Article",
      },
    ],
    relatedSlugs: [
      "partners-aws-blockchain",
      "blockchain-partner-magic-privy",
      "partners-blockchain-legal-counsel",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "With multi-party computation (MPC), a signing key is split into shares held by separate parties, and the complete key is never assembled. Fireblocks uses its MPC-CMP protocol. By default, Fireblocks' cloud holds two key shares and the client holds one on its own device or co-signer. A policy engine, the Transaction Authorization Policy (TAP), decides which transactions sign automatically and which need human approval.",
      },
      {
        type: "heading",
        text: "How Fireblocks Custody Works",
      },
      {
        type: "heading",
        text: "Key shares:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Signing needs a joint computation between share holders, so no single server or person can move funds. Fireblocks documents that shares can be refreshed without changing wallet addresses, which avoids a deposit-address migration after a suspected compromise.",
      },
      {
        type: "heading",
        text: "Transaction Authorization Policy:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Rules decide by amount, destination and asset who must approve a transfer. Example: transfers under $10,000 to allowlisted addresses sign automatically; transfers over $100,000 need two human approvers.",
      },
      {
        type: "heading",
        text: "API Co-Signer:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "For automated withdrawals, the API Co-Signer holds the client share and signs without a person in the loop. It runs on AWS Nitro, Azure or IBM, and a callback handler lets your own service approve or reject each request, for example after an AML check.",
      },
      {
        type: "heading",
        text: "Designing the Vault Structure",
      },
      {
        type: "paragraph",
        text: "Vault accounts can be segregated (one per user) or omnibus (pooled), with policies applied per vault. Segregated vaults simplify attribution but multiply vault counts and cost. Omnibus vaults need an internal ledger and reconciliation. Fireblocks says it supports more than 150 chains; check its current asset list for each token and network you plan to list.",
      },
      {
        type: "heading",
        text: "Integration Example",
      },
      {
        type: "paragraph",
        text: "We build and test against the Fireblocks Sandbox first, where assets use testnet IDs such as `ETH_TEST5` and `BTC_TEST`:",
      },
      {
        type: "code",
        text: "import { readFileSync } from 'fs';\nimport { Fireblocks, BasePath } from '@fireblocks/ts-sdk';\n\nconst fireblocks = new Fireblocks({\n  apiKey: process.env.FIREBLOCKS_API_KEY,\n  secretKey: readFileSync(process.env.FIREBLOCKS_SECRET_KEY_PATH, 'utf8'),\n  basePath: BasePath.Sandbox, // switch to production only after testing\n});\n\n// Sandbox asset IDs; production uses mainnet IDs such as 'ETH' and 'BTC'\nconst ASSETS = ['ETH_TEST5', 'BTC_TEST'];\n\nasync function createUserVault(userId) {\n  const vault = await fireblocks.vaults.createVaultAccount({\n    createVaultAccountRequest: { name: `user_${userId}`, hiddenOnUI: false },\n  });\n\n  for (const assetId of ASSETS) {\n    await fireblocks.vaults.createVaultAccountAsset({\n      vaultAccountId: vault.data.id,\n      assetId,\n    });\n  }\n\n  return vault.data;\n}",
      },
      {
        type: "heading",
        text: "Cost and Alternatives",
      },
      {
        type: "paragraph",
        text: "As of December 2026, Fireblocks lists an Essentials plan at $999 per month, with custom plans starting at $36,000 per year that depend on volume, vaults and features. Compare that with the cost of building, auditing and staffing your own MPC or HSM setup. Alternatives include institutional custodians such as Copper, BitGo and Anchorage Digital, self-managed MPC or HSM key management, and multisig smart accounts such as Safe for treasuries. Fireblocks acquired the embedded-wallet company Dynamic in October 2025 and now points embedded-wallet use cases there.",
      },
    ],
    faqs: [
      {
        question:
          "Can users on our exchange withdraw directly to hardware wallets?",
        answer:
          "Yes. A withdrawal goes to a blockchain address, and a hardware wallet address is no different on-chain from any other address. Your Fireblocks policy rules can require extra approval above set thresholds, whatever the destination.",
      },
      {
        question: "Should we use segregated or omnibus vaults?",
        answer:
          "Segregated vaults suit custodians and platforms that must show per-client holdings. Omnibus vaults suit high-volume exchanges that keep balances in their own ledger, since they keep vault counts and fees down. Many exchanges use omnibus hot wallets with segregated accounts for institutional clients.",
      },
      {
        question: "Who holds the key shares in a Fireblocks setup?",
        answer:
          "By default Fireblocks' infrastructure holds two shares and your company holds one, on an approver's device or an API Co-Signer you host. Neither side can sign alone, and your policies decide when your share participates.",
      },
    ],
    cta: {
      title: "Building Exchange Custody on Fireblocks?",
      description:
        "We can build your deposit, withdrawal and policy flows against the Fireblocks API.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Exchange Services",
    },
  },
  {
    id: 8,
    slug: "blockchain-partner-chainlink",
    title: "Chainlink Partnership — Price Feeds, VRF and Automation",
    excerpt:
      "Chainlink is our default oracle for DeFi. Data Feeds vs Data Streams, the validation checks every consumer needs, and VRF, Automation and CCIP in practice.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "5 min read",
    image: "/assets/chainlink-partner.webp",
    hero: {
      badge: "PARTNER",
      title: "Chainlink Partnership — Price Feeds, VRF and Automation",
      description:
        "By default, the DeFi protocols we build read prices from Chainlink Data Feeds and use Chainlink VRF for verifiable randomness. Oracle misuse is a common cause of DeFi losses, so we add validation checks in every consuming contract and choose other oracles where Chainlink lacks coverage.",
    },
    credibility: [
      "Data Feeds",
      "Data Streams",
      "VRF v2.5",
      "CCIP token transfers",
    ],
    relationship: {
      label: "Default oracle network",
      access:
        "Chainlink services are permissionless: any contract can read Data Feeds, and VRF, Automation and CCIP are paid per use from your own subscription or contract balance. No agreement with Chainlink is required.",
      role: "We choose feeds and products, write the consuming contracts with validation checks, fund and monitor subscriptions, and test failure cases such as stale prices.",
    },
    services: [
      {
        label: "DeFi development",
        href: "/services/defi-development-company",
        reason:
          "Lending and AMM protocols whose solvency depends on validated prices.",
      },
      {
        label: "DeFi perpetuals architecture",
        href: "/services/defi-perpetuals-architecture",
        reason:
          "Low-latency pricing where pull-based Data Streams fits better than push feeds.",
      },
      {
        label: "GameFi smart contract suite",
        href: "/services/gamefi-smart-contract-suite",
        reason:
          "VRF-based randomness for loot, matchmaking and trait assignment.",
      },
      {
        label: "Cross-chain bridge security",
        href: "/services/defi-bridge-security-advanced",
        reason:
          "Rate limits and monitoring for CCIP and other cross-chain transfers.",
      },
    ],
    links: [
      {
        label: "Our oracle integration process",
        href: "/process/blockchain-oracle-integration",
        kind: "Process",
      },
      {
        label: "How to integrate Chainlink VRF",
        href: "/howto/how-to-integrate-chainlink-vrf",
        kind: "How-to",
      },
      {
        label: "Chainlink vs Band vs Pyth",
        href: "/comparison/chainlink-vs-band-vs-pyth",
        kind: "Comparison",
      },
    ],
    relatedSlugs: [
      "blockchain-partner-alchemy",
      "partners-certora",
      "blockchain-partner-openzeppelin",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Chainlink Data Feeds aggregate reports from multiple independent node operators, and update when the price moves past a deviation threshold or a heartbeat interval passes. That makes them far harder to move than a single AMM pool's spot price, which is why Chainlink is our default oracle for lending and derivatives protocols. Every consuming contract still validates each answer.",
      },
      {
        type: "heading",
        text: "Validation Checks in Every Consumer",
      },
      {
        type: "paragraph",
        text: "A single AMM pool's spot price can be moved within one transaction using a flash loan. Chainlink feeds avoid that, but they can still go stale, and on Layer 2 networks a sequencer outage can leave prices outdated:",
      },
      {
        type: "code",
        text: 'function getValidatedPrice(AggregatorV3Interface priceFeed)\n    internal view returns (int256)\n{\n    (, int256 answer, , uint256 updatedAt, ) = priceFeed.latestRoundData();\n\n    require(answer > 0, "Oracle: invalid price");\n    require(updatedAt != 0, "Oracle: incomplete round");\n    require(block.timestamp - updatedAt < HEARTBEAT_INTERVAL, "Oracle: stale price");\n\n    return answer;\n}\n\n// On L2s, also read the Chainlink L2 Sequencer Uptime Feed and reject\n// prices while the sequencer is down or within a grace period after restart.',
      },
      {
        type: "list",
        items: [
          "Never use the deprecated `latestAnswer()`, which returns no timestamp, or rely on `answeredInRound`",
          "Set the staleness limit from each feed's own heartbeat, not one global value",
          "Chainlink has frozen the network list for L2 Sequencer Uptime Feeds, so confirm a feed exists on your chain before relying on this pattern",
        ],
      },
      {
        type: "heading",
        text: "A Correct Oracle Is Not Enough",
      },
      {
        type: "paragraph",
        text: "The Mango Markets loss in October 2022 is often blamed on oracles, but its oracles reported the market price correctly. The attacker pushed up MNGO's price on thinly traded spot markets and then borrowed against the inflated collateral. The lesson for protocol design is to cap positions and collateral for illiquid assets, whatever oracle you use.",
      },
      {
        type: "heading",
        text: "Chainlink Products We Integrate",
      },
      {
        type: "heading",
        text: "Data Feeds and Data Streams:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Data Feeds push prices on-chain and are free to read; they fit lending and AMM protocols. Data Streams is pull-based: the application fetches a low-latency signed report and verifies it on-chain, which suits perpetuals, options and prediction markets. Check Chainlink's feed directory for the pair, network, deviation threshold and heartbeat before designing around a feed.",
      },
      {
        type: "heading",
        text: "VRF v2.5:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Verifiable randomness for NFT traits, lotteries and game mechanics. Requests are paid from a subscription or by direct funding, and each request chooses LINK or the native token. Paying in native tokens carries a higher premium.",
      },
      {
        type: "heading",
        text: "Automation:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Time-based or condition-based contract calls, such as harvesting yield or triggering liquidations. The fee is gas used plus a premium and a fixed overhead, paid in LINK, the native token or an approved ERC-20.",
      },
      {
        type: "heading",
        text: "CCIP:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Cross-chain messaging and token transfers. The Cross-Chain Token standard lets an existing ERC-20 become cross-chain while the issuer keeps control of the token and pool contracts and sets transfer rate limits. Chainlink validates messages through a separate Risk Management Network.",
      },
      {
        type: "heading",
        text: "When We'd Use Another Oracle",
      },
      {
        type: "paragraph",
        text: "Where Chainlink has no feed for an asset on your target chain, we first check whether Data Streams covers it, then look at Pyth (pull-based; its Hermes service now requires an API key), RedStone or Chronicle. Some protocols combine two sources with a deviation check. The deciding factors are asset coverage, update model, latency needs and the oracle's track record for that asset.",
      },
    ],
    faqs: [
      {
        question: "Does Chainlink have price feeds for every token?",
        answer:
          "No. Coverage varies by network, so check Chainlink's feed directory for each asset. For long-tail tokens without a feed, options include another oracle provider or a Uniswap V3 TWAP with a window long enough to resist manipulation. Assets with no reliable price source should not be accepted as lending collateral.",
      },
      {
        question: "Should we use Data Feeds or Data Streams?",
        answer:
          "Use Data Feeds when prices only need to be fresh within the feed's deviation and heartbeat, as in most lending protocols. Use Data Streams when trades must settle at a sub-second price, as in perpetuals, and you can add the step of fetching and verifying a report in each transaction.",
      },
      {
        question: "Do we need an agreement with Chainlink to use its services?",
        answer:
          "No. Data Feeds are free to read from any contract, and VRF, Automation and CCIP are paid per use from your own subscription or contract balance. Chainlink's ecosystem programmes are aimed at projects and chains, not development agencies.",
      },
    ],
    cta: {
      title: "Integrating Chainlink in Your Protocol?",
      description:
        "We can design your oracle checks, VRF and automation as part of the protocol build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our DeFi Services",
    },
  },
  {
    id: 9,
    slug: "blockchain-partner-openzeppelin",
    title: "OpenZeppelin Partnership — Audited Smart Contract Libraries",
    excerpt:
      "OpenZeppelin Contracts is our standard base for production Solidity. What v5 adds, correct imports in 5.5 and later, upgrade pitfalls and what replaced Defender.",
    category: "Partners",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "6 min read",
    image: "/assets/openzeppelin-partner.webp",
    hero: {
      badge: "PARTNER",
      title: "OpenZeppelin Partnership — Audited Smart Contract Libraries",
      description:
        "The production contracts we deliver start from OpenZeppelin Contracts, an MIT-licensed library of audited Solidity building blocks, rather than standard logic written from scratch. The library is open to anyone; what we add is knowing which version to pin, which modules to combine and where teams commonly misuse them.",
    },
    credibility: [
      "MIT-licensed library",
      "Audited releases",
      "ERC-7201 storage",
      "Upgrades plugins",
    ],
    relationship: {
      label: "Open-source contract library",
      access:
        "OpenZeppelin Contracts, the Upgrades plugins and its Relayer and Monitor tools are open source and free for anyone. OpenZeppelin's audits and Continuous Security Program are separate commercial services contracted directly.",
      role: "We pin an audited release, build your custom logic on it, run storage-layout checks on upgrades and prepare the combined code for an independent audit.",
    },
    services: [
      {
        label: "Smart contract development",
        href: "/services/smart-contract-development",
        reason: "Custom logic built on pinned, audited OpenZeppelin releases.",
      },
      {
        label: "Smart contract upgrade patterns",
        href: "/services/smart-contract-upgrade-patterns",
        reason:
          "UUPS, transparent and beacon proxies with storage-layout validation.",
      },
      {
        label: "Smart contract design patterns",
        href: "/services/smart-contract-design-patterns",
        reason:
          "Access control and pause designs that use AccessManager or AccessControl correctly.",
      },
      {
        label: "NFT development",
        href: "/services/nft-development-company",
        reason: "ERC-721 and ERC-1155 collections with ERC-2981 royalty info.",
      },
    ],
    links: [
      {
        label: "ERC-20 vs ERC-721 vs ERC-1155",
        href: "/comparison/erc20-vs-erc721-vs-erc1155",
        kind: "Comparison",
      },
      {
        label: "Hardhat vs Foundry",
        href: "/comparison/hardhat-vs-foundry",
        kind: "Comparison",
      },
      {
        label: "Admin keys and multisig governance",
        href: "/blogs/smart-contract-admin-keys-multisig-governance",
        kind: "Article",
      },
    ],
    relatedSlugs: [
      "partners-trail-of-bits",
      "partners-certora",
      "blockchain-partner-chainlink",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "OpenZeppelin Contracts is an MIT-licensed library of audited Solidity implementations: token standards (ERC-20, ERC-721, ERC-1155, ERC-2981), access control (Ownable, AccessControl, AccessManager), security utilities (ReentrancyGuard, Pausable), governance (Governor, TimelockController) and proxies (UUPS, Transparent, Beacon). The latest stable release is v5.7.0 (July 2026). Building on it reduces the custom code that needs review.",
      },
      {
        type: "heading",
        text: "What v5 Changed",
      },
      {
        type: "list",
        items: [
          "5.0: AccessManager (a central permission contract with execution delays) and ERC-7201 namespaced storage for upgradeable contracts; Solidity 0.8.20 or later",
          "5.1: ReentrancyGuardTransient, which uses transient storage for cheaper reentrancy locks; Solidity 0.8.21 or later",
          "5.4 and 5.5: some modules, including Governor and SignatureChecker, need Solidity 0.8.24",
          "5.5: ReentrancyGuard is imported from the main package even in upgradeable contracts",
          "5.6: proxies must be initialised when they are deployed",
        ],
      },
      {
        type: "paragraph",
        text: "Ownable2Step dates from v4.8 and remains the safer choice over Ownable. Install the npm `latest` tag, which is the audited release; `@dev` builds are unaudited. Foundry users should pin a tagged release rather than `master`.",
      },
      {
        type: "heading",
        text: "Common Mistakes When Extending OpenZeppelin",
      },
      {
        type: "list",
        items: [
          "Calling `_mint()` without enforcing a supply cap (use ERC20Capped or add a check)",
          "Using `Ownable` where a mistyped `transferOwnership()` is unrecoverable (Ownable2Step prevents this)",
          "Upgrading a proxy deployed on v4 to a v5 implementation: storage layouts differ, and OpenZeppelin says upgrading a live contract across major releases is never safe",
          "Calling `_safeMint()` in a loop without reentrancy protection (it calls back into contract recipients)",
          "Missing a `supportsInterface()` override when inheriting from multiple standards",
          "Following v4 tutorials on a v5 codebase, or mixing imports from both",
        ],
      },
      {
        type: "heading",
        text: "Our Standard v5 Imports",
      },
      {
        type: "code",
        text: '// Governance token\nimport "@openzeppelin/contracts/token/ERC20/ERC20.sol";\nimport "@openzeppelin/contracts/token/ERC20/extensions/ERC20Votes.sol";\nimport "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";\nimport "@openzeppelin/contracts/access/Ownable2Step.sol";\n\n// Upgradeable DeFi protocol (5.5 and later)\nimport "@openzeppelin/contracts/proxy/utils/UUPSUpgradeable.sol";\nimport "@openzeppelin/contracts/utils/ReentrancyGuard.sol";\nimport "@openzeppelin/contracts-upgradeable/access/AccessControlUpgradeable.sol";\nimport "@openzeppelin/contracts-upgradeable/utils/PausableUpgradeable.sol";',
      },
      {
        type: "paragraph",
        text: "From 5.5, `ReentrancyGuard` comes from `@openzeppelin/contracts`, and the `UUPSUpgradeable` in contracts-upgradeable is only a deprecated alias of the main-package version.",
      },
      {
        type: "heading",
        text: "Operations After Defender",
      },
      {
        type: "paragraph",
        text: "OpenZeppelin retired the hosted Defender service on 1 July 2026 and moved its effort to the open-source, self-hostable Relayer and Monitor. We use those, or equivalent monitoring, for transaction relaying and on-chain alerts instead of recommending Defender. S&P Global completed its acquisition of OpenZeppelin on 26 October 2026; the library remains MIT-licensed.",
      },
      {
        type: "heading",
        text: "When We'd Use Something Else",
      },
      {
        type: "paragraph",
        text: "Gas-focused libraries such as Solady implement many of the same standards with heavier use of inline assembly. We consider them for gas-critical paths after reviewing the specific functions used, and often keep OpenZeppelin for access control and proxies in the same codebase.",
      },
    ],
    faqs: [
      {
        question:
          "Does using OpenZeppelin mean our code is automatically safe?",
        answer:
          "No. OpenZeppelin provides audited base implementations. The code that extends those bases, and the way the pieces are combined, needs its own independent audit before launch.",
      },
      {
        question:
          "Can we upgrade an existing v4-based proxy to OpenZeppelin v5?",
        answer:
          "Not safely. OpenZeppelin says major releases should be assumed incompatible, and v5 moved upgradeable contracts to ERC-7201 namespaced storage, so a v5 implementation does not match a v4 proxy's storage layout. Options are staying on v4 for that system or deploying new v5 contracts and migrating state.",
      },
      {
        question:
          "What should we use now that OpenZeppelin Defender is retired?",
        answer:
          "OpenZeppelin's open-source Relayer and Monitor cover transaction relaying and on-chain alerts, and you host them yourself. Teams that prefer a managed service can use another monitoring provider; the contracts themselves do not depend on either.",
      },
    ],
    cta: {
      title: "Building on OpenZeppelin?",
      description:
        "We can build your contracts on a pinned OpenZeppelin release and prepare them for an independent audit.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Smart Contract Services",
    },
  },
];

export default partnersData;
