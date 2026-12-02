import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Building2,
  Gamepad2,
  Info,
  Landmark,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";

// Illustrative project scenarios — NOT customer testimonials. They describe the
// kinds of engagements we take on and must not be presented as client reviews
// (no names, ratings, quote marks or Review schema). Replace with genuine,
// consented client testimonials only when the client has approved the wording
// and attribution.
const scenarios: {
  title: string;
  sector: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "DeFi lending protocol",
    sector: "DeFi startup",
    description:
      "Scoping lending and liquidation contracts, reviewing them internally before any mainnet deployment, and reporting progress to the founders every week.",
    icon: Landmark,
  },
  {
    title: "Real estate tokenization",
    sector: "Fractional ownership platform",
    description:
      "Mapping investor-eligibility and transfer-restriction requirements into the contract design early, and preparing the codebase for an independent security audit.",
    icon: Building2,
  },
  {
    title: "Supply chain traceability",
    sector: "Supply chain technology",
    description:
      "Documenting the architecture up front, running weekly demos and explaining each technical trade-off so the client team understands what is built and why.",
    icon: Boxes,
  },
  {
    title: "NFT gaming marketplace",
    sector: "Gaming studio",
    description:
      "Building gasless minting and ERC-2981 royalty support designed for marketplace scale, with the same support team continuing after launch.",
    icon: Gamepad2,
  },
  {
    title: "On-chain logistics ledger",
    sector: "Logistics operator",
    description:
      "Connecting an existing shipment-tracking system to an on-chain ledger through an integration layer, without replacing the software the team already runs.",
    icon: Truck,
  },
  {
    title: "Web3 wallet",
    sector: "Wallet startup",
    description:
      "Putting every contract through security review before mainnet and setting out the trade-offs plainly, so product decisions are made with the risks in view.",
    icon: ShieldCheck,
  },
];

export function Testimonials() {
  return (
    <section
      id="example-engagements"
      aria-labelledby="example-engagements-title"
      className="relative border-y border-slate-200 bg-slate-50 py-24 md:py-32"
    >
      <div className="site-container relative px-6">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              <span className="h-px w-8 bg-amber-500" aria-hidden="true" />
              Illustrative scenarios
            </p>
            <h2
              id="example-engagements-title"
              className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 md:text-5xl"
            >
              Example <span className="text-amber-600">Engagements</span>
            </h2>
          </div>
          <div>
            <p className="text-[17px] leading-8 text-slate-600">
              The kinds of blockchain projects we take on, and how we run them
              from scoping through launch and support.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-600">
              <Info
                className="h-4 w-4 shrink-0 text-slate-400"
                aria-hidden="true"
              />
              Illustrative examples, not customer reviews or testimonials.
            </p>
          </div>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((s, i) => {
            const Icon = s.icon;
            return (
              <li
                key={s.title}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-[0_22px_45px_-22px_rgba(217,119,6,0.35)] md:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-0.5 w-0 bg-amber-500 transition-all duration-500 group-hover:w-full"
                />
                <div className="flex items-start justify-between gap-4">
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
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-6 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-700">
                  {s.sector}
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-[15px] leading-7 text-slate-600">
                  {s.description}
                </p>
                <p className="mt-6 border-t border-slate-100 pt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Example scenario
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex justify-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white outline-none transition-all hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            Discuss a similar project
            <ArrowRight
              className="h-4 w-4 text-amber-400 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
