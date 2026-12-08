"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { sendContactMail } from "@/app/actions/sendMail";
import { FormConsentNote } from "@/components/legal/FormConsentNote";
import { currentSourcePage, trackEvent } from "@/lib/analytics";
import { ArrowRight, Check, FileText, Mail, ShieldCheck } from "lucide-react";
import {
  HUB_H2_CLASS,
  HUB_INTRO_CLASS,
  HUB_KICKER_CLASS,
} from "@/components/hub/HubHero";

type ResourceCTAProps = {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  newsletterEnabled?: boolean;
};

const benefits = [
  "Practical blockchain guides",
  "Clear implementation takeaways",
  "No spam, only useful updates",
];

export default function ResourceCTA({
  title = "Turn useful knowledge into confident action",
  description = "Explore practical resources, strategic guides, expert insights, and carefully curated learning materials designed to help you make smarter digital decisions.",
  primaryLabel = "Explore Resources",
  primaryHref = "/resources",
  secondaryLabel = "View Latest Insights",
  secondaryHref = "/news",
  newsletterEnabled = true,
}: ResourceCTAProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [errorText, setErrorText] = useState(
    "Please enter a valid email address.",
  );

  // Sends the signup to the sales inbox (and CRM) via the shared contact action.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const normalizedEmail = email.trim();

    if (
      !normalizedEmail ||
      !normalizedEmail.includes("@") ||
      !normalizedEmail.includes(".")
    ) {
      setErrorText("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const result = await sendContactMail({
        name: "Resource updates subscriber",
        email: normalizedEmail,
        message: "Asked to receive blockchain resource updates.",
        enquiryType: "Resource updates signup",
        sourcePage: title,
        landingPage: window.location.href,
        referrer: document.referrer,
      });
      if (result.ok) {
        trackEvent("generate_lead", {
          form_id: "resource_updates",
          source_page: currentSourcePage(),
        });
        setStatus("success");
        setEmail("");
      } else {
        setErrorText(result.error || "Unable to sign up. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorText("Unable to sign up. Please try again.");
      setStatus("error");
    }
  }

  return (
    <section className="border-t border-slate-200 bg-white py-14 lg:py-20">
      <div className="site-container px-6">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center">
          <div>
            <p className={HUB_KICKER_CLASS}>ClickMasters Knowledge Hub</p>

            <h2 className={`mt-2 max-w-3xl ${HUB_H2_CLASS}`}>{title}</h2>

            <p className={HUB_INTRO_CLASS}>{description}</p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-3">
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#fafafa] p-4"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0a1020] text-amber-light">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold leading-5 text-text-primary">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={primaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-base px-5 py-2.5 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 font-semibold text-text-primary transition-colors hover:border-amber-base/50 hover:text-amber-700"
              >
                {secondaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#fafafa] p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0a1020] text-amber-light">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>

              <span className="rounded-full border border-emerald-600/20 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-700">
                Free Updates
              </span>
            </div>

            <h3 className="mt-5 text-xl font-bold text-text-primary">
              Get the best resources in your inbox
            </h3>

            <p className="mt-2 text-sm leading-6 text-text-secondary">
              Receive carefully selected guides, frameworks, and insights
              without unnecessary noise.
            </p>

            {newsletterEnabled ? (
              <form onSubmit={handleSubmit} className="mt-6">
                <label className="relative block">
                  <span className="sr-only">Email address</span>

                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setStatus("idle");
                    }}
                    placeholder="Enter your email address"
                    aria-label="Email address"
                    className="h-12 w-full rounded-full border border-slate-200 bg-white pl-11 pr-4 text-sm text-text-primary outline-none transition-colors placeholder:text-slate-400 focus:border-amber-base/60 focus:ring-2 focus:ring-amber-base/20"
                  />
                </label>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0a1020] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#16203a] disabled:opacity-70"
                >
                  {status === "sending"
                    ? "Joining..."
                    : "Join Resource Updates"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <FormConsentNote className="mt-3" />

                {status === "success" && (
                  <p className="mt-3 flex items-center gap-2 text-xs font-bold text-emerald-700">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    You are on the list.
                  </p>
                )}

                {status === "error" && (
                  <p className="mt-3 text-xs font-bold text-red-600">
                    {errorText}
                  </p>
                )}
              </form>
            ) : (
              <Link
                href={primaryHref}
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0a1020] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#16203a]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Browse Resources
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
