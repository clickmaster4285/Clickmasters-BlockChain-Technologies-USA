import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function FAQCTA() {
  return (
    <section className="border-t border-slate-200 bg-white py-14 lg:py-20">
      <div className="site-container px-6">
        <div className="grid items-center gap-8 rounded-2xl bg-[#0a1020] p-6 text-white md:p-10 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-light">
              Still unsure?
            </p>

            <h2 className="mt-3 max-w-3xl text-2xl font-extrabold tracking-tight md:text-3xl">
              Bring your project question to the team.
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-slate-300">
              Share your use case, budget range, timeline, and technical
              concerns. We will help you find the clearest next step.
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-200">
              {[
                "Technical guidance",
                "Project-specific scope",
                "Clear delivery path",
              ].map((point) => (
                <li key={point} className="inline-flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 text-amber-light"
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-base px-5 py-2.5 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
            >
              Contact us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 font-semibold text-slate-200 transition-colors hover:border-amber-light/50 hover:text-amber-light"
            >
              Explore services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
