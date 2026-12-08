import Link from "next/link";
import { ArrowRight, Clock3, Wrench, Zap } from "lucide-react";
import type { ToolCardData } from "@/lib/tools";

// Light "Insights hub" card used on the /tools listing.
export default function ToolCard({
  item,
  index,
}: {
  item: ToolCardData;
  index: number;
}) {
  return (
    <Link
      href={`/tools/${item.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-base/40 hover:shadow-md"
    >
      <article className="flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#0a1020] text-amber-light">
            <Wrench className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-mono text-xs font-semibold text-slate-400">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <span className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
          {item.category || "Blockchain Utility"}
          {item.badge ? (
            <span className="font-semibold normal-case tracking-normal text-text-secondary">
              {" "}
              · {item.badge}
            </span>
          ) : null}
        </span>

        <h3 className="mt-3 text-lg font-bold leading-snug text-text-primary group-hover:text-amber-700">
          {item.title}
        </h3>

        <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-text-secondary">
          {item.excerpt}
        </p>

        <span className="mt-5 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
            Launch Tool
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          <span className="inline-flex items-center gap-3 text-xs text-text-secondary">
            {item.readTime && (
              <span className="inline-flex items-center gap-1">
                <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                {item.readTime}
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              {item.status || "Available"}
            </span>
          </span>
        </span>
      </article>
    </Link>
  );
}
