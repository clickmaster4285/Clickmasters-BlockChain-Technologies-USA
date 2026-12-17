"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";

import { blockchainServices } from "@/data/blockchain-services";

/**
 * Homepage services: a dark, numbered service index (not cards).
 * Desktop: hovering/focusing a row drives a sticky detail panel.
 * Mobile: a simple list with a one-line summary per row.
 * The first INITIAL rows show; "Show all" reveals the rest. Hidden rows stay
 * in the DOM (inert) so their internal links remain crawlable.
 *
 * Note: white-alpha colours use bracket values (bg-white/[0.04]) on purpose;
 * app/styles.css force-overrides the short forms (bg-white/5, border-white/10)
 * to light-theme colours.
 */

const INITIAL = 6;

// Where each service lives on the site (same targets as the "What We Do" menu).
const HREF: Record<string, string> = {
  "blockchain-consulting-services": "/services/blockchain-consulting",
  "custom-blockchain-development": "/services/cosmos-sdk-appchain-development",
  "blockchain-app-development": "/services/web3-mobile-app-development",
  "smart-contract-development": "/services/smart-contract-development",
  "enterprise-blockchain-development":
    "/services/enterprise-blockchain-solutions",
  "blockchain-platform-development": "/services/blockchain-development-services",
  "dapp-development": "/services/dapp-development",
  "nft-marketplace-development": "/services/nft-development-company",
  "crypto-wallet-development": "/services/crypto-wallet-development",
  "token-development": "/howto/how-to-launch-a-token",
  "blockchain-integration-services": "/process/blockchain-oracle-integration",
  "blockchain-security-audits": "/process/smart-contract-audit-process",
};

const services = blockchainServices.map((s) => ({
  ...s,
  href: HREF[s.slug] ?? "/services",
}));

const num = (i: number) => String(i + 1).padStart(2, "0");

function Row({
  s,
  i,
  active,
  onActivate,
  revealDelay,
}: {
  s: (typeof services)[number];
  i: number;
  active: boolean;
  onActivate: () => void;
  revealDelay?: number;
}) {
  return (
    <li
      className="svc-row"
      style={
        revealDelay !== undefined
          ? { animationDelay: `${revealDelay}ms` }
          : undefined
      }
    >
      <Link
        href={s.href}
        onMouseEnter={onActivate}
        onFocus={onActivate}
        aria-describedby={`svc-desc-${s.slug}`}
        className={`group relative flex items-center gap-5 border-b border-white/[0.08] py-5 pl-4 pr-2 outline-none transition-colors duration-300 focus-visible:bg-white/[0.04] md:gap-7 md:py-6 ${
          active ? "lg:bg-white/[0.03]" : ""
        }`}
      >
        {/* Amber bar that grows in on the active row */}
        <span
          aria-hidden="true"
          className={`absolute left-0 top-1/2 w-[3px] -translate-y-1/2 rounded-full bg-amber-400 transition-all duration-300 ${
            active
              ? "h-3/5 opacity-100"
              : "h-0 opacity-0 group-hover:h-2/5 group-hover:opacity-60"
          }`}
        />
        <span
          className={`w-8 shrink-0 font-mono text-sm font-semibold transition-colors duration-300 ${
            active
              ? "text-amber-400"
              : "text-slate-500 group-hover:text-slate-300"
          }`}
        >
          {num(i)}
        </span>
        <span className="min-w-0 flex-1">
          <h3
            className={`text-xl font-bold tracking-tight transition-all duration-300 md:text-2xl ${
              active
                ? "text-white lg:translate-x-1.5"
                : "text-slate-300 group-hover:text-white"
            }`}
          >
            {s.title}
          </h3>
          {/* Mobile: one-line summary (desktop shows the detail panel) */}
          <span
            id={`svc-desc-${s.slug}`}
            className="mt-1.5 block text-sm leading-6 text-slate-400 lg:sr-only"
          >
            {s.shortDescription}
          </span>
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className={`h-5 w-5 shrink-0 transition-all duration-300 ${
            active
              ? "text-amber-400 lg:translate-x-0 lg:opacity-100"
              : "text-slate-500 lg:-translate-x-2 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100"
          }`}
        />
      </Link>
    </li>
  );
}

function DetailPanel({ s, i }: { s: (typeof services)[number]; i: number }) {
  const Icon = s.icon;
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-linear-to-b from-white/[0.05] to-white/[0.01] p-8 xl:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-500/20 blur-[90px]"
      />
      {/* Big ghost number */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 right-6 select-none font-mono text-[8rem] font-bold leading-none text-white/[0.04]"
      >
        {num(i)}
      </span>

      {/* key → re-mounts and replays the entry animation on every change */}
      <div key={s.slug} className="svc-panel-in relative">
        <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-amber-400/[0.12] text-amber-300 ring-1 ring-amber-300/25">
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-ping rounded-2xl ring-1 ring-amber-300/30 [animation-duration:2.4s] motion-reduce:hidden"
          />
          <Icon className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
        </span>

        <h3 className="mt-6 text-2xl font-bold tracking-tight text-white xl:text-[1.75rem]">
          {s.title}
        </h3>
        <p className="mt-3 text-[15px] leading-7 text-slate-300">
          {s.fullDescription}
        </p>

        <ul className="mt-6 space-y-2.5">
          {s.benefits.map((b) => (
            <li
              key={b}
              className="flex items-center gap-2.5 text-sm text-slate-200"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-amber-400"
                aria-hidden="true"
              />
              {b}
            </li>
          ))}
        </ul>

        {s.technologies.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {s.technologies.slice(0, 6).map((t) => (
              <span
                key={t}
                className="rounded-md border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href={s.href}
            className="inline-flex items-center gap-2 rounded-full bg-amber-base px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(217,119,6,0.8)] outline-none transition-all hover:-translate-y-0.5 hover:bg-amber-dim focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            Explore service
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2.5 text-sm font-semibold text-slate-300 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            Discuss your project
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Services() {
  const [active, setActive] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const first = services.slice(0, INITIAL);
  const more = services.slice(INITIAL);

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative overflow-clip bg-[#0a1020] py-24 text-white md:py-32"
    >
      {/* Background: faint grid + warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-1/4 h-130 w-130 animate-orb rounded-full bg-amber-500/[0.12] blur-[130px]"
      />

      <div className="site-container relative px-6">
        {/* Header: title left, intro right */}
        <div className="grid gap-6 border-b border-white/[0.08] pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
              <span className="h-px w-8 bg-amber-400" aria-hidden="true" />
              Services
            </p>
            <h2
              id="services-title"
              className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl"
            >
              Our Blockchain{" "}
              <span className="bg-linear-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                Development Services
              </span>
            </h2>
          </div>
          <p className="text-base leading-8 text-slate-400 md:text-lg">
            Clickmasters offers full-spectrum blockchain development services
            for teams building on-chain products from the ground up, and for
            organizations adding blockchain technology into systems that already
            exist. Below is an overview of the core blockchain development
            solutions we deliver.
          </p>
        </div>

        <div className="mt-4 grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          {/* Index */}
          <div>
            <ol>
              {first.map((s, i) => (
                <Row
                  key={s.slug}
                  s={s}
                  i={i}
                  active={active === i}
                  onActivate={() => setActive(i)}
                />
              ))}
            </ol>

            {/* The rest: collapsed by default (height animates via grid rows) */}
            <div
              id="services-more"
              inert={!showAll}
              className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${
                showAll ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <ol start={INITIAL + 1} className={showAll ? "svc-reveal" : ""}>
                  {more.map((s, j) => {
                    const i = INITIAL + j;
                    return (
                      <Row
                        key={s.slug}
                        s={s}
                        i={i}
                        active={active === i}
                        onActivate={() => setActive(i)}
                        revealDelay={showAll ? j * 70 : undefined}
                      />
                    );
                  })}
                </ol>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                aria-expanded={showAll}
                aria-controls="services-more"
                className="group inline-flex items-center gap-2 rounded-full border border-white/[0.15] px-5 py-2.5 text-sm font-semibold text-slate-200 outline-none transition-colors hover:border-amber-400/60 hover:text-white focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                {showAll
                  ? "Show fewer"
                  : `Show all ${services.length} services`}
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
                />
              </button>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 outline-none hover:text-amber-300 focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                Browse every service page
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Detail panel (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-28 mt-6">
              <DetailPanel s={services[active]} i={active} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
