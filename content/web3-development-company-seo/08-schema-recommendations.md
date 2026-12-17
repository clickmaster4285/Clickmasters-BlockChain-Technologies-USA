# 08 — Structured Data Recommendations

## Summary

| Schema | Recommend? | Why |
|---|---|---|
| **Organization** | Yes. Keep the existing site-wide `#organization` node and reference it by `@id` | The page already has it. Add `sameAs` only for profiles that really exist. |
| **WebPage** | Yes | Ties the Service, the breadcrumb and the dates together. |
| **Service** | Yes. Replace the current node | The current `name` is the old H1 with a broken character (`�`), and `serviceType` is just "Services". |
| **BreadcrumbList** | Yes. Keep the current one | It already matches the visible breadcrumb (Home › Services › Web3 Development Company). |
| **FAQPage** | Optional. Valid, but **don't expect a rich result** | Since Google's August 2023 change, FAQ rich results only show for well-known, authoritative government and health sites. The markup is still valid and other consumers can read it, but it won't produce a SERP feature here. Use it only if all 14 Q&As are visible on the page, word for word. Recheck Google's current documentation before relying on it: https://developers.google.com/search/docs/appearance/structured-data/faqpage |
| Review / AggregateRating | **No** | There are no verified first-party reviews on the page. Google doesn't allow self-serving review markup for your own organization. |
| Offer / price | **No** | No published prices. |
| HowTo | **No** | Google has deprecated HowTo rich results, and the process section describes a service, not a how-to task. |

**Fix the encoding bug.** The live JSON-LD and the `<title>` contain `�` where an em dash should be. Make sure the build outputs UTF-8, or use a plain hyphen or pipe in names.

---

## 1. Combined JSON-LD (`@graph`) for the page

Replace the page-specific BreadcrumbList, Service and FAQPage scripts with this single block. Keep the site-wide Organization and WebSite nodes as they are.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://clickmastersblockchaintechnologies.com/services/web3-development-company#webpage",
      "url": "https://clickmastersblockchaintechnologies.com/services/web3-development-company",
      "name": "Web3 Development Company | Full-Stack dApps | ClickMasters",
      "description": "Web3 development company building full-stack dApps: smart contracts, wallet integration, indexing and post-launch support. Book a free strategy call.",
      "inLanguage": "en-US",
      "isPartOf": { "@id": "https://clickmastersblockchaintechnologies.com/#website" },
      "about": { "@id": "https://clickmastersblockchaintechnologies.com/services/web3-development-company#service" },
      "breadcrumb": { "@id": "https://clickmastersblockchaintechnologies.com/services/web3-development-company#breadcrumb" },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://clickmastersblockchaintechnologies.com/media/full-stack-web3-application-architecture.webp"
      },
      "dateModified": "2026-12-01"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://clickmastersblockchaintechnologies.com/services/web3-development-company#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://clickmastersblockchaintechnologies.com/service" },
        { "@type": "ListItem", "position": 3, "name": "Web3 Development Company", "item": "https://clickmastersblockchaintechnologies.com/services/web3-development-company" }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://clickmastersblockchaintechnologies.com/services/web3-development-company#service",
      "name": "Web3 Development Services",
      "serviceType": "Web3 application development",
      "description": "End-to-end Web3 development: architecture and blockchain selection, smart contract development and integration, full-stack dApp development, wallet integration and account abstraction, indexing and backend services, security testing, deployment and post-launch maintenance.",
      "url": "https://clickmastersblockchaintechnologies.com/services/web3-development-company",
      "provider": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" },
      "areaServed": { "@type": "Country", "name": "United States" },
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Startups, blockchain protocols and enterprises building decentralized applications"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Web3 development services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom Web3 product development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Full-stack dApp development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Smart contract development and integration", "url": "https://clickmastersblockchaintechnologies.com/services/smart-contract-development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Web3 wallet integration" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "DeFi development", "url": "https://clickmastersblockchaintechnologies.com/services/defi-development-company" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "NFT platform development", "url": "https://clickmastersblockchaintechnologies.com/services/nft-development-company" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "DAO and governance development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Asset tokenization", "url": "https://clickmastersblockchaintechnologies.com/services/asset-tokenization-platform" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Web3 consulting and architecture", "url": "https://clickmastersblockchaintechnologies.com/services/blockchain-consulting" } }
        ]
      }
    }
  ]
}
```

Notes:
- **`areaServed`**: the current markup and homepage say "United States". `[CONFIRM]` whether ClickMasters serves clients internationally. If it does, remove `areaServed` or list the regions it serves. Don't list countries speculatively.
- **`hasOfferCatalog`**: uses `Offer` wrappers with **no price**. That's valid, and it doesn't imply pricing. If the developer prefers, drop the catalog entirely.
- **DAO**: included, since the 05 draft now presents DAO delivery as a service. Remove it if that's not the case.
- **`dateModified`**: set this to the actual publish date.

## 2. Organization node (site-wide, improved)

Keep the existing `@id`. Only add properties that are true.

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://clickmastersblockchaintechnologies.com/#organization",
  "name": "ClickMasters",
  "alternateName": "ClickMasters Blockchain Technologies",
  "url": "https://clickmastersblockchaintechnologies.com/",
  "logo": {
    "@type": "ImageObject",
    "url": "https://clickmastersblockchaintechnologies.com/media/logo.webp",
    "width": 256,
    "height": 51
  },
  "description": "Blockchain and Web3 development services covering smart contracts, decentralized applications, crypto wallets, and enterprise systems.",
  "email": "sales@clickmastersblockchaintechnologies.com",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "sales",
    "email": "sales@clickmastersblockchaintechnologies.com",
    "url": "https://clickmastersblockchaintechnologies.com/contact"
  }
}
```

**Before adding these, confirm them:**
- `sameAs`: real LinkedIn, X, GitHub and Clutch profile URLs
- `address` / `PostalAddress`
- `foundingDate`
- `numberOfEmployees`
- `telephone`

Don't add any that can't be confirmed.

## 3. FAQPage (optional, only if the FAQ renders visibly)

Use the **exact** questions and answers from section "Frequently Asked Questions" in 05. Here's a template showing the first two entries. The other 12 follow the same pattern.

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://clickmastersblockchaintechnologies.com/services/web3-development-company#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What does a Web3 development company do?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A Web3 development company designs, builds and maintains applications that use blockchain networks. That includes smart contracts, the web or mobile interface users interact with, wallet integration, the indexing and backend services that make the app fast, and the security testing and monitoring around it. A good one will also tell you which parts of your product shouldn't be on a blockchain."
      }
    },
    {
      "@type": "Question",
      "name": "What is Web3 development?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Web3 development is building software where some data and rules are enforced by smart contracts on a public blockchain, and users interact through wallets they control. It combines conventional web development with smart contract engineering, blockchain infrastructure and wallet-based authentication."
      }
    }
  ]
}
```

Rules:
- The markup text must match the visible text.
- Don't mark up questions that aren't shown on the page.
- Don't put promotional claims in answers.
- If the FAQ is edited, update the markup in the same release.

## 4. Validation checklist

1. Run Google Rich Results Test: https://search.google.com/test/rich-results
2. Run the Schema.org validator: https://validator.schema.org/
3. Check there's only **one** BreadcrumbList and **one** Service node per page. The old scripts must be removed, not duplicated.
4. Check there's no `�` anywhere in the JSON-LD.
5. Check all `@id` references resolve to nodes on the page or in the site-wide graph.
