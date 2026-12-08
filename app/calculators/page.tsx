import { createPageMetadata } from "@/lib/cms/page-metadata";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Clock3 } from "lucide-react";

import BackToTop from "@/components/ui/BackToTop";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import KeywordSupplement from "@/components/keyword-supplement/KeywordSupplement";
import HubHero, {
  HUB_CARD_CLASS,
  HUB_H2_CLASS,
  HUB_INTRO_CLASS,
  HUB_KICKER_CLASS,
  HUB_PAGE_CLASS,
} from "@/components/hub/HubHero";
import {
  CALCULATORS_BASE_PATH,
  CALCULATORS_SITE_URL,
  getCalculatorCards,
  getCalculatorResourceLabel,
  type CalculatorCardData,
  type CalculatorResourceType,
} from "@/lib/calculators";

/* =========================================================
   Metadata
========================================================= */

export const generateMetadata = () =>
  createPageMetadata({
    title: "Blockchain Calculators, Simulators & Planning Tools",
    description:
      "Use free blockchain calculators, DeFi yield tools, gas estimators, tokenomics simulators, ROI calculators, templates, and smart contract planning guides.",
    path: CALCULATORS_BASE_PATH,
    keywords: [
      "blockchain calculator",
      "Ethereum gas calculator",
      "DeFi yield calculator",
      "tokenomics simulator",
      "NFT rarity calculator",
      "blockchain ROI calculator",
      "crypto exchange calculator",
      "smart contract tools",
    ],
  });

/* =========================================================
   Page Constants
========================================================= */

const resourceOrder: CalculatorResourceType[] = [
  "calculator",
  "simulator",
  "template",
  "checklist",
  "guide",
];

const resourceDescriptions: Record<CalculatorResourceType, string> = {
  calculator:
    "Enter your assumptions and calculate estimated costs, returns, revenue, rarity, or business impact.",

  simulator:
    "Model multiple scenarios and understand how changes in supply, demand, emissions, and market conditions affect outcomes.",

  template:
    "Use a structured professional template to define requirements, scope, responsibilities, and project boundaries.",

  checklist:
    "Follow a practical preparation checklist to reduce mistakes, delays, and avoidable project costs.",

  guide:
    "Compare technical approaches, understand tradeoffs, and make better blockchain architecture decisions.",
};

const resourceSymbols: Record<CalculatorResourceType, string> = {
  calculator: "∑",
  simulator: "↗",
  template: "T",
  checklist: "✓",
  guide: "G",
};

/* =========================================================
   Main Page
========================================================= */

export default async function CalculatorsPage({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const requestedPage = Number(params.page || "1");

  if (Number.isInteger(requestedPage) && requestedPage > 1) {
    redirect(CALCULATORS_BASE_PATH);
  }

  const calculators = getCalculatorCards();

  const interactiveResources = calculators.filter(
    (calculator) => calculator.isInteractive,
  );

  const supportingResources = calculators.filter(
    (calculator) => !calculator.isInteractive,
  );

  const schemas = createPageSchemas(calculators);

  return (
    <div className={HUB_PAGE_CLASS}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemas.collectionPageSchema),
        }}
      />

      <Navbar />

      <main>
        <HubHero
          breadcrumbs={[{ label: "Calculators" }]}
          pill="Blockchain Calculation Hub"
          title={
            <>
              Model blockchain costs,{" "}
              <span className="text-amber-light">returns and ROI</span>
            </>
          }
          lead={
            <p>
              Use practical calculators and simulators to estimate transaction
              fees, DeFi returns, token economics, exchange revenue, NFT rarity,
              and enterprise blockchain ROI before you build.
            </p>
          }
          stats={[
            {
              value: formatCount(calculators.length),
              label: "Total resources",
            },
            {
              value: formatCount(interactiveResources.length),
              label: "Interactive tools",
            },
            {
              value: formatCount(supportingResources.length),
              label: "Guides and templates",
            },
          ]}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#calculator-library"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-base px-5 py-2.5 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
            >
              Explore calculators
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 font-semibold text-slate-200 transition-colors hover:border-amber-light/50 hover:text-amber-light"
            >
              Discuss your project
            </Link>
          </div>
        </HubHero>

        {interactiveResources.length > 0 && (
          <FeaturedSection calculators={interactiveResources.slice(0, 3)} />
        )}

        <ResourceLibrary calculators={calculators} />

        <section className="border-t border-slate-200 py-14 lg:py-20">
          <div className="site-container px-6">
            <BottomCta />
            <KeywordSupplement
              path="/calculators"
              schema
              className="mx-auto mt-16 max-w-5xl"
            />
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}

/* =========================================================
   Featured Calculators
========================================================= */

function FeaturedSection({
  calculators,
}: {
  calculators: CalculatorCardData[];
}) {
  return (
    <section aria-labelledby="featured-h" className="py-14 lg:py-20">
      <div className="site-container px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className={HUB_KICKER_CLASS}>Popular calculators</p>
            <h2 id="featured-h" className={`mt-2 ${HUB_H2_CLASS}`}>
              Start with the most useful models
            </h2>
            <p className={HUB_INTRO_CLASS}>
              Quickly estimate blockchain operating costs, investment returns,
              and project economics using adjustable assumptions.
            </p>
          </div>

          <a
            href="#calculator-library"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-text-primary transition-colors hover:text-amber-700"
          >
            View complete library
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <ul className="mt-8 grid gap-5 lg:grid-cols-3">
          {calculators.map((calculator) => (
            <li key={calculator.slug}>
              <CalculatorCard calculator={calculator} featured />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* =========================================================
   Complete Resource Library
========================================================= */

function ResourceLibrary({
  calculators,
}: {
  calculators: CalculatorCardData[];
}) {
  return (
    <section
      id="calculator-library"
      aria-labelledby="library-h"
      className="scroll-mt-28 border-t border-slate-200 bg-white py-14 lg:py-20"
    >
      <div className="site-container px-6">
        <p className={HUB_KICKER_CLASS}>Calculator library</p>
        <h2 id="library-h" className={`mt-2 ${HUB_H2_CLASS}`}>
          Explore all blockchain resources
        </h2>
        <p className={HUB_INTRO_CLASS}>
          Choose a calculator, simulator, template, checklist, or technical
          decision guide based on your project needs.
        </p>

        {calculators.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="mt-12 space-y-14">
            {resourceOrder.map((resourceType) => {
              const matchingResources = calculators.filter(
                (calculator) => calculator.resourceType === resourceType,
              );

              if (matchingResources.length === 0) {
                return null;
              }

              return (
                <ResourceGroup
                  key={resourceType}
                  resourceType={resourceType}
                  calculators={matchingResources}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function ResourceGroup({
  resourceType,
  calculators,
}: {
  resourceType: CalculatorResourceType;
  calculators: CalculatorCardData[];
}) {
  const title =
    resourceType === "calculator"
      ? "Interactive Calculators"
      : resourceType === "simulator"
        ? "Scenario Simulators"
        : `${getCalculatorResourceLabel(resourceType)} Resources`;

  return (
    <section aria-labelledby={`resource-${resourceType}`}>
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0a1020] text-sm font-bold text-amber-light"
            >
              {resourceSymbols[resourceType]}
            </span>

            <h2
              id={`resource-${resourceType}`}
              className="text-xl font-extrabold tracking-tight md:text-2xl"
            >
              {title}
            </h2>
          </div>

          <p className="mt-3 text-sm leading-6 text-text-secondary">
            {resourceDescriptions[resourceType]}
          </p>
        </div>

        <p className="shrink-0 text-sm text-text-secondary">
          {calculators.length}{" "}
          {calculators.length === 1 ? "resource" : "resources"}
        </p>
      </div>

      <ul className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {calculators.map((calculator) => (
          <li key={calculator.slug}>
            <CalculatorCard calculator={calculator} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* =========================================================
   Calculator Card (featured + standard)
========================================================= */

function getActionLabel(calculator: CalculatorCardData) {
  return calculator.isInteractive
    ? calculator.resourceType === "simulator"
      ? "Open simulator"
      : "Open calculator"
    : calculator.resourceType === "template"
      ? "View template"
      : calculator.resourceType === "checklist"
        ? "View checklist"
        : "Read guide";
}

function CalculatorCard({
  calculator,
  featured = false,
}: {
  calculator: CalculatorCardData;
  featured?: boolean;
}) {
  const actionLabel = featured ? "Open calculator" : getActionLabel(calculator);
  const credibility = calculator.credibility.slice(0, featured ? 2 : 3);

  return (
    <Link href={calculator.href} className={HUB_CARD_CLASS}>
      <div className="flex items-center justify-between gap-4">
        <span className={HUB_KICKER_CLASS}>
          {getCalculatorResourceLabel(calculator.resourceType)}
        </span>
        <span
          aria-hidden="true"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0a1020] text-sm font-bold text-amber-light"
        >
          {resourceSymbols[calculator.resourceType]}
        </span>
      </div>

      <h3 className="mt-3 text-lg font-bold leading-snug text-text-primary group-hover:text-amber-700">
        {calculator.title}
      </h3>

      <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-text-secondary">
        {calculator.excerpt}
      </p>

      {credibility.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {credibility.map((item) => (
            <li
              key={item}
              className="rounded-full border border-slate-200 bg-[#fafafa] px-2.5 py-1 text-xs font-medium text-text-secondary"
            >
              {item}
            </li>
          ))}
        </ul>
      )}

      <span className="mt-5 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
          {actionLabel}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
        {calculator.readTime && (
          <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            {calculator.readTime}
          </span>
        )}
      </span>
    </Link>
  );
}

/* =========================================================
   Empty State
========================================================= */

function EmptyState() {
  return (
    <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-slate-200 bg-[#fafafa] px-6 py-14 text-center">
      <span
        aria-hidden="true"
        className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#0a1020] text-xl font-bold text-amber-light"
      >
        ∑
      </span>

      <h3 className="mt-6 text-xl font-bold text-text-primary">
        No calculators are available yet
      </h3>

      <p className="mt-3 text-sm leading-7 text-text-secondary">
        Add calculator objects to{" "}
        <code className="rounded bg-slate-100 px-2 py-1 text-amber-700">
          data/calculators.ts
        </code>{" "}
        and they will appear here automatically.
      </p>
    </div>
  );
}

/* =========================================================
   Bottom CTA (dark bar, keeps its heading and copy)
========================================================= */

function BottomCta() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#0a1020] p-6 text-white md:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-500/20 blur-[100px]"
      />
      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-light">
            Need a custom model?
          </p>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight md:text-3xl">
            Turn estimates into a validated blockchain business case
          </h2>

          <p className="mt-4 leading-7 text-slate-300">
            Our blockchain specialists can help you validate assumptions,
            calculate realistic costs, model project ROI, and create a practical
            implementation strategy.
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-amber-base px-5 py-2.5 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
        >
          Book a Free Strategy Call
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================
   Schema
========================================================= */

function createPageSchemas(calculators: CalculatorCardData[]) {
  const pageUrl = `${CALCULATORS_SITE_URL}${CALCULATORS_BASE_PATH}`;

  const collectionPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Blockchain Calculators, Simulators & Planning Tools",
    description:
      "A collection of free blockchain calculators, simulators, templates, checklists, and technical planning resources.",
    url: pageUrl,

    mainEntity: {
      "@type": "ItemList",
      numberOfItems: calculators.length,

      itemListElement: calculators.map((calculator, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: calculator.title,
        url: `${CALCULATORS_SITE_URL}${calculator.href}`,
      })),
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: CALCULATORS_SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Calculators",
        item: pageUrl,
      },
    ],
  };

  return {
    collectionPageSchema,
    breadcrumbSchema,
  };
}

/* =========================================================
   Utility
========================================================= */

function formatCount(value: number): string {
  return String(value).padStart(2, "0");
}
