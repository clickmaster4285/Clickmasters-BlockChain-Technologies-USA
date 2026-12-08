import Link from "next/link";
import type { TemplateCardData } from "@/lib/templates";
import { HUB_CARD_CLASS, HUB_KICKER_CLASS } from "@/components/hub/HubHero";

/*
 * Light hub-style card. Icons use the CSS mask classes from app/styles.css
 * (.mask-icon) so each card stays small in the listing page's HTML/RSC payload.
 */
const CHIP_CLASS =
  "inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#fafafa] px-2.5 py-1 text-xs font-medium text-text-secondary";

export default function TemplateCard({
  item,
  index,
}: {
  item: TemplateCardData;
  index: number;
}) {
  return (
    <Link href={`/templates/${item.slug}`} className={HUB_CARD_CLASS}>
      <div className="flex items-start justify-between gap-4">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0a1020] text-amber-light">
          <span
            className="mask-icon icon-file-text h-5 w-5"
            aria-hidden="true"
          />
        </span>
        <span className="text-xs font-semibold text-text-secondary">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <span className={`mt-4 ${HUB_KICKER_CLASS}`}>
        {item.category || "Blockchain Template"}
      </span>

      <h3 className="mt-2 text-lg font-bold leading-snug text-text-primary group-hover:text-amber-700">
        {item.title}
      </h3>

      <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-text-secondary">
        {item.excerpt}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {item.format && <span className={CHIP_CLASS}>{item.format}</span>}
        <span className={CHIP_CLASS}>
          {item.sections || "Complete"} sections
        </span>
        {item.readTime && <span className={CHIP_CLASS}>{item.readTime}</span>}
      </div>

      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
        View Template
        <span
          className="mask-icon icon-arrow-up-right h-4 w-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
