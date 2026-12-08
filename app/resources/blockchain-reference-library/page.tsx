// app/resources/blockchain-reference-library/page.tsx
// Insights › Reference pillar: material people look things up in rather than
// read end to end (definitions, answers, editable documents, failure data,
// market research). Children are linked once each by their own keyword in the
// "see all" link; headings here avoid those keywords.
import { createPageMetadata } from "@/lib/cms/page-metadata";
import InsightHub from "@/components/insights/InsightHub";
import {
  faqCards,
  glossaryCards,
  newsCards,
  resourceCards,
  templateCards,
} from "@/lib/insight-hubs";

const PATH = "/resources/blockchain-reference-library";
const TITLE = "Blockchain Reference Library: Look It Up, Then Get Back to Work";
const LEAD =
  "Definitions, direct answers, editable documents and research data for the moments you need a fact, a term or a starting document, not a full article.";

export function generateMetadata() {
  return createPageMetadata({
    title: "Blockchain Reference Library: Terms, Answers, Data",
    description:
      "A blockchain reference library: plain-English definitions, answers by project type, editable project documents, failure analysis and market research.",
    path: PATH,
    type: "website",
  });
}

export default function BlockchainReferenceLibraryPage() {
  const groups = [
    {
      id: "definitions",
      heading: "Definitions",
      intro:
        "Term lists sorted by audience: essentials for business leaders, security vocabulary for developers, and the regulatory language your counsel will use.",
      cards: glossaryCards("Term list", [
        "blockchain-glossary-essential",
        "defi-security-glossary",
        "enterprise-regulatory-glossary",
      ]),
      viewAll: { href: "/glossary", label: "Open the blockchain glossary" },
    },
    {
      id: "answers",
      heading: "Answers by Project Type",
      intro:
        "Question-and-answer sets for specific builds, covering scope, cost, security and timelines in the order buyers usually ask.",
      cards: faqCards("Q&A", [
        "enterprise-blockchain-faq",
        "defi-development-faq",
        "asset-tokenization-faq",
      ]),
      viewAll: { href: "/faqs", label: "Browse all blockchain FAQs" },
    },
    {
      id: "documents",
      heading: "Documents You Can Edit",
      intro:
        "Starting points for the paperwork of a project: describing it internally, asking vendors for proposals and agreeing the scope of work.",
      cards: templateCards("Template", [
        "blockchain-project-brief-template",
        "smart-contract-rfp-template",
        "blockchain-sow-template",
      ]),
      viewAll: { href: "/templates", label: "Download blockchain templates" },
    },
    {
      id: "evidence",
      heading: "Failure Data and Market Research",
      intro:
        "Why projects stall, and what the market data says about tokenization, stablecoins and institutional adoption.",
      cards: [
        ...resourceCards([
          { kind: "Analysis", slug: "blockchain-project-failure-analysis" },
        ]),
        ...newsCards([
          { kind: "Market report", slug: "rwa-tokenization-market-2025" },
          { kind: "Regulation", slug: "us-stablecoin-legislation" },
        ]),
      ],
      viewAll: {
        href: "/resources/blockchain-research-reports",
        label: "See all blockchain research and reports",
      },
    },
  ];

  return (
    <InsightHub
      path={PATH}
      pill="Insights · Reference"
      title={TITLE}
      lead={LEAD}
      breadcrumbLabel="Reference"
      groups={groups}
      related={[
        {
          label: "Read",
          href: "/resources/blockchain-insights",
          desc: "Articles, lists, playbooks, builds and market updates.",
        },
        {
          label: "Plan & Compare",
          href: "/resources/blockchain-decision-toolkit",
          desc: "Comparisons, cost benchmarks, calculators and readiness checks.",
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
