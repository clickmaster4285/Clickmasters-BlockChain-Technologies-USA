"use client";

import Link from "next/link";

/**
 * Networks strip under the hero: one calm row of chain/protocol logos with
 * names. Logos in full brand colour. These are the networks we
 * build on, not clients, and the label says so.
 *
 * Logos are self-hosted in /public/media/logos (sourced from Simple Icons).
 */
const LOGOS = [
  { name: "Ethereum", slug: "ethereum" },
  { name: "Solana", slug: "solana" },
  { name: "Polygon", slug: "polygon" },
  { name: "Chainlink", slug: "chainlink" },
  { name: "Polkadot", slug: "polkadot" },
  { name: "Cardano", slug: "cardano" },
  { name: "Optimism", slug: "optimism" },
  { name: "OpenSea", slug: "opensea" },
  { name: "BNB Chain", slug: "binance" },
  { name: "NEAR", slug: "near" },
  { name: "Sui", slug: "sui" },
  { name: "IPFS", slug: "ipfs" },
];

export function TrustedMarquee() {
  // Rendered twice so the -50% marquee loop is seamless; the copy is hidden
  // from assistive tech.
  const row = (copy: boolean) =>
    LOGOS.map((logo) => (
      <li
        key={`${logo.slug}-${copy ? "b" : "a"}`}
        aria-hidden={copy || undefined}
        className="group/logo flex shrink-0 items-center gap-2.5 px-7"
      >
        <img
          src={`/media/logos/${logo.slug}.svg`}
          alt={`${logo.name} logo`}
          width={26}
          height={26}
          loading="lazy"
          className="h-6.5 w-6.5 transition-transform duration-300 group-hover/logo:scale-110"
        />
        <span className="text-[15px] font-semibold tracking-tight text-slate-700 transition-colors duration-300 group-hover/logo:text-slate-950">
          {logo.name}
        </span>
      </li>
    ));

  return (
    <section
      id="networks"
      aria-labelledby="networks-title"
      className="relative border-b border-slate-200 bg-white"
    >
      <div className="site-container flex flex-col items-stretch gap-5 px-6 py-9 md:flex-row md:items-center md:gap-10">
        <p
          id="networks-title"
          className="shrink-0 text-center text-xs font-bold uppercase leading-5 tracking-[0.16em] text-slate-500 md:w-44 md:border-r md:border-slate-200 md:pr-8 md:text-left"
        >
          Networks &amp; protocols
          <span className="block font-medium normal-case tracking-normal text-slate-400">
            we build on
          </span>
        </p>

        <div className="relative min-w-0 flex-1 overflow-hidden mask-[linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <ul
            className="flex w-max animate-marquee-left items-center py-1 hover:paused motion-reduce:animate-none"
            style={{ animationDuration: "40s" }}
          >
            {row(false)}
            {row(true)}
          </ul>
        </div>

        <Link
          href="/technologies"
          className="group inline-flex shrink-0 items-center justify-center gap-1.5 text-sm font-semibold text-slate-900 outline-none transition-colors hover:text-amber-700 focus-visible:ring-2 focus-visible:ring-amber-500 md:border-l md:border-slate-200 md:pl-8"
        >
          All technologies
          <span
            aria-hidden="true"
            className="text-amber-600 transition-transform group-hover:translate-x-0.5"
          >
            →
          </span>
        </Link>
      </div>
    </section>
  );
}
