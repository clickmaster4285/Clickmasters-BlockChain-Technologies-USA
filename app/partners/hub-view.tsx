// app/partners/page.tsx

import { createPageMetadata } from "@/lib/cms/page-metadata";
import Link from "next/link";

import { notFound } from "next/navigation";

import {
  ArrowRight,
  Blocks,
  Clock,
  Coins,
  FileCheck2,
  Globe2,
  KeyRound,
  Network,
  Scale,
  ShieldCheck,
  Unlock,
} from "lucide-react";

import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import SectionIndex from "@/components/SectionIndex";
import BackToTop from "@/components/ui/BackToTop";
import HubHero, {
  HubCTA,
  HUB_CARD_CLASS,
  HUB_H2_CLASS,
  HUB_INTRO_CLASS,
  HUB_KICKER_CLASS,
  HUB_PAGE_CLASS,
} from "@/components/hub/HubHero";
import { JsonLd } from "@/components/seo/JsonLd";

import PartnerPagination from "@/components/partners/PartnerPagination";
import { getPageHref, withPageContext } from "@/lib/pagination";
import { faqPageSchema } from "@/lib/schema-primitives";

import { getPartnerCards, getPartnersCount } from "@/lib/partner";
import { company } from "@/config/company";

/* =========================================================
   Metadata
========================================================= */

const PARTNERS_PER_PAGE = 9;

export async function generateMetadata({ searchParams }: PartnersPageProps) {
  const resolvedSearchParams = await searchParams;
  const requestedPage = Number(resolvedSearchParams?.page ?? "1");
  const totalPages = Math.max(
    Math.ceil(getPartnerCards().length / PARTNERS_PER_PAGE),
    1,
  );
  const currentPage = Math.min(
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1,
    totalPages,
  );
  const metadata = withPageContext(
    "Blockchain Technology Partners",
    "Our blockchain technology partners for security audits, formal verification, legal counsel, cloud, RPC, custody, oracles, wallets and contract libraries.",
    currentPage,
    totalPages,
  );

  return createPageMetadata({
    ...metadata,
    path: getPageHref("/partners", currentPage),
  });
}

/* =========================================================
   Static Content
========================================================= */

/** Short label shown above each partner card, keyed by slug. */
const PROVIDER_KIND: Record<string, string> = {
  "partners-trail-of-bits": "Security audit",
  "partners-certora": "Formal verification",
  "partners-blockchain-legal-counsel": "Legal counsel",
  "partners-aws-blockchain": "Cloud infrastructure",
  "blockchain-partner-alchemy": "RPC infrastructure",
  "blockchain-partner-magic-privy": "Wallet onboarding",
  "blockchain-partner-fireblocks": "Institutional custody",
  "blockchain-partner-chainlink": "Oracles",
  "blockchain-partner-openzeppelin": "Contract library",
};

const providerLayers = [
  {
    icon: ShieldCheck,
    title: "Security review",
    description:
      "Independent smart contract audits, formal verification of critical properties, and audited contract libraries as the starting point for new code.",
  },
  {
    icon: Network,
    title: "Infrastructure",
    description:
      "RPC node providers, cloud hosting, hardware-backed key storage, and the monitoring that tells you when a node or endpoint falls behind.",
  },
  {
    icon: Blocks,
    title: "Protocol integrations",
    description:
      "Price feeds and verifiable randomness from oracle networks, MPC custody for exchanges and custodians, and social-login wallets for users who have never held crypto.",
  },
  {
    icon: Scale,
    title: "Legal and compliance",
    description:
      "Outside counsel for token issuance, exchange licensing and DAO formation, so the technical design matches what SEC, FinCEN and state regulators expect.",
  },
];

const selectionCriteria = [
  {
    icon: ShieldCheck,
    title: "Security track record",
    description:
      "Public incident history, how past incidents were disclosed, and whether the provider's own code or service has been independently reviewed.",
  },
  {
    icon: FileCheck2,
    title: "Audit independence",
    description:
      "The firm that reviews a contract must not be the team that wrote it, and must have no stake in the project passing.",
  },
  {
    icon: Clock,
    title: "Written SLAs",
    description:
      "Uptime, rate limits, support response times and maintenance windows in a contract, not on a marketing page.",
  },
  {
    icon: Globe2,
    title: "Data residency",
    description:
      "Where data and keys are physically stored, which jurisdictions can compel access, and whether that fits your US compliance obligations.",
  },
  {
    icon: Unlock,
    title: "Exit cost",
    description:
      "How hard it is to move to another provider later: standard APIs, exportable keys and data, and no contract terms that hold you in place.",
  },
  {
    icon: Coins,
    title: "Cost at your real volume",
    description:
      "Pricing at the request, transaction and asset volumes you expect in year two, not only at launch.",
  },
];

const integrationSteps = [
  {
    title: "Write down the requirements",
    description:
      "Users, transaction volume, assets at risk, regulatory scope and the integrations the product needs. This list decides which partners and services fit, not the other way round.",
  },
  {
    title: "Shortlist and compare options",
    description:
      "We score two or three options per layer against the criteria above and explain the tradeoff, including when a simpler option is enough.",
  },
  {
    title: "Integrate and test",
    description:
      "We configure each service, test failure cases such as stale oracle prices or an RPC outage, and add the validations the provider's docs recommend.",
  },
  {
    title: "Hand over and support",
    description:
      "Accounts, API keys and admin access move to you before launch, with runbooks for rotating keys and switching providers.",
  },
];

const faqs = [
  {
    q: "Are these official partnerships?",
    a: "Yes. Each company listed here is one of our technology partners. Each guide explains what the partner does, the projects where we use it and how we integrate it. When your product uses a partner's service, the account is opened in your company's name, so you hold the contract directly.",
  },
  {
    q: "Why do you use an independent firm to audit smart contracts?",
    a: "A team reviewing its own code tends to miss the same mistakes it made while writing it. An outside audit firm has no stake in the contract passing and brings a different set of attack patterns. We recommend that every contract we deliver be reviewed by an independent auditor before it handles real funds; the audit firm quotes that review separately.",
  },
  {
    q: "Who owns the accounts and keys for these services?",
    a: "You do. Cloud accounts, RPC provider accounts, custody workspaces and API keys are opened in your company's name or transferred to you before launch. You also own the code we write, so you can change provider or development team without asking us.",
  },
  {
    q: "Can we use a provider that is not one of your partners?",
    a: "Yes. Our partners are the services we use most often, not the only ones we work with. If you already have a cloud provider, auditor or custodian, we assess it against the same criteria and integrate it if it fits.",
  },
  {
    q: "How do you choose between two similar providers?",
    a: "We compare them on security history, contract terms, data location, cost at your expected volume and how hard it would be to switch later. Where two options are close, we pick the one that is easier to leave, and explain the tradeoff in writing so you can make the final call.",
  },
];

/* =========================================================
   Page Types
========================================================= */

type PartnersPageProps = {
  searchParams: Promise<{
    page?: string;
  }>;
};

/* =========================================================
   Page
========================================================= */

export default async function PartnersPage({
  searchParams,
}: PartnersPageProps) {
  const resolvedSearchParams = await searchParams;

  const partners = getPartnerCards();

  const totalPartners = getPartnersCount();

  const cardsPerPage = PARTNERS_PER_PAGE;

  const requestedPage = Number(resolvedSearchParams.page ?? "1");

  const currentPage =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const totalPages = Math.max(1, Math.ceil(partners.length / cardsPerPage));

  // A page past the last one does not exist: answer 404 instead of a
  // temporary redirect to the last page (Dec 2026 404 audit).
  if (currentPage > totalPages) notFound();

  const startIndex = (currentPage - 1) * cardsPerPage;

  const visiblePartners = partners.slice(startIndex, startIndex + cardsPerPage);

  const isFirstPage = currentPage === 1;

  const faqSchema = isFirstPage
    ? faqPageSchema(faqs.map((f) => ({ question: f.q, answer: f.a })))
    : null;

  return (
    <div className={HUB_PAGE_CLASS}>
      <Navbar />
      <JsonLd data={faqSchema} />

      <main>
        <HubHero
          breadcrumbs={[{ label: "Partners" }]}
          pill="Technology Partners"
          title={
            <>
              Blockchain Technology Partners
              {currentPage > 1 && ` — Page ${currentPage} of ${totalPages}`}
            </>
          }
          lead="Our technology partners: the audit firms, infrastructure platforms, custody systems, oracle networks, wallet tools and legal counsel we build blockchain products with. Each guide covers what the partner does, when we use it, and how we integrate it."
          stats={[
            { value: `${totalPartners}`, label: "Technology partners" },
            { value: String(company.foundingYear.value), label: "Founded" },
            {
              value: company.projectsDelivered.value,
              label: "Projects delivered",
            },
          ]}
          sections={
            isFirstPage
              ? [
                  { href: "#layers", label: "By layer" },
                  { href: "#providers", label: "Our partners" },
                  { href: "#how-we-choose", label: "How we choose" },
                  { href: "#independent-audits", label: "Independent audits" },
                  { href: "#handover", label: "Integration and handover" },
                  { href: "#faq", label: "FAQ" },
                ]
              : undefined
          }
        />

        {/* ───────── LAYERS ───────── */}
        {isFirstPage && (
          <section
            id="layers"
            aria-labelledby="layers-h"
            className="scroll-mt-28 py-14 lg:py-20"
          >
            <div className="site-container px-6">
              <h2 id="layers-h" className={HUB_H2_CLASS}>
                Specialist Partners for Each Layer of a Blockchain Product
              </h2>
              <p className={HUB_INTRO_CLASS}>
                A production blockchain product depends on more than its smart
                contracts. Security review, node access, key storage, price
                data, wallet sign-up and legal structure each come from a
                specialist, and a weak choice in any one of them can cost more
                than the rest of the build.
              </p>
              <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {providerLayers.map((layer) => {
                  const Icon = layer.icon;
                  return (
                    <li
                      key={layer.title}
                      className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0a1020] text-amber-light">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-lg font-bold leading-snug text-text-primary">
                        {layer.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-text-secondary">
                        {layer.description}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}

        {/* ───────── PROVIDER GUIDES ───────── */}
        <section
          id="providers"
          aria-labelledby="providers-h"
          className="scroll-mt-28 border-t border-slate-200 bg-white py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <h2 id="providers-h" className={HUB_H2_CLASS}>
                  Our Technology Partners
                </h2>
                <p className={HUB_INTRO_CLASS}>
                  One guide per partner: what it is for, the projects where we
                  use it, and the integration details that are easy to get
                  wrong.
                </p>
              </div>
              {visiblePartners.length > 0 && (
                <p className="shrink-0 text-sm text-text-secondary">
                  Showing {startIndex + 1}–{startIndex + visiblePartners.length}{" "}
                  of {totalPartners} guides
                </p>
              )}
            </div>

            {visiblePartners.length > 0 ? (
              <>
                <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {visiblePartners.map((partner) => (
                    <li key={partner.slug}>
                      <Link
                        href={`/partners/${partner.slug}`}
                        className={HUB_CARD_CLASS}
                      >
                        <span className={HUB_KICKER_CLASS}>
                          {PROVIDER_KIND[partner.slug] ??
                            "Technology integration"}
                        </span>
                        <h3 className="mt-3 text-lg font-bold leading-snug text-text-primary group-hover:text-amber-700">
                          {partner.title}
                        </h3>
                        <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-text-secondary">
                          {partner.excerpt}
                        </p>
                        {partner.credibility.length > 0 && (
                          <ul className="mt-4 flex flex-wrap gap-1.5">
                            {partner.credibility.slice(0, 3).map((item) => (
                              <li
                                key={item}
                                className="rounded-full border border-slate-200 bg-[#fafafa] px-2.5 py-1 text-xs text-text-secondary"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        )}
                        <span className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
                          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
                            Read the guide
                            <ArrowRight
                              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </span>
                          {partner.readTime && (
                            <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
                              <Clock
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              {partner.readTime}
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <PartnerPagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                />
              </>
            ) : (
              <div className="mt-8 rounded-2xl border border-slate-200 bg-[#fafafa] p-10 text-center">
                <h3 className="text-lg font-bold text-text-primary">
                  No partner guides yet
                </h3>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-text-secondary">
                  New guides are being written. In the meantime, ask us about
                  the provider you are considering.
                </p>
              </div>
            )}
          </div>
        </section>

        {isFirstPage && (
          <>
            {/* ───────── HOW WE CHOOSE ───────── */}
            <section
              id="how-we-choose"
              aria-labelledby="choose-h"
              className="scroll-mt-28 border-t border-slate-200 py-14 lg:py-20"
            >
              <div className="site-container px-6">
                <h2 id="choose-h" className={HUB_H2_CLASS}>
                  How We Choose Partners and Providers
                </h2>
                <p className={HUB_INTRO_CLASS}>
                  Every third-party service becomes part of your product&apos;s
                  attack surface and your running costs. Before we recommend
                  one, partner or not, we check it against the same six points,
                  and we tell you when a cheaper or simpler option does the job.
                </p>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {selectionCriteria.map((c) => {
                    const Icon = c.icon;
                    return (
                      <li
                        key={c.title}
                        className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0a1020] text-amber-light">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          <h3 className="font-bold leading-snug text-text-primary">
                            {c.title}
                          </h3>
                          <span className="mt-1.5 block text-sm leading-6 text-text-secondary">
                            {c.description}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>

            {/* ───────── INDEPENDENT AUDITS ───────── */}
            <section
              id="independent-audits"
              aria-labelledby="audits-h"
              className="scroll-mt-28 border-t border-slate-200 bg-white py-14 lg:py-20"
            >
              <div className="site-container grid gap-10 px-6 lg:grid-cols-[1fr_1fr] lg:items-start">
                <div>
                  <p className={HUB_KICKER_CLASS}>Security review</p>
                  <h2 id="audits-h" className={`mt-3 ${HUB_H2_CLASS}`}>
                    Why We Do Not Audit Our Own Code
                  </h2>
                  <p className={HUB_INTRO_CLASS}>
                    Our engineers test every contract they write, but testing is
                    not an audit. Before a contract handles real funds, an
                    independent firm reviews it. The reviewer has no stake in
                    the release date and no attachment to the design choices, so
                    it finds problems our own team is likely to overlook.
                  </p>
                </div>
                <ol className="space-y-4">
                  {[
                    {
                      title: "Different blind spots",
                      text: "Authors miss the same mistakes when they re-read their own code. An outside team brings attack patterns from other codebases.",
                    },
                    {
                      title: "No conflict of interest",
                      text: "A report from the firm that wrote the code is a sales document. A report from an independent firm is evidence you can show investors, exchanges and insurers.",
                    },
                    {
                      title: "Findings fixed before launch",
                      text: "Audit findings are fixed before launch, and the auditor's report is handed to you with the rest of the project files.",
                    },
                  ].map((item, i) => (
                    <li
                      key={item.title}
                      className="flex gap-4 rounded-2xl border border-slate-200 bg-[#fafafa] p-5"
                    >
                      <span
                        aria-hidden="true"
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0a1020] text-sm font-bold text-amber-light"
                      >
                        {i + 1}
                      </span>
                      <span>
                        <h3 className="font-bold leading-snug text-text-primary">
                          {item.title}
                        </h3>
                        <span className="mt-1.5 block text-sm leading-6 text-text-secondary">
                          {item.text}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* ───────── INTEGRATION AND HANDOVER ───────── */}
            <section
              id="handover"
              aria-labelledby="handover-h"
              className="scroll-mt-28 border-t border-slate-200 py-14 lg:py-20"
            >
              <div className="site-container px-6">
                <h2 id="handover-h" className={HUB_H2_CLASS}>
                  How Integrations Are Built and Handed Over
                </h2>
                <p className={HUB_INTRO_CLASS}>
                  Every third-party service follows the same four steps. The
                  last one matters most: when we finish, you hold every account
                  and key, and nothing depends on us staying involved.
                </p>
                <ol className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                  {integrationSteps.map((step, i) => (
                    <li
                      key={step.title}
                      className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="grid h-10 w-10 place-items-center rounded-full bg-[#0a1020] text-sm font-bold text-amber-light"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-4 text-lg font-bold leading-snug text-text-primary">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-text-secondary">
                        {step.description}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 flex gap-4 rounded-2xl border border-amber-base/30 bg-white p-5 shadow-sm">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0a1020] text-amber-light">
                    <KeyRound className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="text-sm leading-6 text-text-secondary">
                    <strong className="text-text-primary">
                      You own the code, keys and accounts.
                    </strong>{" "}
                    Cloud, RPC, custody and wallet accounts are opened in your
                    company&apos;s name or transferred to it before launch, so
                    you can change provider or development team without asking
                    us.
                  </p>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ───────── FAQ + CTA ───────── */}
        <section
          id="faq"
          aria-labelledby={isFirstPage ? "faq-h" : undefined}
          className="scroll-mt-28 border-t border-slate-200 bg-white py-14 lg:py-20"
        >
          <div className="site-container px-6">
            {isFirstPage && (
              <div className="mx-auto mb-12 max-w-4xl">
                <h2 id="faq-h" className={HUB_H2_CLASS}>
                  Questions About Our Technology Partners
                </h2>
                <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
                  {faqs.map((f) => (
                    <details key={f.q} className="group p-5">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-bold text-text-primary marker:hidden">
                        <h3 className="text-base">{f.q}</h3>
                        <span
                          aria-hidden="true"
                          className="mt-0.5 text-amber-base transition-transform group-open:rotate-45"
                        >
                          +
                        </span>
                      </summary>
                      <p className="mt-3 leading-7 text-text-secondary">
                        {f.a}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            )}

            <HubCTA text="Not sure which of our technology partners fits your project? Talk it through with an engineer." />
          </div>
        </section>
      </main>

      <SectionIndex type="partners" noun="partner pages" />
      <Footer />

      <BackToTop />
    </div>
  );
}
