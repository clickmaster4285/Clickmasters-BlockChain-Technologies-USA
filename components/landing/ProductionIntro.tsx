"use client";

import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Code2,
  MessagesSquare,
  ShieldCheck,
} from "lucide-react";

/**
 * "Built for Production" intro. Copy (H2 + both paragraphs) is the page's
 * core SEO text: keep the wording when restyling.
 */
const PILLARS = [
  {
    icon: Boxes,
    title: "Clear architecture",
    text: "On-chain and off-chain responsibilities, permissions and upgrade paths decided before code is written.",
  },
  {
    icon: Code2,
    title: "Tested code",
    text: "Unit, fuzz and integration tests that run on every change, not just before launch.",
  },
  {
    icon: ShieldCheck,
    title: "Security reviews",
    text: "Threat modelling, internal review and audit-ready delivery: how a",
    link: {
      href: "/services/smart-contract-development",
      label: "smart contract development company",
    },
    after: "should treat contracts that hold real value.",
  },
  {
    icon: MessagesSquare,
    title: "Reliable communication",
    text: "One accountable lead, written scope and regular progress updates, so you always know where the build stands.",
  },
];

const STACKS = [
  "Ethereum",
  "EVM-compatible chains",
  "Solana",
  "Enterprise ledgers",
];

export function ProductionIntro() {
  return (
    <section
      id="about-intro"
      aria-labelledby="about-intro-title"
      className="relative overflow-hidden bg-[#fafafa] py-20 md:py-28"
    >
      {/* Soft background detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(15_23_42/0.06)_1px,transparent_0)] bg-size-[22px_22px] mask-[radial-gradient(ellipse_70%_60%_at_30%_40%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-10 h-120 w-120 rounded-full bg-amber-200/30 blur-[120px]"
      />

      <div className="site-container relative grid gap-12 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        {/* Left: positioning */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
            <span className="h-px w-8 bg-amber-500" aria-hidden="true" />
            Blockchain development company USA · Remote delivery
          </p>
          <h2
            id="about-intro-title"
            className="mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-900 md:text-[2.75rem]"
          >
            A Blockchain Development Company Serving the USA, Built for{" "}
            <span className="relative whitespace-nowrap text-amber-600">
              Production
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-2.5 w-full text-amber-400/70"
              >
                <path
                  d="M2 9 C 50 3, 150 3, 198 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <div className="mt-7 space-y-5 text-[17px] leading-8 text-slate-600">
            <p>
              ClickMasters is a blockchain development company focused on
              building secure, scalable, and production-ready blockchain
              solutions. We help startups and enterprises with blockchain
              development services across Ethereum, EVM-compatible chains,
              Solana, and enterprise ledger frameworks.
            </p>
            <p>
              As a full-service blockchain solutions company serving US
              organizations, we combine clear architecture, tested code,
              security reviews, and reliable communication to deliver blockchain
              technology solutions built for real business needs, not short-term
              demos.
            </p>
            <p>
              If you are looking for a top blockchain development company, look
              past the logo wall: ask who writes the contracts, how they are
              tested, and who supports them after launch. That is how we work
              with clients across the USA, remotely and with one accountable
              lead, and it is what we put in writing before a project starts.
            </p>
          </div>

          <ul
            className="mt-7 flex flex-wrap gap-2"
            aria-label="Platforms we build on"
          >
            {STACKS.map((s) => (
              <li
                key={s}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
              >
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-amber-base px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgba(217,119,6,0.8)] outline-none transition-all hover:-translate-y-0.5 hover:bg-amber-dim focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              Plan your build with us
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/process"
              className="group inline-flex items-center gap-2 text-sm font-bold text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              <span className="border-b-2 border-amber-400 pb-0.5 transition-colors group-hover:border-amber-600">
                Learn how we work
              </span>
              <ArrowRight
                className="h-4 w-4 text-amber-600 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Right: how we work, as four pillars */}
        <ol className="grid gap-4 self-center sm:grid-cols-2 sm:pb-8">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <li
                key={p.title}
                className={`group relative rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-[0_18px_40px_-18px_rgba(217,119,6,0.35)] md:p-7 ${
                  i % 2 === 1 ? "sm:translate-y-8 sm:hover:translate-y-7" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-slate-900 text-amber-400 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    className="font-mono text-xs font-bold text-slate-300"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-[15px] leading-7 text-slate-600">
                  {p.text}
                  {"link" in p && p.link && (
                    <>
                      {" "}
                      <Link
                        href={p.link.href}
                        className="font-semibold text-amber-700 underline decoration-amber-300 underline-offset-2 hover:text-amber-800"
                      >
                        {p.link.label}
                      </Link>{" "}
                      {p.after}
                    </>
                  )}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
