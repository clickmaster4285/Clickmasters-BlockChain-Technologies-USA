"use client";

import Link from "next/link";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ArrowRight, MessageCircleQuestion, Plus } from "lucide-react";

import { homeFaqs } from "@/data/home-faqs";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageSchema } from "@/lib/schema-primitives";

/**
 * Homepage FAQ (white section): sticky intro + contact card on the left,
 * numbered accordion on the right. Built on the Radix accordion directly (the
 * shared ui/accordion trigger hard-codes a chevron and hover underline).
 */
const faqs = homeFaqs;

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative border-t border-slate-200 bg-white py-24 md:py-32"
    >
      {/* FAQPage JSON-LD is built here (from the same data as the visible FAQs)
          so it is server-rendered into the HTML without also being copied into
          the page's RSC payload. */}
      <JsonLd data={faqPageSchema(homeFaqs)} />

      <div className="site-container relative px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          {/* Left: sticky intro + contact card */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
              <span className="h-px w-8 bg-amber-500" aria-hidden="true" />
              FAQ
            </p>
            <h2
              id="faq-title"
              className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 md:text-5xl"
            >
              Frequently Asked <span className="text-amber-600">Questions</span>
            </h2>
            <p className="mt-6 text-[17px] leading-8 text-slate-600">
              Straight answers to the questions we hear most often from clients
              evaluating a blockchain development company.
            </p>

            <div className="relative mt-10 overflow-hidden rounded-2xl bg-slate-900 p-7 text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber-500/30 blur-[70px]"
              />
              <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-amber-400 text-slate-900">
                <MessageCircleQuestion className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="relative mt-5 text-xl font-bold tracking-tight">
                Still have questions?
              </h3>
              <p className="relative mt-2 text-[15px] leading-7 text-slate-300">
                Talk to a blockchain engineer about your project. NDA available
                before the first meeting.
              </p>
              <Link
                href="/contact"
                className="group relative mt-6 inline-flex items-center gap-2 rounded-full bg-amber-base px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(217,119,6,0.8)] outline-none transition-all hover:-translate-y-0.5 hover:bg-amber-dim focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                Ask us your question
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right: numbered accordion */}
          <AccordionPrimitive.Root
            type="single"
            collapsible
            defaultValue="item-0"
            className="border-t border-slate-200"
          >
            {faqs.map((f, i) => (
              <AccordionPrimitive.Item
                key={f.q}
                value={`item-${i}`}
                className="group/item border-b border-slate-200"
              >
                <AccordionPrimitive.Header>
                  <AccordionPrimitive.Trigger className="flex w-full cursor-pointer items-start gap-5 py-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-amber-500 md:gap-6">
                    <span className="mt-0.5 w-7 shrink-0 font-mono text-sm font-bold text-slate-300 transition-colors group-data-[state=open]/item:text-amber-600">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-lg font-bold leading-snug tracking-tight text-slate-900 transition-colors hover:text-amber-700 md:text-xl">
                      {f.q}
                    </span>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 group-data-[state=open]/item:rotate-45 group-data-[state=open]/item:border-slate-900 group-data-[state=open]/item:bg-slate-900 group-data-[state=open]/item:text-amber-400">
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </AccordionPrimitive.Trigger>
                </AccordionPrimitive.Header>
                {/* forceMount keeps every answer in the server-rendered HTML
                    (closed panels get the `hidden` attribute), so crawlers and
                    no-JS readers see the same answers as the FAQPage schema. */}
                <AccordionPrimitive.Content
                  forceMount
                  className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
                >
                  <p className="pb-7 pl-12 pr-2 text-[15px] leading-7 text-slate-600 md:pl-13 md:pr-14">
                    {f.a}
                  </p>
                </AccordionPrimitive.Content>
              </AccordionPrimitive.Item>
            ))}
          </AccordionPrimitive.Root>
        </div>
      </div>
    </section>
  );
}
