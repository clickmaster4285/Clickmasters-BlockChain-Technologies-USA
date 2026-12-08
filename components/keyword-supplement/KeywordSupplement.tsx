import { Blocks, Inlines } from "@/components/content-page/Blocks";
import TableOfContents from "@/components/content-page/TableOfContents";
import type { Inline } from "@/data/content-pages";
import { JsonLd } from "@/components/seo/JsonLd";
import { getKeywordSupplement } from "@/lib/keyword-supplement";
import { faqPageSchema } from "@/lib/structured-data";

const plain = (nodes: Inline[]): string =>
  nodes.map((n) => ("v" in n ? n.v : plain(n.c))).join("");

/** Shortens long H2s for the contents list ("A: B" → "A"), as blog posts do. */
const tocLabel = (title: string) => {
  const short = title.split(/:\s|\s—\s/)[0];
  return short.length > 12 ? short : title;
};

const FAQ_ID = "supplement-faq-heading";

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

  const toc = [
    ...data.sections.map((s) => ({
      id: s.id,
      label: tocLabel(plain(s.title)),
    })),
    ...(data.faqs.length ? [{ id: FAQ_ID, label: "More questions" }] : []),
  ];
  // A contents bar only earns its space on longer blocks.
  const withToc = toc.length >= 3;

  const body = (
    <div className="min-w-0 space-y-8">
      {schema && data.faqs.length > 0 && (
        <JsonLd
          data={faqPageSchema(
            data.faqs.map((f) => ({ question: f.q, answer: f.text })),
          )}
        />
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
          aria-labelledby={FAQ_ID}
          className="rounded-[1.5rem] border border-slate-200 bg-white/90 p-6 shadow-sm md:rounded-[2rem] md:p-10"
        >
          <h2
            id={FAQ_ID}
            className="scroll-mt-28 text-2xl font-bold tracking-tight text-text-primary md:text-[1.75rem]"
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

  if (!withToc) return <div className={className}>{body}</div>;

  return (
    <div
      // The contents bar needs more room than the usual max-w-5xl column.
      className={`${className.replace(/(^|\s)max-w-\S+/g, "")} max-w-7xl lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-8`}
    >
      <div className="min-w-0">
        <details className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:hidden">
          <summary className="cursor-pointer text-sm font-bold uppercase tracking-[0.14em] text-amber-700">
            On this page
          </summary>
          <ol className="mt-3 space-y-1.5 text-sm">
            {toc.map((t, i) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  className="text-text-secondary hover:text-amber-700"
                >
                  {String(i + 1).padStart(2, "0")} · {t.label}
                </a>
              </li>
            ))}
          </ol>
        </details>
        {body}
      </div>
      <aside className="hidden self-stretch lg:block">
        <div className="sticky top-24">
          <TableOfContents items={toc} />
        </div>
      </aside>
    </div>
  );
}
