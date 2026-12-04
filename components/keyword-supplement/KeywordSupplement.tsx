import { Blocks, Inlines } from "@/components/content-page/Blocks";
import { JsonLd } from "@/components/seo/JsonLd";
import { getKeywordSupplement } from "@/lib/keyword-supplement";
import { faqPageSchema } from "@/lib/structured-data";

/**
 * Extra long-form sections and FAQs written for the Search Console queries a
 * page ranks for (content/gsc-keywords/*.md → data/keyword-supplements.json).
 *
 * Routes that already emit FAQPage schema merge the supplement FAQs through
 * withSupplementFaqs(); routes without one pass `schema` so this component
 * emits it.
 */
export default function KeywordSupplement({
  path,
  schema = false,
  className = "",
}: {
  path: string;
  schema?: boolean;
  className?: string;
}) {
  const data = getKeywordSupplement(path);
  if (!data || (!data.sections.length && !data.faqs.length)) return null;

  return (
    <div className={`space-y-8 ${className}`}>
      {schema && data.faqs.length > 0 && (
        <JsonLd data={faqPageSchema(data.faqs.map((f) => ({ question: f.q, answer: f.text })))} />
      )}

      {data.sections.length > 0 && (
        <section className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white/90 shadow-sm md:rounded-[2rem]">
          <div className="border-b border-slate-200 bg-slate-50/70 px-6 py-5 md:px-10">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-base">
              {data.label}
            </p>
          </div>
          <div className="px-6 pb-8 md:px-10 md:pb-10">
            {data.sections.map((s) => (
              <div key={s.id}>
                <h2
                  id={s.id}
                  className="mt-10 scroll-mt-28 text-2xl font-bold tracking-tight text-text-primary md:text-[1.75rem]"
                >
                  <Inlines nodes={s.title} />
                </h2>
                <Blocks blocks={s.blocks} />
              </div>
            ))}
          </div>
        </section>
      )}

      {data.faqs.length > 0 && (
        <section
          aria-labelledby="supplement-faq-heading"
          className="rounded-[1.5rem] border border-slate-200 bg-white/90 p-6 shadow-sm md:rounded-[2rem] md:p-10"
        >
          <h2
            id="supplement-faq-heading"
            className="text-2xl font-bold tracking-tight text-text-primary md:text-[1.75rem]"
          >
            More questions we get asked
          </h2>
          <div className="mt-6 divide-y divide-slate-200">
            {data.faqs.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-semibold text-text-primary md:text-lg">
                  <h3 className="font-semibold">{f.q}</h3>
                  <span
                    aria-hidden="true"
                    className="mt-1 text-amber-base transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="[&>*:first-child]:mt-3">
                  <Blocks blocks={f.a} />
                </div>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
