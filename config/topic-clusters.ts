/**
 * Curated topic clusters (December 2026 SEO fix).
 *
 * Pages that cover overlapping subjects for different search intents. Each
 * page in a cluster links to the others with a one-line description of what
 * that page is for, so readers (and crawlers) can tell the formats apart and
 * the primary page in each group is linked from every sibling.
 *
 * Rendered by components/RelatedLinks.tsx. Every href must be a live,
 * indexable page (checked by scripts/seo-validate.cjs).
 */
export type ClusterPage = { href: string; label: string; role: string };
export type TopicCluster = { id: string; title: string; pages: ClusterPage[] };

export const TOPIC_CLUSTERS: TopicCluster[] = [
  {
    id: "wallet-custody",
    title: "Crypto wallet custody",
    pages: [
      {
        href: "/comparison/custodial-vs-non-custodial-wallet",
        label: "Custodial vs non-custodial wallets",
        role: "Primary comparison: control, regulation, UX and cost",
      },
      {
        href: "/cost/crypto-wallet-development-cost",
        label: "Crypto wallet development cost",
        role: "Indicative build costs by wallet type",
      },
      {
        href: "/service/crypto-wallet-development",
        label: "Crypto wallet development",
        role: "Our wallet development service",
      },
      {
        href: "/process/crypto-wallet-key-management",
        label: "Wallet key management",
        role: "HSM, MPC and multisig key controls",
      },
    ],
  },
  {
    id: "token-launch",
    title: "Token launch",
    pages: [
      {
        href: "/howto/how-to-launch-token-checklist",
        label: "How to launch a token",
        role: "Step-by-step guide with the reasoning behind each stage",
      },
      {
        href: "/tools/token-launch-checklist",
        label: "Token launch readiness checklist",
        role: "Pass/fail checks by category before a public release",
      },
      {
        href: "/tools/token-launch-checklist-40-steps",
        label: "Token launch timeline",
        role: "Week-by-week schedule from preparation to day 30",
      },
    ],
  },
  {
    id: "smart-contract-audit",
    title: "Smart contract audits",
    pages: [
      {
        href: "/listicles/blockchain-smart-contract-audit",
        label: "Smart contract audits explained",
        role: "What an audit covers and how to get value from it",
      },
      {
        href: "/tools/smart-contract-security-checklist",
        label: "Pre-audit security checklist",
        role: "Checks to complete before submitting code",
      },
      {
        href: "/listicles/top-smart-contract-auditors",
        label: "Choosing a smart contract auditor",
        role: "Firms, engagement models and selection criteria",
      },
      {
        href: "/process/smart-contract-audit-process",
        label: "Our audit workflow",
        role: "The stages of a professional audit engagement",
      },
      {
        href: "/howto/how-to-conduct-smart-contract-audit-process",
        label: "How to conduct an audit",
        role: "Practical steps from the auditor's side",
      },
    ],
  },
  {
    id: "ethereum-hyperledger",
    title: "Ethereum and Hyperledger Fabric",
    pages: [
      {
        href: "/comparison/hyperledger-fabric-vs-ethereum",
        label: "Hyperledger Fabric vs Ethereum",
        role: "Private Fabric network vs public Ethereum with permissioning",
      },
      {
        href: "/comparison/ethereum-vs-hyperledger",
        label: "Private Ethereum (Besu) vs Hyperledger Fabric",
        role: "Two permissioned enterprise stacks compared",
      },
      {
        href: "/tools/ethereum-vs-hyperledger-fabric",
        label: "Ethereum or Fabric: quick decision guide",
        role: "When to choose each, and when neither fits",
      },
    ],
  },
  {
    id: "nft-chains",
    title: "Choosing a chain for NFTs",
    pages: [
      {
        href: "/listicles/best-blockchain-for-nfts",
        label: "Best blockchain for NFTs",
        role: "Technical and cost comparison by chain",
      },
      {
        href: "/listicles/best-blockchains-for-nft-projects",
        label: "Blockchains for NFT projects",
        role: "Ranked by project type: art, gaming, music, enterprise",
      },
      {
        href: "/comparison/ethereum-vs-solana",
        label: "Ethereum vs Solana",
        role: "Head-to-head platform comparison",
      },
      {
        href: "/comparison/ethereum-vs-solana-dapp",
        label: "Ethereum or Solana for your dApp",
        role: "Decision guide for product teams",
      },
    ],
  },
  {
    id: "defi-vs-finance",
    title: "DeFi compared",
    pages: [
      {
        href: "/comparison/defi-vs-cefi",
        label: "DeFi vs CeFi",
        role: "Crypto protocols vs centralized crypto platforms",
      },
      {
        href: "/comparison/defi-vs-traditional-finance",
        label: "DeFi vs traditional finance",
        role: "Business comparison: cost, settlement, access",
      },
      {
        href: "/comparison/defi-vs-traditional-finance-institutional",
        label: "Institutional DeFi vs traditional finance",
        role: "For banks and asset managers: custody, compliance, liquidity",
      },
    ],
  },
  {
    id: "use-cases",
    title: "Blockchain use cases",
    pages: [
      {
        href: "/listicles/best-blockchain-use-cases-enterprise",
        label: "Enterprise use cases",
        role: "Cross-industry use cases in production",
      },
      {
        href: "/listicles/best-blockchain-use-cases-supply-chain",
        label: "Supply chain use cases",
        role: "Traceability, provenance and compliance",
      },
      {
        href: "/listicles/best-blockchain-use-cases-real-estate",
        label: "Real estate use cases",
        role: "Tokenization, escrow and title records",
      },
      {
        href: "/comparison/blockchain-use-cases-proven-roi",
        label: "Use cases with documented results",
        role: "Named deployments and their published outcomes",
      },
    ],
  },
  {
    id: "exchanges",
    title: "Crypto exchanges",
    pages: [
      {
        href: "/comparison/centralized-exchange-vs-dex",
        label: "Centralized vs decentralized exchanges",
        role: "Compared for users and operators",
      },
      {
        href: "/comparison/crypto-exchange-cex-vs-dex",
        label: "Building a CEX or a DEX",
        role: "Scope, cost and regulation for builders",
      },
      {
        href: "/cost/crypto-exchange-development-cost",
        label: "Crypto exchange development cost",
        role: "Indicative build costs",
      },
    ],
  },
  {
    id: "consensus",
    title: "Proof of Work vs Proof of Stake",
    pages: [
      {
        href: "/comparison/proof-of-work-vs-proof-of-stake-enterprise",
        label: "PoW vs PoS explained",
        role: "Plain-language introduction",
      },
      {
        href: "/comparison/proof-of-work-vs-proof-of-stake-business",
        label: "PoW vs PoS for business decisions",
        role: "Energy, economics and chain strategy",
      },
      {
        href: "/comparison/proof-of-work-vs-proof-of-stake-detailed",
        label: "PoW vs PoS technical comparison",
        role: "Finality, attack costs and security",
      },
    ],
  },
  {
    id: "scope-document",
    title: "Project scope documents",
    pages: [
      {
        href: "/templates/blockchain-scope-document-template",
        label: "Scope document template (commercial)",
        role: "Scope, deliverables, change orders and payment schedule",
      },
      {
        href: "/templates/technical-scope-document-template",
        label: "Scope document template (technical)",
        role: "Contract, front-end and integration scope",
      },
    ],
  },
  {
    id: "vendor-selection",
    title: "Choosing a blockchain development partner",
    pages: [
      {
        href: "/howto/how-to-choose-blockchain-development-company",
        label: "How to choose a blockchain development company",
        role: "Step-by-step selection process",
      },
      {
        href: "/listicles/best-blockchain-development-companies",
        label: "Evaluating blockchain development companies",
        role: "Criteria, vendor tiers and red flags",
      },
      {
        href: "/listicles/questions-before-hiring-blockchain-firm",
        label: "Questions to ask before hiring a blockchain firm",
        role: "Interview questions for vendor calls",
      },
      {
        href: "/resources/how-to-choose-blockchain-development-company",
        label: "8-point vendor evaluation guide",
        role: "Non-negotiable criteria as a scoring checklist",
      },
    ],
  },
  {
    id: "ethereum-roadmap",
    title: "Ethereum upgrades",
    pages: [
      {
        href: "/news/ethereum-roadmap-2025",
        label: "Ethereum roadmap",
        role: "Shipped, in-testing and research upgrades",
      },
      {
        href: "/news/ethereum-pectra-upgrade",
        label: "Pectra and EIP-7702",
        role: "Deep dive for wallet developers",
      },
      {
        href: "/news/ethereum-staking-yields-2025",
        label: "Ethereum staking yields",
        role: "Validator economics after the Merge",
      },
    ],
  },
  {
    id: "pricing",
    title: "Blockchain pricing guides",
    pages: [
      { href: "/cost", label: "All cost guides", role: "Pricing guide index" },
      {
        href: "/cost/blockchain-development-cost",
        label: "Blockchain development cost",
        role: "Overview across project types",
      },
      {
        href: "/cost/smart-contract-development-cost",
        label: "Smart contract development cost",
        role: "Contracts and audits",
      },
      {
        href: "/cost/defi-development-cost",
        label: "DeFi development cost",
        role: "DEXs, lending and yield protocols",
      },
      {
        href: "/cost/nft-development-cost",
        label: "NFT development cost",
        role: "Contracts, minting and marketplaces",
      },
      {
        href: "/cost/crypto-exchange-development-cost",
        label: "Crypto exchange development cost",
        role: "CEX, DEX and white-label",
      },
      {
        href: "/cost/crypto-wallet-development-cost",
        label: "Crypto wallet development cost",
        role: "Custodial and non-custodial wallets",
      },
      {
        href: "/cost/asset-tokenization-cost",
        label: "Asset tokenization cost",
        role: "Real estate, securities and RWAs",
      },
      {
        href: "/cost/enterprise-blockchain-cost",
        label: "Enterprise blockchain cost",
        role: "Pilots, Hyperledger and integration",
      },
      {
        href: "/cost/gamefi-development-cost",
        label: "GameFi development cost",
        role: "Blockchain games and P2E",
      },
      {
        href: "/cost/web3-development-cost",
        label: "Web3 development cost",
        role: "dApps, platforms and integrations",
      },
    ],
  },
  {
    id: "post-launch-operations",
    title: "Running a blockchain system after launch",
    pages: [
      {
        href: "/faqs/blockchain-deployment-automation",
        label: "Blockchain deployment automation",
        role: "Repeatable, scripted contract deployments",
      },
      {
        href: "/howto/how-to-set-up-blockchain-monitoring",
        label: "How to set up blockchain monitoring",
        role: "On-chain alerts and transaction monitoring",
      },
      {
        href: "/glossary/security-incident-response-glossary",
        label: "Security incident response glossary",
        role: "Terms for responding to exploits and attacks",
      },
    ],
  },
];

/** The clusters a path belongs to (a page can sit in more than one). */
export function getClustersFor(href: string) {
  return TOPIC_CLUSTERS.filter((cluster) =>
    cluster.pages.some((page) => page.href === href),
  );
}
