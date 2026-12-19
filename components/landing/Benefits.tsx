"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CircleDollarSign,
  Clock3,
  GitBranch,
  LifeBuoy,
  Scale,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

/**
 * Client benefits (dark section, hairline-divided bento grid).
 * H2 carries the primary keyword; each benefit is an H3 with an internal link.
 *
 * Note: white-alpha colours use bracket values (bg-white/[0.08]) on purpose; app/styles.css force-overrides the short forms (bg-white/10).
 */

type Benefit = {
  icon: LucideIcon;
  title: string;
  text: string;
  link?: { label: string; href: string };
  extra?: ReactNode;
  wide?: boolean;
};

const CHAINS = [
  { name: "Ethereum", slug: "ethereum" },
  { name: "Polygon", slug: "polygon" },
  { name: "Optimism", slug: "optimism" },
  { name: "Solana", slug: "solana" },
  { name: "BNB Chain", slug: "binance" },
];

const Chip = ({ children }: { children: ReactNode }) => (
  <li className="rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-300">
    {children}
  </li>
);

const BENEFITS: Benefit[] = [
  {
    icon: ShieldCheck,
    title: "Security built in from day one",
    text: "Every smart contract and integration is reviewed against known vulnerability patterns and covered by fuzz and invariant tests before launch. That reduces the risk of costly exploits and gets your code through an independent audit with fewer findings.",
    link: {
      label: "How we audit smart contracts",
      href: "/process/smart-contract-audit-process",
    },
    wide: true,
    extra: (
      <ul
        className="flex flex-wrap gap-2"
        aria-label="Vulnerability classes we test for"
      >
        {[
          "Reentrancy",
          "Access control",
          "Oracle manipulation",
          "Signature replay",
          "Upgrade and admin keys",
        ].map((v) => (
          <Chip key={v}>{v}</Chip>
        ))}
      </ul>
    ),
  },
  {
    icon: Clock3,
    title: "Faster time to production",
    text: "Specialist blockchain engineers have already solved the common problems: gas costs, wallet edge cases, indexing and upgrade patterns. Architecture, development and testing move faster than with a generalist team learning on your budget.",
  },
  {
    icon: CircleDollarSign,
    title: "Lower long-term cost",
    text: "Getting the architecture right early avoids expensive rewrites and migrations. We keep on-chain logic lean and gas-efficient, so your blockchain solution scales with your product, not against it.",
    link: { label: "What drives development cost", href: "/cost" },
  },
  {
    icon: GitBranch,
    title: "Multi-chain flexibility",
    text: "Ethereum, Layer 2s like Arbitrum and Base, Polygon, Solana or a permissioned network: we choose the chain on fit and build with portability in mind, so you aren't locked in.",
    link: { label: "Technologies we work with", href: "/technologies" },
    extra: (
      <ul className="flex items-center gap-3" aria-label="Example networks">
        {CHAINS.map((c) => (
          <li key={c.slug} title={c.name}>
            <img
              src={`/media/logos/${c.slug}.svg`}
              alt={c.name}
              width={22}
              height={22}
              loading="lazy"
              className="h-8 w-8 rounded-full bg-white p-1.5"
            />
          </li>
        ))}
      </ul>
    ),
  },
  {
    icon: Scale,
    title: "Compliance-aware engineering",
    text: "For finance, healthcare and other regulated industries, we design blockchain systems with audit trails, privacy-aware data handling and role-based access control that support your legal and reporting requirements.",
    link: { label: "Industries we serve", href: "/industries" },
  },
  {
    icon: LifeBuoy,
    title: "Support after launch",
    text: "Blockchain products need monitoring and maintenance like any other software. We stay involved after go-live, so your contracts, nodes and integrations keep running as usage grows.",
    wide: true,
    extra: (
      <ul
        className="flex flex-wrap gap-2"
        aria-label="Post-launch support includes"
      >
        {[
          "Contract and node monitoring",
          "Incident response",
          "Upgrades and migrations",
          "New features",
        ].map((v) => (
          <Chip key={v}>{v}</Chip>
        ))}
      </ul>
    ),
  },
];

function BenefitTile({ b, i }: { b: Benefit; i: number }) {
  const Icon = b.icon;
  return (
    <li
      className={`group relative flex flex-col bg-[#0a1020] p-7 transition-colors duration-300 hover:bg-[#0f172a] md:p-9 ${
        b.wide ? "lg:col-span-2" : ""
      }`}
    >
      {/* Amber line that draws across the top edge on hover */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 h-0.5 w-0 bg-amber-400 transition-all duration-500 group-hover:w-full"
      />
      <div className="flex items-start justify-between gap-4">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/[0.06] text-amber-400 ring-1 ring-white/[0.1] transition-transform duration-300 group-hover:scale-105">
          <Icon className="h-5.5 w-5.5" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <span
          className="font-mono text-xs font-bold text-slate-600"
          aria-hidden="true"
        >
          {String(i + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
        {b.title}
      </h3>
      <p
        className={`mt-3 text-[15px] leading-7 text-slate-400 ${b.wide ? "max-w-2xl" : ""}`}
      >
        {b.text}
      </p>

      {b.extra && <div className="mt-6">{b.extra}</div>}

      {b.link && (
        <Link
          href={b.link.href}
          className="mt-auto inline-flex w-fit items-center gap-1.5 pt-6 text-sm font-semibold text-slate-100 outline-none transition-colors hover:text-amber-300 focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          {b.link.label}
          <ArrowUpRight
            className="h-4 w-4 text-amber-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      )}
    </li>
  );
}

export function Benefits() {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-title"
      className="relative overflow-hidden bg-[#0a1020] py-24 text-white md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 h-130 w-130 rounded-full bg-amber-500/[0.12] blur-[130px]"
      />
      <div className="site-container relative px-6">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
              <span className="h-px w-8 bg-amber-400" aria-hidden="true" />
              Client benefits
            </p>
            <h2
              id="benefits-title"
              className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white md:text-5xl"
            >
              Benefits of Working With a Dedicated{" "}
              <span className="bg-linear-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                Blockchain Development Company
              </span>
            </h2>
          </div>
          <p className="text-[17px] leading-8 text-slate-400">
            Partnering with a specialized blockchain development company changes
            what&apos;s possible for your project: fewer surprises in
            production, smart contracts that hold up under audit, and a platform
            that can grow with your users. Here&apos;s what clients get from
            working with ClickMasters.
          </p>
        </div>

        {/* Bento grid: two wide tiles, four standard tiles, one CTA tile */}
        <ol className="mt-14 grid gap-px border-y border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b, i) => (
            <BenefitTile key={b.title} b={b} i={i} />
          ))}

          <li className="relative flex flex-col justify-between overflow-hidden bg-linear-to-br from-[#2a1d0b] to-[#0a1020] p-7 text-white md:col-span-2 md:p-9 lg:col-span-1">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-amber-500/30 blur-[80px]"
            />
            <div className="relative">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                Next step
              </p>
              <h3 className="mt-4 text-2xl font-bold leading-snug tracking-tight">
                See what these benefits look like for your project
              </h3>
              <p className="mt-3 text-[15px] leading-7 text-slate-300">
                Share your idea or existing system and get a clear architecture,
                scope and estimate.
              </p>
            </div>
            <Link
              href="/contact"
              className="group relative mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-amber-base px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(217,119,6,0.8)] outline-none transition-all hover:-translate-y-0.5 hover:bg-amber-dim focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              Get a project assessment
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </li>
        </ol>
      </div>
    </section>
  );
}
