import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import type { GlossaryCardData } from "@/lib/glossary";
import { HUB_CARD_CLASS, HUB_KICKER_CLASS } from "@/components/hub/HubHero";

export default function GlossaryCard({
  item,
  index,
}: {
  item: GlossaryCardData;
  index: number;
}) {
  return (
    <Link href={`/glossary/${item.slug}`} className={HUB_CARD_CLASS}>
      <div className="flex items-start justify-between gap-4">
        <span className={HUB_KICKER_CLASS}>{item.category}</span>
        <span className="text-xs font-semibold text-text-secondary">
          #{index + 1}
        </span>
      </div>

      <h3 className="mt-3 text-lg font-bold leading-snug text-text-primary group-hover:text-amber-700">
        {item.term || item.title}
      </h3>

      <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-text-secondary">
        {item.definition}
      </p>

      <span className="mt-5 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
          Read Definition
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
        {item.readTime && (
          <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            {item.readTime}
          </span>
        )}
      </span>
    </Link>
  );
}
