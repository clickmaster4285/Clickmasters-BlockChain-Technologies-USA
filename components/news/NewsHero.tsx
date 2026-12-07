import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  Newspaper,
  PenTool,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { splitHeading } from "@/lib/seo";
import type { NewsItem } from "@/lib/content-types";
import { getListingHref } from "@/lib/listing-pagination";

export default function NewsHero({
  item,
  readTime,
}: {
  item: NewsItem;
  readTime: string;
}) {
  const { heading, continuation } = splitHeading(
    item.hero?.title || item.title,
  );

  return (
    <section className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-bg-base/70 p-6 shadow-[0_35px_120px_rgba(0,0,0,.45)] backdrop-blur-xl md:p-12">
      {/* Background Glow */}
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber-base/10 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-amber-base/10 blur-3xl" />

      <div className="relative">
        {/* Back Button */}
        <Link
          href={getListingHref("news", item.slug)}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-silver transition-all hover:border-amber-base/30 hover:text-amber-base"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to News
        </Link>

        {/* Top Meta */}
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-base/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-amber-base">
            <Newspaper className="h-4 w-4" />
            {item.category || "Blockchain News"}
          </span>

          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-silver">
            <Clock3 className="h-4 w-4 text-amber-base" />
            {readTime}
          </span>

          {item.date && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-silver">
              <CalendarDays className="h-4 w-4 text-amber-base" />
              Published <time dateTime={item.date}>{item.date}</time>
            </span>
          )}

          {item.dateModified && item.dateModified !== item.date && (
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-base/20 bg-amber-base/10 px-4 py-2 text-xs font-semibold text-amber-base">
              <CalendarDays className="h-4 w-4" />
              Updated{" "}
              <time dateTime={item.dateModified}>{item.dateModified}</time>
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="mt-7 max-w-5xl font-display text-4xl font-black leading-tight tracking-tight text-text-primary md:text-6xl">
          {heading}
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-3xl text-lg leading-8 text-silver">
          {[continuation, item.hero?.description || item.excerpt]
            .filter(Boolean)
            .join(" — ")}
        </p>

        {/* Author */}
        <div className="mt-8 flex flex-wrap gap-3">
          {item.author && (
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-silver">
              <PenTool className="h-4 w-4 text-amber-base" />
              {item.author}
            </div>
          )}

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-silver">
            <TrendingUp className="h-4 w-4 text-amber-base" />
            Industry Update
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-silver">
            <Sparkles className="h-4 w-4 text-amber-base" />
            Expert Analysis
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="#news"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-base px-7 py-3 text-sm font-bold text-bg-base transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            Read Article
            <ArrowRight className="h-4 w-4" />
          </a>

          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-7 py-3 text-sm font-semibold text-silver transition-all hover:border-amber-base/30 hover:text-amber-base sm:w-auto"
          >
            Talk to an Expert
          </Link>
        </div>
      </div>
    </section>
  );
}
