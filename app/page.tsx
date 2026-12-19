import { createPageMetadata } from "@/lib/cms/page-metadata";
import { Navbar } from "@/components/landing/Navbar";
import { ScrollProgress } from "@/components/landing/ScrollProgress";
import { CursorGlow } from "@/components/landing/CursorGlow";
import { Hero } from "@/components/landing/Hero";
import { TrustedMarquee } from "@/components/landing/TrustedMarquee";
import { ProductionIntro } from "@/components/landing/ProductionIntro";
import { Services } from "@/components/landing/Services";
import { Dominate } from "@/components/landing/Dominate";
import { Benefits } from "@/components/landing/Benefits";
import { WhyChooseAgency } from "@/components/landing/WhyChooseAgency";
import { Portfolio } from "@/components/landing/Portfolio";
import { Process } from "@/components/landing/Process";
import { Comparison } from "@/components/landing/Comparison";
import { Testimonials } from "@/components/landing/Testimonials";
import { SecurityTesting } from "@/components/landing/SecurityTesting";
import { Evidence } from "@/components/landing/Evidence";
import { NetworkChoice } from "@/components/landing/NetworkChoice";
import { Figure } from "@/components/content-page/Blocks";
import { TechStack } from "@/components/landing/TechStack";
import { Audience } from "@/components/landing/Audience";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { Reveal } from "@/components/landing/Reveal";
import { BackToTop } from "@/components/landing/BackToTop";
import { createMetadata } from "@/config/metadata";

const heroVideo = "/media/hero-bg.mp4";
const heroSide = "/media/cta-bg.webp";

export const generateMetadata = () =>
  createPageMetadata({
    title: "Blockchain Development Company | Clickmasters",
    description:
      "Blockchain development company building custom smart contracts, dApps, wallets and private enterprise networks, from architecture to launch and support.",
    path: "/",
    image: heroSide,
  });

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <TrustedMarquee />
        <Reveal className="cv-auto">
          <ProductionIntro />
        </Reveal>
        <Reveal className="cv-auto">
          <Services />
        </Reveal>
        <Reveal className="cv-auto">
          <Dominate />
        </Reveal>
        <Reveal className="cv-auto">
          <Benefits />
        </Reveal>
        <Reveal className="cv-auto">
          <WhyChooseAgency />
        </Reveal>
        <Reveal className="cv-auto">
          <Audience />
        </Reveal>
        <Reveal className="cv-auto">
          <Portfolio />
        </Reveal>
        <Reveal className="cv-auto">
          <Comparison />
        </Reveal>
        <Reveal className="cv-auto">
          <Process />
        </Reveal>
        <Reveal className="cv-auto">
          <SecurityTesting
            figure={
              <Figure
                block={{
                  t: "img",
                  src: "/images/blockchain-development-services/smart-contract-security-layers.webp",
                  alt: "Smart contract security layers: secure design, coding, testing, audit and monitoring",
                  w: 1600,
                  h: 900,
                }}
              />
            }
          />
        </Reveal>
        <Reveal className="cv-auto">
          <Testimonials />
        </Reveal>
        <Reveal className="cv-auto">
          <Evidence />
        </Reveal>
        <Reveal className="cv-auto">
          <TechStack />
        </Reveal>
        <Reveal className="cv-auto">
          <NetworkChoice
            figure={
              <Figure
                block={{
                  t: "img",
                  src: "/images/blockchain-development-services/blockchain-network-comparison.webp",
                  alt: "Comparison of public, Layer 2 and permissioned blockchain networks by openness and privacy",
                  w: 1600,
                  h: 900,
                }}
              />
            }
          />
        </Reveal>
        <Reveal className="cv-auto">
          <FAQ />
        </Reveal>
        <Reveal className="cv-auto">
          <FinalCTA />
        </Reveal>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
