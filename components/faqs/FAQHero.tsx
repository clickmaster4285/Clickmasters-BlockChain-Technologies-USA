import Link from "next/link";
import { ArrowDown, BadgeCheck } from "lucide-react";

import HubHero from "@/components/hub/HubHero";

interface FAQHeroProps {
  totalQuestions: number;
  pageContext?: string;
}

export default function FAQHero({ totalQuestions, pageContext }: FAQHeroProps) {
  return (
    <HubHero
      breadcrumbs={[{ label: "FAQs" }]}
      pill="FAQ Knowledge Hub"
      title={
        <>
          Blockchain project FAQs
          {pageContext && ` — ${pageContext}`}
        </>
      }
      lead={
        <p>
          Browse curated FAQ hubs covering DeFi, NFTs, exchanges, tokenization,
          enterprise blockchain, deployment workflows, and real project case
          studies.
        </p>
      }
      stats={[
        { value: `${totalQuestions}`, label: "FAQ hubs" },
        { value: "7", label: "Categories" },
        { value: "Yes", label: "Code-ready" },
        { value: "2026", label: "Updated" },
      ]}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link
          href="#faq-browser"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-base px-5 py-2.5 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
        >
          Explore FAQs
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 font-semibold text-slate-200 transition-colors hover:border-amber-light/50 hover:text-amber-light"
        >
          Ask a project question
        </Link>
      </div>
      <p className="mt-6 flex max-w-2xl gap-2.5 text-sm leading-6 text-slate-400">
        <BadgeCheck
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-light"
          aria-hidden="true"
        />
        Click any card to open the full relevant guide, including tables, lists,
        and technical code blocks where available.
      </p>
    </HubHero>
  );
}
