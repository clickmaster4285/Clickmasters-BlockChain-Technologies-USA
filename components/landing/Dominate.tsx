"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  FileCode2,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";

import { StaggerContainer, StaggerItem } from "./Reveal";

/**
 * "Why choose" capabilities + trusted standards (light theme).
 * Kept distinct from WhyChooseAgency (reasons to hire us) and TechStack
 * (the tool list): this section covers WHAT we deliver end to end and the
 * open standards we build to. Each capability links to its service page.
 */

const CAPABILITIES = [
  {
    icon: Compass,
    title: "Product planning and architecture",
    text: "We decide what belongs on-chain, choose the network and model the running costs before development starts, so scope and budget hold.",
    points: [
      "Chain and architecture selection",
      "On-chain vs off-chain design",
      "Technical roadmap and estimate",
    ],
    link: {
      label: "Blockchain consulting",
      href: "/service/blockchain-consulting",
    },
  },
  {
    icon: FileCode2,
    title: "Smart contract engineering",
    text: "Contracts written to established standards in Solidity, Vyper, Rust or Go, with an explicit permission and upgrade model from day one.",
    points: [
      "Fuzz and invariant testing",
      "Upgradeable or immutable by design",
      "Gas-aware, documented code",
    ],
    link: {
      label: "Smart contract development",
      href: "/service/smart-contract-development",
    },
  },
  {
    icon: ShieldCheck,
    title: "Security and audit readiness",
    text: "Threat modelling and internal review are part of every build, and we deliver code an independent auditor can review efficiently.",
    points: [
      "Threat modelling per contract",
      "Internal code review",
      "Audit preparation and fixes",
    ],
    link: {
      label: "Our audit process",
      href: "/process/smart-contract-audit-process",
    },
  },
  {
    icon: LayoutDashboard,
    title: "Web3 applications and infrastructure",
    text: "The frontends, wallet onboarding, indexing and infrastructure that make contracts usable, monitored and supported after launch.",
    points: [
      "Wallet integration and onboarding",
      "Indexing, APIs and dashboards",
      "Monitoring and post-launch support",
    ],
    link: {
      label: "Web3 development",
      href: "/service/web3-development-company",
    },
  },
];

const STANDARDS = [
  { name: "ERC-20", use: "Fungible tokens" },
  { name: "ERC-721", use: "NFTs" },
  { name: "ERC-1155", use: "Multi-token" },
  { name: "ERC-2981", use: "NFT royalties" },
  { name: "ERC-4337", use: "Smart accounts" },
  { name: "ERC-3643", use: "Permissioned securities" },
  { name: "OpenZeppelin", use: "Audited contract libraries" },
  { name: "IBC", use: "Cosmos interoperability" },
];

export function Dominate() {
  return (
    <section
      id="dominate"
      aria-labelledby="dominate-title"
      className="relative overflow-hidden bg-white py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-slate-200 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-120 w-120 rounded-full bg-amber-100/60 blur-[120px]"
      />

      <div className="site-container relative px-6">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              <span className="h-px w-8 bg-amber-500" aria-hidden="true" />
              Why choose ClickMasters
            </p>
            <h2
              id="dominate-title"
              className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 md:text-5xl"
            >
              End-to-End Blockchain Development,{" "}
              <span className="text-amber-600">From Architecture to Audit</span>
            </h2>
          </div>
          <div>
            <p className="text-[17px] leading-8 text-slate-600">
              Blockchain projects rarely stall on the idea. They stall between
              prototype and production: unclear on-chain scope, untested
              contracts, or an app people can&apos;t use. As a full-cycle
              blockchain development company, we cover every layer in one team,
              from architecture and smart contract development to security
              review and the Web3 application on top, so nothing falls between
              vendors.
            </p>
          </div>
        </div>

        {/* Capabilities: columns split by hairlines, not cards */}
        <StaggerContainer className="mt-16 grid border-y border-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((c, i) => {
            const Icon = c.icon;
            return (
              <StaggerItem
                key={c.title}
                className={`group relative flex h-full flex-col px-1 py-9 sm:px-7 ${
                  i > 0 ? "border-t border-slate-200 sm:border-t-0" : ""
                } ${i % 2 === 1 ? "sm:border-l sm:border-slate-200" : ""} ${
                  i === 2 ? "sm:border-t lg:border-t-0 lg:border-l" : ""
                } ${i === 3 ? "sm:border-t lg:border-t-0" : ""} ${
                  i === 0 ? "sm:pl-0" : ""
                }`}
              >
                {/* Amber line that draws across on hover */}
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-0.5 w-0 bg-amber-500 transition-all duration-500 group-hover:w-full"
                />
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
                <h3 className="mt-6 text-lg font-bold leading-snug tracking-tight text-slate-900">
                  {c.title}
                </h3>
                <p className="mt-3 text-[15px] leading-7 text-slate-600">
                  {c.text}
                </p>
                <ul className="mt-5 space-y-2">
                  {c.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                        aria-hidden="true"
                      />
                      {pt}
                    </li>
                  ))}
                </ul>
                <Link
                  href={c.link.href}
                  className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold text-slate-900 outline-none transition-colors hover:text-amber-700 focus-visible:ring-2 focus-visible:ring-amber-500"
                >
                  {c.link.label}
                  <ArrowUpRight
                    className="h-4 w-4 text-amber-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Trusted standards */}
        <div className="mt-16 grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <h3 className="text-2xl font-bold tracking-tight text-slate-900">
              Trusted standards and frameworks
            </h3>
            <p className="mt-3 text-[15px] leading-7 text-slate-600">
              We build on open, widely audited standards instead of custom token
              logic. That keeps your contracts compatible with wallets,
              exchanges and marketplaces, and easier for auditors to verify.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STANDARDS.map((s) => (
              <li
                key={s.name}
                className="rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3.5 transition-colors duration-300 hover:border-amber-300 hover:bg-amber-50/60"
              >
                <p className="font-mono text-sm font-bold text-slate-900">
                  {s.name}
                </p>
                <p className="mt-0.5 text-xs leading-5 text-slate-500">
                  {s.use}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="relative mt-16 overflow-hidden rounded-3xl bg-slate-900 px-8 py-10 md:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-amber-500/30 blur-[90px]"
          />
          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h3 className="text-2xl font-bold tracking-tight text-white">
                Ready to scope your blockchain project?
              </h3>
              <p className="mt-2 text-[15px] leading-7 text-slate-300">
                Free 30-min strategy call. NDA signed before the first meeting.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-amber-base px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(217,119,6,0.8)] outline-none transition-all hover:-translate-y-0.5 hover:bg-amber-dim focus-visible:ring-2 focus-visible:ring-amber-300 md:w-auto"
            >
              Book your 30-minute call
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
