// app/resources/blockchain-guides/page.tsx
// Insights › Read › Blockchain Guides: a curated index of the site's guides,
// checklists and playbooks, grouped by the job the reader is doing. The full
// searchable library stays at /resources.
import { createPageMetadata } from "@/lib/cms/page-metadata";
import InsightHub from "@/components/insights/InsightHub";
import {
  blogCards,
  contentPageCard,
  howToCards,
  resourceCards,
} from "@/lib/insight-hubs";

const PATH = "/resources/blockchain-guides";
const TITLE = "Blockchain Guides, Checklists and Playbooks";
const LEAD =
  "Practical guides for planning, building, securing and staffing a blockchain project, grouped by the decision you are making right now.";

export function generateMetadata() {
  return createPageMetadata({
    title: "Blockchain Guides and Playbooks",
    description:
      "Blockchain guides grouped by task: choosing a vendor, planning a launch, preparing for an audit, hiring engineers and building your first application.",
    path: PATH,
    type: "website",
  });
}

export default function BlockchainGuidesPage() {
  const groups = [
    {
      id: "plan",
      heading: "Plan the Project",
      intro:
        "Start here if you are still deciding what to build, who should build it and how it will reach users.",
      cards: [
        ...resourceCards([
          {
            kind: "Evaluation guide",
            slug: "how-to-choose-blockchain-development-company",
          },
          {
            kind: "Scoring framework",
            slug: "enterprise-blockchain-vendor-evaluation",
          },
          { kind: "Playbook", slug: "blockchain-go-to-market-playbook" },
          { kind: "Funding guide", slug: "blockchain-grant-funding" },
        ]),
        ...howToCards([
          {
            kind: "Step-by-step",
            slug: "how-to-write-blockchain-business-case",
          },
          {
            kind: "Step-by-step",
            slug: "how-to-integrate-blockchain-existing-business",
          },
        ]),
      ],
    },
    {
      id: "build-secure",
      heading: "Build and Secure",
      intro:
        "Standards, security checks and audit preparation for teams writing and shipping smart contracts.",
      cards: [
        ...contentPageCard(
          "/tools/smart-contract-security-checklist",
          "Checklist",
        ),
        ...resourceCards([
          { kind: "Checklist", slug: "smart-contract-audit-preparation" },
          { kind: "Reference", slug: "blockchain-technical-specifications" },
        ]),
        ...howToCards([
          { kind: "Step-by-step", slug: "how-to-conduct-smart-contract-audit" },
          {
            kind: "Step-by-step",
            slug: "how-to-deploy-smart-contract-multi-chain",
          },
          { kind: "Step-by-step", slug: "how-to-build-web3-application" },
        ]),
      ],
    },
    {
      id: "team",
      heading: "Build the Team",
      intro:
        "Role definitions, skill progressions and the communities where blockchain engineers learn and hire.",
      cards: resourceCards([
        { kind: "Hiring guide", slug: "blockchain-hiring-guide" },
        { kind: "Learning path", slug: "blockchain-developer-learning-path" },
        { kind: "Resource list", slug: "blockchain-developer-communities" },
      ]),
    },
    {
      id: "explainers",
      heading: "Explainers from Our Engineers",
      intro:
        "Longer articles from the Clickmasters blog that explain how blockchain products are designed, costed and built.",
      cards: blogCards("Blog guide"),
    },
  ];

  return (
    <InsightHub
      path={PATH}
      pill="Insights · Guides"
      title={TITLE}
      lead={LEAD}
      breadcrumbLabel="Blockchain Guides"
      groups={groups}
      related={[
        {
          label: "Web3 Tutorials",
          href: "/howto",
          desc: "Every step-by-step build and launch tutorial.",
        },
        {
          label: "Research & Reports",
          href: "/resources/blockchain-research-reports",
          desc: "Market reports, regulation briefings and failure analysis.",
        },
        {
          label: "Templates",
          href: "/templates",
          desc: "Specs, whitepapers and planning templates.",
        },
        {
          label: "All resources",
          href: "/resources",
          desc: "Search and filter the full resource library.",
        },
      ]}
    />
  );
}
