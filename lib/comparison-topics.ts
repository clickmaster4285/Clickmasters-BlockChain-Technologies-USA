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
    desc: "Arbitrum, Optimism, Base, zkSync and other rollups: fees, withdrawal times and EVM compatibility.",
    icon: Layers,
    match: /rollup|arbitrum|optimism|zksync|scroll|layer3/,
  },
  {
    id: "chains",
    label: "Chains & Consensus",
    desc: "Ethereum, Solana, Bitcoin, Hedera and Avalanche, plus proof of work vs proof of stake.",
    icon: Network,
    match: /ethereum-vs-(solana|bitcoin)|hedera|proof-of|layer1/,
  },
  {
    id: "enterprise",
    label: "Enterprise & Private Chains",
    desc: "Hyperledger Fabric, Besu, Corda and permissioned networks, and when a database is enough.",
    icon: Building2,
    match: /hyperledger|corda|public-vs-private|traditional-database/,
  },
  {
    id: "smart-contracts",
    label: "Smart Contracts & Tooling",
    desc: "Solidity, Rust and Vyper, Hardhat vs Foundry, upgrade patterns and common vulnerabilities.",
    icon: Code2,
    match: /solidity|vyper|hardhat|upgradeable|smart-contract/,
  },
  {
    id: "finance",
    label: "DeFi, Exchanges & Digital Money",
    desc: "DeFi vs CeFi, CEX vs DEX, white-label vs custom exchanges, stablecoins and CBDCs.",
    icon: Coins,
    match: /defi|cefi|exchange|dex|cbdc|stablecoin/,
  },
  {
    id: "wallets-data",
    label: "Wallets, Data & Oracles",
    desc: "Custody models, MPC and multisig, on-chain vs off-chain storage and oracle networks.",
    icon: Wallet,
    match: /wallet|on-chain|ipfs|arweave|oracle|chainlink/,
  },
  {
    id: "tokens",
    label: "Tokens, NFTs & Offerings",
    desc: "ERC-20 vs ERC-721 vs ERC-1155, NFT ownership, GameFi economics and US offering exemptions.",
    icon: Boxes,
    match: /erc[0-9]|nft|gamefi|token|regulation/,
  },
  {
    id: "use-cases",
    label: "Use Cases & Industry Guides",
    desc: "Where blockchain has documented results by sector, and where it does not fit.",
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
      "EVM tooling, audit depth and liquidity on Ethereum and its layer 2s, against Solana's single-chain throughput and low fees.",
    slug: "ethereum-vs-solana",
  },
  {
    question: "Optimistic rollup or ZK rollup?",
    decider:
      "Withdrawal time (optimistic rollups use a challenge window of about 7 days) against proving cost and EVM compatibility.",
    slug: "optimistic-rollup-vs-zk-rollup",
  },
  {
    question: "Custodial or non-custodial wallet?",
    decider:
      "Who holds the private keys. Holding user funds brings custody and money transmission obligations that self-custody avoids.",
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
      "Whether your team prefers writing tests in TypeScript (Hardhat) or in Solidity with fast fuzzing (Foundry).",
    slug: "hardhat-vs-foundry",
  },
];
