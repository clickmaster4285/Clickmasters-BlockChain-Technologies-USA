# 01 — Page Audit: /case-studies

**Audited:** 4 December 2026, local render on port 3000 and source (`app/case-studies/page.tsx`, `data/case-studies.js`, `components/case-studies/*`, `app/case-studies/[slug]/page.tsx`).

## 1. Live metadata

| Element | Value | Issue |
|---|---|---|
| Title | Blockchain Case Studies \| Clickmasters | 38 chars; acceptable, no qualifier |
| Meta description | Explore blockchain case studies across DeFi, tokenization, supply chain, payments, smart contracts, and enterprise systems. | 121 chars; a topic list; no statement of what the examples are |
| H1 | Blockchain case studies | Keyword match |
| Canonical | /case-studies | OK |
| OG image | /media/hero.webp (site default) | Not page-specific |
| Schema | Organization, WebSite, BreadcrumbList | No FAQPage, no ItemList |
| Pagination | Featured card + 9 per page; `/case-studies/page/2` and `/page/3` | Splits a 20-item library over three URLs |

## 2. Content inventory

- About **110 words of hub copy** (646 in the render, mostly card excerpts).
- A stats row: "20+ Documented case studies", "$48M Largest TVL result", "94% Cost reduction shown", "0 Critical launch incidents".
- One featured card (DeFi Arbitrum launch) and 9 cards per page showing industry, service, "Result" and "Timeline".
- No intro on how the examples were produced, no sources, no FAQs.

## 3. Status of the case studies, and data points to check

**Status update (7 December 2026, audit fix BCT-07):** on 4 December 2026 the company said all 20 case studies are real client projects, but no project records are in the repository, every detail page and the site navigation label them illustrative, and the December audit asked that unsupported results not be presented as client work. The hub, titles and descriptions now present them as illustrative scenarios with modeled figures. If the projects are confirmed with records (client permission, contract addresses, audit reports), revert the "illustrative" wording commit and update the detail-page notice at the same time.

This conflicts with what the site says elsewhere, which needs updating once confirmed in writing:
- Each detail page shows "Illustrative case study: this scenario and its reported metrics are examples only and are not verified client results" (`app/case-studies/[slug]/page.tsx`).
- The rewritten startups, DeFi, finance and other industry pages link the studies as "illustrative" examples.

Points in the data worth checking against project records before relying on them:

| Pattern | Examples |
|---|---|
| All 20 entries dated 2025-06-23 and credited to "ClickMasters Team" | Every entry; real project dates would help freshness and credibility |
| The same figure in unrelated projects | "$84,000 annual audit cost" (pharma, automotive); "340" (340% repeat visits, 340 investors, 340 contractors); "+8% price premium" (luxury goods, carbon credits); "4-minute distributions" and "$1,000 minimum, down from $250,000" (both real estate studies) |
| Near-duplicate studies | Two real estate tokenizations; two cross-border payment studies; two Arbitrum yield vaults |
| Internal inconsistency | "Tokenized Real Estate Fund — $2M Raised" vs "tokenized a $2.4M multifamily property" |
| Named third-party firm | "Trail of Bits audit" (DeFi Arbitrum launch). Trail of Bits publishes most of its reports; linking the report, with the client's permission, would turn this into strong evidence. Without permission, consider "an independent audit firm" |

## 4. Data defects shown on the live hub

`data/case-studies.js` derives `result`, `resultLabel` and `duration` with regular expressions (`detectResult`, `detectDuration`). They fail on several entries, and the hub prints the output:

| Study | Field shown on the hub |
|---|---|
| supply-chain-blockchain-pharma | Result "7 month 10. payback"; timeline "5 day" |
| manufacturing-supply-chain-blockchain | Result "3 month 11. payback" |
| smart-contract-escrow-real-estate | Result "$92 ,000 development" |
| gamefi-tokenomics-bear-market | Timeline "000 month"; result label "000 month A mobile RPG with 50,ly active players …" |
| blockchain-settlement-financial-services, stablecoin-payroll, defi-lending, government-procurement, clinical-trial, token-launch | Timeline shows the reading time ("8 min read", "6 min read") |
| carbon-credit-tokenization | Result "8% + price premium" |

The same file also exports 8 location pages (`blockchain-development-company-chicago` etc.) in the `comparisons` array that the filter discards; harmless but confusing.

## 5. Heading tree (rendered)

```
H1 Blockchain case studies
  H2 (featured) DeFi Protocol Launch — $15M TVL in 90 Days on Arbitrum
  H2 Browse blockchain case studies
  H2 × 9 card titles
  H2 site section index
```

## 6. Keep / fix / remove

| Item | Action |
|---|---|
| URL, H1 keyword | Keep |
| 20 detail pages | Keep; their "illustrative" notices are not edited in this task and need the company's go-ahead to remove |
| Stats row | Replace: "$48M Largest TVL result" and "0 Critical launch incidents" mix one project's figure with a portfolio-wide claim; replaced by a selected-results table that names the project each figure comes from |
| Result and timeline fields on cards | Remove from the hub until the extraction is fixed |
| Pagination | One page, grouped by industry; `/case-studies/page/N` redirects to `/case-studies` |
| Hub copy | Replace with client-project framing, a selected-results table, a sourced section on public deployments and a vendor-verification checklist |
