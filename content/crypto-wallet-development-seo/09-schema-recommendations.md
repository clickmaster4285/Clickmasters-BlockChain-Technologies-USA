# 09 — Structured Data Recommendations

**Rules applied:**
- Mark up only visible content.
- No ratings, reviews, prices, awards, addresses, certifications, founding dates or licensing claims, because none are verified.
- `[CONFIRM]` placeholders must be filled or removed.

The JSON blocks below were syntax-validated.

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
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "sales",
        "url": "https://clickmastersblockchaintechnologies.com/contact"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://clickmastersblockchaintechnologies.com/#website",
      "url": "https://clickmastersblockchaintechnologies.com/",
      "name": "ClickMasters Blockchain Technologies",
      "publisher": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" }
    },
    {
      "@type": "WebPage",
      "@id": "https://clickmastersblockchaintechnologies.com/services/crypto-wallet-development#webpage",
      "url": "https://clickmastersblockchaintechnologies.com/services/crypto-wallet-development",
      "name": "Crypto Wallet Development | Secure Multi-Chain | ClickMasters",
      "description": "Crypto wallet development for non-custodial, custodial, MPC and smart account wallets, with secure key management, multi-chain support and clear UX.",
      "isPartOf": { "@id": "https://clickmastersblockchaintechnologies.com/#website" },
      "about": { "@id": "https://clickmastersblockchaintechnologies.com/services/crypto-wallet-development#service" },
      "breadcrumb": { "@id": "https://clickmastersblockchaintechnologies.com/services/crypto-wallet-development#breadcrumb" },
      "inLanguage": "en-US"
    },
    {
      "@type": "Service",
      "@id": "https://clickmastersblockchaintechnologies.com/services/crypto-wallet-development#service",
      "name": "Crypto Wallet Development",
      "serviceType": "Cryptocurrency wallet development",
      "description": "Design and development of non-custodial, custodial, MPC, multi-signature and ERC-4337 smart account cryptocurrency wallets, including key management, multi-chain transaction infrastructure, mobile and embedded wallet apps, hardware wallet integration, security testing and maintenance.",
      "provider": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" },
      "url": "https://clickmastersblockchaintechnologies.com/services/crypto-wallet-development",
      "areaServed": "[CONFIRM: e.g. \"US\" or \"Worldwide\"]",
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Crypto startups, fintech companies, exchanges, Web3 businesses, financial institutions and enterprises"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Crypto Wallet Development Services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom cryptocurrency wallet development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Non-custodial wallet development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custodial wallet infrastructure" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "MPC wallet architecture and integration" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Multi-signature wallet development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Smart contract and ERC-4337 wallet development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Multi-chain wallet development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Mobile and embedded wallet development" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Enterprise and treasury wallet infrastructure" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Hardware wallet integration" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Wallet maintenance and optimization" } }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://clickmastersblockchaintechnologies.com/services/crypto-wallet-development#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://clickmastersblockchaintechnologies.com/service" },
        { "@type": "ListItem", "position": 3, "name": "Crypto Wallet Development", "item": "https://clickmastersblockchaintechnologies.com/services/crypto-wallet-development" }
      ]
    }
  ]
}
```

**Notes:**
- If "MPC wallet architecture and integration" is confirmed as integration-only, keep that name. Do not rename it to imply in-house MPC cryptography.
- If ClickMasters declines browser extension or ramp services, they are already absent from the catalog.
- If the site already outputs `Organization` sitewide, reuse its `@id` instead of duplicating it.

## 2. FAQPage (optional, low priority)

Since August 2023, Google shows FAQ rich results only for well-known government and health sites, so this commercial page is unlikely to receive one. The markup is permitted because all 21 Q&As are visible. It may help other consumers of structured data. If used, each `text` must match the visible answer exactly, so update both together.

Example (first three questions; extend to all 21 if implemented):

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://clickmastersblockchaintechnologies.com/services/crypto-wallet-development#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What does a crypto wallet development company do?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A crypto wallet development company designs and builds the software and infrastructure that let people or businesses hold and use digital assets: choosing the custody model, implementing key management, building mobile, web or embedded apps, integrating blockchain networks, testing security, and launching and maintaining the wallet."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between MPC and multisig?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "MPC combines key shares off-chain to produce one ordinary signature, so the chain sees a single-key transaction and the approval rules live in the signing system. Multisig uses several independent keys, and the blockchain itself enforces the M-of-N rule through a script or smart contract. MPC is more private and chain-flexible; multisig is more transparent and enforced on-chain."
      }
    },
    {
      "@type": "Question",
      "name": "What is ERC-4337?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ERC-4337 is an Ethereum standard for account abstraction. It lets wallets be smart contract accounts that define their own signature rules, have gas paid by a sponsor (a paymaster), batch actions, and support recovery and spending policies. It works on Ethereum and EVM-compatible networks, not on Bitcoin or Solana."
      }
    }
  ]
}
```

**Note:** the FAQ text in file 06 for question 1 formats the scope as a bulleted list. The schema text above joins it into one sentence. If you implement FAQPage, make the visible answer and the `text` value identical.

## 3. Types deliberately not used

| Type | Reason |
|---|---|
| AggregateRating / Review | No verified reviews |
| LocalBusiness / PostalAddress | No verified address |
| Offer price / PriceSpecification | Pricing on ClickMasters pages is inconsistent and unconfirmed |
| hasCredential / award / foundingDate | Not verified |
| SoftwareApplication / MobileApplication | The page sells a service, not a published app |
| HowTo | Deprecated rich result; the process section is not instructions |
