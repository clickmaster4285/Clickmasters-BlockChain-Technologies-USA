import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import ServiceEnquiryForm from "@/components/content-page/ServiceEnquiryForm";
import { TrackedContactLink } from "@/components/landing/TrackedContactLink";

/**
 * Final call to action (full-width dark band, no card).
 * Keep id="contact": the navbar CTA scrolls here on pages that have it.
 *
 * Note: white-alpha colours use bracket values (bg-white/[0.06]) on purpose;
 * app/styles.css force-overrides the short forms (bg-white/5, border-white/10).
 */
const NEXT_STEPS = [
  {
    title: "Share your idea",
    text: "Tell us about your product, protocol or platform, and what you need built or fixed.",
  },
  {
    title: "Scoping call",
    text: "A free strategy call to understand your goals, constraints and the right chain.",
  },
  {
    title: "Scoped plan and estimate",
    text: "A written plan with an honest read on timeline and cost. No pressure, no jargon.",
  },
];

const TRUST = [
  "You own the code, keys and accounts",
  "Written scope and estimate after discovery",
  "One accountable project lead",
];

const EMAIL = "sales@clickmastersblockchaintechnologies.com";

export function FinalCTA() {
  return (
    <section
      id="contact"
      aria-labelledby="final-cta-title"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#0a1020] py-24 text-white md:py-32"
    >
      <div className="site-container px-6">
        <div>
          {/* Background detail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_80%_80%_at_30%_30%,black,transparent)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 h-120 w-120 rounded-full bg-amber-500/[0.22] blur-[120px]"
          />

          <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
            {/* Left: pitch + actions */}
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                <span className="h-px w-8 bg-amber-400" aria-hidden="true" />
                Let&apos;s build
              </p>
              <h2
                id="final-cta-title"
                className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl"
              >
                Start Your{" "}
                <span className="bg-linear-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                  Blockchain Project
                </span>
              </h2>
              <p className="mt-6 max-w-xl text-[17px] leading-8 text-slate-300">
                Tell us about your product, protocol, or platform idea. Our team
                will respond with a scoped plan and honest read on timeline and
                cost — no pressure, no jargon.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link
                  href="/contact"
                  className="group inline-flex h-13 items-center gap-3 rounded-full bg-amber-base pl-7 pr-2 text-[15px] font-semibold text-white shadow-[0_12px_34px_-10px_rgba(217,119,6,0.85)] outline-none transition-all hover:-translate-y-0.5 hover:bg-amber-dim focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  Request your scoped plan
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.18] transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
                <TrackedContactLink
                  href={`mailto:${EMAIL}`}
                  event="click_to_email"
                  location="final_cta"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-200 outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <Mail className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <span className="border-b border-white/[0.25] pb-0.5 transition-colors group-hover:border-amber-400">
                    Email us instead
                  </span>
                </TrackedContactLink>
              </div>

              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-slate-300">
                {TRUST.map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: what happens next */}
            <div className="border-t border-white/[0.08] pt-10 lg:self-center lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                What happens next
              </p>
              <ol className="mt-6">
                {NEXT_STEPS.map((s, i) => (
                  <li
                    key={s.title}
                    className="relative flex gap-4 pb-7 last:pb-0"
                  >
                    {i < NEXT_STEPS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute left-4 top-9 h-[calc(100%-2.25rem)] w-px bg-white/[0.12]"
                      />
                    )}
                    <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full bg-amber-400 font-mono text-xs font-bold text-slate-900">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        {s.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* An enquiry form on the homepage itself, not only behind /contact
              (Dec 2026 audit C3). Same mail action as every other form. */}
          <div className="relative mx-auto mt-16 max-w-2xl">
            <ServiceEnquiryForm serviceType="Homepage enquiry" />
          </div>
        </div>
      </div>
    </section>
  );
}
