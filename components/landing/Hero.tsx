"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Coins } from "lucide-react";

import { primaryNav, type MenuLink } from "./nav-config";

/**
 * Homepage hero: dark, full-screen, matching the service-page heroes.
 * The right side is a "What are you building?" picker instead of an image:
 * the visitor picks a product type and gets a matching CTA + service link.
 *
 * Note: white-alpha colours use bracket values (bg-white/[0.06], not
 * bg-white/5) on purpose. app/styles.css force-overrides the short forms to
 * light-theme colours, which breaks this dark section. Don't "canonicalise" them.
 */

// Picker options: short label → the full menu label in nav-config (so each
// option always links to the same page as the "Services" menu). Token launch
// has no service page, so it carries its own link (the how-to guide), which
// is kept out of the Services menu.
const PICKS: { short: string; menu: string }[] = [
  { short: "Smart contracts", menu: "Smart Contract Development" },
  { short: "DApp", menu: "DApp Development" },
  { short: "Crypto wallet", menu: "Crypto Wallet Development" },
  { short: "Token launch", menu: "Token Development" },
  { short: "NFT platform", menu: "NFT Marketplace Development" },
  { short: "Exchange", menu: "Crypto Exchange Development" },
  { short: "Tokenization", menu: "Asset Tokenization" },
  { short: "Enterprise", menu: "Enterprise Blockchain Development" },
];

const menuLinks = new Map<string, MenuLink>(
  primaryNav
    .flatMap((s) => s.groups ?? [])
    .flatMap((g) => g.links)
    .map((l) => [l.label, l]),
);

const EXTRA_LINKS: Record<string, MenuLink> = {
  "Token Development": {
    label: "Token Development",
    href: "/howto/how-to-launch-a-token",
    desc: "Token contracts, tokenomics, vesting and launch.",
    icon: Coins,
  },
};

const OPTIONS = PICKS.map((p) => ({
  ...p,
  link: menuLinks.get(p.menu) ?? EXTRA_LINKS[p.menu],
})).filter((o): o is typeof o & { link: MenuLink } => !!o.link);

const TRUST = [
  "You own the code, keys and accounts",
  "Written scope and estimate after discovery",
  "One accountable project lead",
  "Support after launch",
];

function ProjectPicker() {
  const [active, setActive] = useState(0);
  const current = OPTIONS[active];
  if (!current) return null;

  return (
    <div className="relative">
      {/* Glow behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-16"
        style={{
          background:
            "radial-gradient(closest-side, rgba(245,158,11,0.1), rgba(245,158,11,0.06) 60%, transparent)",
        }}
      />
      <div className="relative rounded-3xl border border-white/[0.1] bg-white/[0.04] p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-7">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-light">
          Start a project
        </p>
        <h2
          id="hero-picker-title"
          className="mt-2 text-2xl font-bold tracking-tight text-white"
        >
          What are you building?
        </h2>

        <div
          role="radiogroup"
          aria-labelledby="hero-picker-title"
          className="mt-5 grid grid-cols-2 gap-2"
        >
          {OPTIONS.map((o, i) => {
            const Icon = o.link.icon;
            const selected = i === active;
            return (
              <button
                key={o.menu}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setActive(i)}
                className={`group flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm font-medium outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-amber-light/70 ${
                  selected
                    ? "border-amber-light/60 bg-amber-light/10 text-white shadow-[0_0_0_1px_rgba(251,191,36,0.15)]"
                    : "border-white/[0.1] bg-white/[0.02] text-slate-300 hover:border-white/[0.25] hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                {Icon && (
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors ${
                      selected
                        ? "bg-amber-light/20 text-amber-light"
                        : "bg-white/[0.06] text-slate-400 group-hover:text-slate-200"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                )}
                {o.short}
              </button>
            );
          })}
        </div>

        {/* Selected option: what it covers + next steps */}
        <div
          aria-live="polite"
          className="mt-5 rounded-2xl border border-white/[0.1] bg-[#0a1020]/70 p-4"
        >
          <p className="text-sm font-semibold text-white">
            {current.link.label}
          </p>
          <p className="mt-1 text-sm leading-6 text-slate-400">
            {current.link.desc}
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-amber-base px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(217,119,6,0.7)] outline-none transition-all hover:-translate-y-0.5 hover:bg-amber-dim focus-visible:ring-2 focus-visible:ring-amber-light"
            >
              Scope this project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={current.link.href}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/[0.15] px-4 py-2.5 text-sm font-semibold text-slate-200 outline-none transition-colors hover:border-white/[0.3] hover:text-white focus-visible:ring-2 focus-visible:ring-amber-light"
            >
              How we build it
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-[#0a1020] pb-14 pt-28 text-white">
      {/* Background: fine grid fading out, plus warm glows (same family as service heroes) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_80%_70%_at_50%_40%,black,transparent)]"
      />
      {/* Glows are radial gradients, not blur(120px) filters: the same soft
          falloff without a GPU filter pass, which cost ~0.5 s before first
          paint on throttled mobile (Dec 2026 remediation, C6). Boxes are
          centred where the blurred discs were. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-100 -top-100 h-260 w-260"
        style={{
          background:
            "radial-gradient(closest-side, rgba(245,158,11,0.18), rgba(245,158,11,0.1) 54%, rgba(245,158,11,0.025) 77%, transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-116 -left-100 h-240 w-240"
        style={{
          background:
            "radial-gradient(closest-side, rgba(99,102,241,0.09), rgba(99,102,241,0.05) 50%, rgba(99,102,241,0.012) 75%, transparent)",
        }}
      />

      <div className="site-container relative grid w-full items-center gap-12 px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-amber-light/30 bg-amber-light/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-light">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-light opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-light" />
            </span>
            Blockchain Development
          </p>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[clamp(2.75rem,6.4vh,4.25rem)]">
            Blockchain Development Company{" "}
            <span className="block bg-linear-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              Building Secure, Scalable Web3 Products
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            As a custom blockchain development company, we design, build and
            secure smart contracts, decentralized apps, wallets and enterprise
            blockchain systems for startups and established businesses, from the
            first architecture call to production launch and beyond.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-amber-base pl-6 pr-1.5 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(217,119,6,0.7)] outline-none transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-dim focus-visible:ring-2 focus-visible:ring-amber-light focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1020]"
            >
              Book a Free Strategy Call
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.15] transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
            <Link
              href="/services"
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/[0.15] px-6 text-sm font-semibold text-slate-200 outline-none transition-colors hover:border-white/[0.3] hover:text-white focus-visible:ring-2 focus-visible:ring-amber-light"
            >
              View Our Services
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ul className="mt-8 grid max-w-xl gap-x-6 gap-y-2.5 text-sm text-slate-300 sm:grid-cols-2">
            {TRUST.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-amber-light"
                  aria-hidden="true"
                />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <ProjectPicker />
      </div>
    </section>
  );
}
