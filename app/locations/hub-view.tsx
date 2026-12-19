// app/locations/page.tsx
// Locations index in the hub look (navy hero, light body, white cards, dark
// closing bar). City pages describe markets we work with remotely: do NOT
// claim offices, local teams, addresses, team size, client names, awards,
// ratings, NDA-before-first-call or fixed prices. Approved facts: building
// blockchain systems since 2022, 1,000+ projects, US as the primary market,
// client owns code and keys, independent audit before launch.

import { createPageMetadata } from "@/lib/cms/page-metadata";
import Link from "next/link";

import { notFound } from "next/navigation";

import {
  ArrowRight,
  Building2,
  CalendarClock,
  FileText,
  KeyRound,
  Landmark,
  MapPin,
  Scale,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import SectionIndex from "@/components/SectionIndex";
import BackToTop from "@/components/ui/BackToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import HubHero, {
  HUB_CARD_CLASS,
  HUB_H2_CLASS,
  HUB_INTRO_CLASS,
  HUB_KICKER_CLASS,
  HUB_PAGE_CLASS,
  HubCTA,
} from "@/components/hub/HubHero";

import LocationPagination from "@/components/locations/LocationPagination";
import { getPageHref, withPageContext } from "@/lib/pagination";
import { faqPageSchema } from "@/lib/schema-primitives";

import { getLocationCards, getLocationsCount } from "@/lib/location";
import { LISTING_PAGE_SIZE } from "@/lib/listing-page-size";
import { company } from "@/config/company";

/* =========================================================
   Metadata
========================================================= */

const LOCATIONS_PER_PAGE = LISTING_PAGE_SIZE.locations;

export async function generateMetadata({ searchParams }: LocationsPageProps) {
  const resolvedSearchParams = await searchParams;
  const requestedPage = Number(resolvedSearchParams?.page ?? "1");
  const totalPages = Math.max(
    Math.ceil(getLocationCards().length / LOCATIONS_PER_PAGE),
    1,
  );
  const currentPage = Math.min(
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1,
    totalPages,
  );
  const metadata = withPageContext(
    currentPage > 1
      ? "Blockchain Locations"
      : "Blockchain Development Locations",
    "US city guides for blockchain projects: the state licensing rules, industries and system integrations that shape a build in each market, and how remote delivery works.",
    currentPage,
    totalPages,
  );

  return createPageMetadata({
    ...metadata,
    path: getPageHref("/locations", currentPage),
  });
}

/* =========================================================
   Helpers
========================================================= */

/** State for each city slug; unknown slugs simply show no state. */
const CITY_STATE: Record<string, string> = {
  "new-york": "NY",
  "san-francisco": "CA",
  "los-angeles": "CA",
  "san-diego": "CA",
  chicago: "IL",
  miami: "FL",
  austin: "TX",
  dallas: "TX",
  houston: "TX",
  seattle: "WA",
  boston: "MA",
  denver: "CO",
  phoenix: "AZ",
  atlanta: "GA",
  "las-vegas": "NV",
  charlotte: "NC",
  nashville: "TN",
  portland: "OR",
  detroit: "MI",
  indianapolis: "IN",
};

function getCityKey(slug: string) {
  return slug.replace(/^blockchain-development-/, "");
}

function getCityName(slug: string) {
  return getCityKey(slug)
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getCityLabel(slug: string) {
  const state = CITY_STATE[getCityKey(slug)];
  return state ? `${getCityName(slug)}, ${state}` : getCityName(slug);
}

/* =========================================================
   Static Content
========================================================= */

const pageCovers = [
  {
    icon: Scale,
    title: "State rules that apply",
    description:
      "Money transmission, securities and privacy rules differ by state. Each page lists the ones that most often change scope for projects there.",
  },
  {
    icon: Building2,
    title: "The industries that buy",
    description:
      "Finance in New York and Charlotte, energy in Houston, logistics in Chicago and Atlanta. We note which use cases come up most and why.",
  },
  {
    icon: Wallet,
    title: "Common integrations",
    description:
      "Banking rails, custody providers, ERPs and KYC vendors that projects in that market tend to connect to, and what each adds to the build.",
  },
  {
    icon: FileText,
    title: "Answers to local questions",
    description:
      "A short FAQ per city covering the licensing, cost and timeline questions businesses there ask before starting.",
  },
];

const stateRules = [
  {
    kicker: "Most states",
    title: "Money transmitter licensing",
    description:
      "If your product holds or moves customer funds, including some crypto activity, you may need a money transmitter license in each state where your customers live, plus FinCEN registration as a money services business. That decides whether we build custodial flows, partner with a licensed custodian, or keep the product non-custodial.",
  },
  {
    kicker: "New York",
    title: "The NYDFS BitLicense",
    description:
      "New York requires a BitLicense, or a limited-purpose trust charter, for virtual currency business involving the state or its residents. Many teams launch elsewhere first or exclude New York users until licensed, so we design geo-restriction and onboarding checks in from the start.",
  },
  {
    kicker: "Wyoming",
    title: "DAO LLCs and SPDI charters",
    description:
      "Wyoming lets a DAO register as a limited liability company and charters special purpose depository institutions (SPDIs) for digital assets. For DAO projects, that affects how governance contracts map to the legal entity and who can sign for it.",
  },
  {
    kicker: "California",
    title: "Digital asset licensing and privacy",
    description:
      "California has its own digital financial assets licensing law, administered by the DFPI, and the CCPA governs personal data. Both shape how we separate on-chain records from personal information that has to stay correctable and deletable.",
  },
];

const pickSteps = [
  {
    title: "Start with where your customers are",
    description:
      "Licensing usually follows your users, not your headquarters. A Texas company serving New York residents still has to plan for New York rules.",
  },
  {
    title: "Then look at your industry",
    description:
      "If your city is not listed, pick the nearest page in the same state, or the city whose main industry matches yours.",
  },
  {
    title: "Use the page as a briefing, not a quote",
    description:
      "Each guide explains the rules and options. Scope, cost and timeline come from a call about your specific product.",
  },
];

const engagementSteps = [
  {
    icon: CalendarClock,
    title: "Agree working hours in your time zone",
    description:
      "The US spans four main time zones. We set a fixed overlap window for calls and reviews in yours, whether you work on Eastern or Pacific time.",
  },
  {
    icon: FileText,
    title: "Decide in writing",
    description:
      "Architecture choices, scope changes and open questions are written down in a shared document, so nothing depends on who was on which call.",
  },
  {
    icon: KeyRound,
    title: "You own the code and keys",
    description:
      "Repositories, cloud accounts and admin keys sit in accounts you control from day one. You can see every commit as it lands.",
  },
  {
    icon: ShieldCheck,
    title: "Independent audit before launch",
    description:
      "Smart contracts are reviewed by an independent auditor before mainnet deployment, and findings are fixed before release.",
  },
];

const faqs = [
  {
    q: "Do you have an office in my city?",
    a: "No. The city pages describe markets we work with, not offices. Our projects are delivered remotely, with calls scheduled in your time zone and all code, documents and decisions kept in shared tools you can access.",
  },
  {
    q: "Why do you publish separate pages for each city?",
    a: "Because the rules and buyers change from state to state. Money transmitter licensing, New York's BitLicense and California's digital asset law can each change what a product needs before launch. Each city page sets out what usually applies there.",
  },
  {
    q: "Which page should I read if my city is not listed?",
    a: "Read the page for the nearest listed city in your state, since state rules are the biggest difference. If your state has no page, read the one whose main industry matches yours and raise your state on the first call.",
  },
  {
    q: "Can you work with teams outside the United States?",
    a: "Yes. The US is our primary market and the city pages are written for US businesses, but the same remote process works for teams elsewhere. We agree on an overlap window that suits both sides.",
  },
  {
    q: "Do you give legal advice on licensing?",
    a: "No. We explain how a rule affects the architecture and build the product to meet it, but licensing decisions should be confirmed with your own counsel. We work alongside your lawyers when they need technical detail.",
  },
];

/* =========================================================
   Page Types
========================================================= */

type LocationsPageProps = {
  searchParams: Promise<{
    page?: string;
  }>;
};

/* =========================================================
   Page
========================================================= */

export default async function LocationsPage({
  searchParams,
}: LocationsPageProps) {
  const resolvedSearchParams = await searchParams;

  const locations = getLocationCards();

  const totalLocations = getLocationsCount();

  const cardsPerPage = LOCATIONS_PER_PAGE;

  const requestedPage = Number(resolvedSearchParams.page ?? "1");

  const currentPage =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const totalPages = Math.max(1, Math.ceil(locations.length / cardsPerPage));

  // A page past the last one does not exist: answer 404 instead of a
  // temporary redirect to the last page (Dec 2026 404 audit).
  if (currentPage > totalPages) notFound();

  const startIndex = (currentPage - 1) * cardsPerPage;

  const visibleLocations = locations.slice(
    startIndex,
    startIndex + cardsPerPage,
  );

  const isFirstPage = currentPage === 1;

  const schema = isFirstPage
    ? faqPageSchema(faqs.map((f) => ({ question: f.q, answer: f.a })))
    : null;

  return (
    <div className={HUB_PAGE_CLASS}>
      <Navbar />
      {schema && <JsonLd data={schema} />}

      <main>
        <HubHero
          breadcrumbs={[{ label: "Locations" }]}
          pill="US City Guides"
          title={
            <>
              Blockchain Development Across Global Markets
              {currentPage > 1 && ` — Page ${currentPage} of ${totalPages}`}
            </>
          }
          lead="We work with businesses across the United States, remotely. Each city guide covers the state rules, industries and integrations that shape a blockchain project there, so you know what to plan for before the first call."
          stats={[
            { value: `${totalLocations}`, label: "City guides" },
            { value: String(company.foundingYear.value), label: "Founded" },
            {
              value: company.projectsDelivered.value,
              label: "Projects delivered",
            },
          ]}
          sections={
            isFirstPage
              ? [
                  { href: "#cities", label: "City guides" },
                  { href: "#state-rules", label: "State rules" },
                  { href: "#pick-your-city", label: "Pick your city" },
                  { href: "#how-we-work", label: "Working remotely" },
                  { href: "#faq", label: "FAQ" },
                ]
              : undefined
          }
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-amber-base px-5 py-2.5 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
          >
            Discuss Your Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </HubHero>

        {/* ───────── CITY GUIDES ───────── */}
        <section
          id="cities"
          aria-labelledby="cities-h"
          className="scroll-mt-28 py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <h2 id="cities-h" className={HUB_H2_CLASS}>
                  Blockchain Development by City
                </h2>
                <p className={HUB_INTRO_CLASS}>
                  Pick the city closest to your customers. Each guide covers the
                  local rules, the industries driving demand and the questions
                  businesses there ask most.
                </p>
              </div>
              {visibleLocations.length > 0 && (
                <p className="shrink-0 text-sm text-text-secondary">
                  Showing {startIndex + 1}–
                  {startIndex + visibleLocations.length} of {totalLocations}{" "}
                  guides
                </p>
              )}
            </div>

            {visibleLocations.length > 0 ? (
              <>
                <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {visibleLocations.map((location) => (
                    <li key={location.slug}>
                      <Link
                        href={`/locations/${location.slug}`}
                        className={HUB_CARD_CLASS}
                      >
                        <span className="flex items-center justify-between gap-3">
                          <span
                            className={`inline-flex items-center gap-1.5 ${HUB_KICKER_CLASS}`}
                          >
                            <MapPin
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            {getCityLabel(location.slug)}
                          </span>
                          {location.readTime && (
                            <span className="text-xs text-text-secondary">
                              {location.readTime}
                            </span>
                          )}
                        </span>
                        <h3 className="mt-3 text-lg font-bold leading-snug text-text-primary group-hover:text-amber-700">
                          {location.title}
                        </h3>
                        <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-text-secondary">
                          {location.excerpt}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
                          Read the {getCityName(location.slug)} guide
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <LocationPagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                />
              </>
            ) : (
              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#0a1020] text-amber-light">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-text-primary">
                  No city guides yet
                </h3>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-text-secondary">
                  City guides are being prepared. In the meantime, tell us where
                  your customers are and we will cover the rules that apply.
                </p>
              </div>
            )}
          </div>
        </section>

        {isFirstPage && (
          <>
            {/* ───────── WHAT A CITY PAGE COVERS + STATE RULES ───────── */}
            <section
              id="state-rules"
              aria-labelledby="state-rules-h"
              className="scroll-mt-28 border-t border-slate-200 bg-white py-14 lg:py-20"
            >
              <div className="site-container px-6">
                <h2 id="state-rules-h" className={HUB_H2_CLASS}>
                  Why Location Changes a Blockchain Build
                </h2>
                <p className={HUB_INTRO_CLASS}>
                  The code for a wallet or tokenization platform is much the
                  same in Miami and Seattle. What changes is the licensing your
                  product needs, who your buyers are and which systems it has to
                  connect to. Those differences decide scope, so each city page
                  covers four things.
                </p>

                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {pageCovers.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li
                        key={item.title}
                        className="flex gap-4 rounded-2xl border border-slate-200 bg-[#fafafa] p-5"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0a1020] text-amber-light">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          <h3 className="font-bold leading-snug text-text-primary">
                            {item.title}
                          </h3>
                          <span className="mt-1.5 block text-sm leading-6 text-text-secondary">
                            {item.description}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <h3 className="mt-14 text-xl font-extrabold tracking-tight text-text-primary">
                  State Rules That Most Often Change Scope
                </h3>
                <p className={HUB_INTRO_CLASS}>
                  A general summary, not legal advice. Your counsel should
                  confirm what applies to your product; we build to the answer.
                </p>

                <ul className="mt-6 grid gap-5 md:grid-cols-2">
                  {stateRules.map((rule) => (
                    <li
                      key={rule.title}
                      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                    >
                      <span
                        className={`inline-flex items-center gap-1.5 ${HUB_KICKER_CLASS}`}
                      >
                        <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                        {rule.kicker}
                      </span>
                      <h4 className="mt-3 text-lg font-bold leading-snug text-text-primary">
                        {rule.title}
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-text-secondary">
                        {rule.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* ───────── PICK YOUR CITY ───────── */}
            <section
              id="pick-your-city"
              aria-labelledby="pick-h"
              className="scroll-mt-28 border-t border-slate-200 py-14 lg:py-20"
            >
              <div className="site-container px-6">
                <h2 id="pick-h" className={HUB_H2_CLASS}>
                  How to Pick the Right City Page
                </h2>
                <p className={HUB_INTRO_CLASS}>
                  You do not need to be based in a listed city. Use the guide
                  that matches the rules and market you will operate in.
                </p>

                <ol className="mt-8 grid gap-4 md:grid-cols-3">
                  {pickSteps.map((step, i) => (
                    <li
                      key={step.title}
                      className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0a1020] text-sm font-bold text-amber-light"
                      >
                        {i + 1}
                      </span>
                      <span>
                        <h3 className="font-bold leading-snug text-text-primary">
                          {step.title}
                        </h3>
                        <span className="mt-1.5 block text-sm leading-6 text-text-secondary">
                          {step.description}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>

                {locations.length > 0 && (
                  <nav aria-label="All city guides" className="mt-10">
                    <p className={HUB_KICKER_CLASS}>All city guides</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {locations.map((location) => (
                        <li key={location.slug}>
                          <Link
                            href={`/locations/${location.slug}`}
                            className="inline-flex rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-text-primary transition-colors hover:border-amber-base/50 hover:text-amber-700"
                          >
                            {getCityLabel(location.slug)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
              </div>
            </section>

            {/* ───────── REMOTE ENGAGEMENT ───────── */}
            <section
              id="how-we-work"
              aria-labelledby="how-h"
              className="scroll-mt-28 border-t border-slate-200 bg-white py-14 lg:py-20"
            >
              <div className="site-container px-6">
                <h2 id="how-h" className={HUB_H2_CLASS}>
                  How Remote Engagement Works Across US Time Zones
                </h2>
                <p className={HUB_INTRO_CLASS}>
                  We have been building blockchain systems since{" "}
                  {company.foundingYear.value}, across{" "}
                  {company.projectsDelivered.value} projects. The process is the
                  same whichever city you are in; only the meeting times change.
                </p>

                <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {engagementSteps.map((step, i) => {
                    const Icon = step.icon;
                    return (
                      <li
                        key={step.title}
                        className="flex flex-col rounded-2xl border border-slate-200 bg-[#fafafa] p-6"
                      >
                        <span className="flex items-center justify-between">
                          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0a1020] text-amber-light">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="text-xs font-bold text-text-secondary">
                            Step {i + 1}
                          </span>
                        </span>
                        <h3 className="mt-4 font-bold leading-snug text-text-primary">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-text-secondary">
                          {step.description}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </section>

            {/* ───────── FAQ ───────── */}
            <section
              id="faq"
              aria-labelledby="faq-h"
              className="scroll-mt-28 border-t border-slate-200 py-14 lg:py-20"
            >
              <div className="site-container px-6">
                <div className="mx-auto max-w-4xl">
                  <h2 id="faq-h" className={HUB_H2_CLASS}>
                    Questions About Our City Guides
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
              </div>
            </section>
          </>
        )}

        {/* ───────── CTA ───────── */}
        <section className="border-t border-slate-200 bg-white py-14 lg:py-20">
          <div className="site-container px-6">
            <HubCTA text="Tell us where your customers are, and we will walk through the rules and build options that apply." />
          </div>
        </section>
      </main>

      <SectionIndex type="locations" noun="location pages" />
      <Footer />

      <BackToTop />
    </div>
  );
}
