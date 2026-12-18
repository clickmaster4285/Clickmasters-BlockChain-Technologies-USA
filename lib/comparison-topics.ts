// lib/comparison-topics.ts
// Groups the comparison library into topics for the /comparison hub. The data
// has no reliable category field (most entries say "Blockchain Comparison"),
// so topics are assigned from the slug. Order matters: first match wins.
import type { LucideIcon } from "lucide-react";
import {
  Boxes,
  Building2,
  Code2,
  Coins,
  Layers,
  Lightbulb,
  Network,
  Wallet,
} from "lucide-react";

export type ComparisonTopic = {
  id: string;
  label: string;
  desc: string;
  icon: LucideIcon;
  match: RegExp;
};

export const COMPARISON_TOPICS: ComparisonTopic[] = [
  {
    id: "layer-2",
    label: "Layer 2 & Rollups",
    desc: "Networks that run on top of Ethereum: optimistic vs ZK rollups, Arbitrum, OP Stack chains such as Base, zkSync and Scroll, and when an app-specific Layer 3 makes sense.",
    icon: Layers,
    match: /rollup|arbitrum|optimism|zksync|scroll|layer3/,
  },
  {
    id: "chains",
    label: "Chains & Consensus",
    desc: "Base-layer networks and how they agree on transactions: Ethereum, Solana, Bitcoin, Hedera and Avalanche, Layer 1 vs Layer 2, and proof of work vs proof of stake.",
    icon: Network,
    match:
      /ethereum-vs-(solana|bitcoin)|hedera|proof-of|layer1|ccip|layerzero|wormhole/,
  },
  {
    id: "enterprise",
    label: "Enterprise & Private Chains",
    desc: "Permissioned ledgers for shared business data: Hyperledger Fabric, Besu and Corda, public vs private vs consortium, and when a conventional database is the better answer.",
    icon: Building2,
    match: /hyperledger|corda|public-vs-private|traditional-database/,
  },
  {
    id: "smart-contracts",
    label: "Smart Contracts & Tooling",
    desc: "How contracts are written, tested and changed: Solidity, Rust and Vyper, Hardhat vs Foundry, upgradeable vs immutable contracts, and common vulnerabilities.",
    icon: Code2,
    match: /solidity|vyper|hardhat|upgradeable|smart-contract/,
  },
  {
    id: "finance",
    label: "DeFi, Exchanges & Digital Money",
    desc: "Financial products built on blockchains: DeFi vs CeFi and traditional finance, centralized vs decentralized exchanges, white-label vs custom exchanges, stablecoins and CBDCs.",
    icon: Coins,
    match: /defi|cefi|exchange|dex|cbdc|stablecoin/,
  },
  {
    id: "wallets-data",
    label: "Wallets, Data & Oracles",
    desc: "Who holds the keys and where the data lives: custodial vs non-custodial wallets, multisig vs MPC vs hardware, on-chain vs off-chain storage, IPFS and Arweave, and oracle networks.",
    icon: Wallet,
    match: /wallet|on-chain|ipfs|arweave|oracle|chainlink|erc-4337|eip-7702/,
  },
  {
    id: "tokens",
    label: "Tokens, NFTs & Offerings",
    desc: "Designing and issuing tokens: ERC-20 vs ERC-721 vs ERC-1155, what NFTs change about ownership, GameFi economics, token launches and US offering exemptions.",
    icon: Boxes,
    match: /erc-?[0-9]|nft|gamefi|token|regulation/,
  },
  {
    id: "use-cases",
    label: "Use Cases & Industry Guides",
    desc: "Sector guides (government, manufacturing, media, telecom, nonprofits, identity), use cases with published results, and career certifications. Guides, not head-to-head comparisons.",
    icon: Lightbulb,
    match: /.*/,
  },
];

export function getComparisonTopic(slug: string): ComparisonTopic {
  return (
    COMPARISON_TOPICS.find((t) => t.match.test(slug)) ??
    COMPARISON_TOPICS[COMPARISON_TOPICS.length - 1]
  );
}

/** Common build decisions with the factor that usually settles them. Each
 * row links to an existing comparison; rows whose slug is gone are dropped. */
export const QUICK_DECISIONS: {
  question: string;
  decider: string;
  slug: string;
}[] = [
  {
    question: "Blockchain or a regular database?",
    decider:
      "Whether several parties that do not trust one operator need to write to the same record. If one company controls the data, a database is usually cheaper and faster.",
    slug: "blockchain-vs-traditional-database",
  },
  {
    question: "Public, private or consortium chain?",
    decider:
      "Who must read and write the data, and whether the participants accept a single operator or need shared governance.",
    slug: "public-vs-private-vs-consortium-blockchain",
  },
  {
    question: "Ethereum or Solana?",
    decider:
      "Whether you need the EVM ecosystem (tools, auditors, liquidity across Ethereum and its Layer 2s) or one high-throughput chain with low fees and a different, Rust-based programming model.",
    slug: "ethereum-vs-solana",
  },
  {
    question: "Optimistic rollup or ZK rollup?",
    decider:
      "How fast users must be able to withdraw to Ethereum. Optimistic rollups wait out a challenge period (about a week on Arbitrum One and OP Mainnet; set per chain), while ZK rollups settle once a proof is verified, at the cost of proving and some EVM differences.",
    slug: "optimistic-rollup-vs-zk-rollup",
  },
  {
    question: "Custodial or non-custodial wallet?",
    decider:
      "Who holds the private keys. Holding user funds can bring custody, security and licensing obligations, depending on the jurisdiction and the service; with self-custody, users carry the key risk instead.",
    slug: "custodial-vs-non-custodial-wallet",
  },
  {
    question: "Centralized exchange or DEX?",
    decider:
      "Whether you will hold customer funds and run KYC/AML, or let smart contracts settle trades and accept contract and liquidity risk.",
    slug: "centralized-exchange-vs-dex",
  },
  {
    question: "Upgradeable or immutable contracts?",
    decider:
      "Who may change the code after launch. Upgradeability lets you fix bugs but adds admin-key and governance risk users must trust.",
    slug: "upgradeable-vs-immutable-smart-contracts",
  },
  {
    question: "Hardhat or Foundry?",
    decider:
      "Whether your contracts sit inside a TypeScript product (Hardhat 3) or a Solidity-first, command-line workflow (Foundry). Both now fuzz.",
    slug: "hardhat-vs-foundry",
  },
];

/** One-line hub descriptions, written for the /comparison directory so that
 * similar guides are told apart by the decision each one covers. Hub-only:
 * article metadata is unchanged. Falls back to the article excerpt. */
export const HUB_BLURBS: Record<string, string> = {
  "arbitrum-vs-optimism-vs-base":
    "Choosing between the three largest optimistic-rollup ecosystems: architecture, ecosystems and how to deploy to all three.",
  "best-blockchain-certifications":
    "Which blockchain certifications and courses are worth the time for developers and managers, reviewed December 2026.",
  "blockchain-customer-identity-management":
    "Self-sovereign identity and verifiable credentials for customer identity: what changes for users, and where it fits.",
  "blockchain-development-manufacturing":
    "Manufacturing uses such as multi-tier quality certification, maintenance data integrity and warranty verification.",
  "blockchain-government-solutions":
    "Government uses in identity, property records, benefits and procurement transparency, and their limits.",
  "blockchain-media-entertainment":
    "Music royalty distribution and film IP tokenization: where a shared ledger helps media businesses.",
  "blockchain-nonprofit-solutions":
    "Donation tracking, grant disbursement and impact reporting for nonprofits that want to show donors where funds go.",
  "blockchain-oracle-comparison":
    "How oracles bring off-chain data into smart contracts, how the design shapes your attack surface, and how to choose one.",
  "blockchain-telecom-5g-networks":
    "Network-slicing contracts and international roaming settlement: where blockchain fits telecom and 5G.",
  "blockchain-use-cases-proven-roi":
    "Seven named deployments with published results, from J.P. Morgan Kinexys and Walmart Food Trust to DTCC, plus lessons from TradeLens.",
  "blockchain-vs-traditional-database":
    "For CTOs: when a shared ledger is justified and when a database is better, compared on trust, performance and cost.",
  "blockchain-vs-traditional-database-comprehensive":
    "A five-question test for whether your project needs a blockchain at all, with a cost comparison.",
  "cbdc-vs-stablecoin":
    "Short version for businesses: who issues CBDCs and stablecoins, and what each means for settlement today.",
  "cbdc-vs-stablecoin-vs-cryptocurrency":
    "In depth: issuer, backing, privacy and 2026 rules for CBDCs, stablecoins and cryptocurrencies, with developer integration notes.",
  "centralized-exchange-vs-dex":
    "For users and operators: custody, liquidity, compliance, fees and user experience on centralized and decentralized exchanges.",
  "chainlink-vs-band-vs-pyth":
    "Three oracle networks compared on push vs pull updates, chain coverage, integration and fit for your protocol.",
  "crypto-exchange-cex-vs-dex":
    "For builders: development scope, cost drivers, regulatory obligations and time to market for a CEX or a DEX.",
  "crypto-exchange-white-label-vs-custom":
    "Buying a white-label exchange or building your own: platform options, custom build scope and a decision matrix.",
  "custodial-vs-non-custodial-wallet":
    "Who holds the keys: liability, hot, warm and cold wallet design, proof of reserves and licensing questions for businesses.",
  "defi-vs-cefi":
    "Decentralized vs centralized crypto finance for builders: custody, compliance, failure modes, revenue and hybrid models.",
  "defi-vs-traditional-finance":
    "Short overview: where DeFi does things traditional finance cannot, and where traditional finance still wins.",
  "defi-vs-traditional-finance-institutional":
    "For banks, asset managers and fintechs: which institutional DeFi products are live, the controls each needs and operating models.",
  "erc20-vs-erc721-vs-erc1155":
    "Fungible tokens, unique NFTs and multi-token contracts compared on cost, use cases and tooling.",
  "ethereum-vs-bitcoin":
    "Bitcoin and Ethereum compared on purpose and technology, and what each one does better.",
  "ethereum-vs-hyperledger":
    "Untangles the names: public Ethereum, its Layer 2s and Besu against the Hyperledger (LF Decentralized Trust) family.",
  "ethereum-vs-hyperledger-fabric-enterprise":
    "For enterprise buyers: governance, consortium setup, running costs, talent, compliance and typical budgets.",
  "ethereum-vs-solana":
    "Choosing a platform for your application: architecture, scaling, token and wallet design, MEV and development cost.",
  "ethereum-vs-solana-dapp":
    "Node operations for dApp teams: hardware, bandwidth, validator vs RPC nodes, client diversity and when to use a provider.",
  "gamefi-vs-traditional-gaming":
    "How GameFi economies differ from traditional game revenue models, and what determines whether they last.",
  "hardhat-vs-foundry":
    "Choosing a Solidity framework: testing, fuzzing, deployment and team fit for Hardhat 3 and Foundry, with code.",
  "hedera-vs-solana-vs-avalanche":
    "Three high-throughput networks compared on architecture: Hedera's enterprise positioning, Solana's consumer apps and Avalanche custom chains.",
  "hire-tokenomics-designer":
    "The skills to look for in a tokenomics designer and what they should deliver before a token launch.",
  "how-to-launch-a-token":
    "The steps from legal structure and tokenomics to contracts, liquidity and exchange listing.",
  "hyperledger-fabric-vs-ethereum":
    "Architecture in depth: transaction flow, chaincode vs Solidity, channels vs Ethereum privacy, consensus and identity.",
  "hyperledger-vs-corda":
    "Two permissioned platforms compared on data model, privacy, notaries vs ordering, licensing and fit for finance or supply chain.",
  "ipfs-vs-arweave-vs-on-chain-nft":
    "Where NFT metadata and media should live: IPFS pinning, Arweave permanence and fully on-chain storage.",
  "layer1-vs-layer2-blockchain":
    "Layer 1 and Layer 2 basics, the main Layer 2 types and a guide to which one to build on.",
  "layer3-blockchain-development":
    "App-specific chains on top of Layer 2s: why build an L3, Arbitrum Orbit and OP Stack options, and real examples.",
  "multisig-vs-hardware-vs-mpc-wallet":
    "Business custody setups compared: where the signing threshold lives, multisig with hardware keys, and MPC vendor criteria.",
  "nft-vs-traditional-digital-asset":
    "Licence vs ownership: what an NFT confers compared with a regular digital file, and where the business value sits.",
  "nft-vs-traditional-ownership":
    "What NFTs change about ownership records, transfer and royalties, and the legal limits that still apply.",
  "on-chain-vs-off-chain":
    "Data architecture: what belongs on-chain, what should stay off-chain, cost, and privacy laws such as GDPR.",
  "on-chain-vs-off-chain-storage":
    "Storage cost and the hash pattern: keeping files off-chain while proving they have not changed.",
  "optimistic-rollup-vs-zk-rollup":
    "The two rollup designs: fraud proofs vs validity proofs, withdrawal times, EVM compatibility and proving cost.",
  "proof-of-work-vs-proof-of-stake-business":
    "For business decisions: energy, security model, validator economics and what the choice means for your chain strategy.",
  "proof-of-work-vs-proof-of-stake-detailed":
    "Technical detail: finality, attack costs, decentralization and validator requirements.",
  "proof-of-work-vs-proof-of-stake-enterprise":
    "A short primer on how each mechanism reaches agreement and what it means when you build.",
  "public-vs-private-blockchain":
    "The full enterprise decision guide: access, privacy, consensus, cost, consortium models and hybrid designs.",
  "public-vs-private-blockchain-enterprise":
    "A short overview of permissionless vs permissioned networks, with a decision matrix and public anchoring.",
  "public-vs-private-vs-consortium-blockchain":
    "The three network models side by side, and when each one is the right fit.",
  "regulation-d-vs-regulation-a-plus-vs-cf":
    "US securities exemptions for token offerings: who can invest and how much you can raise under each.",
  "smart-contract-vulnerabilities":
    "The most common smart contract vulnerabilities, with code examples and how to prevent each.",
  "solidity-vs-rust-smart-contracts":
    "Choosing a contract language: Solana and Anchor, Arbitrum Stylus, CosmWasm, security bugs, tooling and hiring.",
  "solidity-vs-vyper":
    "The two main EVM contract languages side by side, with when Vyper wins and when Solidity does.",
  "upgradeable-vs-immutable-smart-contracts":
    "What an upgrade proxy lets you change, the admin-key and attack surface it adds, and how to choose.",
  "zksync-vs-arbitrum-vs-optimism":
    "For developers: the ZK Stack, Arbitrum Orbit and Stylus, and the OP Stack compared on proofs, tooling and finality.",
  "zksync-vs-polygon-zkevm-vs-scroll":
    "ZK-EVMs compared after Polygon zkEVM's 2026 shutdown: zkSync Era vs Scroll for new deployments.",
};
