"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Coins,
  HeartPulse,
  Image as ImageIcon,
  ShoppingBag,
  Truck,
  type LucideIcon,
} from "lucide-react";

/**
 * Industries we serve (dark section, hairline-divided grid, no cards).
 * Each industry is an H3 linking to its industry page.
 *
 * Note: white-alpha colours use bracket values (bg-white/[0.08]) on purpose;
 * app/styles.css force-overrides the short forms (bg-white/5, border-white/10).
 */
const audiences: {
  icon: LucideIcon;
  title: string;
  desc: string;
  href: string;
}[] = [
  {
    icon: Coins,
    title: "Finance & DeFi",
    desc: "Lending platforms, decentralized exchanges, and asset management tools built with security and transaction integrity as top priorities.",
    href: "/industries/blockchain-development-finance",
  },
  {
    icon: Building2,
    title: "Real Estate",
    desc: "Tokenization of property assets and fractional ownership platforms that make investment access simpler and more transparent.",
    href: "/industries/blockchain-development-real-estate",
  },
  {
    icon: Truck,
    title: "Supply Chain & Logistics",
    desc: "Traceability and verification systems that give every party in a supply chain a shared, tamper-resistant source of truth.",
    href: "/industries/blockchain-development-supply-chain",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    desc: "Secure, permissioned data-sharing systems that keep sensitive patient information under the right access controls.",
    href: "/industries/blockchain-development-healthcare",
  },
  {
    icon: ImageIcon,
    title: "Gaming & NFTs",
    desc: "In-game assets, marketplaces, and reward systems built on token standards that support real ownership and trading.",
    href: "/industries/blockchain-development-gaming",
  },
  {
    icon: ShoppingBag,
    title: "Retail & E-commerce",
    desc: "Loyalty programs, provenance verification, and payment infrastructure that bring blockchain technology into everyday transactions.",
    href: "/industries/blockchain-development-retail",
  },
];

export function Audience() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="relative bg-[#0a1020] py-24 text-white md:py-32"
    >
      <div className="site-container relative px-6">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
              <span className="h-px w-8 bg-amber-400" aria-hidden="true" />
              Industries we serve
            </p>
            <h2
              id="industries-title"
              className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight md:text-5xl"
            >
              Blockchain implementation services shaped around{" "}
              <span className="bg-linear-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                real industry use cases
              </span>
            </h2>
          </div>
          <div>
            <p className="text-[17px] leading-8 text-slate-400">
              Our blockchain implementation services are shaped around how
              different industries actually use this technology:
            </p>
            <Link
              href="/industries"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-400 outline-none hover:text-amber-300 focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              See all industries
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Industries: hairline grid */}
        <ul className="mt-14 grid gap-px border-y border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
          {audiences.map((a, i) => {
            const Icon = a.icon;
            return (
              <li
                key={a.title}
                className="group relative bg-[#0a1020] transition-colors duration-300 hover:bg-[#0f172a]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-0.5 w-0 bg-amber-400 transition-all duration-500 group-hover:w-full"
                />
                <Link
                  href={a.href}
                  className="flex h-full flex-col p-7 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-300 md:p-9"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/[0.06] text-amber-400 ring-1 ring-white/[0.1] transition-transform duration-300 group-hover:scale-105">
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </span>
                    <span
                      className="font-mono text-xs font-bold text-slate-600"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-7 text-xl font-bold tracking-tight text-white">
                    {a.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-7 text-slate-400">
                    {a.desc}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-slate-200 transition-colors group-hover:text-amber-300">
                    Explore industry
                    <ArrowUpRight
                      className="h-4 w-4 text-amber-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA row, separated by a hairline */}
        <div className="flex flex-col items-start justify-between gap-5 border-b border-white/[0.08] py-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-bold tracking-tight text-white">
              Don&apos;t see your industry?
            </p>
            <p className="mt-1 text-[15px] text-slate-400">
              Tell us your use case and we&apos;ll show you how blockchain fits,
              or whether it doesn&apos;t.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-amber-base px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(217,119,6,0.8)] outline-none transition-all hover:-translate-y-0.5 hover:bg-amber-dim focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            Discuss your use case
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
