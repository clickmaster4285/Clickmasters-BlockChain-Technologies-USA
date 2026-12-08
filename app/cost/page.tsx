import { createPageMetadata } from "@/lib/cms/page-metadata";
import { Navbar } from "@/components/landing/Navbar";
import KeywordSupplement from "@/components/keyword-supplement/KeywordSupplement";
import { Footer } from "@/components/landing/Footer";
import { getCostCards } from "@/data/costs";
import CostCard from "@/components/cost/CostCard";
import HubHero, { HubCTA, HUB_PAGE_CLASS } from "@/components/hub/HubHero";

export const generateMetadata = () =>
  createPageMetadata({
    title: "Blockchain Development Cost Guides | Clickmasters",
    description:
      "Indicative pricing for smart contracts, DeFi, NFTs, crypto exchanges, wallets, tokenization, and enterprise blockchain projects — broken down by scope, phase, and audit cost.",
    path: "/cost",
  });

export default function CostIndexPage() {
  const cards = getCostCards();

  return (
    <div className={HUB_PAGE_CLASS}>
      <Navbar />
      <main>
        <HubHero
          breadcrumbs={[{ label: "Cost" }]}
          pill="Pricing, not guesswork"
          title="What blockchain projects actually cost"
          lead={
            <p>
              Explore indicative ranges for smart contracts, DeFi, NFTs,
              exchanges, wallets, tokenization, and more. Pick a category below
              for a breakdown of the factors that affect project scope and cost.
            </p>
          }
        />

        <section className="py-14 lg:py-20">
          <div className="site-container px-6">
            <h2 className="sr-only">All blockchain cost guides</h2>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map((card, i) => (
                <li key={card.slug}>
                  <CostCard card={card} index={i} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white py-14 lg:py-20">
          <div className="site-container px-6">
            <KeywordSupplement
              path="/cost"
              schema
              className="mx-auto max-w-5xl"
            />
            <HubCTA className="mt-12" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
