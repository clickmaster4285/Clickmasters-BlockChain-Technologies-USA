"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Cog, Map, Rocket, Wand2 } from "lucide-react";

/**
 * Our process (white section). Desktop: a horizontal four-step stepper whose
 * connecting line fills as the section scrolls into view; each step lights up
 * when the fill reaches it. Mobile: the same steps stacked on a vertical line.
 *
 * Note: white-alpha colours use bracket values (bg-white/[0.06]) on purpose;
 * app/styles.css force-overrides the short forms (bg-white/5, border-white/10).
 */
const steps = [
  {
    icon: Rocket,
    title: "Discovery & Consulting",
    desc: "We start with your business goals, not the tech stack. Through our blockchain consulting services, we map requirements, choose the right chain, and define a scope and cost estimate before any development begins.",
    phase: "Discovery",
  },
  {
    icon: Map,
    title: "Architecture & Design",
    desc: "We document the technical architecture, data flow, and smart contract structure, and build wireframes or prototypes so you can see the product before it's fully built.",
    phase: "Architecture",
  },
  {
    icon: Wand2,
    title: "Development & Testing",
    desc: "Our engineers build the application and smart contracts in parallel, with regular check-ins and staged testing rather than one long build with no visibility.",
    phase: "Build & test",
  },
  {
    icon: Cog,
    title: "Launch & Support",
    desc: "Before launch, contracts and code go through a security review. After launch, we monitor performance and remain available for updates, scaling, or new features.",
    phase: "Launch & support",
  },
];

export function Process() {
  const timelineRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      setProgress(1);
      return;
    }
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the timeline top reaches 85% of the viewport, 1 at 35%.
      const p = (vh * 0.85 - rect.top) / (vh * 0.5);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const reached = (i: number) => progress >= i / (steps.length - 1) - 0.02;

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="relative overflow-hidden border-t border-slate-200 bg-white py-24 md:py-32"
    >
      <div className="site-container relative px-6">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              <span className="h-px w-8 bg-amber-500" aria-hidden="true" />
              Our process
            </p>
            <h2
              id="process-title"
              className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-slate-900 md:text-5xl lg:text-6xl"
            >
              Our Blockchain Development{" "}
              <span className="text-amber-600">Process</span>
            </h2>
          </div>
          <div>
            <p className="text-[17px] leading-8 text-slate-600">
              A clear process is part of what makes a blockchain development
              company easy to work with. Here&apos;s how a project with
              Clickmasters moves from idea to production:
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-amber-base px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(217,119,6,0.8)] outline-none transition-all hover:-translate-y-0.5 hover:bg-amber-dim focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                Start with a discovery call
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/process"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-900 outline-none hover:text-amber-700 focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                See our full development process
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Stepper */}
        <ol
          ref={timelineRef}
          className="relative mt-16 grid gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-8"
        >
          {/* Track + fill: horizontal on desktop (through the step markers)… */}
          <span
            aria-hidden="true"
            className="absolute left-6 right-6 top-6 hidden h-0.5 rounded-full bg-slate-200 lg:block"
          >
            <span
              className="block h-full origin-left rounded-full bg-linear-to-r from-amber-500 via-amber-400 to-amber-500 transition-transform duration-150 ease-linear"
              style={{ transform: `scaleX(${progress})` }}
            />
          </span>
          {/* …vertical on mobile */}
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 w-0.5 rounded-full bg-slate-200 lg:hidden"
          >
            <span
              className="block h-full w-full origin-top rounded-full bg-linear-to-b from-amber-500 to-amber-400 transition-transform duration-150 ease-linear"
              style={{ transform: `scaleY(${progress})` }}
            />
          </span>

          {steps.map((s, i) => {
            const Icon = s.icon;
            const on = reached(i);
            return (
              <li
                key={s.title}
                className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-5 lg:block"
              >
                {/* Marker */}
                <span
                  className={`relative z-10 grid h-12 w-12 place-items-center rounded-full font-mono text-sm font-bold transition-all duration-500 ${
                    on
                      ? "bg-slate-900 text-amber-400 shadow-[0_0_0_6px_rgba(245,158,11,0.18),0_12px_30px_-8px_rgba(217,119,6,0.45)]"
                      : "border-2 border-slate-200 bg-white text-slate-400"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div
                  className={`transition-all duration-700 lg:mt-8 ${
                    on ? "opacity-100" : "opacity-60 lg:translate-y-2"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-900 text-amber-400">
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200/70">
                      {s.phase}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-7 text-slate-600">
                    {s.desc}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
