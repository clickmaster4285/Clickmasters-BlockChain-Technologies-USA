import { Link } from "next-view-transitions";
import { ArrowRight } from "lucide-react";
import type { CostCard as CostCardType } from "@/lib/cost-type";
import { cleanInlineMarks } from "@/lib/parse-cost-content";

// White hub-style card used on the /cost index.
export default function CostCard({
  card,
  index,
}: {
  card: CostCardType;
  index: number;
}) {
  const cleanTitle = card.title.split("|")[0].trim();

  return (
    <Link
      href={`/cost/${card.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-base/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-amber-base"
      style={{ viewTransitionName: `cost-card-${card.slug}` }}
    >
      <span className="flex items-center justify-between gap-3">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
          {card.category}
        </span>
        <span
          aria-hidden="true"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0a1020] text-xs font-bold text-amber-light"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </span>

      <h3 className="mt-3 text-lg font-bold leading-snug text-text-primary group-hover:text-amber-700">
        {cleanTitle}
      </h3>

      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-text-secondary">
        {cleanInlineMarks(card.description)}
      </p>

      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
        See pricing
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
