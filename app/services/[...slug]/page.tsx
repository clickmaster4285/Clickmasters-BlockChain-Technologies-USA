import { createPageMetadata } from "@/lib/cms/page-metadata";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { createMetadata } from "@/config/metadata";
import { getServiceBySlug, getAllServiceSlugs } from "@/data/services";
import Hero from "@/components/service/Hero";
import StickyCTA from "@/components/service/StickyCTA";
import CaseStudyCarousel from "@/components/service/CaseStudyCarousel";
import BackToTop from "@/components/ui/BackToTop";
import ServiceSection from "@/components/service/ServiceSection";
import ServiceTimeline from "@/components/service/ServiceTimeline";
import ServiceTestimonials from "@/components/service/ServiceTestimonials";
import ServiceFAQ from "@/components/service/ServiceFAQ";
import ServiceSidebar from "@/components/service/ServiceSidebar";
import RelatedLinks from "@/components/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageSchema, serviceSchema } from "@/lib/structured-data";
import ConsultingServicePage from "@/components/consulting/ConsultingServicePage";
import ConsultingEnquiryForm from "@/components/consulting/ConsultingEnquiryForm";
import { consultingService } from "@/data/consulting";
import ContentPage from "@/components/content-page/ContentPage";
import { getAllContentPagePaths, getContentPage } from "@/data/content-pages";
import KeywordSupplement from "@/components/keyword-supplement/KeywordSupplement";
import { withSupplementFaqs } from "@/lib/keyword-supplement";

const CONSULTING_SERVICE_SLUG = "blockchain-consulting";

export async function generateStaticParams() {
  // Legacy service slugs plus content-only pages (e.g. the What We Do pillar
  // hubs), which have no entry in data/services.ts.
  const slugs = new Set(getAllServiceSlugs());
  for (const path of getAllContentPagePaths()) {
    if (path.startsWith("/services/"))
      slugs.add(path.slice("/services/".length));
  }
  return [...slugs].map((slug) => ({ slug: slug.split("/") }));
}

// Every service page is generated above. Unknown slugs must return a real 404:
// with loading.tsx streaming, a notFound() at request time would otherwise be
// sent as a soft 404 (HTTP 200 + noindex).
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const slug = (await params).slug.join("/");
  const contentPage = getContentPage(`/services/${slug}`);
  const svc = getServiceBySlug(slug);
  if (!svc && !contentPage) return {};

  if (contentPage) {
    return createPageMetadata({
      title: contentPage.meta.title,
      description: contentPage.meta.description,
      path: contentPage.path,
      image: contentPage.ogImage?.src ?? contentPage.hero.image.src,
      type: "website",
    });
  }
  if (!svc) return {};

  if (slug === CONSULTING_SERVICE_SLUG) {
    return createPageMetadata({
      title: consultingService.metaTitle,
      description: consultingService.metaDescription,
      path: `/services/${slug}`,
      type: "website",
    });
  }

  return createPageMetadata({
    title: svc.title,
    description: svc.description ?? svc.hero.blurb,
    path: `/services/${slug}`,
    type: "website",
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const slug = (await params).slug.join("/");
  const service = getServiceBySlug(slug);
  const contentPage = getContentPage(`/services/${slug}`);
  if (!service && !contentPage) return notFound();
  // Content-driven pages (from /content) take precedence over the legacy
  // hand-built pages, including the old consulting page.
  if (contentPage) {
    return (
      <ContentPage
        page={contentPage}
        relatedType="service"
        relatedSlug={slug}
        // The consulting page keeps its existing enquiry form (same formId as
        // before, so analytics continue).
        slots={
          slug === CONSULTING_SERVICE_SLUG
            ? {
                form: (
                  <ConsultingEnquiryForm
                    formId="consulting_service_enquiry"
                    embedded
                  />
                ),
              }
            : undefined
        }
      />
    );
  }
  if (!service) return notFound();
  if (slug === CONSULTING_SERVICE_SLUG) {
    return <ConsultingServicePage image={service.image} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <JsonLd
        data={[
          serviceSchema({
            name: service.title,
            description: service.description ?? service.hero.blurb,
            path: `/services/${slug}`,
            serviceType: service.category,
            image: service.image,
          }),
          faqPageSchema(withSupplementFaqs(service.faq, `/services/${slug}`)),
        ]}
      />
      <main className="pt-32 pb-24 bg-gradient-to-b from-surface/30 to-bg-base relative overflow-clip">
        {/* Decorative SVG waves */}
        <svg
          className="pointer-events-none absolute -left-20 -top-10 opacity-70 animate-wave"
          width="840"
          height="420"
          viewBox="0 0 840 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M0 140 C 140 60, 280 220, 420 140 C 560 60, 700 220, 840 140 L840 420 L0 420 Z"
            fill="var(--amber-base)"
            opacity="0.12"
          />
        </svg>
        <svg
          className="pointer-events-none absolute right-8 top-40 opacity-40 animate-blob"
          width="360"
          height="220"
          viewBox="0 0 360 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M0 80 C 80 0, 160 160, 240 80 C 320 0, 360 160, 360 80 L360 220 L0 220 Z"
            fill="var(--amber-base)"
            opacity="0.06"
          />
        </svg>
        <section className="site-container px-6">
          {/* Breadcrumbs */}
          <nav
            className="mb-6 flex items-center gap-2 text-sm text-silver-mid"
            aria-label="Breadcrumb"
          >
            <Link
              href="/"
              prefetch={false}
              className="hover:text-amber-base transition-colors"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/services"
              className="hover:text-amber-base transition-colors"
            >
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-silver-base">{service.title}</span>
          </nav>

          <Hero service={service} />

          {/* Main content grid */}
          <section className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="min-w-0 md:col-span-2 space-y-8">
              {/* Service Sections */}
              {service.sections.map((sec, idx) => (
                <ServiceSection
                  key={`${idx}-${sec.heading}`}
                  section={sec}
                  index={idx}
                />
              ))}

              {/* Related guides (optional, set per service in data/services.ts) */}
              {service.relatedGuides && service.relatedGuides.length > 0 && (
                <div className="rounded-2xl border border-border bg-surface p-6">
                  <h2 className="text-lg font-semibold">Related guides</h2>
                  <ul className="mt-3 space-y-3 text-sm text-silver-base">
                    {service.relatedGuides.map((guide) => (
                      <li key={guide.href} className="flex items-start gap-2">
                        <span className="text-amber-base mt-0.5">›</span>
                        <span>
                          <Link
                            href={guide.href}
                            className="font-semibold text-foreground hover:text-amber-base transition-colors"
                          >
                            {guide.label}
                          </Link>
                          {guide.desc ? <>: {guide.desc}</> : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technical deliverables */}
              <div className="rounded-2xl border border-border bg-surface p-6">
                <h2 className="text-lg font-semibold">
                  Technical deliverables
                </h2>
                <ul className="mt-3 text-sm text-silver-base space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-amber-base mt-0.5">›</span> Auditable
                    smart contract source code (verifiable)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-base mt-0.5">›</span> Test suite
                    with CI integration
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-base mt-0.5">›</span> Deployment
                    scripts and infra as code
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-base mt-0.5">›</span> Monitoring
                    dashboard and runbooks
                  </li>
                </ul>
              </div>

              {/* Integrations */}
              <div className="rounded-2xl border border-border bg-surface p-6">
                <h2 className="text-lg font-semibold">Integrations</h2>
                <p className="mt-2 text-sm text-silver-base">
                  Common integrations: The Graph, Alchemy and Infura RPC,
                  OpenZeppelin Contracts, Safe multisig and popular wallet
                  providers.
                </p>
              </div>

              {/* Case studies */}
              {service.caseStudy && (
                <div className="rounded-2xl border border-border bg-surface p-6">
                  <h2 className="text-lg font-semibold">Case studies</h2>
                  <div className="mt-3">
                    <CaseStudyCarousel
                      slides={[
                        {
                          title: service.caseStudy.title,
                          blurb: service.caseStudy.blurb,
                          image: service.caseStudy.image,
                        },
                      ]}
                    />
                  </div>
                </div>
              )}

              {/* Timeline */}
              <ServiceTimeline phases={service.timeline} />

              {/* Testimonials */}
              {service.testimonials && service.testimonials.length > 0 && (
                <ServiceTestimonials testimonials={service.testimonials} />
              )}

              <KeywordSupplement path={`/services/${slug}`} />

              {/* FAQ */}
              <ServiceFAQ items={service.faq} />
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              <StickyCTA />
              <ServiceSidebar items={service.sidebar} />
            </aside>
          </section>

          {/* Bottom CTA */}
          <div className="mt-16 rounded-3xl p-10 md:p-14 bg-gradient-to-r from-amber-base via-amber-light to-surface text-bg-base text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to talk?</h2>
            <p className="mt-3 text-bg-base/80 max-w-xl mx-auto">
              Schedule a discovery call and receive a scope and estimate for
              your project. No commitment required.
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-bg-base px-8 py-3.5 text-sm font-semibold text-amber-base shadow-glow hover:-translate-y-0.5 transition-transform"
              >
                Contact us
              </Link>
            </div>
          </div>
        </section>
        <RelatedLinks type="service" slug={slug} />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
