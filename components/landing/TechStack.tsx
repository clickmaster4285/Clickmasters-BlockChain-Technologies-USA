"use client";

import Link from "next/link";
import {
  ArrowRight,
  Cloud,
  Code2,
  Link2,
  Server,
  ShieldCheck,
} from "lucide-react";

/**
 * Technologies we work with (white section): four stack layers as
 * hairline-divided columns, each technology with its logo where one exists.
 * Logos are self-hosted in /public/media/logos (Simple Icons).
 */
type Logo = { slug: string; name: string; invert?: boolean };
type TechItem = { name: string; logos: Logo[] };
type Category = {
  label: string;
  icon: typeof Code2;
  blurb: string;
  items: TechItem[];
};

const categories: Category[] = [
  {
    label: "Blockchain networks",
    icon: Link2,
    blurb: "Public chains, Layer 2s and permissioned ledgers.",
    items: [
      {
        name: "Ethereum and EVM-compatible chains",
        logos: [{ slug: "ethereum", name: "Ethereum" }],
      },
      { name: "Polygon", logos: [{ slug: "polygon", name: "Polygon" }] },
      { name: "Solana", logos: [{ slug: "solana", name: "Solana" }] },
      {
        name: "Avalanche, Arbitrum, Optimism, Base",
        logos: [{ slug: "optimism", name: "Optimism" }],
      },
      { name: "Enterprise/permissioned ledger frameworks", logos: [] },
    ],
  },
  {
    label: "Smart contract development",
    icon: Code2,
    blurb: "Languages, frameworks and audited libraries.",
    items: [
      { name: "Solidity", logos: [{ slug: "solidity", name: "Solidity" }] },
      { name: "Vyper", logos: [] },
      { name: "Hardhat and Foundry", logos: [] },
      {
        name: "OpenZeppelin standards",
        logos: [{ slug: "openzeppelin", name: "OpenZeppelin" }],
      },
    ],
  },
  {
    label: "Application & integration",
    icon: Server,
    blurb: "Frontends, Web3 libraries, APIs and storage.",
    items: [
      {
        name: "React and Next.js",
        logos: [
          { slug: "react", name: "React" },
          { slug: "nextdotjs", name: "Next.js", invert: true },
        ],
      },
      {
        name: "Ethers.js and Web3 libraries",
        logos: [
          { slug: "ethers", name: "Ethers.js" },
          { slug: "web3dotjs", name: "Web3.js" },
        ],
      },
      {
        name: "Node.js and REST/GraphQL APIs",
        logos: [
          { slug: "nodedotjs", name: "Node.js" },
          { slug: "graphql", name: "GraphQL" },
        ],
      },
      {
        name: "IPFS and decentralized storage",
        logos: [{ slug: "ipfs", name: "IPFS" }],
      },
    ],
  },
  {
    label: "Infrastructure",
    icon: Cloud,
    blurb: "Cloud, delivery pipelines and data stores.",
    items: [
      { name: "AWS", logos: [] },
      {
        name: "Docker and CI/CD pipelines",
        logos: [
          { slug: "docker", name: "Docker" },
          { slug: "githubactions", name: "GitHub Actions" },
        ],
      },
      {
        name: "PostgreSQL and Redis",
        logos: [
          { slug: "postgresql", name: "PostgreSQL" },
          { slug: "redis", name: "Redis" },
        ],
      },
    ],
  },
];

export function TechStack() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-title"
      className="relative border-t border-slate-200 bg-white py-24 md:py-32"
    >
      <div className="site-container relative px-6">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              <span className="h-px w-8 bg-amber-500" aria-hidden="true" />
              Technologies we work with
            </p>
            <h2
              id="tech-stack-title"
              className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 md:text-5xl"
            >
              Blockchain technology paired with a solid{" "}
              <span className="text-amber-600">application layer</span>
            </h2>
          </div>
          <div>
            <p className="text-[17px] leading-8 text-slate-600">
              Blockchain technology in web development only works well when
              it&apos;s paired with a solid application layer. Our stack spans
              both sides of that equation:
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-sm font-semibold text-amber-800">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              All blockchain code undergoes security review before launch.
            </p>
          </div>
        </div>

        {/* Stack layers */}
        <div className="mt-16 grid border-y border-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, ci) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.label}
                className={`group relative px-1 py-9 sm:px-7 ${
                  ci > 0 ? "border-t border-slate-200 sm:border-t-0" : ""
                } ${ci % 2 === 1 ? "sm:border-l sm:border-slate-200" : ""} ${
                  ci === 2 ? "sm:border-t lg:border-t-0 lg:border-l" : ""
                } ${ci === 3 ? "sm:border-t lg:border-t-0" : ""} ${
                  ci === 0 ? "sm:pl-0" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-0.5 w-0 bg-amber-500 transition-all duration-500 group-hover:w-full"
                />
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-slate-900 text-amber-400 transition-transform duration-300 group-hover:scale-105">
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                  <span
                    className="font-mono text-xs font-bold text-slate-300"
                    aria-hidden="true"
                  >
                    {String(ci + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold tracking-tight text-slate-900">
                  {cat.label}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-500">
                  {cat.blurb}
                </p>

                <ul className="mt-6 space-y-1">
                  {cat.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center gap-3 rounded-lg py-2 pr-2 text-[15px] font-medium text-slate-700 transition-colors hover:text-slate-950"
                    >
                      <span className="flex h-8 min-w-8 shrink-0 items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                        {item.logos.length > 0 ? (
                          item.logos.map((logo) => (
                            <img
                              key={logo.slug}
                              src={`/media/logos/${logo.slug}.svg`}
                              alt={`${logo.name} logo`}
                              width={16}
                              height={16}
                              loading="lazy"
                              className={`h-4 w-4 ${logo.invert ? "invert" : ""}`}
                            />
                          ))
                        ) : (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-amber-500"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl bg-slate-900 px-7 py-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-bold tracking-tight text-white">
              Not sure which stack fits your product?
            </p>
            <p className="mt-1 text-[15px] text-slate-300">
              Get a chain and architecture recommendation before you commit.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/technologies"
              className="text-sm font-semibold text-slate-200 outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              Explore technologies
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-amber-base px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(217,119,6,0.8)] outline-none transition-all hover:-translate-y-0.5 hover:bg-amber-dim focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              Get a stack recommendation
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
