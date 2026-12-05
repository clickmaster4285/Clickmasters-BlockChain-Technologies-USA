// Blog posts at /blogs/<slug>.
//
// The article body is a content page built from /content by
// `node scripts/content-pages/build.mjs` (registered in pages.mjs with path
// /blogs/<slug>). This file only holds the editorial metadata the blog layout
// needs on top of that: byline, dates, category, excerpt, and the service
// pages the post exists to support (shown in the "Services in this guide"
// rail, in this order).

export type BlogServiceLink = {
  label: string;
  href: string;
  desc: string;
};

export type BlogMeta = {
  slug: string;
  category: string;
  author: string;
  /** ISO date, e.g. "2026-12-05". */
  datePublished: string;
  dateModified?: string;
  readMinutes: number;
  /** Card / listing summary, ≤ 160 characters. */
  excerpt: string;
  services: BlogServiceLink[];
};

export const blogs: BlogMeta[] = [
  {
    slug: "how-to-build-a-blockchain-application",
    category: "Guides",
    author: "Clickmasters Blockchain Team",
    datePublished: "2026-12-05",
    readMinutes: 18,
    excerpt:
      "Build a blockchain application step by step: one stablecoin escrow app taken from idea to launch, with tested code, 2026 tools, timelines and costs.",
    services: [
      {
        label: "Blockchain Application Development",
        href: "/service/blockchain-development-services",
        desc: "Full blockchain apps, from contracts to front end.",
      },
      {
        label: "Custom Blockchain Development",
        href: "/service/cosmos-sdk-appchain-development",
        desc: "Application-specific chains when a shared one won't do.",
      },
      {
        label: "Web3 Mobile App Development",
        href: "/service/web3-mobile-app-development",
        desc: "iOS and Android apps with wallet sign-in.",
      },
      {
        label: "Smart Contract Development",
        href: "/service/smart-contract-development",
        desc: "Contracts designed, tested and audit-ready.",
      },
      {
        label: "Enterprise Blockchain Solutions",
        href: "/service/enterprise-blockchain-solutions",
        desc: "Permissioned networks for companies and partners.",
      },
      {
        label: "Blockchain Oracle Integration",
        href: "/process/blockchain-oracle-integration",
        desc: "Price feeds and real-world data on-chain.",
      },
    ],
  },
  {
    slug: "blockchain-vs-traditional-software-development",
    category: "Guides",
    author: "Clickmasters Blockchain Team",
    datePublished: "2026-12-05",
    readMinutes: 16,
    excerpt:
      "How building blockchain software differs from traditional software: upgrades, security, testing, deployment, privacy, skills and cost, with real incidents.",
    services: [
      {
        label: "Blockchain Development",
        href: "/service/blockchain-development-services",
        desc: "Blockchain software built with on-chain discipline.",
      },
      {
        label: "Custom Blockchain Development",
        href: "/service/cosmos-sdk-appchain-development",
        desc: "Application-specific chains with your own rules.",
      },
      {
        label: "Blockchain App Development",
        href: "/service/web3-mobile-app-development",
        desc: "Web and mobile apps on top of the chain.",
      },
      {
        label: "Smart Contract Development",
        href: "/service/smart-contract-development",
        desc: "Contracts designed, tested and audit-ready.",
      },
      {
        label: "Enterprise Blockchain Development",
        href: "/service/enterprise-blockchain-solutions",
        desc: "Permissioned networks for companies and partners.",
      },
      {
        label: "Blockchain Integration",
        href: "/process/blockchain-oracle-integration",
        desc: "Connect the chain to ERP, payments and data.",
      },
    ],
  },
  {
    slug: "blockchain-development-cost-factors",
    category: "Guides",
    author: "Clickmasters Blockchain Team",
    datePublished: "2026-12-05",
    readMinutes: 17,
    excerpt:
      "What drives blockchain development cost, how to pay for it and what it costs to run: pricing models, three line-by-line budgets and a 3-year view.",
    services: [
      {
        label: "Blockchain Development",
        href: "/service/blockchain-development-services",
        desc: "Scoped, audited builds from discovery to launch.",
      },
      {
        label: "Custom Blockchain Development",
        href: "/service/cosmos-sdk-appchain-development",
        desc: "Your own chain when a public one is not enough.",
      },
      {
        label: "Blockchain App Development",
        href: "/service/web3-mobile-app-development",
        desc: "Web and mobile apps for blockchain products.",
      },
      {
        label: "Smart Contract Development",
        href: "/service/smart-contract-development",
        desc: "Contracts built to pass an independent audit.",
      },
      {
        label: "Enterprise Blockchain Development",
        href: "/service/enterprise-blockchain-solutions",
        desc: "Permissioned networks scoped around integration.",
      },
      {
        label: "Blockchain Integration",
        href: "/process/blockchain-oracle-integration",
        desc: "Connect the ledger to ERP, oracles and data.",
      },
    ],
  },
  {
    slug: "how-blockchain-is-transforming-industries",
    category: "Guides",
    author: "Clickmasters Blockchain Team",
    datePublished: "2026-12-05",
    readMinutes: 18,
    excerpt:
      "Blockchain across 17 industries in December 2026: what works, what is still a pilot, what failed, with dated examples, a comparison table and build costs.",
    services: [
      {
        label: "Blockchain Development",
        href: "/service/blockchain-development-services",
        desc: "Blockchain development solutions for any industry.",
      },
      {
        label: "Custom Blockchain Development",
        href: "/service/cosmos-sdk-appchain-development",
        desc: "Custom chains for sector-specific rules.",
      },
      {
        label: "Blockchain App Development",
        href: "/service/web3-mobile-app-development",
        desc: "Customer-facing apps with wallets.",
      },
      {
        label: "Smart Contract Development",
        href: "/service/smart-contract-development",
        desc: "Automate claims, payments and settlement.",
      },
      {
        label: "Enterprise Blockchain Development",
        href: "/service/enterprise-blockchain-solutions",
        desc: "Shared ledgers for industry networks.",
      },
      {
        label: "Blockchain Integration",
        href: "/process/blockchain-oracle-integration",
        desc: "Connect chains to ERPs, IoT and APIs.",
      },
    ],
  },
  {
    slug: "how-to-choose-the-right-blockchain",
    category: "Guides",
    author: "Clickmasters Blockchain Team",
    datePublished: "2026-12-05",
    readMinutes: 21,
    excerpt:
      "Pick a blockchain for your business with a need-it test, nine criteria, a scoring worksheet and dated 2026 profiles of Ethereum, Solana, Fabric and more.",
    services: [
      {
        label: "Blockchain Development",
        href: "/service/blockchain-development-services",
        desc: "Blockchain development solutions from scoping to launch.",
      },
      {
        label: "Custom Blockchain Development",
        href: "/service/cosmos-sdk-appchain-development",
        desc: "Custom blockchain networks with your own rules.",
      },
      {
        label: "Blockchain App Development",
        href: "/service/web3-mobile-app-development",
        desc: "Wallet-based mobile and web apps.",
      },
      {
        label: "Smart Contract Development",
        href: "/service/smart-contract-development",
        desc: "Audit-ready contracts on the chain you pick.",
      },
      {
        label: "Enterprise Blockchain Development",
        href: "/service/enterprise-blockchain-solutions",
        desc: "Permissioned ledgers for business networks.",
      },
      {
        label: "Blockchain Integration",
        href: "/process/blockchain-oracle-integration",
        desc: "Connect chains to oracles, APIs and ERPs.",
      },
    ],
  },
  {
    slug: "what-is-blockchain-development",
    category: "Guides",
    author: "Clickmasters Blockchain Team",
    datePublished: "2026-12-05",
    readMinutes: 19,
    excerpt:
      "What blockchain development is, how it works, the main types, the stack, the six-phase process, team roles and typical costs, in one plain-language guide.",
    services: [
      {
        label: "Blockchain Development",
        href: "/service/blockchain-development-services",
        desc: "End-to-end builds: contracts, apps and launch.",
      },
      {
        label: "Custom Blockchain Development",
        href: "/service/cosmos-sdk-appchain-development",
        desc: "Your own application-specific chain.",
      },
      {
        label: "Blockchain App Development",
        href: "/service/web3-mobile-app-development",
        desc: "Mobile apps with wallets and on-chain assets.",
      },
      {
        label: "Smart Contract Development",
        href: "/service/smart-contract-development",
        desc: "Production Solidity, Rust and Go contracts.",
      },
      {
        label: "Enterprise Blockchain Solutions",
        href: "/service/enterprise-blockchain-solutions",
        desc: "Permissioned networks for known organizations.",
      },
      {
        label: "Blockchain Integration",
        href: "/process/blockchain-oracle-integration",
        desc: "Oracles, APIs and existing business systems.",
      },
    ],
  },
];

export const getBlogBySlug = (slug: string) =>
  blogs.find((b) => b.slug === slug);

/** Newest first. */
export const getAllBlogs = () =>
  [...blogs].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
