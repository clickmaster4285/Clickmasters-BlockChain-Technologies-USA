"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * "Public, Layer 2 or permissioned?" (white section). Answers the network
 * question buyers and search engines ask most, with the original diagram
 * already used on /services/blockchain-development-services (same alt text).
 * Client component so its text is not repeated in the page's RSC payload;
 * the server-only Figure (it checks for AVIF/WebP copies on disk) is passed
 * in from app/page.tsx.
 */
const columns = [
  "Public Layer 1",
  "Layer 2 rollup",
  "Permissioned network",
] as const;

const rows: { label: string; cells: [string, string, string] }[] = [
  {
    label: "Examples",
    cells: [
      "Ethereum, Solana",
      "Arbitrum, Base, Optimism",
      "Hyperledger Fabric, Hyperledger Besu with QBFT",
    ],
  },
  {
    label: "Who can join and read",
    cells: ["Anyone", "Anyone", "Only approved member organizations"],
  },
  {
    label: "Where security comes from",
    cells: [
      "The chain's own validator set",
      "Ethereum, where the rollup posts its data and proofs. Sequencer and withdrawal trust assumptions differ by rollup",
      "The member organizations that run the nodes, and the governance they agree",
    ],
  },
  {
    label: "Running cost",
    cells: [
      "Transaction fees paid in the native token, rising with demand",
      "Usually far lower fees than Ethereum mainnet",
      "No public fee market; you pay for the nodes, operations and governance",
    ],
  },
  {
    label: "Data visibility",
    cells: [
      "Every transaction is public",
      "Every transaction is public",
      "Visible to members only; Fabric private data collections narrow it further",
    ],
  },
  {
    label: "Typical fit",
    cells: [
      "Tokens, DeFi and assets that need public liquidity",
      "Consumer apps and payments with frequent, low-value transactions",
      "Records shared by known companies: supply chain, interbank and trade workflows",
    ],
  },
];

export function NetworkChoice({ figure }: { figure: ReactNode }) {
  return (
    <section
      id="network-choice"
      aria-labelledby="network-choice-title"
      className="relative bg-white py-24 md:py-32"
    >
      <div className="site-container relative px-6">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
            <span className="h-px w-8 bg-amber-500" aria-hidden="true" />
            Choosing a network
          </p>
          <h2
            id="network-choice-title"
            className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 md:text-5xl"
          >
            Public Blockchain, Layer 2 or Permissioned Network?
          </h2>
          <p className="mt-6 text-[17px] leading-8 text-slate-600">
            The network decides who can see your data, what each transaction
            costs and who you rely on for security. A public blockchain is open
            to anyone. A permissioned network admits only approved
            organizations. We recommend one during discovery, based on the value
            at risk, who your users are, privacy needs, expected volume and the
            cost of moving later.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start">
          {figure}

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[560px] text-left text-sm">
              <caption className="sr-only">
                Public Layer 1, Layer 2 rollup and permissioned networks
                compared
              </caption>
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    <span className="sr-only">Criterion</span>
                  </th>
                  {columns.map((c) => (
                    <th key={c} scope="col" className="px-4 py-3 font-semibold">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.label}
                    className="border-t border-slate-200 align-top"
                  >
                    <th
                      scope="row"
                      className="px-4 py-3 font-semibold text-slate-900"
                    >
                      {row.label}
                    </th>
                    {row.cells.map((cell, i) => (
                      <td
                        key={i}
                        className="px-4 py-3 leading-6 text-slate-600"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
          <li>
            <Link
              href="/comparison/public-vs-private-blockchain"
              className="group inline-flex items-center gap-2 text-slate-900 hover:text-amber-700"
            >
              Full public vs private blockchain guide
              <ArrowRight
                className="h-4 w-4 text-amber-600"
                aria-hidden="true"
              />
            </Link>
          </li>
          <li>
            <Link
              href="/services/enterprise-blockchain-solutions"
              className="group inline-flex items-center gap-2 text-slate-900 hover:text-amber-700"
            >
              Permissioned networks for companies that share records
              <ArrowRight
                className="h-4 w-4 text-amber-600"
                aria-hidden="true"
              />
            </Link>
          </li>
          <li>
            <Link
              href="/blogs/how-to-choose-the-right-blockchain"
              className="group inline-flex items-center gap-2 text-slate-900 hover:text-amber-700"
            >
              How to choose the right blockchain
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
