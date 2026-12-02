"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";

/**
 * "Why ClickMasters": head-to-head VS layout (dark section).
 * Hovering a criterion in either panel highlights the same row in both.
 * The ClickMasters rows slide in one after another when the section is seen.
 *
 * Claims here must match what the service pages already state (audit-ready
 * delivery, fuzz/invariant testing, NDA before the first meeting, fixed price
 * after discovery). Don't add unverifiable superlatives (e.g. "24/7", "10+").
 *
 * Note: white-alpha colours use bracket values (bg-white/[0.06]) on purpose;
 * app/styles.css force-overrides the short forms (bg-white/5, border-white/10).
 */
const rows = [
  {
    criteria: "Security",
    us: "Threat modelling, fuzz and invariant tests, audit-ready delivery",
    them: "Basic testing only",
  },
  {
    criteria: "Gas optimization",
    us: "Gas profiling built into testing",
    them: "Often overlooked",
  },
  {
    criteria: "Multi-chain support",
    us: "EVM chains, Solana, Cosmos and permissioned networks",
    them: "One or two chains",
  },
  {
    criteria: "Post-launch support",
    us: "Monitoring, incident response and upgrades",
    them: "Limited support",
  },
  {
    criteria: "Tokenomics",
    us: "Supply, vesting and incentive design",
    them: "Outsourced or absent",
  },
  {
    criteria: "Contract standards",
    us: "ERC-20, 721, 1155, 4337 and 3643",
    them: "Basic ERC-20 only",
  },
  {
    criteria: "NDA",
    us: "Signed before the first meeting",
    them: "Rarely offered upfront",
  },
  {
    criteria: "Pricing",
    us: "Fixed price after discovery",
    them: "Hourly or undefined scope",
  },
];

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

export function Comparison() {
  const [hover, setHover] = useState<number | null>(null);
  const [ref, seen] = useInView<HTMLDivElement>();

  const rowProps = (i: number) => ({
    onMouseEnter: () => setHover(i),
    onMouseLeave: () => setHover(null),
  });

  return (
    <section
      id="comparison"
      aria-labelledby="comparison-title"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0a1020] py-24 text-white md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-130 w-130 translate-x-1/3 rounded-full bg-amber-500/[0.12] blur-[130px]"
      />

      <div className="site-container relative px-6">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
              <span className="h-px w-8 bg-amber-400" aria-hidden="true" />
              Why ClickMasters
            </p>
            <h2
              id="comparison-title"
              className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight md:text-5xl"
            >
              Built for the long game:{" "}
              <span className="bg-linear-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                ClickMasters vs. generic blockchain agencies
              </span>
            </h2>
          </div>
          <p className="text-[17px] leading-8 text-slate-400">
            Launching a smart contract is the easy part. What separates a
            specialist blockchain development company is everything around it:
            security depth, chain coverage, pricing you can plan around and
            support after go-live.
          </p>
        </div>

        {/* VS panels */}
        <div
          ref={ref}
          className="relative mt-16 grid items-center gap-6 lg:grid-cols-2 lg:gap-0"
        >
          {/* ClickMasters (first on mobile, right on desktop) */}
          <div className="relative z-10 lg:order-2 lg:-ml-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[2.25rem] bg-amber-500/[0.18] blur-2xl"
            />
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-b from-[#16203a] to-[#101830] p-6 text-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-amber-400/50 md:p-8 lg:py-10 lg:pl-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-amber-500/25 blur-[80px]"
              />
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
                    Specialist team
                  </p>
                  <h3 className="mt-1 text-2xl font-bold tracking-tight">
                    ClickMasters
                  </h3>
                </div>
                <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-900">
                  Recommended
                </span>
              </div>

              <ul className="relative mt-6">
                {rows.map((r, i) => (
                  <li
                    key={r.criteria}
                    {...rowProps(i)}
                    style={{ transitionDelay: seen ? `${i * 70}ms` : "0ms" }}
                    className={`flex min-h-19 items-center gap-4 rounded-xl px-3 transition-all duration-500 ${
                      seen
                        ? "translate-x-0 opacity-100"
                        : "translate-x-6 opacity-0"
                    } ${hover === i ? "bg-white/[0.07]" : ""} motion-reduce:translate-x-0 motion-reduce:opacity-100`}
                  >
                    <span
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full bg-amber-400 text-slate-900 transition-transform duration-300 ${
                        hover === i ? "scale-110" : ""
                      }`}
                    >
                      <Check
                        className="h-4 w-4"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        {r.criteria}
                      </span>
                      <span className="mt-0.5 block text-[15px] font-medium leading-6 text-white">
                        {r.us}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* VS badge */}
          <span
            aria-hidden="true"
            className="z-20 mx-auto grid h-14 w-14 place-items-center rounded-full bg-amber-400 font-extrabold tracking-tight text-slate-900 shadow-[0_0_40px_rgba(251,191,36,0.45)] ring-4 ring-[#0a1020] lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
          >
            VS
          </span>

          {/* Generic agencies */}
          <div className="relative lg:order-1 lg:mr-6">
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 md:p-8 lg:pr-12">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                  The usual approach
                </p>
                <h3 className="mt-1 text-2xl font-bold tracking-tight text-slate-400">
                  Generic agencies
                </h3>
              </div>

              <ul className="mt-6">
                {rows.map((r, i) => (
                  <li
                    key={r.criteria}
                    {...rowProps(i)}
                    className={`flex min-h-19 items-center gap-4 rounded-xl px-3 transition-colors duration-300 ${
                      hover === i ? "bg-white/[0.04]" : ""
                    }`}
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/[0.06] text-slate-500">
                      <X
                        className="h-4 w-4"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        {r.criteria}
                      </span>
                      <span className="mt-0.5 block text-[15px] leading-6 text-slate-400">
                        {r.them}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-3 text-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-amber-base px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-12px_rgba(217,119,6,0.8)] outline-none transition-all hover:-translate-y-0.5 hover:bg-amber-dim focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            See how we&apos;d approach your project
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <p className="text-sm text-slate-400">
            Free 30-minute strategy call. NDA before the first meeting.
          </p>
        </div>
      </div>
    </section>
  );
}
