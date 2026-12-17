# 09 — Structured Data Recommendations

**Principles**
- Mark up only what is visible on the page.
- No ratings, reviews, prices, awards, addresses or founding dates are included, because none were verified for ClickMasters.
- Values marked `[CONFIRM]` must be filled in or removed before publishing.
- Validate with the Schema.org validator and Google's Rich Results Test after implementation.

Recommended implementation: one `<script type="application/ld+json">` block using `@graph`, so the entities reference each other by `@id`.

---

## 1. Recommended JSON-LD (`@graph`)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://clickmastersblockchaintechnologies.com/#organization",
      "name": "ClickMasters Blockchain Technologies",
      "alternateName": "ClickMasters",
      "url": "https://clickmastersblockchaintechnologies.com/",
      "logo": "https://clickmastersblockchaintechnologies.com/[CONFIRM-logo-path].png",
      "description": "Blockchain and Web3 development company engineering decentralized infrastructure for founders, protocols and enterprises.",
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "sales",
        "url": "https://clickmastersblockchaintechnologies.com/contact",
        "areaServed": "US"
      },
      "sameAs": [
        "[CONFIRM: official LinkedIn / X / GitHub / Clutch profile URLs, or remove this property]"
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://clickmastersblockchaintechnologies.com/services/dapp-development#webpage",
      "url": "https://clickmastersblockchaintechnologies.com/services/dapp-development",
      "name": "DApp Development Services | Production-Grade UX | ClickMasters",
      "description": "DApp development from smart contracts to wallet onboarding. ClickMasters builds decentralized apps with clear transactions, fast data and production-grade UX.",
      "isPartOf": { "@id": "https://clickmastersblockchaintechnologies.com/#website" },
      "about": { "@id": "https://clickmastersblockchaintechnologies.com/services/dapp-development#service" },
      "breadcrumb": { "@id": "https://clickmastersblockchaintechnologies.com/services/dapp-development#breadcrumb" },
      "inLanguage": "en-US"
    },
    {
      "@type": "WebSite",
      "@id": "https://clickmastersblockchaintechnologies.com/#website",
      "url": "https://clickmastersblockchaintechnologies.com/",
      "name": "ClickMasters Blockchain Technologies",
      "publisher": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" }
    },
    {
      "@type": "Service",
      "@id": "https://clickmastersblockchaintechnologies.com/services/dapp-development#service",
      "name": "DApp Development",
      "serviceType": "Decentralized application development",
      "description": "Full-stack decentralized application development: smart contracts, Web3 frontend and backend, wallet integration, blockchain indexing, testing, deployment and maintenance, with a focus on production-grade user experience.",
      "provider": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" },
      "url": "https://clickmastersblockchaintechnologies.com/services/dapp-development",
      "areaServed": "[CONFIRM: e.g. \"US\" or \"Worldwide\"]",
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Web3 startups, DeFi and NFT teams, fintechs and enterprises"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "DApp Development Services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom and full-stack DApp development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Smart contract development and integration" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Web3 frontend development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Web3 backend development and blockchain indexing" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Wallet integration and account abstraction" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "DeFi DApp development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "NFT DApp development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "DAO and governance applications" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Enterprise DApp development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Multi-chain DApp development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Mobile DApp development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "DApp review, takeover and maintenance" } }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://clickmastersblockchaintechnologies.com/services/dapp-development#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://clickmastersblockchaintechnologies.com/service" },
        { "@type": "ListItem", "position": 3, "name": "DApp Development", "item": "https://clickmastersblockchaintechnologies.com/services/dapp-development" }
      ]
    }
  ]
}
```

**Notes**
- The `Offer` items carry **no price**. That is valid, and it avoids fabricating pricing.
- No `aggregateRating` or `review`: none are verified, and self-serving review markup on a service page is not eligible for review rich results anyway.
- If the site already outputs an `Organization` node sitewide, reuse its `@id` instead of duplicating it.
- `areaServed: "US"` in the ContactPoint reflects the homepage's "USA" positioning. **[CONFIRM]** whether ClickMasters serves clients internationally.

---

## 2. FAQPage — optional, low priority

**Current search-engine guidelines:** since August 2023, Google shows FAQ rich results only for well-known, authoritative government and health websites. A commercial service page like this one will very likely **not** receive an FAQ rich result.

**Recommendation:**
- Adding FAQPage markup is *permitted*, because the 15 Q&As are visible on the page. But it is not expected to produce a rich result in Google.
- It can still help other consumers of structured data understand the content (for example Bing, or AI-driven search features).
- If added, each `text` value must match the visible answer exactly. Keep it maintained; an outdated FAQ schema is worse than none.

Example, first two questions only. Extend with all 15 visible Q&As if implemented:

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://clickmastersblockchaintechnologies.com/services/dapp-development#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is DApp development?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "DApp development is the process of building a decentralized application: designing and writing its smart contracts, building the web or mobile interface, integrating wallets, adding off-chain services such as indexers and APIs, then testing, deploying and maintaining the whole system."
      }
    },
    {
      "@type": "Question",
      "name": "What is a decentralized application?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A decentralized application is software whose core logic runs in smart contracts on a blockchain network instead of on a single company's servers. Users interact through a normal interface and authenticate with a crypto wallet rather than a username and password."
      }
    }
  ]
}
```

---

## 3. Schema types deliberately not used

| Type | Reason |
|---|---|
| `AggregateRating` / `Review` | No verified reviews; would be fabrication |
| `LocalBusiness` / `PostalAddress` | No verified address |
| `Offer.price` / `PriceSpecification` | No confirmed DApp pricing |
| `award`, `foundingDate`, `numberOfEmployees` | Not verified |
| `HowTo` | Google deprecated HowTo rich results; the process section is a service description, not instructions |
| `SoftwareApplication` | The page sells a service, not a software product |
