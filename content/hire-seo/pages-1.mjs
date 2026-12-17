// Hire pages, group 1: general, startup and exchange roles.
// Merged into data/hire.js by scripts in the scratchpad; see README.md.

export default [
  {
    slug: "hire-blockchain-developer",
    roleName: "Blockchain Developer",
    title: "Hire a Blockchain Developer — Match the Role to Your Project",
    excerpt:
      "\"Blockchain developer\" covers several different jobs. How to tell which one your project needs, what each builds, and how to check a candidate's real experience.",
    readTime: "7 min read",
    hero: {
      badge: "HIRE",
      title: "Hire a Blockchain Developer — Match the Role to Your Project",
      description:
        "Job boards use \"blockchain developer\" for people who write smart contracts, people who build dApp front ends, and people who run nodes or write protocol code. These are different jobs. Start by naming the work, then hire the role that does it.",
    },
    credibility: [
      "Role-by-project map",
      "Chain-specific skills",
      "Shipped-code checks",
      "In-house vs team",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "To hire the right blockchain developer, describe the work before the title. Contracts that hold funds need a smart contract developer and an external audit. A user-facing app needs a Web3 full-stack developer. A permissioned network needs an enterprise developer for Hyperledger Fabric or Besu. A new chain or runtime needs a protocol engineer. Then test the candidate on the chain and tooling you will actually use.",
      },
      {
        type: "heading",
        text: "Which Blockchain Developer Does Your Project Need?",
      },
      {
        type: "table",
        headers: ["If you are building…", "Hire for this role", "Core skills to test"],
        rows: [
          [
            "Token, vault, lending or other contracts that hold value",
            "Smart contract developer (Solidity, Rust or Move)",
            "Contract architecture, testing, upgrade safety, security patterns",
          ],
          [
            "A web or mobile app that users connect a wallet to",
            "Web3 full-stack developer",
            "Wallet connection, transaction UX, indexing, RPC reliability",
          ],
          [
            "A shared ledger between companies",
            "Enterprise blockchain developer",
            "Fabric chaincode or Besu, identity and permissioning, ERP integration",
          ],
          [
            "Your own chain, rollup or runtime",
            "Protocol / core engineer",
            "Consensus, networking, Rust or Go systems programming",
          ],
          [
            "A trading venue",
            "Exchange engineers",
            "Matching engine, custody, ledger, compliance integrations",
          ],
        ],
      },
      {
        type: "heading",
        text: "Core Developers vs Application Developers",
      },
      {
        type: "paragraph",
        text: "Core (protocol) developers work on the chain itself: client software, consensus, peer-to-peer networking and the virtual machine. Very few products need one. Application developers build on an existing chain: smart contracts, the services that index and serve chain data, and the interfaces people use. Almost every business project needs application developers, and hiring a protocol engineer for application work usually means paying for skills the project never uses.",
      },
      {
        type: "heading",
        text: "The Chain Decides the Skill Set",
      },
      {
        type: "list",
        items: [
          "EVM chains (Ethereum, Base, Arbitrum, Polygon, BNB Chain, Avalanche C-Chain): Solidity, Foundry or Hardhat, OpenZeppelin Contracts",
          "Solana: Rust, the Anchor framework, Solana's account model and compute budget",
          "Polkadot: Rust and the Polkadot SDK (formerly Substrate) for runtimes",
          "Hyperledger Fabric: Go, Java or JavaScript chaincode, plus certificate and channel management",
          "Sui and Aptos: the Move language and its object or resource model",
        ],
      },
      {
        type: "paragraph",
        text: "Experience transfers only partly between these groups. A strong Solidity engineer still needs time to learn Solana's account model or Fabric's endorsement policies, so screen on the stack you have chosen, not on blockchain experience in general.",
      },
      {
        type: "heading",
        text: "How to Check a Candidate's Experience",
      },
      {
        type: "list",
        items: [
          "Ask for deployed contract addresses or repositories, then confirm on a block explorer that the source is verified and the contracts have real usage",
          "Ask which audit reports cover their code and how they fixed the findings",
          "Give a short paid exercise on your stack: a small feature with tests, or a code review with planted bugs",
          "Ask them to explain a past design trade-off, such as why a contract is or is not upgradeable",
        ],
      },
      {
        type: "heading",
        text: "In-House Hire or Delivery Team?",
      },
      {
        type: "paragraph",
        text: "An in-house hire makes sense when blockchain is a permanent part of the product and you can support at least two engineers, so no single person holds all the knowledge. A delivery team suits a defined build, an early product that may change direction, or work that needs several specialists for a short time. We run projects as fixed-scope builds, dedicated teams or advisory retainers, and we can also help you write the job description and interview plan for an in-house hire.",
      },
    ],
    faqs: [
      {
        question: "How many blockchain developers does a typical project need?",
        answer:
          "It depends on the parts involved. A single-contract project with a simple interface can run with one smart contract developer and one front-end developer, plus an external audit. Anything handling significant funds, multiple chains or custom infrastructure needs more roles, and a second reviewer for every contract change.",
      },
      {
        question: "Can a full-stack web developer move into blockchain development?",
        answer:
          "Yes, especially into Web3 front-end and back-end work, where most skills carry over. Smart contract work is a bigger step because deployed code is hard to change and holds value, so new contract developers should work under review from someone who has shipped audited contracts.",
      },
      {
        question: "Should we hire for one chain or for multi-chain experience?",
        answer:
          "Hire for the chain you will launch on. Multi-chain experience matters only if you will deploy on several chains from the start, and even then the deployment and messaging design matters more than familiarity with many chains.",
      },
    ],
    services: [
      {
        label: "Blockchain development services",
        href: "/services/blockchain-development-services",
        note: "End-to-end builds when you need several roles at once.",
      },
      {
        label: "Blockchain project planning",
        href: "/services/blockchain-project-planning",
        note: "Defining the work and the roles before anyone is hired.",
      },
      {
        label: "Smart contract development",
        href: "/services/smart-contract-development",
        note: "The most common role projects need first.",
      },
      {
        label: "Blockchain engineering",
        href: "/services/blockchain-engineering",
        note: "Infrastructure, nodes and integration work beyond contracts.",
      },
    ],
    links: [
      { label: "Blockchain developer learning path", href: "/resources/blockchain-developer-learning-path", note: "Guide" },
      { label: "Solidity vs Rust for smart contracts", href: "/comparison/solidity-vs-rust-smart-contracts", note: "Comparison" },
      { label: "Blockchain development cost", href: "/cost/blockchain-development-cost", note: "Cost guide" },
    ],
    relatedSlugs: [
      "hire-smart-contract-developer",
      "hire-web3-developer",
      "hire-blockchain-developer-startup",
    ],
    cta: {
      title: "Not Sure Which Role You Need?",
      description:
        "Describe what you are building and we will tell you which roles the project needs.",
      primaryText: "Discuss Your Project",
      secondaryText: "Browse All Hiring Guides",
    },
  },
  {
    slug: "hire-blockchain-developer-startup",
    roleName: "Startup Blockchain Developer",
    title: "Hiring Blockchain Developers for a Startup — By Funding Stage",
    excerpt:
      "When an early-stage startup should hire a blockchain engineer, when to use a delivery team instead, and what a non-technical founder should own from day one.",
    readTime: "6 min read",
    hero: {
      badge: "HIRE",
      title: "Hiring Blockchain Developers for a Startup — By Funding Stage",
      description:
        "A startup's first blockchain engineer shapes the architecture, the security posture and the codebase every later hire inherits. This guide covers when to make that hire, what to build first, and how founders without a technical background can stay in control.",
    },
    credibility: [
      "Stage-based hiring",
      "MVP scoping",
      "Founder-owned keys",
      "Handover-ready code",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Before product-market fit, most startups are better served by a scoped build than a full-time blockchain hire: the requirements will change, and one engineer becomes a single point of failure. Hire in-house once blockchain is clearly core to the product and you can fund at least a lead engineer plus a reviewer. At every stage, the company, not the developer, should own the repositories, deployer keys and admin roles.",
      },
      {
        type: "heading",
        text: "What to Do at Each Stage",
      },
      {
        type: "heading",
        text: "Before funding or validation:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Test whether the product needs a blockchain at all. Many ideas work with a database and only need a chain for one feature, such as a token, a payment rail or a public audit trail. A short discovery engagement and a narrow prototype on a testnet answer that faster than a hire.",
      },
      {
        type: "heading",
        text: "First funding:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Bring in senior technical direction, either a hired lead or an advisory arrangement, to own architecture decisions, and use outside developers for the build. The lead's job is to keep the system simple enough to audit and to make sure the knowledge stays in the company.",
      },
      {
        type: "heading",
        text: "Growing team:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Hire an in-house lead and at least one more engineer so every contract change gets a second reviewer. Keep external audits for each significant release; an in-house team reviewing its own code is not an independent audit.",
      },
      {
        type: "heading",
        text: "What to Build First",
      },
      {
        type: "list",
        items: [
          "Put only what must be trustless on-chain; keep the rest in a normal backend you can change",
          "Prefer audited libraries and existing standards (ERC-20, ERC-721, ERC-4626) over custom mechanisms",
          "Launch with limits, such as deposit caps and a pause function held by a multisig, then relax them as the code proves itself",
          "Budget for an audit before mainnet; it often takes longer to schedule than the build",
        ],
      },
      {
        type: "heading",
        text: "What Founders Should Own From Day One",
      },
      {
        type: "list",
        items: [
          "The GitHub organisation and every repository, with developers added as members",
          "Deployer and admin keys, ideally behind a multisig such as Safe where the founders hold signing keys",
          "RPC, hosting and indexing accounts in the company's name",
          "Written architecture notes and a runbook, so another team can take over",
        ],
      },
      {
        type: "paragraph",
        text: "These controls matter more than any interview question: they keep the company safe if a developer leaves or a vendor relationship ends. We work on fixed-scope proposals with a technical specification agreed before code is written, which suits startups that need a defined first release.",
      },
    ],
    faqs: [
      {
        question: "Should a blockchain developer be our first engineering hire?",
        answer:
          "Usually not. Most early products are mostly ordinary software, such as accounts, payments and dashboards, with a smaller blockchain component. A strong generalist plus specialist help for the contracts often covers more ground than a blockchain specialist alone.",
      },
      {
        question: "How can a non-technical founder evaluate a blockchain developer?",
        answer:
          "Check shipped work you can verify: deployed contracts with verified source on a block explorer, and audit reports that name their code. Ask an independent senior engineer to join one interview, and agree in writing that the company owns code, accounts and keys.",
      },
      {
        question: "Is it risky to outsource our MVP's smart contracts?",
        answer:
          "It is manageable if you own the repositories and keys, insist on tests and documentation, and get an independent audit. The main risk is a codebase only the vendor understands, so ask for architecture notes and a handover session as deliverables.",
      },
    ],
    services: [
      {
        label: "Blockchain development for startups",
        href: "/services/blockchain-development-startups",
        note: "Scoped MVP builds for early-stage teams.",
      },
      {
        label: "Blockchain consulting",
        href: "/services/blockchain-consulting",
        note: "Checking whether the product needs a chain before you hire.",
      },
      {
        label: "Blockchain project planning",
        href: "/services/blockchain-project-planning",
        note: "Turning the idea into a specification and release plan.",
      },
      {
        label: "Post-launch support",
        href: "/services/blockchain-post-launch-support",
        note: "Monitoring and fixes after the first release, before you hire in-house.",
      },
    ],
    links: [
      { label: "How to scope a DeFi protocol MVP", href: "/blogs/how-to-scope-a-defi-protocol-mvp", note: "Article" },
      { label: "Admin keys and multisig governance", href: "/blogs/smart-contract-admin-keys-multisig-governance", note: "Article" },
      { label: "Blockchain development cost estimator", href: "/calculators/blockchain-development-cost-estimator", note: "Calculator" },
    ],
    relatedSlugs: [
      "hire-blockchain-developer",
      "hire-web3-developer",
      "hire-smart-contract-auditor",
    ],
    cta: {
      title: "Planning Your First Blockchain Build?",
      description:
        "We can scope a first release your team can own and extend.",
      primaryText: "Discuss Your Project",
      secondaryText: "Browse All Hiring Guides",
    },
  },
  {
    slug: "hire-crypto-exchange-developer",
    roleName: "Crypto Exchange Developer",
    title: "Hire Crypto Exchange Developers — Matching Engine, Custody and APIs",
    excerpt:
      "The engineering roles inside a centralized crypto exchange: what matching engine, custody, ledger and API engineers build, and the questions that expose real experience.",
    readTime: "7 min read",
    hero: {
      badge: "HIRE",
      title: "Hire Crypto Exchange Developers — Matching Engine, Custody and APIs",
      description:
        "A centralized exchange is several systems that must agree to the cent: an order-matching engine, an internal ledger, wallet and custody services, and the APIs traders hit. Each needs a different engineer. Here is what each one builds and how to test for it.",
    },
    credibility: [
      "Matching engine design",
      "Deposit and withdrawal flows",
      "Double-entry ledger",
      "REST, WebSocket and FIX",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Exchange developers fall into four specialisms: matching engine engineers (deterministic, low-latency order books), custody engineers (deposit detection, withdrawals, hot and cold wallets), ledger engineers (double-entry balances that reconcile with the chain) and API engineers (REST, WebSocket and often FIX for institutions). Hire for the system you are building, and test each candidate on failure cases, not just the happy path.",
      },
      {
        type: "heading",
        text: "Matching Engine Engineer",
      },
      {
        type: "paragraph",
        text: "Builds the order book and the logic that pairs orders, usually with price-time priority. The engine must be deterministic: replaying the same input events must produce exactly the same trades, which is how exchanges recover from crashes and prove correctness. Prices and quantities use fixed-point integers or decimal types, never floating point.",
      },
      {
        type: "list",
        items: [
          "Ask: how do you rebuild the order book after a crash without double-filling an order?",
          "Ask: how do you handle self-trade prevention and post-only orders?",
          "Look for: event sourcing or a sequenced input log, and load testing at peak order rates",
        ],
      },
      {
        type: "heading",
        text: "Custody and Wallet Engineer",
      },
      {
        type: "paragraph",
        text: "Builds deposit detection, withdrawal processing and the movement of funds between hot, warm and cold storage, often on top of an MPC or HSM custody platform. The hard problems are chain-specific: confirmation depth, block reorganisations, memo or tag fields on some chains, and stuck transactions that need fee bumping.",
      },
      {
        type: "list",
        items: [
          "Ask: a deposit appears in a block that is later reorganised away. What happens to the user's balance?",
          "Ask: how do you stop a compromised API server from draining the hot wallet?",
          "Look for: per-chain confirmation policies, withdrawal limits and approval rules, address allowlists",
        ],
      },
      {
        type: "heading",
        text: "Ledger and Reconciliation Engineer",
      },
      {
        type: "paragraph",
        text: "Owns the internal accounting that every other system writes to. User balances live in a double-entry ledger, not in wallet balances, and must reconcile against on-chain holdings and custodian statements every day. Mistakes here create losses that no one notices until withdrawals fail.",
      },
      {
        type: "heading",
        text: "API and Market Data Engineer",
      },
      {
        type: "paragraph",
        text: "Builds the REST and WebSocket APIs for trading and market data, and often a FIX gateway for institutional clients. Key concerns are authentication with signed requests, rate limiting per key, idempotent order submission so a retried request cannot create two orders, and sequence numbers so clients can detect missed market data messages.",
      },
      {
        type: "heading",
        text: "Compliance Integration Developer",
      },
      {
        type: "paragraph",
        text: "Connects onboarding to identity verification providers, screens deposit and withdrawal addresses with blockchain analytics tools, and exchanges originator and beneficiary data with other providers to meet the FATF Travel Rule. Which controls are required depends on the licences the exchange holds, so this developer works from counsel's requirements.",
      },
    ],
    faqs: [
      {
        question: "Which programming language should a matching engine use?",
        answer:
          "Teams use Go, Rust, C++ and Java successfully. The language matters less than determinism, careful memory and concurrency handling, and testing under realistic load. Choose the language your team can maintain and hire engineers who have run an engine in production in it.",
      },
      {
        question: "Can one developer build a crypto exchange?",
        answer:
          "Not a production exchange. The matching engine, custody, ledger, APIs and compliance integrations each need specialist attention, and the system must be operated around the clock once live. One developer can build a prototype for testing ideas.",
      },
      {
        question: "Should we build custody ourselves or use a custody platform?",
        answer:
          "Most new exchanges integrate an MPC custody platform rather than building key management from scratch, because building, auditing and operating it safely is a large ongoing effort. Your custody engineer then focuses on the deposit, withdrawal and reconciliation flows around it.",
      },
    ],
    services: [
      {
        label: "Crypto exchange development",
        href: "/services/crypto-exchange-development",
        note: "Full exchange builds covering all four specialisms.",
      },
      {
        label: "Exchange market microstructure",
        href: "/services/crypto-exchange-market-microstructure",
        note: "Order types, fees and matching rules for the engine.",
      },
      {
        label: "Exchange cold storage",
        href: "/services/crypto-exchange-cold-storage",
        note: "Hot, warm and cold wallet design for custody engineers.",
      },
      {
        label: "Institutional exchange features",
        href: "/services/crypto-exchange-institutional-features",
        note: "FIX connectivity, sub-accounts and reporting for institutions.",
      },
    ],
    links: [
      { label: "How a crypto exchange matching engine works", href: "/process/crypto-exchange-matching-engine", note: "Process" },
      { label: "CEX vs DEX", href: "/comparison/crypto-exchange-cex-vs-dex", note: "Comparison" },
      { label: "Fireblocks MPC custody", href: "/partners/blockchain-partner-fireblocks", note: "Partner" },
    ],
    relatedSlugs: [
      "hire-crypto-exchange-engineering-team",
      "hire-smart-contract-auditor",
      "hire-defi-developer",
    ],
    cta: {
      title: "Building Exchange Infrastructure?",
      description:
        "Tell us which part of the exchange you need engineers for.",
      primaryText: "Discuss Your Project",
      secondaryText: "Browse All Hiring Guides",
    },
  },
  {
    slug: "hire-crypto-exchange-engineering-team",
    roleName: "Crypto Exchange Engineering Team",
    title: "Hire a Crypto Exchange Engineering Team — Roles, Phases and Ownership",
    excerpt:
      "How to staff a whole crypto exchange build: which roles to add in which phase, build vs white-label vs custody platform, and what must be in place before launch.",
    readTime: "6 min read",
    hero: {
      badge: "HIRE",
      title: "Hire a Crypto Exchange Engineering Team — Roles, Phases and Ownership",
      description:
        "An exchange team changes shape as the project moves from design to launch to live operation. This guide covers which roles you need in each phase, which parts to build or buy, and what the team must hand over so you can run the exchange.",
    },
    credibility: [
      "Phase-by-phase staffing",
      "Build vs white-label",
      "Licence-driven scope",
      "24/7 operations planning",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Staff an exchange in phases. Design needs an architect, a compliance lead working with counsel, and a security engineer. The build adds matching engine, custody, ledger, API, front-end and QA engineers. Before launch you need SRE and on-call coverage, because an exchange cannot go offline at night. Decide early which parts you will buy, such as custody or identity checks, since that changes who you hire.",
      },
      {
        type: "heading",
        text: "Team Shape by Phase",
      },
      {
        type: "table",
        headers: ["Phase", "Roles to add", "Main output"],
        rows: [
          [
            "Design",
            "Exchange architect, compliance lead (with counsel), security engineer",
            "Architecture, licence-driven feature list, threat model",
          ],
          [
            "Core build",
            "Matching engine, custody, ledger and API engineers; front-end; QA",
            "Working exchange on testnets and staging",
          ],
          [
            "Pre-launch",
            "SRE / DevOps, security testing, support tooling",
            "Load tests, penetration test, runbooks, incident process",
          ],
          [
            "Live operation",
            "On-call rotation, market operations, compliance analysts",
            "Uptime, daily reconciliation, monitoring and reporting",
          ],
        ],
      },
      {
        type: "heading",
        text: "Build, White-Label or Platform?",
      },
      {
        type: "paragraph",
        text: "A white-label exchange gives the fastest start but limits how far you can change the matching rules, fee model and user experience, and ties you to the vendor's roadmap. A custom build costs more up front but lets you own the core. Many teams take a middle path: build the exchange core and front end, and integrate specialist platforms for custody, identity verification and transaction screening. Each choice removes some roles from your hiring plan and adds vendor-management work.",
      },
      {
        type: "heading",
        text: "Licences Shape the Engineering Scope",
      },
      {
        type: "paragraph",
        text: "Where you operate decides what the team must build: identity checks, transaction monitoring, Travel Rule messaging, reporting and record-keeping. In the United States that can mean FinCEN registration and state money transmitter licences; in the EU, authorisation under MiCA. Settle the licensing plan with counsel before the build phase, because adding controls late usually means reworking onboarding and withdrawal flows.",
      },
      {
        type: "heading",
        text: "What the Team Must Hand Over",
      },
      {
        type: "list",
        items: [
          "Infrastructure as code for every environment, in your cloud accounts",
          "Runbooks for incidents such as a stuck withdrawal queue, a chain halt or a suspected key compromise",
          "Reconciliation reports and the scripts that produce them",
          "Architecture documents and an on-call guide your own staff can follow",
        ],
      },
      {
        type: "paragraph",
        text: "We can provide a dedicated team for the build and launch phases, and plan the handover to your own operations staff from the start.",
      },
    ],
    faqs: [
      {
        question: "How many engineers does a crypto exchange team need?",
        answer:
          "It depends on how much you buy rather than build, how many chains and order types you support, and your licensing obligations. Plan by role rather than headcount: every system in the phase table needs an owner, and live operation needs enough people for a sustainable on-call rotation.",
      },
      {
        question: "Can we start with a white-label exchange and move to a custom build later?",
        answer:
          "Yes, but plan the exit early. Make sure you can export user, balance and order history data, and that users' deposit addresses can be migrated or retired cleanly. Without that, a later migration becomes a risky one-day cutover.",
      },
      {
        question: "Which roles should stay in-house after launch?",
        answer:
          "Keep ownership of operations, security and compliance in-house: on-call engineering, reconciliation, and the people who approve withdrawals and handle incidents. Feature development can continue with an outside team if your staff own the code and infrastructure.",
      },
    ],
    services: [
      {
        label: "Crypto exchange development",
        href: "/services/crypto-exchange-development",
        note: "Dedicated team for the build and launch phases.",
      },
      {
        label: "Exchange regulatory strategy",
        href: "/services/crypto-exchange-regulatory-strategy",
        note: "Turning the licensing plan into engineering scope.",
      },
      {
        label: "Exchange KYC and AML",
        href: "/services/crypto-exchange-kyc-aml",
        note: "Identity and screening integrations for the compliance workstream.",
      },
      {
        label: "Exchange customer support",
        href: "/services/crypto-exchange-customer-support",
        note: "Support tooling the operations team needs at launch.",
      },
    ],
    links: [
      { label: "White-label vs custom crypto exchange", href: "/comparison/crypto-exchange-white-label-vs-custom", note: "Comparison" },
      { label: "How to start a crypto exchange", href: "/howto/how-to-start-crypto-exchange", note: "How-to" },
      { label: "Crypto exchange development cost", href: "/cost/crypto-exchange-development-cost", note: "Cost guide" },
    ],
    relatedSlugs: [
      "hire-crypto-exchange-developer",
      "hire-smart-contract-auditor",
      "hire-enterprise-blockchain-developer",
    ],
    cta: {
      title: "Staffing an Exchange Build?",
      description:
        "We can plan the team by phase and provide the engineers for the build.",
      primaryText: "Discuss Your Project",
      secondaryText: "Browse All Hiring Guides",
    },
  },
];
