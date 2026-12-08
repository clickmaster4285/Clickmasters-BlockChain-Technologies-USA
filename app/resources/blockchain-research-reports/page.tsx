// app/resources/blockchain-research-reports/page.tsx
// Insights › Research & Reports: a curated index of the site's analysis
// pieces — failure analysis, market reports, regulation briefings and
// protocol roadmaps. Cards link to the existing pages; nothing here adds
// figures of its own.
import { createPageMetadata } from "@/lib/cms/page-metadata";
import InsightHub from "@/components/insights/InsightHub";
import { newsCards, resourceCards } from "@/lib/insight-hubs";

const PATH = "/resources/blockchain-research-reports";
const TITLE = "Blockchain Research and Market Reports";
const LEAD =
  "Analysis written for teams making blockchain decisions: why projects fail, where markets are moving, how regulation affects builders and what protocol upgrades change.";

export function generateMetadata() {
  return createPageMetadata({
    title: TITLE,
    description:
      "Blockchain research and reports: project failure analysis, tokenization and DeFi market reports, US and EU regulation briefings and protocol roadmaps.",
    path: PATH,
    type: "website",
  });
}

export default function BlockchainResearchReportsPage() {
  const groups = [
    {
      id: "project-risk",
      heading: "Project Risk Research",
      intro:
        "What goes wrong in blockchain projects, and the planning checks that catch it early.",
      cards: resourceCards([
        {
          kind: "Failure analysis",
          slug: "blockchain-project-failure-analysis",
        },
        {
          kind: "Scoring framework",
          slug: "enterprise-blockchain-vendor-evaluation",
        },
      ]),
    },
    {
      id: "market-reports",
      heading: "Market Reports",
      intro:
        "Where activity, capital and builders are concentrating across tokenization, DeFi, NFTs and the main ecosystems.",
      cards: newsCards([
        { kind: "Market report", slug: "rwa-tokenization-market-2025" },
        { kind: "Market report", slug: "tokenized-treasuries-2025" },
        { kind: "Analysis", slug: "blackrock-buidl-fund-analysis" },
        { kind: "Market report", slug: "institutional-defi-2025" },
        { kind: "Market report", slug: "ethereum-l2-defi-volume" },
        { kind: "Analysis", slug: "eigenlayer-restaking-analysis" },
        { kind: "Market report", slug: "ethereum-staking-yields-2025" },
        { kind: "Market report", slug: "nft-market-2025" },
        { kind: "Market report", slug: "crypto-mergers-acquisitions-2025" },
      ]),
    },
    {
      id: "regulation",
      heading: "Regulation Briefings",
      intro:
        "The US and EU rules that shape what builders can launch, and what changed for 2026.",
      cards: newsCards([
        { kind: "Briefing", slug: "us-stablecoin-legislation" },
        { kind: "Briefing", slug: "defi-regulation-us-2025" },
        { kind: "Briefing", slug: "sec-enforcement-2025" },
        { kind: "Briefing", slug: "cftc-digital-asset-rules-2025" },
        { kind: "Briefing", slug: "cftc-crypto-derivatives-2025" },
        { kind: "Briefing", slug: "mica-eu-regulation-2025" },
        { kind: "Briefing", slug: "mica-regulation-vs-us-policy" },
      ]),
    },
    {
      id: "ecosystems",
      heading: "Protocol and Ecosystem Research",
      intro:
        "Roadmaps, upgrades and ecosystem trade-offs that affect which chain and stack a project should choose.",
      cards: newsCards([
        { kind: "Roadmap", slug: "ethereum-roadmap-2025" },
        { kind: "Ecosystem report", slug: "solana-ecosystem-2025" },
        { kind: "Ecosystem report", slug: "polkadot-ecosystem-2025" },
        { kind: "Ecosystem report", slug: "cross-chain-2025" },
        { kind: "Ecosystem report", slug: "layer3-networks-2025" },
        { kind: "Ecosystem report", slug: "bitcoin-layer2-2025" },
        { kind: "Analysis", slug: "ai-blockchain-convergence-2025" },
      ]),
    },
  ];

  return (
    <InsightHub
      path={PATH}
      pill="Insights · Research"
      title={TITLE}
      lead={LEAD}
      breadcrumbLabel="Research & Reports"
      groups={groups}
      related={[
        {
          label: "Industry News",
          href: "/news",
          desc: "Every news update and briefing, newest first.",
        },
        {
          label: "Blockchain Guides",
          href: "/resources/blockchain-guides",
          desc: "Guides, checklists and planning playbooks.",
        },
        {
          label: "Cost Guides",
          href: "/cost",
          desc: "What blockchain projects cost and why.",
        },
        {
          label: "Comparisons",
          href: "/comparison",
          desc: "Chains, platforms and approaches side by side.",
        },
      ]}
    />
  );
}
