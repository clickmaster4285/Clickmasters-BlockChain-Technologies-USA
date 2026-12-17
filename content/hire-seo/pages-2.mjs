// Hire pages, group 2: contract, DeFi, NFT, Web3 and game roles.

const CTA_SECONDARY = "Browse All Hiring Guides";

export default [
  {
    slug: "hire-solidity-developer",
    roleName: "Solidity Developer",
    title: "Hire Solidity Developers — EVM Skills and How to Test Them",
    excerpt:
      "What a Solidity developer should know in 2026: compiler versions, storage layout, gas, Foundry or Hardhat testing, and EIP-7702. Plus vetting exercises that work.",
    readTime: "7 min read",
    hero: {
      badge: "HIRE",
      title: "Hire Solidity Developers — EVM Skills and How to Test Them",
      description:
        "Solidity is the main language for Ethereum and other EVM chains. Writing code that compiles is easy; writing contracts that stay safe under adversarial use, stay within gas limits and survive upgrades is the actual job. Here is what to test for.",
    },
    credibility: [
      "Solidity 0.8 and 0.9",
      "Storage layout and gas",
      "Foundry and Hardhat",
      "EIP-7702 awareness",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "A production Solidity developer should know how the EVM stores data, how to write fuzz and invariant tests in Foundry or Hardhat, the standard vulnerability classes, and how upgradeable storage layouts work. They should also keep up with the compiler: Solidity 0.9.0 (December 2026) is the first breaking release since 0.8.0. Test candidates with a code review of planted bugs and a short tested feature, not with trivia.",
      },
      {
        type: "heading",
        text: "Language and Compiler Knowledge",
      },
      {
        type: "list",
        items: [
          "Version awareness: 0.9.0 removes ABI coder v1, virtual modifiers and old EVM targets, so a developer should know what an upgrade from 0.8.x involves",
          "Custom errors, including custom errors in `require` (available since 0.8.26), instead of revert strings",
          "Transient storage for per-transaction state such as reentrancy locks",
          "When via-IR compilation helps and how it changes optimisation and debugging",
          "Following the compiler's published bug list and security alerts for the version they pin",
        ],
      },
      {
        type: "heading",
        text: "EVM Internals That Separate Senior Developers",
      },
      {
        type: "paragraph",
        text: "Senior developers can explain storage slot packing and why reordering variables changes gas, how `delegatecall` executes code in the caller's storage (the basis of proxies), why storage layouts must not change between upgradeable versions, and when inline assembly is justified. They also know which security assumptions have changed: with EIP-7702, an address that looks like a normal wallet can run contract code, so checks such as `msg.sender == tx.origin` no longer prove the caller is a person.",
      },
      {
        type: "heading",
        text: "Testing and Tooling",
      },
      {
        type: "paragraph",
        text: "Foundry reached its first stable release (v1.0) in 2025, and Hardhat 3 supports tests written in Solidity alongside TypeScript tests. Either is fine; what matters is the kind of tests. Look for fuzz tests on inputs, invariant tests that state what must always be true (\"total shares equal the sum of balances\"), mainnet-fork tests for integrations, and static analysis with Slither in CI.",
      },
      {
        type: "heading",
        text: "A Vetting Process That Works",
      },
      {
        type: "list",
        items: [
          "Review shipped code first: verified contracts on a block explorer and any audit reports that cover them",
          "Code review exercise: a small vault or token with three planted bugs, such as a reentrancy path, a rounding error and a missing access check; ask for severity and fixes",
          "Build exercise: add a feature with a fuzz test and one invariant, using your toolchain",
          "Discussion: how they would make the contract upgradeable, or why they would not",
        ],
      },
      {
        type: "heading",
        text: "Solidity or Vyper?",
      },
      {
        type: "paragraph",
        text: "Vyper is a Python-like EVM language with a smaller feature set, used by some DeFi protocols. Most libraries, tools and audit experience are built around Solidity, so hire Vyper experience only when you will maintain an existing Vyper codebase.",
      },
    ],
    faqs: [
      {
        question: "Should our contracts move to Solidity 0.9?",
        answer:
          "Not automatically. Pin a compiler version that your libraries and auditors support, and plan any move to 0.9 as a deliberate change with a full test run and review, because 0.9.0 is a breaking release. New projects should check whether their dependencies support 0.9 before adopting it.",
      },
      {
        question: "What test coverage should production Solidity have?",
        answer:
          "Line coverage alone is a weak signal. Expect full coverage of state-changing functions, plus fuzz tests on inputs, invariant tests for the core accounting and fork tests for every external protocol the contracts call. Auditors review faster, and find more, when these exist.",
      },
      {
        question: "Does a senior Solidity developer replace an audit?",
        answer:
          "No. A senior developer reduces the number of issues, but an independent review by people who did not write the code is still needed before contracts hold user funds.",
      },
    ],
    services: [
      { label: "Smart contract development", href: "/services/smart-contract-development", note: "Solidity builds with fuzz and invariant tests." },
      { label: "Smart contract upgrade patterns", href: "/services/smart-contract-upgrade-patterns", note: "Proxy design and storage-layout checks." },
      { label: "Smart contract design patterns", href: "/services/smart-contract-design-patterns", note: "Access control, pausing and accounting patterns." },
      { label: "Blockchain QA and testing strategy", href: "/services/blockchain-qa-testing-strategy", note: "Test plans and CI analysis for existing Solidity code." },
    ],
    links: [
      { label: "Solidity language glossary", href: "/glossary/solidity-language-glossary", note: "Glossary" },
      { label: "Solidity vs Vyper", href: "/comparison/solidity-vs-vyper", note: "Comparison" },
      { label: "Hardhat vs Foundry", href: "/comparison/hardhat-vs-foundry", note: "Comparison" },
    ],
    relatedSlugs: [
      "hire-smart-contract-developer",
      "hire-smart-contract-auditor",
      "hire-defi-protocol-developer",
    ],
    cta: {
      title: "Need Solidity Engineering?",
      description: "Tell us about your contracts and we will scope the work and the tests.",
      primaryText: "Discuss Your Project",
      secondaryText: CTA_SECONDARY,
    },
  },
  {
    slug: "hire-smart-contract-developer",
    roleName: "Smart Contract Developer",
    title: "Hire Smart Contract Developers — Choose the Chain, Then the Developer",
    excerpt:
      "Smart contract developers differ by chain: Solidity on EVM, Rust on Solana, Move on Sui and Aptos. How to choose, what contract architecture skills matter, and interview questions.",
    readTime: "7 min read",
    hero: {
      badge: "HIRE",
      title: "Hire Smart Contract Developers — Choose the Chain, Then the Developer",
      description:
        "\"Smart contract developer\" is not one skill set. The chain you deploy on decides the language, the security model and the tools, so settle the platform before you interview. After that, the deciding skill is contract architecture: how the system is split, upgraded, permissioned and tested.",
    },
    credibility: [
      "EVM, Solana and Move",
      "Contract architecture",
      "Upgrade and admin design",
      "Audit-ready delivery",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Pick the chain first, then hire a developer who has shipped on it: Solidity for EVM chains, Rust with Anchor for Solana, Move for Sui or Aptos, Go or Java chaincode for Hyperledger Fabric. Then test contract architecture: how they split logic across contracts, who can upgrade or pause them, how admin keys are held, and how the code is tested and prepared for an audit.",
      },
      {
        type: "heading",
        text: "Language and Security Model by Chain",
      },
      {
        type: "table",
        headers: ["Platform", "Language and framework", "What changes for the developer"],
        rows: [
          ["Ethereum and EVM chains", "Solidity (sometimes Vyper); Foundry or Hardhat", "Contracts own their storage; reentrancy and upgrade storage layout are key risks"],
          ["Solana", "Rust with Anchor (1.0 released April 2026)", "Programs are stateless and read accounts passed in; every account must be validated"],
          ["Sui", "Move", "State lives in objects with their own IDs, so ownership and object access shape the design"],
          ["Hyperledger Fabric", "Go, Java or JavaScript chaincode", "Endorsement policies and private data replace public-chain economics"],
        ],
      },
      {
        type: "heading",
        text: "Contract Architecture Skills",
      },
      {
        type: "list",
        items: [
          "Upgradeable vs immutable: when a proxy is worth its risk, and how upgrades are timelocked",
          "Admin design: which roles exist, who holds them, and how a multisig or governance process controls them",
          "Emergency controls: pausing, caps and rate limits, and who can trigger them",
          "External dependencies: oracles, bridges and other protocols, and what happens when one fails",
          "Deployment: deterministic addresses, verification on explorers and multi-chain consistency",
        ],
      },
      {
        type: "heading",
        text: "Interview Questions Across Chains",
      },
      {
        type: "heading",
        text: "Answer immediately:",
        level: 3,
      },
      {
        type: "list",
        items: [
          "What is checks-effects-interactions, and what attack does it prevent?",
          "On your chain, how does a contract or program know who is calling it, and how can that be spoofed?",
          "How would you make an admin action reversible or delayed?",
        ],
      },
      {
        type: "heading",
        text: "Answer after some thought:",
        level: 3,
      },
      {
        type: "list",
        items: [
          "Walk through an upgrade of a live contract without losing state",
          "How would you test that a lending contract can never become insolvent?",
          "What would you document for an auditor before the review starts?",
        ],
      },
      {
        type: "heading",
        text: "Evidence of Shipped Work",
      },
      {
        type: "paragraph",
        text: "Ask for deployed addresses or program IDs and check them on the relevant explorer: verified source, real transactions and the upgrade authority. On Solana, check whether the deployed program matches its public source with a verifiable build. Then ask what an audit found in their code and how they fixed it.",
      },
    ],
    faqs: [
      {
        question: "Can a Solidity developer write Solana or Move contracts?",
        answer:
          "They can learn, but expect a ramp-up. Solana's account model and Move's object or resource model change how state and permissions work, and many bugs come from carrying EVM habits across. For production code, hire someone who has already shipped on the target chain or pair them with a reviewer who has.",
      },
      {
        question: "Should our contracts be upgradeable?",
        answer:
          "Only if you need to change logic after launch and can govern upgrades safely. Upgradeability adds risk through admin keys and storage-layout mistakes. Many teams keep core accounting immutable and make peripheral modules replaceable.",
      },
      {
        question: "What should a smart contract developer deliver besides code?",
        answer:
          "A specification, a test suite with fuzz or invariant tests, deployment scripts, a list of privileged roles and who holds them, and documentation an auditor can work from. Without these, the audit and any later handover take longer.",
      },
    ],
    services: [
      { label: "Smart contract development", href: "/services/smart-contract-development", note: "Contracts on EVM, Solana and other platforms." },
      { label: "Smart contract upgrade patterns", href: "/services/smart-contract-upgrade-patterns", note: "Upgrade design, timelocks and storage safety." },
      { label: "DeFi protocol upgradeability", href: "/services/defi-protocol-upgradeability", note: "Governed upgrades for protocols holding user funds." },
      { label: "Blockchain QA and testing strategy", href: "/services/blockchain-qa-testing-strategy", note: "Test suites that prepare contracts for audit." },
    ],
    links: [
      { label: "Solidity vs Rust for smart contracts", href: "/comparison/solidity-vs-rust-smart-contracts", note: "Comparison" },
      { label: "Upgradeable vs immutable smart contracts", href: "/comparison/upgradeable-vs-immutable-smart-contracts", note: "Comparison" },
      { label: "How to deploy a smart contract on multiple chains", href: "/howto/how-to-deploy-smart-contract-multi-chain", note: "How-to" },
    ],
    relatedSlugs: [
      "hire-solidity-developer",
      "hire-solana-developer",
      "hire-smart-contract-auditor",
    ],
    cta: {
      title: "Planning a Smart Contract Build?",
      description: "We can help you choose the platform and design contracts that are ready for audit.",
      primaryText: "Discuss Your Project",
      secondaryText: CTA_SECONDARY,
    },
  },
  {
    slug: "hire-smart-contract-auditor",
    roleName: "Smart Contract Auditor",
    title: "Hire a Smart Contract Auditor — Firm, Contest or Bug Bounty?",
    excerpt:
      "How to choose a smart contract auditor: private audit vs audit contest vs bug bounty, how to verify an auditor's record, what a good report contains, and red flags.",
    readTime: "7 min read",
    hero: {
      badge: "HIRE",
      title: "Hire a Smart Contract Auditor — Firm, Contest or Bug Bounty?",
      description:
        "Auditors find what developers miss, but formats differ a lot. A private audit, a public contest and a bug bounty catch different problems at different stages. This guide covers which to use when, how to check an auditor's record, and how to get the most from the review.",
    },
    credibility: [
      "Audit vs contest vs bounty",
      "Verifiable track records",
      "Report quality checks",
      "Audit-ready codebases",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Use a private audit from an established firm before mainnet, an audit contest when you want many reviewers on a fixed timeline, and a bug bounty after launch for ongoing coverage. Choose auditors by published reports on similar code, contest results and how they handle fix reviews. We do not audit the code we write; we prepare it for an independent auditor and fix what they find.",
      },
      {
        type: "heading",
        text: "Three Ways to Get Code Reviewed",
      },
      {
        type: "table",
        headers: ["Format", "How it works", "Best for"],
        rows: [
          ["Private audit", "A firm's team reviews a frozen commit for an agreed period and writes a report", "Pre-launch review of any contract that will hold value"],
          ["Audit contest", "Many independent researchers compete to find issues in a fixed window; payouts depend on findings", "Broad coverage after a private audit, or for complex DeFi code"],
          ["Bug bounty", "Researchers report vulnerabilities in live code for rewards set by severity", "Ongoing coverage once contracts are deployed"],
        ],
      },
      {
        type: "paragraph",
        text: "The platform landscape changes. Code4rena announced in May 2026 that it was shutting down, with Immunefi taking on its bug-bounty customers, according to press reports. Sherlock, Cantina and Cyfrin's CodeHawks continue to run contests. Check a platform's current status before planning around it.",
      },
      {
        type: "heading",
        text: "How to Verify an Auditor",
      },
      {
        type: "list",
        items: [
          "Published reports on code like yours (lending, AMM, bridge, NFT): read two and judge the depth of the findings",
          "Contest leaderboards and bug-bounty disclosures for individual researchers",
          "Who will actually review your code, and how many reviewer-days are booked",
          "Whether a fix review is included, and whether the final report reflects the fixed commit",
        ],
      },
      {
        type: "heading",
        text: "What a Good Report Contains",
      },
      {
        type: "list",
        items: [
          "The exact commit and files in scope, and what was out of scope",
          "Findings by severity with a clear exploit scenario for each",
          "The project's response and the status of each fix",
          "System-level observations, such as centralisation risks and trust assumptions",
        ],
      },
      {
        type: "heading",
        text: "Red Flags",
      },
      {
        type: "list",
        items: [
          "Fixed price and a very short turnaround quoted before seeing the code",
          "Reports that only list automated scanner output",
          "No public reports or researchers you can verify",
          "Pressure to reduce scope to hit a date",
        ],
      },
      {
        type: "heading",
        text: "Preparing for the Audit",
      },
      {
        type: "paragraph",
        text: "Auditors spend less time on basics and more on real risks when the code is ready: a frozen commit, a specification, the invariants the system must keep, passing tests with coverage, and static analysis findings already triaged. Preparing this package is where we help, alongside our audit partners such as Trail of Bits and Certora, who the client engages directly.",
      },
    ],
    faqs: [
      {
        question: "Do we need more than one audit?",
        answer:
          "For contracts holding significant value, many teams combine a private audit with an audit contest or a second firm, then run a bug bounty after launch. Each format finds different issues. Every significant code change after an audit also needs review.",
      },
      {
        question: "Can our own developers audit our code?",
        answer:
          "Internal review is valuable, but it is not an independent audit. People who wrote the code share its assumptions. Exchanges, investors and users generally expect a report from an independent reviewer.",
      },
      {
        question: "Does ClickMasters perform audits?",
        answer:
          "No. We build and test contracts, prepare them for audit and fix findings. The audit itself should come from an independent firm or contest that your company engages directly, so the report stays independent of the developers.",
      },
    ],
    services: [
      { label: "Blockchain security advisory", href: "/services/blockchain-advisory-security", note: "Threat modelling and choosing the right audit format." },
      { label: "Blockchain QA and testing strategy", href: "/services/blockchain-qa-testing-strategy", note: "Tests and coverage that make an audit efficient." },
      { label: "Flash loan attack simulation", href: "/services/flash-loan-attack-simulation", note: "Attack scenarios run before the auditors start." },
      { label: "DeFi MEV protection", href: "/services/defi-mev-protection", note: "Addressing ordering and front-running risks auditors flag." },
    ],
    links: [
      { label: "Smart contract audit preparation", href: "/resources/smart-contract-audit-preparation", note: "Guide" },
      { label: "Top smart contract auditors", href: "/listicles/top-smart-contract-auditors", note: "Comparison" },
      { label: "Trail of Bits partnership", href: "/partners/partners-trail-of-bits", note: "Partner" },
    ],
    relatedSlugs: [
      "hire-solidity-developer",
      "hire-defi-protocol-developer",
      "hire-smart-contract-developer",
    ],
    cta: {
      title: "Getting Ready for an Audit?",
      description: "We can prepare your codebase for review and handle fixes once the report arrives.",
      primaryText: "Discuss Your Project",
      secondaryText: CTA_SECONDARY,
    },
  },
  {
    slug: "hire-defi-developer",
    roleName: "DeFi Developer",
    title: "Hire DeFi Developers — Integrating Lending, AMMs and Vaults Safely",
    excerpt:
      "DeFi developers who build on existing protocols: integrating Aave, Uniswap and ERC-4626 vaults, handling token quirks, slippage and oracles, and how to test for it.",
    readTime: "6 min read",
    hero: {
      badge: "HIRE",
      title: "Hire DeFi Developers — Integrating Lending, AMMs and Vaults Safely",
      description:
        "Most DeFi products are built on top of existing protocols: a vault that deposits into lending markets, an app that routes swaps, a treasury tool that manages positions. The developer's job is to integrate those protocols without inheriting their risks blindly.",
    },
    credibility: [
      "Protocol integrations",
      "ERC-4626 vaults",
      "Slippage and MEV",
      "Mainnet-fork testing",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "A DeFi developer who builds on existing protocols needs to know their current versions and failure modes: Uniswap v4 hooks, Aave v4's hub-and-spoke design alongside v3, ERC-4626 vault rounding and the first-depositor inflation attack, oracle staleness, and token quirks such as fee-on-transfer and rebasing tokens. Test candidates with a task run against a mainnet fork.",
      },
      {
        type: "heading",
        text: "Know the Protocols You Integrate",
      },
      {
        type: "list",
        items: [
          "Uniswap v4 (live since January 2025): pools can attach hook contracts, so an integration must check which hooks a pool uses and whether they can change swap outcomes",
          "Aave v4 (on Ethereum mainnet since March 2026): a Liquidity Hub with Spokes that have their own caps, while v3 markets remain in use",
          "ERC-4626 vaults: the standard requires rounding in the vault's favour, and empty vaults are open to the inflation attack unless mitigated, for example with OpenZeppelin's virtual shares",
          "Chainlink feeds: validate freshness against each feed's heartbeat, and know that some feeds pause outside market hours",
        ],
      },
      {
        type: "heading",
        text: "Token Behaviour That Breaks Integrations",
      },
      {
        type: "paragraph",
        text: "Tokens do not all behave like a textbook ERC-20. Fee-on-transfer tokens deliver less than the amount sent, rebasing tokens change balances without transfers, some tokens return no boolean, and some require an allowance reset to zero before a new approval. A DeFi developer measures balances before and after transfers, uses safe transfer wrappers, and keeps an allowlist of supported tokens.",
      },
      {
        type: "heading",
        text: "Users' Transactions",
      },
      {
        type: "list",
        items: [
          "Slippage limits and deadlines on every swap, set from a quote, not hard-coded",
          "Protection from sandwich attacks through private transaction routing or batch auctions where appropriate",
          "Simulating transactions before users sign, so the interface shows the real outcome",
          "Keeper or bot design for liquidations and rebalancing, with gas limits and failure handling",
        ],
      },
      {
        type: "heading",
        text: "A Practical Test",
      },
      {
        type: "paragraph",
        text: "Give the candidate a forked-mainnet repository and ask for a small vault that deposits a stablecoin into a lending market, with a fuzz test on deposits and withdrawals. Then ask what happens if the lending market pauses, the oracle goes stale, or a second user deposits first. The answers show more than any CV.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between a DeFi developer and a DeFi protocol developer?",
        answer:
          "A DeFi developer typically builds products on existing protocols: vaults, aggregators, dashboards and bots. A protocol developer designs a new mechanism, such as an AMM curve or a lending market's interest and liquidation rules, which also needs economic modelling and deeper security work.",
      },
      {
        question: "Do DeFi integrations need an audit?",
        answer:
          "Yes, if they hold or route user funds. Integration bugs, such as wrong rounding, unchecked return values or unsafe approvals, are a common source of losses even when the underlying protocols are sound.",
      },
      {
        question: "Which tools should a DeFi developer use for testing?",
        answer:
          "Mainnet-fork testing in Foundry or Hardhat, fuzz and invariant tests, and transaction simulation. Integrations should be tested against the deployed protocols they call, not against mocks alone.",
      },
    ],
    services: [
      { label: "DeFi development", href: "/services/defi-development-company", note: "Products built on lending, AMM and vault protocols." },
      { label: "DeFi yield strategy optimisation", href: "/services/defi-yield-strategy-optimization", note: "Vault strategies that allocate across protocols." },
      { label: "DeFi liquidation bot architecture", href: "/services/defi-liquidation-bot-architecture", note: "Keepers that act on positions safely." },
      { label: "DeFi MEV protection", href: "/services/defi-mev-protection", note: "Protecting users' swaps from front-running." },
    ],
    links: [
      { label: "DeFi development FAQ", href: "/faqs/defi-development-faq", note: "FAQ" },
      { label: "DeFi protocol terms glossary", href: "/glossary/defi-protocol-terms-glossary", note: "Glossary" },
      { label: "DeFi development cost", href: "/cost/defi-development-cost", note: "Cost guide" },
    ],
    relatedSlugs: [
      "hire-defi-protocol-developer",
      "hire-solidity-developer",
      "hire-web3-developer",
    ],
    cta: {
      title: "Building on DeFi Protocols?",
      description: "We can design and test your integrations against the live protocols you depend on.",
      primaryText: "Discuss Your Project",
      secondaryText: CTA_SECONDARY,
    },
  },
  {
    slug: "hire-defi-protocol-developer",
    roleName: "DeFi Protocol Team",
    title: "Hire a DeFi Protocol Team — Mechanism Design to Launch",
    excerpt:
      "Building a new DeFi mechanism needs more than Solidity: economic modelling, invariant specs, oracle design, staged audits and launch guardrails. The roles and the order they work in.",
    readTime: "7 min read",
    hero: {
      badge: "HIRE",
      title: "Hire a DeFi Protocol Team — Mechanism Design to Launch",
      description:
        "A new AMM, lending market, stablecoin or perpetuals protocol is a financial system whose rules are enforced by code. Getting it right takes mechanism designers, protocol engineers and security reviewers working in sequence. This guide covers the roles and how a launch should be staged.",
    },
    credibility: [
      "Mechanism design",
      "Invariant specifications",
      "Economic simulation",
      "Staged launch guardrails",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "A DeFi protocol team needs a mechanism designer who models incentives and stress scenarios, protocol engineers who turn the model into contracts with stated invariants, and independent security reviewers. Work in that order: model, specify invariants, build with fuzz and invariant tests, audit, then launch with caps and pause controls that are relaxed as the protocol proves itself.",
      },
      {
        type: "heading",
        text: "The Roles",
      },
      {
        type: "heading",
        text: "Mechanism designer:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Defines the rules: AMM pricing curves, interest-rate models, collateral factors, liquidation incentives and fee flows. They simulate what happens in a crash, a bank run or a period of thin liquidity, and they hand engineers a written model rather than a spreadsheet only they understand.",
      },
      {
        type: "heading",
        text: "Protocol engineer:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Implements the mechanism and writes down what must always hold, such as \"the protocol never owes more than it holds\" or \"a healthy position cannot be liquidated\". These invariants drive fuzz and invariant tests, and for the most critical rules, formal verification.",
      },
      {
        type: "heading",
        text: "Security reviewers:",
        level: 3,
      },
      {
        type: "paragraph",
        text: "Independent auditors and, for larger protocols, an audit contest and a bug bounty. Reviewers should see the economic model as well as the code, because many DeFi losses come from valid code implementing an exploitable design.",
      },
      {
        type: "heading",
        text: "Design Questions to Settle Before Code",
      },
      {
        type: "list",
        items: [
          "Oracle design: which price sources, how staleness and manipulation are handled, and what happens when a feed fails",
          "Collateral policy: which assets, and caps for thinly traded ones",
          "Governance: who can change parameters, behind which timelock, and who can pause",
          "Upgrade policy: which contracts are immutable and which can be replaced",
        ],
      },
      {
        type: "heading",
        text: "Staging the Launch",
      },
      {
        type: "list",
        items: [
          "Testnet and mainnet-fork simulations with realistic market data",
          "Private audit, fixes, and a fix review",
          "Audit contest for broader coverage on complex mechanisms",
          "Guarded mainnet launch with deposit caps, then a bug bounty and gradual cap increases",
        ],
      },
    ],
    faqs: [
      {
        question: "Can one developer build and launch a DeFi protocol?",
        answer:
          "One experienced developer can build a narrow protocol, such as a single vault or market, but should not be the only reviewer. A new mechanism still needs independent economic review and audits before it holds user funds.",
      },
      {
        question: "When is formal verification worth it for a DeFi protocol?",
        answer:
          "When the protocol will hold large balances and its safety rests on a few precise rules, such as solvency or correct liquidation. Writing those rules as a specification and proving them catches cases fuzzing can miss.",
      },
      {
        question: "Should we fork an existing protocol instead?",
        answer:
          "Forking a well-audited protocol can save time, but the audit applies only to the original code and configuration. Any change to parameters, oracles or integrations needs fresh review, and licences on some protocols restrict commercial forks.",
      },
    ],
    services: [
      { label: "DeFi stablecoin mechanisms", href: "/services/defi-stablecoin-mechanisms", note: "Collateral, peg and redemption design." },
      { label: "DeFi perpetuals architecture", href: "/services/defi-perpetuals-architecture", note: "Funding, margin and liquidation engines." },
      { label: "DeFi protocol revenue models", href: "/services/defi-protocol-revenue-models", note: "Fee flows that hold up under stress." },
      { label: "Flash loan attack simulation", href: "/services/flash-loan-attack-simulation", note: "Testing the mechanism against capital-heavy attacks." },
    ],
    links: [
      { label: "How to build a DeFi protocol", href: "/howto/how-to-build-defi-protocol", note: "How-to" },
      { label: "DeFi protocol security process", href: "/process/defi-protocol-security", note: "Process" },
      { label: "Certora formal verification", href: "/partners/partners-certora", note: "Partner" },
    ],
    relatedSlugs: [
      "hire-defi-developer",
      "hire-smart-contract-auditor",
      "hire-solidity-developer",
    ],
    cta: {
      title: "Designing a New DeFi Mechanism?",
      description: "We can help model, build and stage the launch of your protocol.",
      primaryText: "Discuss Your Project",
      secondaryText: CTA_SECONDARY,
    },
  },
  {
    slug: "hire-nft-developer",
    roleName: "NFT Developer",
    title: "Hire NFT Developers — Contracts, Metadata Storage and Mint Design",
    excerpt:
      "What NFT developers build beyond the mint contract: choosing ERC-721 or ERC-1155, durable metadata storage, allowlists and reveals, royalties as they really work, and launch load.",
    readTime: "6 min read",
    hero: {
      badge: "HIRE",
      title: "Hire NFT Developers — Contracts, Metadata Storage and Mint Design",
      description:
        "An NFT project is a contract, a metadata and media pipeline, and a mint experience that has to survive launch-day traffic. The developer should understand all three, plus how royalties and marketplaces actually behave today.",
    },
    credibility: [
      "ERC-721 and ERC-1155",
      "Durable metadata",
      "Allowlists and reveals",
      "Royalty reality",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "An NFT developer should choose the right token standard (ERC-721 for unique items, ERC-1155 for editions and game items), store metadata and media where it will outlive the project's servers, design allowlists and reveals that cannot be gamed, and set honest expectations about royalties: ERC-2981 royalties are voluntary, and major marketplaces made creator fees optional.",
      },
      {
        type: "heading",
        text: "Contract Choices",
      },
      {
        type: "list",
        items: [
          "ERC-721 for one-of-one or unique collection items; ERC-1155 for editions, semi-fungible items and game assets",
          "Batch-minting approaches that keep gas low without breaking ownership lookups",
          "Allowlists with Merkle proofs or signed vouchers, and per-wallet limits",
          "Reveal mechanics that cannot be predicted from public data before the reveal",
          "ERC-6551 token-bound accounts only with care: the standard is still in review",
        ],
      },
      {
        type: "heading",
        text: "Metadata and Storage",
      },
      {
        type: "paragraph",
        text: "Metadata pointing at a company web server disappears if the server does. Content-addressed storage on IPFS needs someone to keep pinning it, and services change: NFT.Storage Classic stopped accepting new uploads in June 2024 and advised users to migrate. Arweave offers paid permanent storage, and fully on-chain media suits small generative art. A good developer documents who pays for storage and what happens if that stops.",
      },
      {
        type: "heading",
        text: "Royalties as They Work Today",
      },
      {
        type: "paragraph",
        text: "ERC-2981 lets a contract report a royalty, but the standard says payment is voluntary. OpenSea retired its operator filter in 2023, and creator fees on major marketplaces have since been optional. If royalties are central to the business model, the developer should design for that: primary-sale revenue, utility tied to holding, or a marketplace you control.",
      },
      {
        type: "heading",
        text: "Launch Day",
      },
      {
        type: "list",
        items: [
          "Load-test the mint site and the RPC provider at the traffic you expect",
          "Simulate gas spikes and failed transactions in the interface",
          "Protect against bots with allowlists, per-wallet limits and signed mint vouchers",
          "Have a pause and a communication plan if something goes wrong",
        ],
      },
    ],
    faqs: [
      {
        question: "Can one developer handle an entire NFT project?",
        answer:
          "For a small collection, one experienced full-stack Web3 developer can handle the contract, metadata pipeline and mint site. Larger launches, marketplaces or game items benefit from separate contract and front-end developers and an audit of the contract.",
      },
      {
        question: "Can NFT royalties be enforced on-chain?",
        answer:
          "Only partly. A contract can restrict transfers to approved marketplaces, but that limits where holders can trade and can be worked around. Most projects now treat royalties as optional income and plan revenue elsewhere.",
      },
      {
        question: "Should NFT metadata be changeable?",
        answer:
          "Decide up front and say so publicly. Fixed metadata reassures collectors; changeable metadata suits game items and dynamic NFTs, but the contract should show who can change it and log every change.",
      },
    ],
    services: [
      { label: "NFT development", href: "/services/nft-development-company", note: "Collections, editions and mint experiences." },
      { label: "NFT marketplace smart contracts", href: "/services/nft-marketplace-smart-contract", note: "Listings, offers and settlement contracts." },
      { label: "NFT royalty enforcement architecture", href: "/services/nft-royalty-enforcement-architecture", note: "Royalty options and their trade-offs." },
      { label: "NFT art platform development", href: "/services/nft-art-platform-development", note: "Platforms for artists and curated drops." },
    ],
    links: [
      { label: "IPFS vs Arweave vs on-chain NFT storage", href: "/comparison/ipfs-vs-arweave-vs-on-chain-nft", note: "Comparison" },
      { label: "NFT launch checklist", href: "/tools/nft-launch-checklist", note: "Checklist" },
      { label: "NFT marketplace architecture", href: "/blogs/nft-marketplace-architecture", note: "Article" },
    ],
    relatedSlugs: [
      "hire-gamefi-developer",
      "hire-web3-developer",
      "hire-solidity-developer",
    ],
    cta: {
      title: "Planning an NFT Launch?",
      description: "We can build the contract, storage pipeline and mint experience together.",
      primaryText: "Discuss Your Project",
      secondaryText: CTA_SECONDARY,
    },
  },
  {
    slug: "hire-web3-developer",
    roleName: "Web3 Developer",
    title: "Hire Web3 Developers — Full-Stack dApp Skills That Matter in 2026",
    excerpt:
      "Full-stack Web3 developers connect users to contracts: wallet connection with wagmi and viem, EIP-6963 discovery, Sign-In with Ethereum, indexing, smart accounts and frontend security.",
    readTime: "7 min read",
    hero: {
      badge: "HIRE",
      title: "Hire Web3 Developers — Full-Stack dApp Skills That Matter in 2026",
      description:
        "A Web3 developer builds everything between the user and the contracts: the wallet connection, the transaction flow, the data the interface shows and the backend that indexes it. Most dApp complaints, such as failed transactions, stale balances and confusing signatures, come from this layer.",
    },
    credibility: [
      "wagmi and viem",
      "Wallet discovery and SIWE",
      "Indexing pipelines",
      "Smart account UX",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "A Web3 full-stack developer should be fluent in a typed client stack (wagmi v3 with viem v2 is the common React choice), wallet discovery through EIP-6963, connection kits such as Reown AppKit (formerly Web3Modal), Sign-In with Ethereum (ERC-4361) for sessions, and an indexing layer such as The Graph or Ponder. They should also understand smart accounts under ERC-4337 and EIP-7702, and how to stop users signing something harmful.",
      },
      {
        type: "heading",
        text: "Front-End Skills",
      },
      {
        type: "list",
        items: [
          "Wallet connection with EIP-6963 so multiple installed wallets do not fight over `window.ethereum`",
          "Transaction flow: simulate first, show pending and confirmed states, handle replacement and dropped transactions",
          "Chain and account switching without losing the user's place",
          "Readable signing requests: typed data (EIP-712) with clear labels, and warnings on unlimited approvals",
        ],
      },
      {
        type: "heading",
        text: "Back-End and Data Skills",
      },
      {
        type: "list",
        items: [
          "Indexing contract events into a queryable database, with subgraphs on The Graph or self-hosted indexers such as Ponder or Envio",
          "Handling chain reorganisations so the app never shows a confirmed state that later disappears",
          "RPC reliability: a fallback provider, rate-limit handling and request batching",
          "Sessions with Sign-In with Ethereum, including nonce and domain checks",
        ],
      },
      {
        type: "heading",
        text: "Smart Accounts and Onboarding",
      },
      {
        type: "paragraph",
        text: "ERC-4337 smart accounts and EIP-7702 (activated in Ethereum's Pectra upgrade in May 2025) let apps sponsor gas, batch actions and add session keys. Embedded wallets let users sign in with email. A Web3 developer should know when these improve onboarding and what new trust assumptions they add, such as paymaster policies and delegated code.",
      },
      {
        type: "heading",
        text: "Front-End Security",
      },
      {
        type: "paragraph",
        text: "Several large losses came from compromised front ends and dependencies, not contracts. Look for developers who pin and review dependencies, use a strict content security policy, verify contract addresses against a known list before building transactions, and avoid asking users for blanket approvals.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between a Web2 and a Web3 developer?",
        answer:
          "The web skills are the same: React, APIs, databases. A Web3 developer adds wallet connection, transaction handling, reading chain data, indexing and the security habits that come from users signing actions that move real money.",
      },
      {
        question: "Should our dApp use The Graph or our own indexer?",
        answer:
          "Hosted subgraphs are quick to start and standard in many ecosystems. A self-hosted indexer such as Ponder gives more control over queries and costs. The choice depends on the chains, data volume and how much infrastructure your team wants to run.",
      },
      {
        question: "Do we need a separate smart contract developer?",
        answer:
          "Usually yes for anything holding funds. Many Web3 developers can write simple contracts, but contracts that hold value deserve a specialist and an audit, while the full-stack developer focuses on the app around them.",
      },
    ],
    services: [
      { label: "dApp development", href: "/services/dapp-development", note: "Full-stack decentralized applications." },
      { label: "Web3 development", href: "/services/web3-development-company", note: "Web3 products from interface to contracts." },
      { label: "Web3 mobile app development", href: "/services/web3-mobile-app-development", note: "Mobile apps with wallet connection." },
      { label: "Crypto wallet development", href: "/services/crypto-wallet-development", note: "Wallet and signing experiences." },
    ],
    links: [
      { label: "How to build a Web3 app", href: "/howto/how-to-build-web3-app", note: "How-to" },
      { label: "Web3 user experience glossary", href: "/glossary/web3-user-experience-glossary", note: "Glossary" },
      { label: "Alchemy RPC with fallback", href: "/partners/blockchain-partner-alchemy", note: "Partner" },
    ],
    relatedSlugs: [
      "hire-defi-developer",
      "hire-nft-developer",
      "hire-smart-contract-developer",
    ],
    cta: {
      title: "Building a dApp?",
      description: "We can build the interface, data layer and contract integration as one team.",
      primaryText: "Discuss Your Project",
      secondaryText: CTA_SECONDARY,
    },
  },
  {
    slug: "hire-gamefi-developer",
    roleName: "GameFi Developer",
    title: "Hire GameFi Developers — Game Economies, NFT Items and Engine Integration",
    excerpt:
      "Blockchain game developers combine game-economy design, item contracts and Unity or Unreal integration, and must work within Steam, Apple and Google store rules.",
    readTime: "6 min read",
    hero: {
      badge: "HIRE",
      title: "Hire GameFi Developers — Game Economies, NFT Items and Engine Integration",
      description:
        "A blockchain game is a game first. The developer needs to know which parts belong on-chain, how the economy stays balanced when players can sell items, how the game engine talks to wallets, and what the app stores allow.",
    },
    credibility: [
      "Economy sinks and faucets",
      "ERC-1155 game items",
      "Unity and Unreal SDKs",
      "Store policy awareness",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "A GameFi developer should design the economy before the contracts (where tokens enter and leave the game), keep gameplay off-chain and put only ownership and trade on-chain, integrate wallets into Unity or Unreal through maintained SDKs, and know the platform rules: Steam does not allow games that issue or trade crypto or NFTs, and Apple and Google restrict how NFTs and crypto can be used in apps.",
      },
      {
        type: "heading",
        text: "Design the Economy First",
      },
      {
        type: "paragraph",
        text: "Every reward that can be sold creates selling pressure. A sustainable game economy balances faucets (where items and tokens enter) against sinks (crafting, upgrades, fees, repairs), and keeps the game fun for players who never sell. The developer should be able to model emissions against sinks and explain what happens when new player growth slows.",
      },
      {
        type: "heading",
        text: "What Goes On-Chain",
      },
      {
        type: "list",
        items: [
          "On-chain: item ownership (often ERC-1155), marketplace trades and any token with real value",
          "Off-chain: gameplay, matchmaking and moment-to-moment state, with the server as the authority",
          "Bridging the two: the server signs reward claims that players redeem, so the client can never mint items itself",
        ],
      },
      {
        type: "heading",
        text: "Engine and Wallet Integration",
      },
      {
        type: "paragraph",
        text: "Unity and Unreal games reach wallets through SDKs, such as Immutable's Unity SDK with its Passport login, thirdweb's Unity and Unreal SDKs, or Reown AppKit for Unity. Check that an SDK is maintained for your engine version before committing, and prefer embedded or social-login wallets for players who do not already use crypto.",
      },
      {
        type: "heading",
        text: "Store and Platform Rules",
      },
      {
        type: "list",
        items: [
          "Steam: games built on blockchain technology that issue or allow exchange of cryptocurrencies or NFTs are not allowed",
          "Apple App Store: apps may not use NFT ownership to unlock features, and crypto features fall under separate rules",
          "Google Play: requires a declaration for blockchain-based content and forbids gambling-like NFT mechanics and promoting earnings",
          "Plan distribution early, since these rules can decide the platform before any code is written",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a blockchain game be published on Steam?",
        answer:
          "Not if it issues or allows trading of cryptocurrencies or NFTs, under Steam's current rules. Teams either distribute through other stores and their own launcher or keep blockchain features out of the Steam build.",
      },
      {
        question: "Which chain is best for a blockchain game?",
        answer:
          "Choose by players and costs: low fees for frequent item transactions, good wallet support for your audience, and maintained engine SDKs. Game-focused networks such as Immutable zkEVM and Ronin, and general chains with low fees, are common choices.",
      },
      {
        question: "Do game items need to be NFTs?",
        answer:
          "Only if players should truly own and trade them outside your servers. Many games keep most items off-chain and put only rare or tradeable items on-chain, which reduces costs and economy risk.",
      },
    ],
    services: [
      { label: "GameFi development", href: "/services/gamefi-development-company", note: "Blockchain games from economy to launch." },
      { label: "GameFi smart contract suite", href: "/services/gamefi-smart-contract-suite", note: "Item, reward and marketplace contracts." },
      { label: "Sustainable play-to-earn design", href: "/services/sustainable-play-to-earn-design", note: "Economies that survive slower growth." },
      { label: "NFT game asset royalties", href: "/services/nft-game-asset-royalties", note: "Secondary-sale revenue for game items." },
    ],
    links: [
      { label: "GameFi development cost", href: "/cost/gamefi-development-cost", note: "Cost guide" },
      { label: "GameFi vs traditional gaming", href: "/comparison/gamefi-vs-traditional-gaming", note: "Comparison" },
      { label: "Token economics simulator", href: "/calculators/token-economics-simulator", note: "Calculator" },
    ],
    relatedSlugs: [
      "hire-nft-developer",
      "hire-web3-developer",
      "hire-solana-developer",
    ],
    cta: {
      title: "Building a Blockchain Game?",
      description: "We can design the economy and build the contracts and engine integration.",
      primaryText: "Discuss Your Project",
      secondaryText: CTA_SECONDARY,
    },
  },
];
