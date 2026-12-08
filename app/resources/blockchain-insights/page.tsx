// app/resources/blockchain-insights/page.tsx
// Insights › Read pillar: one page that introduces every reading format in the
// menu (articles, ranked lists, playbooks, step-by-step builds, market
// updates) with a few picks from each and a link to the full child hub.
// Keep the children's primary keywords out of headings here; each child is
// linked once, by its own keyword, in the "see all" link.
import { createPageMetadata } from "@/lib/cms/page-metadata";
import InsightHub from "@/components/insights/InsightHub";
import {
  blogCards,
  howToCards,
  listicleCards,
  newsCards,
  resourceCards,
} from "@/lib/insight-hubs";

const PATH = "/resources/blockchain-insights";
const TITLE = "Blockchain Insights: What to Read Before You Build";
const LEAD =
  "Articles, ranked lists, playbooks, step-by-step builds and market updates written by the engineers who ship our projects. Pick the format that matches where you are in a project.";

export function generateMetadata() {
  return createPageMetadata({
    title: "Blockchain Insights: Articles, Lists and Updates",
    description:
      "Blockchain insights from working engineers: long-form articles, ranked lists, planning playbooks, step-by-step builds and market updates, sorted by format.",
    path: PATH,
    type: "website",
  });
}

export default function BlockchainInsightsPage() {
  const groups = [
    {
      id: "articles",
      heading: "Long-Form Engineering Articles",
      intro:
        "Start here if you are new to blockchain projects. These explain how an application is built, how to pick a chain and what drives the budget, with no assumed background.",
      cards: blogCards("Article", [
        "how-to-build-a-blockchain-application",
        "how-to-choose-the-right-blockchain",
        "blockchain-development-cost-factors",
      ]),
      viewAll: {
        href: "/blogs",
        label: "Open the blockchain development blog",
      },
    },
    {
      id: "lists",
      heading: "Ranked Lists and Shortlists",
      intro:
        "When you need a shortlist fast: the questions to ask a vendor, the exploits every auditor studies, and which chains suit a given product.",
      cards: listicleCards("List", [
        "questions-before-hiring-blockchain-firm",
        "biggest-smart-contract-exploits",
        "best-blockchains-for-nft-projects",
      ]),
      viewAll: {
        href: "/listicles",
        label: "See all blockchain lists and rankings",
      },
    },
    {
      id: "playbooks",
      heading: "Planning Playbooks",
      intro:
        "For the decisions that come before code: choosing a development partner, preparing for an audit and planning how the product reaches users.",
      cards: resourceCards([
        {
          kind: "Evaluation guide",
          slug: "how-to-choose-blockchain-development-company",
        },
        { kind: "Checklist", slug: "smart-contract-audit-preparation" },
        { kind: "Playbook", slug: "blockchain-go-to-market-playbook" },
      ]),
      viewAll: {
        href: "/resources/blockchain-guides",
        label: "Browse all blockchain guides",
      },
    },
    {
      id: "builds",
      heading: "Step-by-Step Builds",
      intro:
        "Hands-on walkthroughs for engineering teams, from deploying the same contract to several chains to standing up a permissioned network.",
      cards: howToCards([
        { kind: "Walkthrough", slug: "how-to-launch-defi-protocol" },
        {
          kind: "Walkthrough",
          slug: "how-to-deploy-smart-contract-multi-chain",
        },
        { kind: "Walkthrough", slug: "how-to-set-up-hyperledger-fabric" },
      ]),
      viewAll: { href: "/howto", label: "Start the Web3 tutorials" },
    },
    {
      id: "updates",
      heading: "Market and Regulation Updates",
      intro:
        "What changed and what it means for a build: institutional tokenization, layer 2 activity and the gap between EU and US rules.",
      cards: newsCards([
        { kind: "Analysis", slug: "blackrock-buidl-fund-analysis" },
        { kind: "Regulation", slug: "mica-regulation-vs-us-policy" },
        { kind: "Market data", slug: "ethereum-l2-defi-volume" },
      ]),
      viewAll: { href: "/news", label: "Read the latest blockchain news" },
    },
  ];

  return (
    <InsightHub
      path={PATH}
      pill="Insights · Read"
      title={TITLE}
      lead={LEAD}
      breadcrumbLabel="Read"
      groups={groups}
      related={[
        {
          label: "Plan & Compare",
          href: "/resources/blockchain-decision-toolkit",
          desc: "Comparisons, cost benchmarks, calculators and readiness checks.",
        },
        {
          label: "Reference",
          href: "/resources/blockchain-reference-library",
          desc: "Definitions, answers, editable documents and research.",
        },
        {
          label: "Resource hub",
          href: "/resources",
          desc: "Search every guide, checklist and playbook in one place.",
        },
        {
          label: "Talk to an engineer",
          href: "/contact",
          desc: "Get a direct answer on your own project.",
        },
      ]}
    />
  );
}
