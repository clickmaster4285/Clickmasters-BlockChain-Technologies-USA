import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { ListicleCardData } from "@/lib/listicles";

export default function ListicleCard({
  item,
  index,
}: {
  item: ListicleCardData;
  index: number;
}) {
  return (
    <Link
      href={`/listicles/${item.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-base/40 hover:shadow-md"
    >
      <span className="flex items-center justify-between gap-3">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
          {item.badge || "Top Picks"}
        </span>
        <span
          aria-hidden="true"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0a1020] text-xs font-bold text-amber-light"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </span>

      <h3 className="mt-3 text-lg font-bold leading-snug text-text-primary group-hover:text-amber-700">
        {item.title}
      </h3>

      <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-text-secondary">
        {item.excerpt}
      </p>

      {item.category && (
        <span className="mt-4 inline-flex w-fit rounded-full border border-slate-200 bg-[#fafafa] px-3 py-1 text-xs text-text-secondary">
          {item.category}
        </span>
      )}

      <span className="mt-5 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
          View Full List
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
        {item.readTime && (
          <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {item.readTime}
          </span>
        )}
      </span>
    </Link>
  );
}
