import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function NewsCTA({
  title = "Need help applying this news to your business?",
  description = "Talk with ClickMasters and understand how this blockchain update affects your product, roadmap, or investment decision.",
  cta,
  compact = false,
}: {
  title?: string;
  description?: string;
  cta: {
    title?: string;
    description?: string;
    primaryText: string;
    secondaryText?: string;
    href: string;
  };
  compact?: boolean;
}) {
  // The compact variant is an in-content promo near the top of the page, not
  // a section of the document: it uses its own title and a <p>, so it does
  // not repeat the closing CTA's H2 higher up the page.
  const Heading = compact ? "p" : "h2";
  const heading = compact ? title : cta.title || title;
  const body = compact ? description : cta.description || description;
  return (
    <section
      className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-amber-base via-amber-light to-amber-base text-bg-base ${
        compact ? "p-6 md:p-8" : "p-10 md:p-14"
      }`}
    >
      <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -left-20 -bottom-20 h-52 w-52 rounded-full bg-black/10 blur-3xl" />

      <div className="relative flex flex-col items-center text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-black/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em]">
          <Sparkles className="h-4 w-4" />
          Strategic Insight
        </div>

        <Heading
          className={`max-w-4xl font-black leading-tight ${
            compact ? "text-2xl md:text-3xl" : "text-3xl md:text-5xl"
          }`}
        >
          {heading}
        </Heading>

        <p
          className={`mt-5 max-w-3xl text-bg-base/85 ${
            compact ? "text-sm leading-7" : "text-base leading-8 md:text-lg"
          }`}
        >
          {body}
        </p>

        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href={cta.href}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-bg-base px-7 py-3.5 text-sm font-bold text-amber-base transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            {cta.primaryText}
            <ArrowRight className="h-4 w-4" />
          </Link>

          {cta.secondaryText && (
            <Link
              href="/news"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-bg-base transition-colors hover:bg-white/10 sm:w-auto"
            >
              {cta.secondaryText}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
