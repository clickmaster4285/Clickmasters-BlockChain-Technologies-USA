// app/resources/blockchain-decision-toolkit/page.tsx
// Insights › Plan & Compare pillar: the pages a team uses to make and defend
// a build decision (side-by-side comparisons, budget benchmarks, interactive
// estimators, readiness checks). Children are linked once each by their own
// keyword in the "see all" link; headings here avoid those keywords.
import { createPageMetadata } from "@/lib/cms/page-metadata";
import InsightHub from "@/components/insights/InsightHub";
import {
  calculatorCards,
  comparisonCards,
  costCards,
  toolCards,
} from "@/lib/insight-hubs";

const PATH = "/resources/blockchain-decision-toolkit";
const TITLE =
  "Blockchain Decision Toolkit: Weigh the Options Before You Commit";
const LEAD =
  "Most blockchain budgets are set by four early decisions: which platform, what it will cost, whether the numbers work and whether the team is ready to launch. These pages help you make each one with evidence.";

export function generateMetadata() {
  return createPageMetadata({
    title: "Blockchain Decision Toolkit for Project Planning",
    description:
      "A blockchain decision toolkit: side-by-side platform choices, budget benchmarks, interactive estimators and launch readiness checks in one place.",
    path: PATH,
    type: "website",
  });
}

export default function BlockchainDecisionToolkitPage() {
  const groups = [
    {
      id: "choose",
      heading: "Choose Between Options",
      intro:
        "Each guide puts two or three options side by side on cost, security, throughput, ecosystem, US compliance and lock-in, and says which one fits which kind of project.",
      cards: comparisonCards("Side by side", [
        "public-vs-private-vs-consortium-blockchain",
        "ethereum-vs-solana",
        "optimistic-rollup-vs-zk-rollup",
      ]),
      viewAll: {
        href: "/comparison",
        label: "See every blockchain comparison",
      },
    },
    {
      id: "budget",
      heading: "Set a Realistic Budget",
      intro:
        "Indicative ranges by project type, broken down by scope, phase and audit, so you can sanity-check a quote before you sign it.",
      cards: costCards("Price range", [
        "blockchain-development-cost",
        "defi-development-cost",
        "crypto-exchange-development-cost",
      ]),
      viewAll: { href: "/cost", label: "Open the blockchain cost guides" },
    },
    {
      id: "model",
      heading: "Model the Numbers",
      intro:
        "Plug in your own volumes and assumptions to estimate transaction fees, exchange economics and protocol returns before committing engineering time.",
      cards: calculatorCards("Estimator", [
        "blockchain-gas-calculator",
        "crypto-exchange-volume-calculator",
        "defi-yield-calculator",
      ]),
      viewAll: {
        href: "/calculators",
        label: "Try the blockchain calculators",
      },
    },
    {
      id: "ready",
      heading: "Check You Are Ready to Launch",
      intro:
        "Line-by-line checks to run before a token or NFT launch, and a business-case format finance teams can review.",
      cards: toolCards("Checklist", [
        "token-launch-checklist",
        "nft-launch-checklist",
        "enterprise-blockchain-business-case",
      ]),
      viewAll: {
        href: "/tools",
        label: "Use the blockchain tools and checklists",
      },
    },
  ];

  return (
    <InsightHub
      path={PATH}
      pill="Insights · Plan & Compare"
      title={TITLE}
      lead={LEAD}
      breadcrumbLabel="Plan & Compare"
      groups={groups}
      related={[
        {
          label: "Read",
          href: "/resources/blockchain-insights",
          desc: "Articles, lists, playbooks, builds and market updates.",
        },
        {
          label: "Reference",
          href: "/resources/blockchain-reference-library",
          desc: "Definitions, answers, editable documents and research.",
        },
        {
          label: "Project planning service",
          href: "/services/blockchain-project-planning",
          desc: "Have our architects scope and price the project with you.",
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
