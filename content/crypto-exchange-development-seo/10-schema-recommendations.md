# 10 — Structured Data Recommendations

## Summary

| Schema | Use? | Why | Required / key properties | Needs verification |
|---|---|---|---|---|
| **WebPage** | Yes | Ties the page's nodes together | `@id`, `url`, `name`, `isPartOf`, `about`, `breadcrumb` | `dateModified` must be the real publish date |
| **Service** | Yes. **Replace the current node** | The page describes a professional service | `name`, `serviceType`, `provider`, `description`, `url` | `areaServed` (currently "United States": confirm). The catalogue shouldn't list services marked `[CONFIRM]` until confirmed |
| **Organization** | Yes. Reference the site-wide `#organization` node | Already in place. Don't duplicate it | `name`, `url`, `logo` | `sameAs`, `address` and `foundingDate` only once confirmed |
| **BreadcrumbList** | Yes. Keep the existing one | Matches the visible breadcrumb | `itemListElement` with position/name/item | — |
| **FAQPage** | Optional | Valid only if all 14 Q&As are visible on the page, word for word. **Google limited FAQ rich results (Aug 2023) to well-known government and health sites**, so don't expect a rich result. Check the current guidance: https://developers.google.com/search/docs/appearance/structured-data/faqpage | `mainEntity` Questions with `acceptedAnswer` | **The licensing FAQ needs legal review before it's marked up** |
| Review / AggregateRating | **No** | No verified reviews. Self-serving review markup isn't eligible | — | — |
| Offer with price | **No** | No published prices | — | — |
| SoftwareApplication / Product | **No** | ClickMasters sells a development service, not a licensed exchange product (unless confirmed otherwise) | — | — |
| HowTo | **No** | Deprecated rich result, and not a how-to page | — | — |

**Current markup problems:**
- The Service `description` says "FinCEN-compliant KYC/AML integration", which is a misleading regulatory implication.
- `serviceType` is just "Services".
- The FAQPage contains the outdated licensing answer ("49 states", fees, timelines) and the unverified timelines.

**Replace all three.**

## 1. Page `@graph` (WebPage + BreadcrumbList + Service)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://clickmastersblockchaintechnologies.com/services/crypto-exchange-development#webpage",
      "url": "https://clickmastersblockchaintechnologies.com/services/crypto-exchange-development",
      "name": "Crypto Exchange Development Company | CEX, DEX & Hybrid",
      "description": "Crypto exchange development for CEX, DEX and hybrid platforms: matching engines, ledgers, wallet custody, trading APIs and apps. Book an architecture call.",
      "inLanguage": "en-US",
      "isPartOf": { "@id": "https://clickmastersblockchaintechnologies.com/#website" },
      "about": { "@id": "https://clickmastersblockchaintechnologies.com/services/crypto-exchange-development#service" },
      "breadcrumb": { "@id": "https://clickmastersblockchaintechnologies.com/services/crypto-exchange-development#breadcrumb" },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://clickmastersblockchaintechnologies.com/media/crypto-exchange-architecture.webp"
      },
      "dateModified": "2026-12-01"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://clickmastersblockchaintechnologies.com/services/crypto-exchange-development#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://clickmastersblockchaintechnologies.com/service" },
        { "@type": "ListItem", "position": 3, "name": "Crypto Exchange Development", "item": "https://clickmastersblockchaintechnologies.com/services/crypto-exchange-development" }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://clickmastersblockchaintechnologies.com/services/crypto-exchange-development#service",
      "name": "Crypto Exchange Development",
      "serviceType": "Cryptocurrency exchange software development",
      "description": "Design and development of centralized, decentralized and hybrid cryptocurrency exchange software: matching engines and order books, double-entry ledgers, wallet and withdrawal infrastructure, trading APIs, web, mobile and admin applications, and integrations with KYC/AML, custody, liquidity and payment providers.",
      "url": "https://clickmastersblockchaintechnologies.com/services/crypto-exchange-development",
      "provider": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" },
      "areaServed": { "@type": "Country", "name": "United States" },
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Crypto exchange founders, fintech companies, brokerages and trading businesses"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Crypto exchange development services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Centralized exchange (CEX) development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Decentralized exchange (DEX) development", "url": "https://clickmastersblockchaintechnologies.com/services/defi-development-company" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Matching engine and order book development", "url": "https://clickmastersblockchaintechnologies.com/process/crypto-exchange-matching-engine" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Exchange wallet and custody infrastructure", "url": "https://clickmastersblockchaintechnologies.com/services/crypto-exchange-cold-storage" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "KYC/AML provider integration", "url": "https://clickmastersblockchaintechnologies.com/services/crypto-exchange-kyc-aml" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Trading API development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Exchange web, mobile and admin applications" } }
        ]
      }
    }
  ]
}
```

**Catalogue notes:**
- Hybrid, P2P, OTC and derivatives are **deliberately left out** until confirmed. Add them once ClickMasters confirms them.
- `areaServed`: confirm, or remove if ClickMasters serves clients internationally.
- The KYC/AML item is worded as "provider integration", not "compliance".

## 2. Organization

Reuse the single site-wide node. The improved version is in `web3-development-company-seo/08-schema-recommendations.md` §2. Don't repeat it on every page. Add `sameAs`, `address`, `foundingDate` and `numberOfEmployees` only after confirmation. **Don't** add `hasCredential`, `award` or certification properties.

## 3. FAQPage (optional)

Use the exact visible Q&As from 07, with `[CONFIRM]` and `[LEGAL REVIEW]` markers removed and the wording approved. Example with 2 of the 14:

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://clickmastersblockchaintechnologies.com/services/crypto-exchange-development#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How does a crypto exchange matching engine work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It keeps an order book for each market in memory and processes orders one at a time in a strict sequence. A new order is matched against the best opposite price. Within each price level, earlier orders fill first (price-time priority). Any remainder rests on the book or is cancelled. Every input is journaled, so the engine's state can be rebuilt exactly after a failure."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between a CEX and a DEX?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A centralized exchange matches orders in its own engine and holds customer assets, recording balances in an internal ledger. A decentralized exchange executes trades through smart contracts while users keep custody in their own wallets. A CEX offers speed and a familiar experience but carries custody and compliance responsibility. A DEX reduces custody risk but adds smart contract risk, gas costs and exposure to front-running."
      }
    }
  ]
}
```

**Don't include the licensing FAQ in markup until legal review is complete.**

## 4. Validation

1. Both JSON blocks above were parsed successfully as JSON (syntax check, 30 Nov 2026).
2. Run the Google Rich Results Test and the Schema.org validator after deployment.
3. Use exactly one Service node and one BreadcrumbList on the page. Remove the old scripts.
4. Check every `@id` reference resolves.
5. Check the FAQ markup matches the visible text.
