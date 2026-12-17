# 09 — Structured Data Recommendations

## Summary

| Schema | Use it? | Why |
|---|---|---|
| Organization | Yes. Reference the site-wide `#organization` node | Already in place. Add `sameAs` only for profiles that really exist |
| WebPage | Yes | Ties the page's nodes together |
| **Service** | Yes. **Replace the current node** | The current name is the old H1, `serviceType` is just "Services", and the description promises "royalty enforcement systems" |
| BreadcrumbList | Yes. Keep the current one | It matches the breadcrumb shown on the page |
| FAQPage | Optional. It's valid, but **don't expect a rich result** | Since August 2023, Google shows FAQ rich results only for well-known government and health sites. Use it only if all 16 Q&As appear on the page word for word. Recheck the policy first: https://developers.google.com/search/docs/appearance/structured-data/faqpage |
| Review / AggregateRating | **No** | No verified reviews. Self-serving review markup isn't eligible |
| Offer with price | **No** | No published prices |
| HowTo | **No** | Rich result deprecated, and the page describes a service, not a how-to |

**Encoding check:** the current names contain an em dash (`—`). Confirm the build outputs UTF-8 so it doesn't render as `�`, or use a plain pipe or hyphen in names.

## 1. Page `@graph`

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://clickmastersblockchaintechnologies.com/services/nft-development-company#webpage",
      "url": "https://clickmastersblockchaintechnologies.com/services/nft-development-company",
      "name": "NFT Development Company | Custom NFT Services | ClickMasters",
      "description": "NFT development company building ERC-721/1155 contracts, minting sites, marketplaces and utility NFTs for tickets, loyalty and games. Book a free call.",
      "inLanguage": "en-US",
      "isPartOf": { "@id": "https://clickmastersblockchaintechnologies.com/#website" },
      "about": { "@id": "https://clickmastersblockchaintechnologies.com/services/nft-development-company#service" },
      "breadcrumb": { "@id": "https://clickmastersblockchaintechnologies.com/services/nft-development-company#breadcrumb" },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://clickmastersblockchaintechnologies.com/media/nft-marketplace-architecture.webp"
      },
      "dateModified": "2026-12-01"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://clickmastersblockchaintechnologies.com/services/nft-development-company#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://clickmastersblockchaintechnologies.com/service" },
        { "@type": "ListItem", "position": 3, "name": "NFT Development Company", "item": "https://clickmastersblockchaintechnologies.com/services/nft-development-company" }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://clickmastersblockchaintechnologies.com/services/nft-development-company#service",
      "name": "NFT Development Services",
      "serviceType": "NFT development",
      "description": "Custom NFT development: ERC-721, ERC-721A and ERC-1155 smart contracts, minting platforms, collection and generative art pipelines, NFT marketplaces, utility NFTs for ticketing, membership and loyalty, metadata and decentralized storage, wallet onboarding, security testing and post-launch maintenance.",
      "url": "https://clickmastersblockchaintechnologies.com/services/nft-development-company",
      "provider": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" },
      "areaServed": { "@type": "Country", "name": "United States" },
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Brands, game studios, event organisers, creators and enterprises building NFT products"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "NFT development services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "NFT smart contract development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "NFT minting platform development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "NFT collection and generative art development", "url": "https://clickmastersblockchaintechnologies.com/services/nft-art-platform-development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "NFT launchpad development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "NFT marketplace development", "url": "https://clickmastersblockchaintechnologies.com/services/nft-marketplace-smart-contract" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Utility NFTs for ticketing, membership and loyalty" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Enterprise NFT solutions" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "NFT gaming assets" } }
        ]
      }
    }
  ]
}
```

Notes:
- `areaServed` uses "United States", which matches the current markup. `[CONFIRM]` whether ClickMasters serves clients internationally. If it does, remove the field or list the actual regions.
- The `Offer` entries have no price. That's valid and doesn't imply pricing.
- Set `dateModified` to the date the page is actually published.

## 2. Organization

Reuse the improved Organization node from the Web3 package (`web3-development-company-seo/08-schema-recommendations.md` §2). It's a single site-wide node, so don't repeat it on each page. Add `sameAs`, `address` and `foundingDate` only after they're confirmed.

## 3. FAQPage (optional)

Use the 16 questions and answers from 06, word for word. Remove any `[CONFIRM]` text first. Here are the first two:

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://clickmastersblockchaintechnologies.com/services/nft-development-company#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What does an NFT development company do?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "An NFT development company designs and builds the software behind NFT products. That includes smart contracts that create and govern tokens, minting websites, marketplaces, the metadata and storage that give tokens their content, wallet onboarding, and the security testing and support around them. A good one also helps you decide whether NFTs fit your product at all."
      }
    },
    {
      "@type": "Question",
      "name": "What is ERC-2981?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ERC-2981 is a standard that lets an NFT contract report what royalty should be paid on a sale, and to whom. Marketplaces can read it, but they choose whether to pay it. The standard only provides the information."
      }
    }
  ]
}
```

**Replace the current FAQPage markup.** It contains the two FAQs being removed: the "zero gas fees" claim and the "OpenSea clone" pricing.

## 4. Validation

1. Run the Google Rich Results Test and the Schema.org validator.
2. Check the page has exactly **one** Service node and **one** BreadcrumbList. Remove the old scripts.
3. Check every `@id` resolves.
4. Check the FAQ markup matches the text shown on the page.
