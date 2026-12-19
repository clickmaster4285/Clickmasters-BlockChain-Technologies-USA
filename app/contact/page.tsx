"use client";

import { useEffect, useState } from "react";

import Link from "next/link";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Send,
  LoaderCircle,
  CircleCheckBig,
  CircleAlert,
  ShieldAlert,
} from "lucide-react";

import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { sendContactMail } from "@/app/actions/sendMail";
import { FormConsentNote } from "@/components/legal/FormConsentNote";
import { currentSourcePage, trackEvent } from "@/lib/analytics";
import { siteConfig } from "@/config/site";
import { company } from "@/config/company";
import { TrackedContactLink } from "@/components/landing/TrackedContactLink";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import HubHero, {
  HUB_H2_CLASS,
  HUB_INTRO_CLASS,
  HUB_PAGE_CLASS,
} from "@/components/hub/HubHero";

const PROJECT_TYPES = [
  "Blockchain Consulting",
  "DeFi",
  "NFT",
  "DAO",
  "Wallet",
  "Smart Contracts",
  "Tokenization",
  "Enterprise Blockchain",
  "Other",
];

const BRIEF_ITEMS = [
  {
    title: "The problem",
    desc: "What the product should help people do, who uses it, and which process or trust issue it solves. If you are still exploring, describe the decision you need to make.",
  },
  {
    title: "The constraints",
    desc: "Target networks, existing systems, user roles, privacy needs, compliance requirements and the launch window you are working towards.",
  },
  {
    title: "What exists already",
    desc: "Specs, designs, a repository or deployed contracts. For an existing system, describe the component and the behaviour you want to change.",
  },
  {
    title: "Budget and timing",
    desc: "A rough range is enough. Our cost guides publish indicative ranges by project type if you need a starting point.",
  },
];

const NEXT_STEPS = [
  {
    title: "We read your brief",
    desc: "An engineer reviews what you sent and works out whether this is a discovery, design, build or existing-system question.",
  },
  {
    title: "Strategy call",
    desc: "You speak with a solution architect about the problem, the users and the systems involved. If a blockchain does not fit, we tell you.",
  },
  {
    title: "Discovery and planning",
    desc: "We test the idea, choose the network and write down the architecture, threat model and key plan.",
  },
  {
    title: "Written scope and estimate",
    desc: "You receive a scope and estimate tied to the planning documents, so any later change is visible.",
  },
];

const FAQS = [
  {
    q: "Is the first call free?",
    a: "Yes. The strategy call is free, and there is no obligation to continue afterwards.",
  },
  {
    q: "Who will I speak to?",
    a: "A solution architect: someone who designs and reviews blockchain systems, not a salesperson reading from a script.",
  },
  {
    q: "Can I get a price before the call?",
    a: "Our cost guides publish indicative ranges by project type. A firm estimate follows discovery, once the scope is written down.",
  },
  {
    q: "What should I not send through the form?",
    a: "Passwords, private keys, seed phrases, API secrets or confidential customer data. We will never ask for them by email or form.",
  },
];

const FIELD_CLASS =
  "bg-white border-slate-300 focus-visible:border-amber-base focus-visible:ring-amber-base/30";

type SubmissionStatus = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<SubmissionStatus>("idle");

  const [errorMessage, setErrorMessage] = useState("");

  const [projectType, setProjectType] = useState("");

  // Non-sensitive service identifier from links such as
  // /contact?service=blockchain-consulting preselects the project type.
  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get("service");

    if (service === "blockchain-consulting") {
      setProjectType("Blockchain Consulting");
    }
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("loading");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();

    const email = String(formData.get("email") || "").trim();

    const phone = String(formData.get("phone") || "").trim();

    const projectType = String(formData.get("projectType") || "").trim();

    const message = String(formData.get("message") || "").trim();

    const honeypot = String(formData.get("honeypot") || "");

    const searchParams = new URLSearchParams(window.location.search);

    const payload = {
      name,
      email,
      phone,

      message: projectType
        ? `Project Type: ${projectType}\n\n${message}`
        : message,

      website: "clickmastersblockchaintechnologies.com",

      service:
        projectType === "Blockchain Consulting"
          ? "Blockchain Consulting"
          : "Blockchain",

      landingPage: window.location.href,
      referrer: document.referrer,

      utm_source: searchParams.get("utm_source") || "",

      utm_medium: searchParams.get("utm_medium") || "",

      utm_campaign: searchParams.get("utm_campaign") || "",

      utm_term: searchParams.get("utm_term") || "",

      utm_content: searchParams.get("utm_content") || "",

      honeypot,
    };

    try {
      const result = await sendContactMail(payload);

      if (!result.ok) {
        throw new Error(result.error || "Unable to submit your message.");
      }

      trackEvent("generate_lead", {
        form_id: "contact_page",
        source_page: currentSourcePage(),
      });
      setStatus("success");
      form.reset();
      setProjectType("");
    } catch (error) {
      console.error("Contact form submission failed:", error);

      setStatus("error");

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <div className={HUB_PAGE_CLASS}>
      <Navbar />

      <main>
        <HubHero
          breadcrumbs={[{ label: "Contact" }]}
          pill="Contact"
          title="Tell Us About Your Blockchain Project"
          lead="Send a short brief and an engineer will review it before anyone calls you. The first strategy call is free, and if a blockchain is not the right answer for your problem, we will say so."
          sections={[
            { href: "#brief", label: "Send a brief" },
            { href: "#what-to-include", label: "What to include" },
            { href: "#next-steps", label: "What happens next" },
            { href: "#contact-faq", label: "FAQ" },
          ]}
        />

        {/* ───────── FORM + DIRECT CONTACT ───────── */}
        <section
          id="brief"
          aria-labelledby="brief-h"
          className="scroll-mt-28 py-14 lg:py-20"
        >
          <div className="site-container grid gap-8 px-6 lg:grid-cols-[1.25fr_1fr] lg:items-start">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
            >
              <h2 id="brief-h" className={HUB_H2_CLASS}>
                Send a Project Brief
              </h2>
              <p className="mt-2 text-sm leading-6 text-text-secondary">
                Share the product, timeline and chain. Fields marked * are
                required.
              </p>
              <div className="mt-6 grid gap-5">
                {/* Spam trap: hidden from people, filled in by bots. The
                    server rejects any submission where it has a value. */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-px w-px overflow-hidden"
                >
                  <label htmlFor="contact-website">
                    Leave this field empty
                  </label>
                  <input
                    id="contact-website"
                    name="honeypot"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Jane Doe"
                      className={FIELD_CLASS}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Work email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      className={FIELD_CLASS}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Phone number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+1 555 000 0000"
                      className={FIELD_CLASS}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="projectType">Project type *</Label>
                    <select
                      id="projectType"
                      name="projectType"
                      className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm text-text-primary shadow-sm focus-visible:border-amber-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-base/30"
                      value={projectType}
                      onChange={(event) => setProjectType(event.target.value)}
                      required
                    >
                      <option value="" disabled>
                        Select…
                      </option>
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    placeholder="What are you building, who is it for, and what decision do you need help with?"
                    className={FIELD_CLASS}
                  />
                </div>

                {status === "success" && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4"
                  >
                    <CircleCheckBig className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div>
                      <p className="text-sm font-semibold text-text-primary">
                        Message sent successfully
                      </p>
                      <p className="mt-1 text-sm text-text-secondary">
                        Thank you. Our team will contact you shortly.
                      </p>
                    </div>
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4"
                  >
                    <CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    <div>
                      <p className="text-sm font-semibold text-text-primary">
                        Submission failed
                      </p>
                      <p className="mt-1 text-sm text-text-secondary">
                        {errorMessage}
                      </p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-amber-base px-6 py-3 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <LoaderCircle className="h-4 w-4 animate-spin" />
                      Sending message…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send message
                    </>
                  )}
                </button>
                <FormConsentNote />
              </div>
            </form>

            <aside className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-2xl bg-[#0a1020] p-6 text-white md:p-8">
                <h2 className="text-xl font-extrabold tracking-tight">
                  Prefer email or phone?
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Send the same details to our team directly, or call the sales
                  line.
                </p>
                <TrackedContactLink
                  href={`mailto:${siteConfig.email}`}
                  event="click_to_email"
                  location="contact_aside"
                  className="mt-5 flex items-center gap-3 rounded-xl border border-white/[0.12] bg-white/[0.05] p-4 transition-colors hover:border-amber-light/50"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-amber-base text-[#0a1020]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="break-all text-sm font-semibold text-amber-light">
                    {siteConfig.email}
                  </span>
                </TrackedContactLink>
                <TrackedContactLink
                  href={`tel:${siteConfig.phone.e164}`}
                  event="click_to_call"
                  location="contact_aside"
                  className="mt-3 flex items-center gap-3 rounded-xl border border-white/[0.12] bg-white/[0.05] p-4 transition-colors hover:border-amber-light/50"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-amber-base text-[#0a1020]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-amber-light">
                    {siteConfig.phone.display}
                  </span>
                </TrackedContactLink>
                <address className="mt-3 flex items-center gap-3 rounded-xl border border-white/[0.12] bg-white/[0.05] p-4 not-italic">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-amber-base text-[#0a1020]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-amber-light">
                    {company.officeAddress.value.display}
                  </span>
                </address>
              </div>

              <div className="rounded-2xl border border-amber-base/30 bg-amber-50 p-5">
                <p className="flex items-center gap-2 font-bold text-text-primary">
                  <ShieldAlert
                    className="h-5 w-5 text-amber-700"
                    aria-hidden="true"
                  />
                  Never send keys or passwords
                </p>
                <p className="mt-2 text-sm leading-6 text-text-secondary">
                  Do not include private keys, seed phrases, passwords, API
                  secrets or customer data. We will never ask for them.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="font-bold text-text-primary">
                  Want to prepare first?
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {[
                    { href: "/cost", label: "Check indicative price ranges" },
                    {
                      href: "/resources/blockchain-decision-toolkit",
                      label: "Compare your options",
                    },
                    {
                      href: "/templates/blockchain-project-brief-template",
                      label: "Use our project brief template",
                    },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="group inline-flex items-center gap-1.5 font-medium text-text-primary hover:text-amber-700"
                      >
                        <ArrowRight
                          className="h-4 w-4 text-amber-700 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        {/* ───────── WHAT TO INCLUDE ───────── */}
        <section
          id="what-to-include"
          aria-labelledby="include-h"
          className="scroll-mt-28 border-t border-slate-200 bg-white py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <h2 id="include-h" className={HUB_H2_CLASS}>
              What to Include in Your Brief
            </h2>
            <p className={HUB_INTRO_CLASS}>
              A few sentences on each of these is enough. The clearer the brief,
              the more useful the first call.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {BRIEF_ITEMS.map((b) => (
                <li
                  key={b.title}
                  className="rounded-2xl border border-slate-200 bg-[#fafafa] p-5"
                >
                  <h3 className="font-bold text-text-primary">{b.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-text-secondary">
                    {b.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────── NEXT STEPS ───────── */}
        <section
          id="next-steps"
          aria-labelledby="next-h"
          className="scroll-mt-28 border-t border-slate-200 py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <h2 id="next-h" className={HUB_H2_CLASS}>
              What Happens After You Get in Touch
            </h2>
            <p className={HUB_INTRO_CLASS}>
              No estimate or outcome is promised before your requirements are
              reviewed. This is the usual sequence.
            </p>
            <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {NEXT_STEPS.map((s, i) => (
                <li
                  key={s.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 place-items-center rounded-full bg-[#0a1020] text-sm font-bold text-amber-light"
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-bold text-text-primary">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-text-secondary">
                    {s.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── FAQ ───────── */}
        <section
          id="contact-faq"
          aria-labelledby="contact-faq-h"
          className="scroll-mt-28 border-t border-slate-200 bg-white py-14 lg:py-20"
        >
          <div className="site-container max-w-4xl px-6">
            <h2 id="contact-faq-h" className={HUB_H2_CLASS}>
              Before You Contact Us
            </h2>
            <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200">
              {FAQS.map((f) => (
                <details key={f.q} className="group p-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-bold text-text-primary marker:hidden">
                    <h3 className="text-base">{f.q}</h3>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 text-amber-base transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-7 text-text-secondary">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-6 text-sm text-text-secondary">
              Want to know more about us first? Read{" "}
              <Link
                href="/about"
                className="font-semibold text-text-primary underline decoration-amber-base underline-offset-4"
              >
                about ClickMasters
              </Link>
              .
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
