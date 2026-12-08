import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import type { NewsCardData } from "@/lib/news";

// White hub-style card used on the /news index (featured + grid).
export default function NewsCard({
  item,
  index,
  featured = false,
}: {
  item: NewsCardData;
  index: number;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/news/${item.slug}`}
      className={`group flex h-full flex-col rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-base/40 hover:shadow-md ${
        featured ? "p-6 md:p-8" : "p-6"
      }`}
    >
      <span className="flex items-center justify-between gap-3">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
          {item.badge || item.category || "News"}
        </span>
        <span className="text-xs font-semibold text-text-secondary">
          #{index + 1}
        </span>
      </span>

      <h3
        className={`mt-3 font-bold leading-snug text-text-primary group-hover:text-amber-700 ${
          featured ? "text-xl md:text-2xl" : "text-lg"
        }`}
      >
        {item.title}
      </h3>

      <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-text-secondary">
        {item.excerpt}
      </p>

      <span className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
          Read full story
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
        <span className="flex items-center gap-3 text-xs text-text-secondary">
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            {item.date || "Latest"}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            {item.readTime || "News"}
          </span>
        </span>
      </span>
    </Link>
  );
}
