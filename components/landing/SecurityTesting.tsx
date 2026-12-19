"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * "How we test and secure code before launch" (slate section). The five
 * layers match the original diagram and the Security, Testing and QA section
 * of /services/blockchain-development-services, so both pages describe the
 * same method. Audit wording follows the agreed positioning: independent
 * audits are recommended for value-bearing contracts, not auto-included.
 */
const layers = [
  {
    title: "Security by design",
    text: "A threat model for every contract system, the smallest possible on-chain surface, and narrow, documented admin roles.",
  },
  {
    title: "Secure coding",
    text: "Reviewed OpenZeppelin components, peer review by an engineer who didn't write the code, and static analysis in the CI pipeline.",
  },
  {
    title: "Testing",
    text: "Unit and integration tests, forked-mainnet tests against real protocols, and Foundry fuzz and invariant tests that check core rules always hold.",
  },
  {
    title: "Independent review",
    text: "For contracts that will hold value we recommend an external audit firm, because a team shouldn't audit its own code. We prepare the audit package and re-verify every fix.",
  },
  {
    title: "Operational security",
    text: "Multisig admin keys, timelocks on sensitive changes, on-chain monitoring and an incident runbook agreed before launch.",
  },
];

/**
 * Client component so its text ships in the JS bundle, not a second time in
 * the page's RSC payload (homepage HTML stays under 400KB). The server-only
 * Figure is passed in from app/page.tsx.
 */
export function SecurityTesting({ figure }: { figure: ReactNode }) {
  return (
    <section
      id="security-testing"
      aria-labelledby="security-testing-title"
      className="relative bg-slate-50 py-24 md:py-32"
    >
      <div className="site-container relative px-6">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
            <span className="h-px w-8 bg-amber-500" aria-hidden="true" />
            Security and quality
          </p>
          <h2
            id="security-testing-title"
            className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 md:text-5xl"
          >
            How We Test and Secure Blockchain Code Before Launch
          </h2>
          <p className="mt-6 text-[17px] leading-8 text-slate-600">
            Deployed smart contract code is public, often holds value and
            usually can&apos;t be patched quickly. No honest team can promise a
            contract is unhackable, so we work in layers: each one limits what a
            single mistake can cost.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start">
          {figure}
          <ol className="border-t border-slate-200">
            {layers.map((layer, index) => (
              <li
                key={layer.title}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-b border-slate-200 py-5"
              >
                <span
                  aria-hidden="true"
                  className="pt-0.5 font-mono text-sm font-bold text-amber-600"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-slate-900">
                    {layer.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-7 text-slate-600">
                    {layer.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
          <li>
            <Link
              href="/process/smart-contract-audit-process"
              className="group inline-flex items-center gap-2 text-slate-900 hover:text-amber-700"
            >
              Our smart contract audit process
              <ArrowRight
                className="h-4 w-4 text-amber-600"
                aria-hidden="true"
              />
            </Link>
          </li>
          <li>
            <Link
              href="/tools/smart-contract-security-checklist"
              className="group inline-flex items-center gap-2 text-slate-900 hover:text-amber-700"
            >
              Our 60-check smart contract security checklist
              <ArrowRight
                className="h-4 w-4 text-amber-600"
                aria-hidden="true"
              />
            </Link>
          </li>
          <li>
            <Link
              href="/services/blockchain-qa-testing-strategy"
              className="group inline-flex items-center gap-2 text-slate-900 hover:text-amber-700"
            >
              Blockchain QA and testing services
              <ArrowRight
                className="h-4 w-4 text-amber-600"
                aria-hidden="true"
              />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
