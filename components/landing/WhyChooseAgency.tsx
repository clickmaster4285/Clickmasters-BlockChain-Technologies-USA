import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  FileCheck2,
  ShieldCheck,
  UsersRound,
  Workflow,
} from "lucide-react";

/**
 * "Why choose us" (white section): sticky intro on the left, numbered reasons
 * separated by hairlines on the right. H2 carries the keyword; reasons are H3s.
 */
const reasons = [
  {
    icon: Workflow,
    title: "Engineering-first culture",
    text: "Our team is made up of blockchain engineers and architects, not generalist developers picking up Solidity for a single project.",
  },
  {
    icon: ShieldCheck,
    title: "Security is a process, not an add-on",
    text: "Independent-style code review and testing are part of every build, not an optional upsell at the end.",
  },
  {
    icon: FileCheck2,
    title: "Clear scope and written estimate",
    text: "After discovery, you get a defined scope and a written estimate, with no open-ended hourly billing on core deliverables.",
  },
  {
    icon: UsersRound,
    title: "One accountable team",
    text: "You work with the same project lead from discovery through launch and post-launch support.",
  },
  {
    icon: BadgeCheck,
    title: "Built for U.S. business needs",
    text: "As a blockchain development company focused on the US market, we're familiar with the operational and reporting expectations U.S. clients work under.",
  },
];

export function WhyChooseAgency() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-title"
      className="relative bg-white py-24 md:py-32"
    >
      <div className="site-container relative px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          {/* Left: sticky intro */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              <span className="h-px w-8 bg-amber-500" aria-hidden="true" />
              Why choose Clickmasters
            </p>
            <h2
              id="why-choose-us-title"
              className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 md:text-5xl"
            >
              Why Choose Clickmasters as Your{" "}
              <span className="text-amber-600">
                Blockchain Development Agency
              </span>
            </h2>
            <p className="mt-6 text-[17px] leading-8 text-slate-600">
              There&apos;s no shortage of agencies claiming blockchain
              expertise. Here&apos;s what actually sets Clickmasters apart as a
              blockchain development agency:
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white outline-none transition-all hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              Talk to our team
              <ArrowRight
                className="h-4 w-4 text-amber-400 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Right: reasons as hairline-separated rows */}
          <ol className="border-t border-slate-200">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <li
                  key={reason.title}
                  className="group relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 border-b border-slate-200 py-8 md:grid-cols-[3rem_auto_minmax(0,1fr)] md:gap-x-7"
                >
                  {/* Amber line that draws along the divider on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-px left-0 h-0.5 w-0 bg-amber-500 transition-all duration-500 group-hover:w-full"
                  />
                  <span
                    aria-hidden="true"
                    className="hidden pt-3.5 font-mono text-sm font-bold text-slate-300 transition-colors group-hover:text-amber-600 md:block"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-slate-900 text-amber-400 transition-transform duration-300 group-hover:scale-105">
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-slate-900">
                      {reason.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-7 text-slate-600">
                      {reason.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
