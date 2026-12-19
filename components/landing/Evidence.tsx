"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { company, FOUNDED_LABEL, PROJECTS_LABEL } from "@/config/company";

/**
 * "Evidence you can check" (white section). Points buyers to verifiable
 * material instead of a logo wall. Every fact comes from config/company.ts
 * (owner-confirmed 15 Dec 2026: founded 2022, 1,000+ projects, company-wide)
 * or links to a page that shows its own evidence. Case studies are labelled
 * illustrative because config/company.ts lists no verified case studies.
 */
const partnerCount = company.partnerships.value.length;

const items = [
  {
    label: "Company record",
    title: `${FOUNDED_LABEL}, ${PROJECTS_LABEL}`,
    text: "The project count covers all ClickMasters practices, not blockchain work alone. Most of our clients are US companies, and most ask not to be named, so we don't publish a client logo wall.",
    href: "/about#check-us",
    cta: "How to check what we say",
  },
  {
    label: "Named partners",
    title: `${partnerCount} technology and specialist partners`,
    text: `${company.partnerships.value.slice(0, -1).join(", ")} and ${company.partnerships.value.at(-1)}. Each partner page explains what the partner does in a project.`,
    href: "/partners",
    cta: "See our partners",
  },
  {
    label: "Worked case studies",
    title: "Illustrative case studies, clearly labelled",
    text: "Each one walks through the problem, architecture and design decisions for a realistic project. They are worked examples, not client results, and each page says so.",
    href: "/case-studies",
    cta: "Read the case studies",
  },
  {
    label: "Published methods",
    title: "How we review and test code",
    text: "Our audit process and security checklist are public, so you can compare them with any vendor's before you sign.",
    href: "/process/smart-contract-audit-process",
    cta: "Read the audit process",
  },
  {
    label: "Scope and cost examples",
    title: "Example engagements",
    text: "Typical scope, team, timeline and cost for common project types, so you can sanity-check an estimate.",
    href: "/example-engagements",
    cta: "See example engagements",
  },
];

export function Evidence() {
  return (
    <section
      id="evidence"
      aria-labelledby="evidence-title"
      className="relative bg-white py-24 md:py-32"
    >
      <div className="site-container relative px-6">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
            <span className="h-px w-8 bg-amber-500" aria-hidden="true" />
            Proof of experience
          </p>
          <h2
            id="evidence-title"
            className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 md:text-5xl"
          >
            Evidence You Can Check Before You Hire Us
          </h2>
          <p className="mt-6 text-[17px] leading-8 text-slate-600">
            Rankings and badges rarely show how a company works. These are the
            things we point buyers to instead, and the same checks work on any
            vendor you are comparing.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li
              key={item.label}
              className="flex flex-col rounded-2xl border border-slate-200 p-6"
            >
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
                {item.label}
              </p>
              <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-[15px] leading-7 text-slate-600">
                {item.text}
              </p>
              <Link
                href={item.href}
                className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-amber-700"
              >
                {item.cta}
                <ArrowUpRight
                  className="h-4 w-4 text-amber-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
