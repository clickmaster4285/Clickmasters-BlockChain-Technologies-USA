# 09 — On-Page SEO and Internal Links

## On-page
- One H1 (from pages.mjs `h1`), 15 H2s, 5 FAQ H3s; FAQ is emitted by the content-page system.
- Canonical, Open Graph, Article/BlogPosting schema and breadcrumbs come from the site's content-page and blog layout (BreadcrumbJsonLd is site-wide; nothing added).
- Indexable; included in the blogs sitemap through `data/content-pages/paths.json` and `data/blogs.ts`.

## Internal links out (all destinations checked)

| Anchor | Destination | Where |
|---|---|---|
| blockchain development for real estate agents | /services/blockchain-development-real-estate-agents | Integration H2 (primary contextual link) |
| custom property verification systems | /services/blockchain-development-real-estate-agents | Final CTA |
| Blockchain for real estate agents and brokerages | /services/blockchain-development-real-estate-agents | Related list |
| real estate blockchain development | /industries/blockchain-development-real-estate | vs Title Search H2 |
| guide to tokenizing real estate | /howto/how-to-tokenize-real-estate | Can/Cannot H2 |
| smart contract escrow case study | /case-studies/case-study-smart-contract-escrow-real-estate | Agents H2 |
| whether a business needs blockchain | /blogs/does-my-business-need-blockchain | When to consider H2 |
| Talk to our team / Discuss Your Project | /contact | Mid and final CTA |

## Internal links in
- /services/blockchain-development-real-estate-agents → Related list: "Blockchain property records" (one line added to its 11-page-content.md).
- /blogs listing via data/blogs.ts (services rail: agents service, real estate hub).
