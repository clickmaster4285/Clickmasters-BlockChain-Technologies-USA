// Home page FAQs. Shared by the visible FAQ section and its FAQPage JSON-LD.
export const homeFaqs = [
  {
    q: "What does a blockchain development company actually do?",
    a: "A blockchain development company designs, builds, and secures software that runs on a blockchain — including smart contracts, decentralized applications, wallets, and the systems that connect them to a business's existing tools. At Clickmasters, that also includes the planning and security work that happens before and after the build.",
  },
  {
    q: "How much do blockchain development services cost?",
    a: "Cost depends on scope: a single smart contract is a much smaller project than a full platform with a custom token, integrations and a mobile app. The biggest drivers are the number and complexity of contracts, the value at risk, the number of chains, integrations with existing systems, compliance features and post-launch operations. An independent external audit is priced separately by the audit firm. You get a written scope and estimate after a short discovery phase, broken down by phase; our blockchain development cost guide shows typical ranges by project type.",
  },
  {
    q: "How long does it take to build a blockchain application?",
    a: "As an indicative guide, not a commitment: feasibility and architecture take 1–3 weeks, a proof of concept 3–6 weeks, an MVP 2–4 months, a production platform 4–9 months, and an enterprise or consortium network 6–12 months or more. Your timeline is set during discovery, based on your scope and on when an independent audit can be booked.",
  },
  {
    q: "Which blockchains do you build on?",
    a: "We primarily work with Ethereum and EVM-compatible networks such as Polygon, Arbitrum, and Base, along with Solana and enterprise ledger frameworks for permissioned use cases. Chain selection is part of our consulting process.",
  },
  {
    q: "Should we build on a public blockchain or a permissioned network?",
    a: "Use a public blockchain, or a Layer 2 rollup on Ethereum, when anyone should be able to hold, trade or verify the asset: tokens, DeFi and consumer apps. Use a permissioned network such as Hyperledger Fabric or Besu when a known group of companies shares records that shouldn't be public, such as supply chain or interbank workflows. Hybrid designs keep data on a permissioned network and anchor proofs or settle tokens on a public chain. The deciding factors are the value at risk, who your users are, privacy needs, expected volume and the cost of moving later.",
  },
  {
    q: "Is ClickMasters a blockchain development company in the USA?",
    a: "We serve the US market: most of our clients are US companies, including banks and credit unions. If you searched for a blockchain development company in USA, this is how working with us looks: we deliver remotely, with one accountable project lead, a written scope and regular progress updates, and we raise US questions such as securities, money transmission and sanctions screening during discovery so your counsel can answer them early. We do not list a US office address on this site.",
  },
  {
    q: "Do you offer custom blockchain development, or only pre-built templates?",
    a: "Both, depending on what fits the project. Many products can launch faster on proven, audited standards, but when a business model needs something a template can't support, our custom blockchain development team builds it from the ground up.",
  },
  {
    q: "How can we work with you?",
    a: "Four ways: full project delivery, where we run discovery through launch and support; a dedicated blockchain team that works on your roadmap month by month; team extension, where our engineers join your sprints and code review; and review and takeover of an existing codebase that has stalled or was never audited.",
  },
  {
    q: "Who owns the code and smart contracts you build?",
    a: "You do. The code, repositories, deployed contracts, admin and deployment keys, and cloud and service accounts belong to you. We set up admin keys with you, usually as a multisig you control, so nothing depends on our access after handover.",
  },
  {
    q: "How do you choose the best blockchain development company for a project?",
    a: "Look past rankings: a list that names the top blockchain development company rarely shows how it was scored. The best blockchain development company for your project can show contracts it has deployed with verified source code, explain how its code is tested and independently audited, name the people who will do the work, and describe its support after launch. If your product needs more than a template, make sure you are talking to a custom blockchain development company rather than a reseller of white-label code. Before you hire a blockchain development company, ask for this evidence, and ask us for it too.",
  },
  {
    q: "Is blockchain technology only for finance and crypto companies?",
    a: "No. While DeFi is a common use case, blockchain technology solutions are increasingly used in supply chain tracking, healthcare data sharing, real estate tokenization, gaming, and loyalty programs — anywhere verified, tamper-resistant records add value.",
  },
  {
    q: "When is blockchain the wrong choice?",
    a: "When one organization controls the data and everyone already trusts it, a conventional database is faster, cheaper and easier to change. Blockchain also doesn't fix bad input data, it makes stored personal data hard to erase, and a public chain exposes every transaction. It earns its cost when several parties who don't fully trust each other need one shared record, when assets must move between owners without a middleman, or when anyone must be able to verify a record independently. If it isn't the right fit, we will say so in discovery.",
  },
  {
    q: "Do you handle security audits for smart contracts?",
    a: "Yes. Every contract we write goes through internal security review before launch, and we can also review and audit smart contracts from an existing codebase as a standalone engagement.",
  },
  {
    q: "How do you test smart contracts before launch?",
    a: "In layers: a threat model and minimal admin roles at design time; reviewed OpenZeppelin components, peer review and static analysis while coding; unit, integration, forked-mainnet, fuzz and invariant tests with Foundry; then, for contracts that will hold value, an independent external audit, with every fix re-verified. After deployment, source code is verified on the block explorer, admin keys sit in a multisig with timelocks, and on-chain monitoring alerts on unusual activity.",
  },
  {
    q: "Do you provide support after the project launches?",
    a: "Yes. Blockchain products need ongoing monitoring, updates, and occasional scaling work, and our team stays engaged after launch rather than handing off the project and moving on.",
  },
];
