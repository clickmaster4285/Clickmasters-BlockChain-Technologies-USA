// components/landing/nav-config.ts
// Primary site navigation (mega menu + mobile accordion).
//
// Every href below points at a route that already exists in this codebase
// (static route, data-driven slug in /data, or a homepage section id). Do not
// add a link here until its page exists: items without a page are listed in
// PLANNED_NAV_PAGES instead, so they can be switched on once built.
//
// Each dropdown holds one kind of page (Dec 2026, owner request): Services =
// /services, Solutions = /industries + the /solution hub, Technologies =
// /technologies + /hire, Process = /process, Our Work = case studies, Why Us =
// company pages, Resources = guides and tools, Company = about and contact.
// Don't add a link to a dropdown that holds a different page type.
//
// Portfolio and case-study content on this site is illustrative (see
// components/landing/Portfolio.tsx and app/case-studies/[slug]/page.tsx), so
// everything under "Our Work" carries the "Illustrative" badge and must not be
// described as verified client work.
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Banknote,
  BookOpen,
  Boxes,
  BriefcaseBusiness,
  Building2,
  Calculator,
  ClipboardCheck,
  Code2,
  Coins,
  Compass,
  Cpu,
  FileText,
  FlaskConical,
  Gamepad2,
  GitCompare,
  Globe2,
  GraduationCap,
  Handshake,
  HeartPulse,
  Hexagon,
  Home,
  Landmark,
  Layers,
  Library,
  LifeBuoy,
  ListChecks,
  LockKeyhole,
  Mail,
  MapPin,
  MessageCircleQuestion,
  Network,
  Newspaper,
  PenLine,
  PiggyBank,
  PlugZap,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  Store,
  Truck,
  UserSearch,
  WalletCards,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";

export type MenuLink = {
  label: string;
  href: string;
  desc?: string;
  icon?: LucideIcon;
  badge?: string;
};

export type MenuGroup = {
  heading: string;
  /** Pillar page for the group; when set, the heading itself is a link. */
  href?: string;
  links: MenuLink[];
  /** Render links as compact chips (no descriptions). */
  compact?: boolean;
};

export type MenuSection = {
  id: string;
  label: string;
  /** Intro shown in the panel's side card. */
  summary: string;
  /** Hub page for the whole section, if one exists. */
  overview?: { label: string; href: string };
  groups: MenuGroup[];
  /** Small print shown under the side card (e.g. illustrative disclaimer). */
  note?: string;
};

const ILLUSTRATIVE = "Illustrative";

export const primaryNav: MenuSection[] = [
  {
    id: "what-we-do",
    label: "Services",
    summary:
      "Blockchain engineering from first smart contract to enterprise-grade networks, built security-first.",
    overview: { label: "View all services", href: "/services" },
    groups: [
      {
        heading: "Blockchain Engineering",
        href: "/services/blockchain-engineering",
        links: [
          {
            label: "Blockchain Development",
            href: "/services/blockchain-development-services",
            desc: "End-to-end builds across contracts, DeFi, NFT and enterprise.",
            icon: Hexagon,
          },
          {
            label: "Custom Blockchain Development",
            href: "/services/cosmos-sdk-appchain-development",
            desc: "Application-specific chains and appchains on Cosmos SDK.",
            icon: Boxes,
          },
          {
            label: "Blockchain App Development",
            href: "/services/web3-mobile-app-development",
            desc: "Mobile apps with wallet and DeFi integration.",
            icon: Smartphone,
          },
          {
            label: "Smart Contract Development",
            href: "/services/smart-contract-development",
            desc: "Solidity, Rust and Go contracts for production.",
            icon: Code2,
          },
          {
            label: "Enterprise Blockchain Development",
            href: "/services/enterprise-blockchain-solutions",
            desc: "Hyperledger Fabric, private Ethereum and consortiums.",
            icon: Building2,
          },
        ],
      },
      {
        heading: "Web3 & Digital Assets",
        href: "/services/web3-digital-assets",
        links: [
          {
            label: "Web3 Development",
            href: "/services/web3-development-company",
            desc: "Full-stack Web3 apps, subgraphs and wallet flows.",
            icon: Globe2,
          },
          {
            label: "DApp Development",
            href: "/services/dapp-development",
            desc: "Decentralized apps with production-grade UX.",
            icon: Layers,
          },
          {
            label: "NFT Marketplace Development",
            href: "/services/nft-development-company",
            desc: "Minting contracts, marketplaces and royalties.",
            icon: ShoppingBag,
          },
          {
            label: "Crypto Wallet Development",
            href: "/services/crypto-wallet-development",
            desc: "Non-custodial, multi-chain and smart-account wallets.",
            icon: WalletCards,
          },
          {
            label: "Crypto Exchange Development",
            href: "/services/crypto-exchange-development",
            desc: "CEX and DEX matching engines and infrastructure.",
            icon: Banknote,
          },
          {
            label: "Asset Tokenization",
            href: "/services/asset-tokenization-platform",
            desc: "Real estate, private equity and RWA tokenization.",
            icon: BadgeCheck,
          },
        ],
      },
      {
        heading: "Advisory & Security",
        href: "/services/blockchain-advisory-security",
        links: [
          {
            label: "Blockchain Consulting",
            href: "/services/blockchain-consulting",
            desc: "Technical strategy for launches and enterprise adoption.",
            icon: BriefcaseBusiness,
          },
          {
            label: "Project Planning",
            href: "/services/blockchain-project-planning",
            desc: "Goals, requirements, chain selection and scope.",
            icon: Compass,
          },
          {
            label: "Testing & Security Review",
            href: "/services/blockchain-qa-testing-strategy",
            desc: "Test strategy and staged security review.",
            icon: ClipboardCheck,
          },
          {
            label: "Maintenance & Support",
            href: "/services/blockchain-post-launch-support",
            desc: "Monitoring, incident response and upgrades after launch.",
            icon: LifeBuoy,
          },
        ],
      },
      {
        heading: "By Business Type",
        href: "/services/blockchain-development-for-businesses",
        compact: true,
        links: [
          {
            label: "All Business Types",
            href: "/services/blockchain-development-for-businesses",
          },
          {
            label: "Startups & Entrepreneurs",
            href: "/services/blockchain-development-startups",
          },
          {
            label: "DeFi & Web3 Startups",
            href: "/services/defi-development-company",
          },
        ],
      },
    ],
  },
  {
    id: "who-we-serve",
    label: "Solutions",
    summary:
      "Blockchain solutions shaped around the regulatory, operational and growth needs of your sector.",
    overview: { label: "Open the solutions hub", href: "/solution" },
    groups: [
      {
        heading: "By Industry",
        href: "/industries",
        links: [
          {
            label: "Financial Services",
            href: "/industries/blockchain-development-finance",
            desc: "Settlement, compliance and capital-markets rails.",
            icon: Landmark,
          },
          {
            label: "FinTech",
            href: "/industries/blockchain-development-fintech",
            desc: "Stablecoin payments, custody and compliance.",
            icon: Banknote,
          },
          {
            label: "Real Estate",
            href: "/industries/blockchain-development-real-estate",
            desc: "Tokenization, escrow and property records.",
            icon: Home,
          },
          {
            label: "Healthcare",
            href: "/industries/blockchain-development-healthcare",
            desc: "Records, consent and secure data exchange.",
            icon: HeartPulse,
          },
          {
            label: "Gaming",
            href: "/industries/blockchain-development-gaming",
            desc: "Game assets, rewards and player economies.",
            icon: Gamepad2,
          },
          {
            label: "Supply Chain",
            href: "/industries/blockchain-development-supply-chain",
            desc: "Traceability, provenance and multi-party workflows.",
            icon: Truck,
          },
        ],
      },
      {
        heading: "More Industries",
        links: [
          {
            label: "Insurance",
            href: "/industries/blockchain-development-insurance",
            desc: "Claims, parametric products and audit trails.",
            icon: ShieldCheck,
          },
          {
            label: "Retail & E-commerce",
            href: "/industries/blockchain-development-retail",
            desc: "Loyalty, payments and product authentication.",
            icon: ShoppingBag,
          },
          {
            label: "Energy & Utilities",
            href: "/industries/blockchain-development-energy",
            desc: "Renewable certificates, carbon credits and P2P trading.",
            icon: Zap,
          },
          {
            label: "Government",
            href: "/industries/blockchain-development-government",
            desc: "Records, credentials and auditable processes.",
            icon: Landmark,
          },
          {
            label: "Logistics",
            href: "/industries/blockchain-development-logistics",
            desc: "Freight documents and payments.",
            icon: Truck,
          },
          {
            label: "Small Business",
            href: "/industries/blockchain-for-small-business",
            desc: "Crypto payments, loyalty and invoice automation.",
            icon: Store,
          },
        ],
      },
      {
        heading: "Other Sectors",
        compact: true,
        links: [
          {
            label: "Education",
            href: "/industries/blockchain-development-education",
          },
          {
            label: "Agriculture",
            href: "/industries/blockchain-development-agriculture",
          },
          {
            label: "Media & Entertainment",
            href: "/industries/blockchain-development-media",
          },
          { label: "Legal", href: "/industries/blockchain-development-legal" },
          { label: "HR", href: "/industries/blockchain-development-hr" },
          {
            label: "PropTech",
            href: "/industries/blockchain-development-proptech",
          },
        ],
      },
    ],
  },
  {
    id: "technologies",
    label: "Technologies",
    summary:
      "The public chains, enterprise ledgers and frameworks we build on, and the engineers who know them.",
    overview: { label: "Compare all platforms", href: "/technologies" },
    groups: [
      {
        heading: "Public Chains",
        links: [
          {
            label: "Ethereum",
            href: "/technologies/ethereum-blockchain-development",
            desc: "Smart contracts and DeFi on Ethereum mainnet.",
            icon: Hexagon,
          },
          {
            label: "Solana",
            href: "/technologies/solana-development",
            desc: "High-throughput programs in Rust and Anchor.",
            icon: Zap,
          },
          {
            label: "Polygon",
            href: "/technologies/polygon-blockchain-development",
            desc: "Low-fee EVM apps on Polygon.",
            icon: Layers,
          },
          {
            label: "Arbitrum",
            href: "/technologies/arbitrum-development",
            desc: "Ethereum Layer 2 rollup development.",
            icon: Network,
          },
          {
            label: "Base",
            href: "/technologies/base-blockchain-development",
            desc: "Consumer apps on Coinbase's Layer 2.",
            icon: Globe2,
          },
          {
            label: "BNB Chain",
            href: "/technologies/bnb-chain-development",
            desc: "EVM apps on BNB Smart Chain.",
            icon: Coins,
          },
          {
            label: "Avalanche",
            href: "/technologies/avalanche-blockchain-development",
            desc: "Avalanche C-Chain and custom L1s.",
            icon: Sparkles,
          },
        ],
      },
      {
        heading: "Enterprise & Appchains",
        links: [
          {
            label: "Hyperledger Fabric",
            href: "/technologies/hyperledger-development",
            desc: "Permissioned networks for business consortiums.",
            icon: Building2,
          },
          {
            label: "Cosmos SDK",
            href: "/technologies/cosmos-blockchain-development",
            desc: "Sovereign appchains with IBC.",
            icon: Boxes,
          },
          {
            label: "Polkadot & Substrate",
            href: "/technologies/polkadot-development",
            desc: "Substrate runtimes and parachains.",
            icon: Workflow,
          },
          {
            label: "Immutable zkEVM",
            href: "/technologies/immutable-x-development",
            desc: "Gaming assets and Immutable X migration.",
            icon: Gamepad2,
          },
          {
            label: "What Is Blockchain?",
            href: "/technologies/what-is-blockchain",
            desc: "A plain-English guide for business leaders.",
            icon: BookOpen,
          },
        ],
      },
      {
        heading: "Hire Developers",
        href: "/hire",
        links: [
          {
            label: "Blockchain Developers",
            href: "/hire/hire-blockchain-developer",
            desc: "Match the role to your project.",
            icon: UserSearch,
          },
          {
            label: "Smart Contract Developers",
            href: "/hire/hire-smart-contract-developer",
            desc: "Choose the chain, then the developer.",
            icon: Code2,
          },
          {
            label: "Solidity Developers",
            href: "/hire/hire-solidity-developer",
            desc: "EVM skills and how to test them.",
            icon: Cpu,
          },
          {
            label: "Solana Developers",
            href: "/hire/hire-solana-developer",
            desc: "Rust, Anchor and the account model.",
            icon: Zap,
          },
          {
            label: "Web3 Developers",
            href: "/hire/hire-web3-developer",
            desc: "Full-stack dApp engineers.",
            icon: Globe2,
          },
        ],
      },
    ],
  },
  {
    id: "how-we-work",
    label: "Process",
    summary:
      "How we plan, build and secure blockchain systems, written up stage by stage.",
    overview: { label: "See all process guides", href: "/process" },
    groups: [
      {
        heading: "Plan & Architect",
        links: [
          {
            label: "Architecture Design",
            href: "/process/blockchain-architecture-design",
            desc: "System design, data flow and contract structure.",
            icon: Network,
          },
          {
            label: "Consensus Mechanisms",
            href: "/process/blockchain-consensus-mechanisms",
            desc: "Choosing how the network agrees on state.",
            icon: Cpu,
          },
          {
            label: "Enterprise Governance",
            href: "/process/enterprise-blockchain-governance",
            desc: "Who runs, changes and joins a business network.",
            icon: Landmark,
          },
          {
            label: "Tokenization Legal Structure",
            href: "/process/asset-tokenization-legal-structure",
            desc: "Legal wrappers behind tokenized assets.",
            icon: FileText,
          },
        ],
      },
      {
        heading: "Build & Integrate",
        links: [
          {
            label: "Oracle Integration",
            href: "/process/blockchain-oracle-integration",
            desc: "Connect contracts to oracles, APIs and existing systems.",
            icon: PlugZap,
          },
          {
            label: "Cross-Chain Bridges",
            href: "/process/cross-chain-bridge-architecture",
            desc: "Moving assets and messages between chains.",
            icon: Workflow,
          },
          {
            label: "Exchange Matching Engine",
            href: "/process/crypto-exchange-matching-engine",
            desc: "Order books, matching and settlement.",
            icon: Banknote,
          },
          {
            label: "Wallet Key Management",
            href: "/process/crypto-wallet-key-management",
            desc: "Custody, signing and key recovery.",
            icon: WalletCards,
          },
        ],
      },
      {
        heading: "Secure & Govern",
        links: [
          {
            label: "Smart Contract Audit Process",
            href: "/process/smart-contract-audit-process",
            desc: "How contracts are reviewed before launch.",
            icon: LockKeyhole,
          },
          {
            label: "DeFi Protocol Security",
            href: "/process/defi-protocol-security",
            desc: "Defending pooled funds and protocol economics.",
            icon: ShieldCheck,
          },
          {
            label: "DAO Governance Design",
            href: "/process/dao-governance-design",
            desc: "Voting models, timelocks and treasury controls.",
            icon: Handshake,
          },
          {
            label: "NFT Royalty Mechanics",
            href: "/process/nft-royalty-mechanics",
            desc: "How creator royalties are set and enforced.",
            icon: BadgeCheck,
          },
        ],
      },
    ],
  },
  {
    id: "our-work",
    label: "Our Work",
    summary:
      "Example scenarios that show the kinds of blockchain products we design and how we approach them.",
    overview: { label: "Browse all case studies", href: "/case-studies" },
    note: "Projects and case studies shown here are illustrative examples, not verified client engagements.",
    groups: [
      {
        heading: "Showcase",
        links: [
          {
            label: "Portfolio",
            href: "/portfolio",
            desc: "Example lending, NFT, wallet and governance builds.",
            icon: Star,
            badge: ILLUSTRATIVE,
          },
          {
            label: "Case Studies",
            href: "/case-studies",
            desc: "Scenario write-ups across finance, supply chain and Web3.",
            icon: FileText,
            badge: ILLUSTRATIVE,
          },
          {
            label: "Example Engagements",
            href: "/example-engagements",
            desc: "How we run typical blockchain projects.",
            icon: BadgeCheck,
            badge: ILLUSTRATIVE,
          },
        ],
      },
      {
        heading: "Scenarios by Category",
        links: [
          {
            label: "Blockchain: Cross-Border Settlement",
            href: "/case-studies/case-study-blockchain-settlement-financial-services",
            desc: "Enterprise payment settlement scenario.",
            icon: Hexagon,
            badge: ILLUSTRATIVE,
          },
          {
            label: "DeFi: Lending Protocol",
            href: "/case-studies/case-study-defi-lending-protocol",
            desc: "Protocol design and pre-launch security scenario.",
            icon: PiggyBank,
            badge: ILLUSTRATIVE,
          },
          {
            label: "NFT & Web3: Event Ticketing",
            href: "/case-studies/case-study-nft-ticketing-music-festival",
            desc: "NFT ticketing scenario for a music festival.",
            icon: Sparkles,
            badge: ILLUSTRATIVE,
          },
        ],
      },
    ],
  },
  {
    id: "why-clickmasters",
    label: "Why Us",
    summary:
      "Engineering-first delivery, security as a process and one accountable team from scope to launch.",
    overview: { label: "Why teams choose us", href: "/#why-choose-us" },
    groups: [
      {
        heading: "Our Difference",
        href: "/services/clickmasters-difference",
        links: [
          {
            label: "Why Choose ClickMasters",
            href: "/services/why-choose-clickmasters",
            desc: "Engineering culture, written scope and estimate, one team.",
            icon: Star,
          },
          {
            label: "Our Expertise",
            href: "/services/blockchain-expertise",
            desc: "Capabilities across planning, contracts and Web3.",
            icon: BriefcaseBusiness,
          },
          {
            label: "Technology Advantage",
            href: "/services/blockchain-technology-stack",
            desc: "The chains, languages and tools we build with.",
            icon: Cpu,
          },
        ],
      },
      {
        heading: "Quality & Outcomes",
        href: "/services/blockchain-quality-outcomes",
        links: [
          {
            label: "Client Benefits",
            href: "/services/blockchain-development-benefits",
            desc: "Faster production, built-in security, lower long-term cost.",
            icon: Zap,
          },
          {
            label: "Post-Launch Support",
            href: "/services/blockchain-post-launch-support",
            desc: "Monitoring, updates and scaling after launch.",
            icon: LifeBuoy,
          },
        ],
      },
    ],
  },
  {
    id: "insights",
    label: "Resources",
    summary:
      "Guides, comparisons, cost breakdowns and tools to help you plan a blockchain project with confidence.",
    overview: { label: "Open the resource hub", href: "/resources" },
    groups: [
      {
        heading: "Read",
        href: "/resources/blockchain-insights",
        links: [
          {
            label: "Blog",
            href: "/blogs",
            desc: "In-depth guides from our blockchain engineers.",
            icon: PenLine,
          },
          {
            label: "Lists & Rankings",
            href: "/listicles",
            desc: "Curated lists, rankings and expert picks.",
            icon: Newspaper,
          },
          {
            label: "Blockchain Guides",
            href: "/resources/blockchain-guides",
            desc: "Guides, checklists and planning playbooks.",
            icon: BookOpen,
          },
          {
            label: "Web3 Tutorials",
            href: "/howto",
            desc: "Step-by-step build and launch tutorials.",
            icon: GraduationCap,
          },
          {
            label: "Industry News",
            href: "/news",
            desc: "Enterprise blockchain, crypto and Web3 updates.",
            icon: Newspaper,
          },
        ],
      },
      {
        heading: "Plan & Compare",
        href: "/resources/blockchain-decision-toolkit",
        links: [
          {
            label: "Comparisons",
            href: "/comparison",
            desc: "Chains, platforms and approaches side by side.",
            icon: GitCompare,
          },
          {
            label: "Cost Guides",
            href: "/cost",
            desc: "What blockchain projects cost and why.",
            icon: Banknote,
          },
          {
            label: "Calculators",
            href: "/calculators",
            desc: "Gas, ROI, yield and tokenomics simulators.",
            icon: Calculator,
          },
          {
            label: "Tools & Checklists",
            href: "/tools",
            desc: "Launch checklists and audit-readiness tools.",
            icon: Wrench,
          },
        ],
      },
      {
        heading: "Reference",
        href: "/resources/blockchain-reference-library",
        links: [
          {
            label: "Glossary",
            href: "/glossary",
            desc: "Blockchain and Web3 terms explained simply.",
            icon: Library,
          },
          {
            label: "FAQs",
            href: "/faqs",
            desc: "Answers on cost, security, timelines and more.",
            icon: MessageCircleQuestion,
          },
          {
            label: "Templates",
            href: "/templates",
            desc: "Specs, whitepapers and planning templates.",
            icon: ListChecks,
          },
          {
            label: "Project Failure Analysis",
            href: "/resources/blockchain-project-failure-analysis",
            desc: "The 8 root causes of blockchain project failure.",
            icon: FlaskConical,
          },
          {
            label: "Research & Reports",
            href: "/resources/blockchain-research-reports",
            desc: "Market reports, regulation briefings and roadmaps.",
            icon: FileText,
          },
        ],
      },
    ],
  },
  {
    id: "who-we-are",
    label: "Company",
    summary:
      "A blockchain and Web3 engineering team focused on secure, production-ready software.",
    overview: { label: "About ClickMasters", href: "/about" },
    groups: [
      {
        heading: "Company",
        links: [
          {
            label: "About ClickMasters",
            href: "/about",
            desc: "Who we are and how we approach blockchain work.",
            icon: Building2,
          },
          {
            label: "Partners",
            href: "/partners",
            desc: "Security, infrastructure and integration partners.",
            icon: Handshake,
          },
        ],
      },
      {
        heading: "Get in Touch",
        links: [
          {
            label: "Contact Us",
            href: "/contact",
            desc: "Tell us about your project and timeline.",
            icon: Mail,
          },
          {
            label: "Locations",
            href: "/locations",
            desc: "Cities and regions we work with across the U.S.",
            icon: MapPin,
          },
        ],
      },
    ],
  },
];

/**
 * Menu items from the navigation brief that have no page yet. They are kept
 * out of the live menu (no invented routes). Build the page, then move the
 * entry into primaryNav.
 */
export const PLANNED_NAV_PAGES = [
  { section: "Process", label: "Business Analysis" },
  { section: "Process", label: "UI/UX Design" },
  { section: "Process", label: "Deployment" },
  { section: "Our Work", label: "Crypto Wallet Projects" },
  { section: "Our Work", label: "Technical Demonstrations" },
  { section: "Why Us", label: "Development Philosophy" },
  { section: "Company", label: "Our Team" },
  { section: "Company", label: "Mission & Vision" },
  { section: "Company", label: "Careers" },
] as const;
