# 11 — Schema Recommendations

## 1. Current structured data on `/solution` (verified from HTML, 2 Dec 2026)

- `Organization` and `WebSite` (site-wide nodes).
- `BreadcrumbList` (Home › Solutions).
- `ImageObject`.
- No `CollectionPage` or `ItemList`.

## 2. Suitable types

| Type | Use? | Why |
|---|---|---|
| **CollectionPage** (a WebPage subtype) | Yes | The page is a curated collection of links to solution pages |
| **ItemList** (as `mainEntity`) | Yes | Mirrors the visible list of 9 need-based categories in order. Each item references a URL that is visible on the page |
| **BreadcrumbList** | Yes (keep) | Matches the visible breadcrumb |
| **Organization / WebSite** | Reference by `@id` | Already defined site-wide |
| **Service** for each category | No | Each service page should describe its own Service. Repeating them here duplicates data and risks inconsistency |
| **FAQPage** | No | The page has no FAQ. Google also stopped showing FAQ rich results for all sites from 7 May 2026 |
| **Review / AggregateRating / Offer** | No | No verified reviews or prices |

**Expected search features:** none guaranteed. ItemList and CollectionPage describe the page for machines. They do not by themselves produce a rich result for this page type.

## 3. Recommended JSON-LD

Uses only visible facts: the URLs and labels in the file 08 draft. Each ItemList item points to the **primary** service link of its category, which is the first link in each card. The JSON has been validated.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://clickmastersblockchaintechnologies.com/solution#webpage",
      "url": "https://clickmastersblockchaintechnologies.com/solution",
      "name": "Blockchain Solutions by Use Case & Industry",
      "description": "Find the blockchain solution that fits your business need, industry or project stage, from smart contracts to tokenization, and see when blockchain isn't needed.",
      "inLanguage": "en-US",
      "isPartOf": { "@id": "https://clickmastersblockchaintechnologies.com/#website" },
      "publisher": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" },
      "breadcrumb": { "@id": "https://clickmastersblockchaintechnologies.com/solution#breadcrumb" },
      "mainEntity": { "@id": "https://clickmastersblockchaintechnologies.com/solution#solutions-by-need" }
    },
    {
      "@type": "ItemList",
      "@id": "https://clickmastersblockchaintechnologies.com/solution#solutions-by-need",
      "name": "Blockchain solutions by business need",
      "itemListOrder": "https://schema.org/ItemListOrderAscending",
      "numberOfItems": 9,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Decide whether blockchain fits — Strategy and consulting", "url": "https://clickmastersblockchaintechnologies.com/services/blockchain-consulting" },
        { "@type": "ListItem", "position": 2, "name": "Automate agreements between parties — Smart contracts", "url": "https://clickmastersblockchaintechnologies.com/services/smart-contract-development" },
        { "@type": "ListItem", "position": 3, "name": "Share trusted records across organizations — Enterprise blockchain", "url": "https://clickmastersblockchaintechnologies.com/services/enterprise-blockchain-solutions" },
        { "@type": "ListItem", "position": 4, "name": "Tokenize real-world assets — Asset tokenization", "url": "https://clickmastersblockchaintechnologies.com/services/asset-tokenization-platform" },
        { "@type": "ListItem", "position": 5, "name": "Hold, send and accept digital assets — Wallets and crypto payments", "url": "https://clickmastersblockchaintechnologies.com/services/crypto-wallet-development" },
        { "@type": "ListItem", "position": 6, "name": "Build decentralized financial products — DeFi protocols", "url": "https://clickmastersblockchaintechnologies.com/services/defi-development-company" },
        { "@type": "ListItem", "position": 7, "name": "Operate a digital-asset trading venue — Crypto exchanges", "url": "https://clickmastersblockchaintechnologies.com/services/crypto-exchange-development" },
        { "@type": "ListItem", "position": 8, "name": "Create digital ownership and Web3 experiences — Web3 apps, NFTs and games", "url": "https://clickmastersblockchaintechnologies.com/services/web3-development-company" },
        { "@type": "ListItem", "position": 9, "name": "Test, secure and launch with confidence — Security, testing and launch readiness", "url": "https://clickmastersblockchaintechnologies.com/services/blockchain-qa-testing-strategy" }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://clickmastersblockchaintechnologies.com/solution#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/" },
        { "@type": "ListItem", "position": 2, "name": "Solutions", "item": "https://clickmastersblockchaintechnologies.com/solution" }
      ]
    }
  ]
}
```

**Optional:** add a second `ItemList` for industries, pointing to the 12 `/industries/*` URLs and the banks page shown on the page. Do this only after the industry list is confirmed (CONFIRM-1) and the duplicate industry trees are consolidated, so the schema points to the surviving URLs.

## 4. Implementation requirements

| Item | Owner |
|---|---|
| Replace or extend the current JSON-LD with the graph above. Keep the site-wide Organization and WebSite nodes with matching `@id`s | Developer |
| Keep the ItemList in sync with the visible cards (same order, names and URLs). Remove items for any category the client doesn't confirm | Developer + client |
| `inLanguage` "en-US" matches the existing WebSite node | Developer to confirm |
| Validate at https://validator.schema.org/ after deployment | Developer |
| No organization address, ratings, certifications or service claims are added | — |
