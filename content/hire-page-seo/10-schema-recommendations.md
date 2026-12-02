# 10 — Schema Recommendations

## 1. Current structured data on `/hire` (rendered locally, 2 Dec 2026)

- `Organization`, `WebSite`, `BreadcrumbList` (Home › Hire), `ImageObject`.
- No `Service`, `ItemList` or `FAQPage`.

## 2. Suitable types

| Type | Use? | Why |
|---|---|---|
| **WebPage** (or CollectionPage) | Yes | Describes the page; links breadcrumb and main entity |
| **Service** | Yes | The page offers a service: engaging blockchain developers through defined models. Use only visible, corroborated facts |
| **ItemList** (hiring guides) | Yes | Mirrors the visible library of guide links |
| **BreadcrumbList** | Yes (keep) | Matches the visible breadcrumb |
| **FAQPage** | Optional | Valid if it matches the visible FAQ verbatim, but **Google stopped showing FAQ rich results for all sites from 7 May 2026**. Low value |
| **JobPosting** | **No** | The page offers developers to clients. It is not a vacancy. JobPosting would be misleading and against Google's guidelines |
| **Offer / price / AggregateRating / Review** | No | No verified prices, ratings or reviews |
| **Person** (developers) | No | No real, consented profiles exist on the page |

## 3. Recommended JSON-LD

The Service lists only the two corroborated models. Add "Dedicated blockchain developer" to `hasOfferCatalog` only if CONFIRM-2 is approved. `areaServed` is omitted (team location and coverage are unconfirmed). The ItemList includes the 18 guides currently in the library; keep it in sync with `getHireCards()`. The JSON has been validated.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://clickmastersblockchaintechnologies.com/hire#webpage",
      "url": "https://clickmastersblockchaintechnologies.com/hire",
      "name": "Hire Blockchain Developers & Dedicated Teams",
      "description": "Hire blockchain developers through a dedicated team or a fixed-scope project. See the roles we cover, how engagements work and what to send to get started.",
      "inLanguage": "en-US",
      "isPartOf": { "@id": "https://clickmastersblockchaintechnologies.com/#website" },
      "breadcrumb": { "@id": "https://clickmastersblockchaintechnologies.com/hire#breadcrumb" },
      "mainEntity": { "@id": "https://clickmastersblockchaintechnologies.com/hire#service" },
      "hasPart": { "@id": "https://clickmastersblockchaintechnologies.com/hire#hiring-guides" }
    },
    {
      "@type": "Service",
      "@id": "https://clickmastersblockchaintechnologies.com/hire#service",
      "name": "Hire blockchain developers",
      "serviceType": "Blockchain development team engagement",
      "description": "Engage blockchain developers as a dedicated team or for a fixed-scope project, under an NDA, with an agreed scope and independent smart contract audits.",
      "url": "https://clickmastersblockchaintechnologies.com/hire",
      "provider": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Ways to engage blockchain developers",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Dedicated blockchain development team" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Fixed-scope blockchain project" } }
        ]
      }
    },
    {
      "@type": "ItemList",
      "@id": "https://clickmastersblockchaintechnologies.com/hire#hiring-guides",
      "name": "Blockchain hiring guides by role",
      "itemListOrder": "https://schema.org/ItemListUnordered",
      "numberOfItems": 18,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-blockchain-developer" },
        { "@type": "ListItem", "position": 2, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-solidity-developer" },
        { "@type": "ListItem", "position": 3, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-smart-contract-developer" },
        { "@type": "ListItem", "position": 4, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-web3-developer" },
        { "@type": "ListItem", "position": 5, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-defi-developer" },
        { "@type": "ListItem", "position": 6, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-solana-developer" },
        { "@type": "ListItem", "position": 7, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-nft-developer" },
        { "@type": "ListItem", "position": 8, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-polkadot-developer" },
        { "@type": "ListItem", "position": 9, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-hyperledger-developer" },
        { "@type": "ListItem", "position": 10, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-hyperledger-fabric-developer" },
        { "@type": "ListItem", "position": 11, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-enterprise-blockchain-developer" },
        { "@type": "ListItem", "position": 12, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-smart-contract-auditor" },
        { "@type": "ListItem", "position": 13, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-crypto-exchange-developer" },
        { "@type": "ListItem", "position": 14, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-crypto-exchange-engineering-team" },
        { "@type": "ListItem", "position": 15, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-gamefi-developer" },
        { "@type": "ListItem", "position": 16, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-security-token-developer" },
        { "@type": "ListItem", "position": 17, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-defi-protocol-developer" },
        { "@type": "ListItem", "position": 18, "url": "https://clickmastersblockchaintechnologies.com/hire/hire-blockchain-developer-startup" }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://clickmastersblockchaintechnologies.com/hire#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/" },
        { "@type": "ListItem", "position": 2, "name": "Hire", "item": "https://clickmastersblockchaintechnologies.com/hire" }
      ]
    }
  ]
}
```

## 4. Implementation notes

| Item | Owner |
|---|---|
| Generate the ItemList from `getHireCards()` so it always matches the visible library. If consolidation removes guides, the list updates automatically | Developer |
| On `/hire/page/2`, either omit the ItemList or list only that page's items. Keep the Service node only on page 1 to avoid duplicate service entities | Developer |
| Add the dedicated-developer Offer only after CONFIRM-2 | Client + developer |
| Don't add `areaServed`, prices or ratings without confirmed facts | — |
| Validate with https://validator.schema.org/ | Developer |
