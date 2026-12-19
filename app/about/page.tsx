// app/about/page.tsx
// About ClickMasters, in the same hub look as the Insights pages (navy hero,
// light body, white cards, dark closing bar).
//
// Company claims are limited to what the owner has approved: "since 2022",
// "1,000+ projects", US as the primary market, and the delivery policies
// already published on the Why ClickMasters pages (client ownership of code
// and keys, independent audit of a frozen commit, one project lead, four ways
// to work, not-the-right-fit list). Do NOT add: NDA-before-first-call,
// fixed-price promises, awards, ratings, client names, team size or address.
//
// TODO(BCT-03): add verified company facts once confirmed by the business
// owner — legal entity name, registration jurisdiction, address, named team
// members and their credentials. Do not publish unverified details.
import { createPageMetadata } from "@/lib/cms/page-metadata";
import Link from "next/link";
import { ArrowRight, Ban, Compass, KeyRound, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import BackToTop from "@/components/ui/BackToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { company } from "@/config/company";
import { absoluteUrl, faqPageSchema } from "@/lib/schema-primitives";
import HubHero, {
  HUB_CARD_CLASS,
  HUB_H2_CLASS,
  HUB_INTRO_CLASS,
  HUB_KICKER_CLASS,
  HUB_PAGE_CLASS,
  HubCTA,
} from "@/components/hub/HubHero";

const PATH = "/about";
const DESCRIPTION = `About ClickMasters: blockchain engineers building smart contracts, DeFi, tokenization, wallets and enterprise systems since ${company.foundingYear.value}, across ${company.projectsDelivered.value} projects.`;

export const generateMetadata = () =>
  createPageMetadata({
    title: `About ClickMasters: Blockchain Engineers Since ${company.foundingYear.value}`,
    description: DESCRIPTION,
    path: PATH,
  });

const principles = [
  {
    icon: Compass,
    title: "Start with the problem, not the protocol",
    desc: "We ask who needs to trust the record and why before we pick a chain. If a database does the job, we say so.",
  },
  {
    icon: ShieldCheck,
    title: "Security is a build step, not a launch step",
    desc: "Every contract is threat-modelled and tested as it is written. For contracts that will hold value, we recommend an independent audit of a frozen version before launch; the audit firm quotes it separately.",
  },
  {
    icon: KeyRound,
    title: "You own everything from day one",
    desc: "Repositories, deployer wallets, multisig, documents and tests belong to you. If you change teams later, nothing is held back.",
  },
  {
    icon: Ban,
    title: "We would rather lose a project than ship a bad one",
    desc: "We do not launch to a fixed date regardless of readiness, and we tell you when we are not the right team for the work.",
  },
];

const serviceAreas = [
  {
    label: "Smart contract development",
    href: "/services/smart-contract-development",
    desc: "Contracts with explicit roles, upgrade controls and test coverage for asset-handling logic.",
  },
  {
    label: "DeFi development",
    href: "/services/defi-development-company",
    desc: "Lending, AMM, staking and yield protocols, including oracle and liquidation design.",
  },
  {
    label: "Asset tokenization platforms",
    href: "/services/asset-tokenization-platform",
    desc: "Transfer-restricted tokens, investor onboarding and the reporting regulated offerings need.",
  },
  {
    label: "Crypto wallet development",
    href: "/services/crypto-wallet-development",
    desc: "Custodial, non-custodial and smart-account wallets with deliberate key-management choices.",
  },
  {
    label: "Enterprise blockchain solutions",
    href: "/services/enterprise-blockchain-solutions",
    desc: "Permissioned networks, consortium governance and integration with existing systems.",
  },
  {
    label: "Blockchain consulting",
    href: "/services/blockchain-consulting",
    desc: "Use-case validation, network selection and cost estimates before development starts.",
  },
];

const processSteps = [
  {
    title: "Discovery",
    desc: "Define the problem, the participants, the assets, the constraints and what success looks like. This is where a project can end with “don’t build”.",
  },
  {
    title: "Architecture",
    desc: "Decide what belongs on chain, choose the network, and write down integrations, trust assumptions, the threat model and the key plan.",
  },
  {
    title: "Build and review",
    desc: "Short iterations with automated, fuzz and invariant tests, internal security review, then, where value is at risk, an independent audit of a frozen commit (recommended, quoted by the audit firm).",
  },
  {
    title: "Launch and operate",
    desc: "Staged deployment with monitoring, incident runbooks and a documented handoff, supported afterwards by the same team.",
  },
];

const waysToWork = [
  {
    title: "Full build",
    desc: "We own the system from scoping to launch and hand over code, documents and keys.",
  },
  {
    title: "Team extension",
    desc: "Our engineers join your sprints, usually owning the on-chain layer and its integrations.",
  },
  {
    title: "Architecture only",
    desc: "We design and document the system; your team or another vendor builds it.",
  },
  {
    title: "Takeover or rescue",
    desc: "We review code, infrastructure and keys another team left behind, then fix and prepare them for audit.",
  },
];

const checks = [
  {
    claim: "Engineers and architects do the work from the first call",
    check:
      "Ask who joins the first call and who will write and review your contracts.",
  },
  {
    claim: "An independent firm audits the code before launch",
    check: "Ask for a sample threat model and how the audit firm is chosen.",
  },
  {
    claim: "You own the repositories, deployer wallets and multisig",
    check: "Read the ownership terms in the proposal before you sign.",
  },
  {
    claim: "One project lead from discovery to support",
    check: "Check that the lead is named in the proposal.",
  },
  {
    claim: "Prices are published as ranges",
    check:
      "Read the cost guides before the first call and compare them with the estimate you receive.",
  },
];

const notAFit = [
  "The product works with a database and no outside party needs to verify the record.",
  "You need a token launched by a fixed date, whatever the state of the code.",
  "You need an independent audit of code someone else wrote. Use an audit firm.",
  "You want to hold customer funds without the licences, or a licensed partner, to support it.",
];

const faqs = [
  {
    q: "What does ClickMasters do?",
    a: "ClickMasters designs, builds and supports blockchain software: smart contracts, DeFi protocols, tokenization platforms, wallets, exchanges and permissioned enterprise networks. We have done this since 2022, across more than 1,000 projects.",
  },
  {
    q: "Who are your clients?",
    a: "Mostly companies in the United States, working in finance, real estate and enterprise operations.",
  },
  {
    q: "Do you audit your own code?",
    a: "No. We threat-model, test and review every contract internally. For contracts that will hold value, we recommend an independent audit firm review a frozen version of the code before launch; the audit is not automatically included and the firm prices it. We then fix and re-check the findings. We do audit contracts written by other teams.",
  },
  {
    q: "Who owns the code and keys after the project?",
    a: "You do, from day one: the repositories, deployer wallets, multisig, documents and tests. Nothing is held back if you move to another team.",
  },
  {
    q: "Will you tell me if I don't need a blockchain?",
    a: "Yes. The first planning question is whether a shared, independently verifiable record is needed at all. If a database or an existing payment processor would do the job, we will say so.",
  },
];

const furtherReading = [
  {
    label: "Why choose ClickMasters",
    href: "/services/why-choose-clickmasters",
    desc: "Seven reasons teams choose us, each with a way to check it.",
  },
  {
    label: "What to expect from a partner",
    href: "/services/clickmasters-difference",
    desc: "How to compare any blockchain development team, not only us.",
  },
  {
    label: "Our technology stack",
    href: "/services/blockchain-technology-stack",
    desc: "The chains, languages and tools we build with.",
  },
  {
    label: "Illustrative case studies",
    href: "/case-studies",
    desc: "Example engagements, labelled as illustrative where they are.",
  },
];

export default function AboutPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About ClickMasters",
      description: DESCRIPTION,
      url: absoluteUrl(PATH),
    },
    faqPageSchema(faqs.map((f) => ({ question: f.q, answer: f.a }))),
  ].filter(Boolean) as Record<string, unknown>[];

  return (
    <div className={HUB_PAGE_CLASS}>
      <Navbar />
      <JsonLd data={schema} />
      <main>
        <HubHero
          breadcrumbs={[{ label: "About" }]}
          pill="About ClickMasters"
          title={`About ClickMasters: Blockchain Engineers Since ${company.foundingYear.value}`}
          lead="We design, build and support blockchain software for companies that need it to work with real money and real users. Most of our clients are in the United States, in finance, real estate and enterprise operations, and we work with them remotely."
          stats={[
            { value: String(company.foundingYear.value), label: "Founded" },
            {
              value: company.projectsDelivered.value,
              label: "Projects delivered",
            },
            { value: "100%", label: "Code and keys owned by the client" },
          ]}
          sections={[
            { href: "#who-we-are", label: "Who we are" },
            { href: "#what-we-build", label: "What we build" },
            { href: "#how-we-work", label: "How we work" },
            { href: "#check-us", label: "How to check us" },
            { href: "#faq", label: "FAQ" },
          ]}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-base px-5 py-2.5 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
            >
              Book a Free Strategy Call
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </HubHero>

        {/* ───────── WHO WE ARE ───────── */}
        <section
          id="who-we-are"
          aria-labelledby="who-h"
          className="scroll-mt-28 py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
              <div>
                <h2 id="who-h" className={HUB_H2_CLASS}>
                  Who We Are
                </h2>
                <div className="mt-4 space-y-4 leading-7 text-text-secondary">
                  <p>
                    ClickMasters is a team of blockchain engineers and
                    architects. The company was founded in{" "}
                    {company.foundingYear.value} and has since delivered{" "}
                    {company.projectsDelivered.value} projects, from single
                    smart contracts to tokenization platforms and permissioned
                    networks shared by several companies.
                  </p>
                  <p>
                    ClickMasters Blockchain Technologies is the blockchain and
                    Web3 engineering practice of{" "}
                    <a
                      href={company.parentOrganization.value.url}
                      className="font-semibold text-amber-700 underline-offset-4 hover:underline"
                    >
                      ClickMasters
                    </a>
                    , founded by {company.parentOrganization.value.founder}. The
                    project count above is the company-wide figure; this site
                    covers only our blockchain work. ClickMasters runs its other
                    specialist practices on separate sites:{" "}
                    {company.sisterPractices.map((p, i) => (
                      <span key={p.url}>
                        {i > 0 ? " and " : ""}
                        <a
                          href={p.url}
                          className="font-semibold text-amber-700 underline-offset-4 hover:underline"
                        >
                          {p.name}
                        </a>{" "}
                        ({p.focus})
                      </span>
                    ))}
                    .
                  </p>
                  <p>
                    Most blockchain failures we are asked to fix were not caused
                    by exotic attacks. They came from unclear requirements, keys
                    held by the wrong person, upgrade controls nobody
                    documented, or code that went live before it was audited.
                    Our process is built to remove those failure modes before
                    launch.
                  </p>
                  <p>
                    We are also direct about what blockchain cannot do. A
                    distributed ledger is slower and more expensive than a
                    database. It is worth that cost only when several parties
                    who do not trust one operator need to share and verify the
                    same record.
                  </p>
                </div>
              </div>

              <ul className="grid gap-4 sm:grid-cols-2">
                {principles.map((p) => {
                  const Icon = p.icon;
                  return (
                    <li
                      key={p.title}
                      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0a1020] text-amber-light">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-bold leading-snug text-text-primary">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-text-secondary">
                        {p.desc}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* ───────── WHAT WE BUILD ───────── */}
        <section
          id="what-we-build"
          aria-labelledby="build-h"
          className="scroll-mt-28 border-t border-slate-200 bg-white py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <h2 id="build-h" className={HUB_H2_CLASS}>
              What We Build
            </h2>
            <p className={HUB_INTRO_CLASS}>
              Most engagements fall into six areas. Each has its own page with
              the technical detail, typical scope and the questions to ask
              before you start.
            </p>
            <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {serviceAreas.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className={HUB_CARD_CLASS}>
                    <span className={HUB_KICKER_CLASS}>Service</span>
                    <h3 className="mt-3 text-lg font-bold leading-snug text-text-primary group-hover:text-amber-700">
                      {s.label}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-6 text-text-secondary">
                      {s.desc}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
                      Learn more
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-text-secondary">
              Prefer to browse by use case or sector? See the{" "}
              <Link
                href="/solution"
                className="font-semibold text-text-primary underline decoration-amber-base underline-offset-4"
              >
                solutions hub
              </Link>{" "}
              or{" "}
              <Link
                href="/industries"
                className="font-semibold text-text-primary underline decoration-amber-base underline-offset-4"
              >
                industries we serve
              </Link>
              .
            </p>
          </div>
        </section>

        {/* ───────── HOW WE WORK ───────── */}
        <section
          id="how-we-work"
          aria-labelledby="work-h"
          className="scroll-mt-28 border-t border-slate-200 py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <h2 id="work-h" className={HUB_H2_CLASS}>
              How We Work
            </h2>
            <p className={HUB_INTRO_CLASS}>
              Four phases, with the same project lead from the first call to
              post-launch support. The person who agreed the scope answers for
              it.
            </p>
            <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((s, i) => (
                <li
                  key={s.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 place-items-center rounded-full bg-[#0a1020] text-sm font-bold text-amber-light"
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-bold text-text-primary">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-text-secondary">
                    {s.desc}
                  </p>
                </li>
              ))}
            </ol>

            <h3 className="mt-14 text-xl font-extrabold tracking-tight">
              Four ways to work with us
            </h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {waysToWork.map((w) => (
                <li
                  key={w.title}
                  className="rounded-2xl border border-slate-200 bg-[#fafafa] p-5"
                >
                  <p className="font-bold text-text-primary">{w.title}</p>
                  <p className="mt-1.5 text-sm leading-6 text-text-secondary">
                    {w.desc}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-text-secondary">
              The phase-by-phase version, with deliverables and exit gates, is
              on our{" "}
              <Link
                href="/process"
                className="font-semibold text-text-primary underline decoration-amber-base underline-offset-4"
              >
                development process
              </Link>{" "}
              pages.
            </p>
          </div>
        </section>

        {/* ───────── HOW TO CHECK US ───────── */}
        <section
          id="check-us"
          aria-labelledby="check-h"
          className="scroll-mt-28 border-t border-slate-200 bg-white py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start">
              <div>
                <h2 id="check-h" className={HUB_H2_CLASS}>
                  Don&apos;t Take Our Word for It
                </h2>
                <p className={HUB_INTRO_CLASS}>
                  Every claim on this page can be tested before you sign
                  anything. If one does not hold up, that is worth knowing
                  early.
                </p>
                <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#0a1020] text-white">
                      <tr>
                        <th scope="col" className="px-5 py-3 font-semibold">
                          What we say
                        </th>
                        <th scope="col" className="px-5 py-3 font-semibold">
                          How to check it
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {checks.map((c) => (
                        <tr
                          key={c.claim}
                          className="odd:bg-white even:bg-[#fafafa]"
                        >
                          <td className="px-5 py-3.5 align-top font-semibold text-text-primary">
                            {c.claim}
                          </td>
                          <td className="px-5 py-3.5 align-top leading-6 text-text-secondary">
                            {c.check}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#fafafa] p-6 md:p-8">
                <h3 className="text-xl font-extrabold tracking-tight">
                  When we are not the right fit
                </h3>
                <p className="mt-2 text-sm leading-6 text-text-secondary">
                  Choosing us is the wrong decision if:
                </p>
                <ul className="mt-4 space-y-3">
                  {notAFit.map((n) => (
                    <li
                      key={n}
                      className="flex gap-3 text-sm leading-6 text-text-secondary"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-base"
                      />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── FAQ + FURTHER READING + CTA ───────── */}
        <section
          id="faq"
          aria-labelledby="faq-h"
          className="scroll-mt-28 border-t border-slate-200 py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <div className="mx-auto max-w-4xl">
              <h2 id="faq-h" className={HUB_H2_CLASS}>
                Questions About ClickMasters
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
                    <p className="mt-3 leading-7 text-text-secondary">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>

            <h2 className="mt-16 text-xl font-extrabold tracking-tight">
              Keep Reading
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {furtherReading.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="group block h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-amber-base/50"
                  >
                    <span className="flex items-center justify-between font-bold text-text-primary group-hover:text-amber-700">
                      {r.label}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-text-secondary">
                      {r.desc}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <HubCTA
              className="mt-12"
              text="Planning a blockchain project? Talk it through with an architect."
            />
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
