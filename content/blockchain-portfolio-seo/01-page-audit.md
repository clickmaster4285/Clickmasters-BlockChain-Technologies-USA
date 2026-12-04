# 01 — Page Audit: /portfolio

**Audited:** 4 December 2026

## 1. Current state

| Item | Finding |
|---|---|
| URL | No page existed. The navbar "Portfolio" link pointed to `/#work`, a homepage anchor |
| Homepage section | `components/landing/Portfolio.tsx`: four concept builds (Aurora Lending, Stratos NFT Marketplace, Nexus Wallet, Quorum DAO) with screenshots in `public/media/portfolio/` and placeholder data |
| Indexable content | None of its own. Anchor links share the homepage URL, title and intent, so "blockchain development portfolio" had no landing page |
| Schema / OG | Homepage only |
| Nav badge | "Illustrative" (nav-config.ts) |

## 2. Problems

1. **No URL to rank or link to.** `/#work` cannot rank separately from the homepage.
2. **Concept builds presented without context.** Named products with screenshots read as client products; they are design references.
3. **No link to the 20 client case studies**, which are the real evidence (company confirmation, 4 Dec 2026).
4. **No chains, delivery or evaluation information**, which buyers compare across vendor portfolios.

## 3. Decision

Create `/portfolio` as a content page: product types linked to the case studies, the four concept builds labeled as design references, chains, delivery, an evaluation checklist and FAQs. Point the navbar at it.
