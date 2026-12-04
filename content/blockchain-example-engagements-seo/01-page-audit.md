# 01 — Page Audit: /example-engagements

**Audited:** 4 December 2026

## 1. Current state

| Item | Finding |
|---|---|
| URL | No page existed. The navbar "Example Engagements" link pointed to `/#example-engagements`, a homepage anchor |
| Homepage section | `components/landing/Testimonials.tsx` (`id="example-engagements"`): six short illustrative scenarios (DeFi lending, real estate tokenization, supply chain, NFT gaming marketplace, logistics ledger, Web3 wallet) |
| Indexable content | None of its own; no scope, team, timeline or budget detail |
| Nav badge | "Illustrative" |

## 2. Problems

1. No URL for "blockchain development engagement" or cost-and-timeline queries.
2. Scenarios are quote-style blurbs without the detail buyers need to plan: team, timeline, deliverables, budget.
3. No explanation of engagement models.

## 3. Decision

Build `/example-engagements` from the six scenarios, each expanded into starting point, scope, how we run it, deliverables and links; add a comparison table, engagement models, inclusions, budget drivers and FAQs.
