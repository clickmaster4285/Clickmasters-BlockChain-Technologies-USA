import Link from "next/link";
import { createPageMetadata } from "@/lib/cms/page-metadata";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

export const generateMetadata = () =>
  createPageMetadata({
    title: "Website Terms of Use",
    description:
      "Terms for using the ClickMasters website: information only, not legal or investment advice; illustrative case studies; indicative costs; links and content.",
    path: "/terms",
  });

const EMAIL = "sales@clickmastersblockchaintechnologies.com";

const sections: LegalSection[] = [
  {
    id: "about-these-terms",
    heading: "About these terms",
    body: (
      <p>
        These terms apply to your use of clickmastersblockchaintechnologies.com
        (the “website”), operated by ClickMasters (“we”, “us”). By using the
        website you accept them. Work we do for clients is governed by a
        separate written agreement, not by these terms.
      </p>
    ),
  },
  {
    id: "information-only",
    heading: "Information only, not advice",
    body: (
      <p>
        Guides, comparisons, checklists, calculators and other content on the
        website are general information about blockchain technology. They are
        not legal, tax, accounting, financial or investment advice, and they do
        not recommend buying or selling any digital asset. Rules on tokens,
        securities and payments change and differ by jurisdiction: get qualified
        advice for your own situation before acting.
      </p>
    ),
  },
  {
    id: "examples-and-estimates",
    heading: "Case studies, examples and cost figures",
    body: (
      <ul>
        <li>
          Case studies and example engagements on the website are illustrative
          scenarios with modeled figures. They are not verified client results
          and do not promise any outcome.
        </li>
        <li>
          Costs, timelines and calculator results are indicative ranges, not
          quotes. A quote requires a scoped proposal.
        </li>
        <li>
          Public projects, companies and figures we describe are cited to their
          own sources; we were not involved in them unless we say so.
        </li>
      </ul>
    ),
  },
  {
    id: "accuracy",
    heading: "Accuracy and availability",
    body: (
      <p>
        We work to keep the content accurate and up to date, but we do not
        guarantee that it is complete, current or free of errors, or that the
        website will always be available. Code samples and templates are
        provided as they are, for learning: review, test and audit any code
        before using it with real assets.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    heading: "Our content",
    body: (
      <p>
        The text, diagrams, images and code on the website belong to
        ClickMasters or its licensors. You may read, share links to and quote
        short extracts with attribution. Do not copy or republish substantial
        parts without our written permission.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    heading: "Acceptable use",
    body: (
      <p>
        Do not use the website to break the law, to send spam or malicious code,
        or to try to gain unauthorized access to it or to the systems behind it,
        and do not use automated tools in a way that degrades the service for
        others.
      </p>
    ),
  },
  {
    id: "links",
    heading: "Links to other websites",
    body: (
      <p>
        We link to other websites, standards and projects for reference. We do
        not control them and are not responsible for their content or practices.
      </p>
    ),
  },
  {
    id: "liability",
    heading: "Liability",
    body: (
      <p>
        To the extent the law allows, we are not liable for any loss arising
        from your use of, or reliance on, the website or its content. Nothing in
        these terms limits liability that cannot be limited by law.
      </p>
    ),
  },
  {
    id: "privacy",
    heading: "Privacy",
    body: (
      <p>
        How we handle personal data is explained in our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    id: "changes-and-contact",
    heading: "Changes and contact",
    body: (
      <p>
        We may update these terms and will show the date of the latest version
        at the top of this page. Questions:{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      kicker="Legal"
      title="Terms of Use"
      updated="7 December 2026"
      intro={
        <p>
          The rules for using this website, and what our guides, examples and
          cost figures are, and are not.
        </p>
      }
      sections={sections}
    />
  );
}
