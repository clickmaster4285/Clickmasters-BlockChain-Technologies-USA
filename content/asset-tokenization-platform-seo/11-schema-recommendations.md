# 11 — Schema Recommendations

**Date:** 1 December 2026

## 1. Evaluation

| Type | Use? | Reasoning |
|---|---|---|
| **WebPage** | ✅ | Describes the page; links Service, BreadcrumbList and WebSite by `@id` |
| **BreadcrumbList** | ✅ | Already present. Keep it, but rename the last item to "Asset Tokenization Platform Development" to match the H1 |
| **Service** | ✅ | The core entity. Replace the current description, which repeats "SEC-compliant", and the generic `serviceType: "Services"`. `areaServed` changes from "United States" to worldwide, because the page addresses US, EU, UK, Singapore and Swiss issuers. **[CONFIRM]** that ClickMasters serves clients outside the US |
| **Organization** | ✅ (reference) | Already sitewide, with `@id` /#organization. Use only facts the site publishes: name, URL, logo, email, description. **No** `aggregateRating`, `review`, `award`, `foundingDate`, `numberOfEmployees`, licences or certifications: none are verified |
| **FAQPage** | Optional | Since August 2023 Google shows FAQ rich results only for well-known, authoritative government and health websites. A commercial service site **will not get the FAQ rich result**. The markup is still valid and harmless, and it describes the visible Q&As for other consumers. Keep it only if (a) every question and answer is visible on the page **verbatim**, and (b) it is maintained when FAQs change. The current page already ships FAQPage markup. The version below replaces its inaccurate answers |
| Product / SoftwareApplication | ❌ | ClickMasters sells a development service, not a packaged product. Using these types would misrepresent it |
| Review / AggregateRating | ❌ | No verified reviews exist. Self-serving reviews of your own business aren't eligible for review snippets anyway |
| HowTo | ❌ | Google deprecated HowTo rich results, and the page isn't a how-to |
| Article | ❌ | Not an article. Also change `og:type` (see 09) |

**Data rules applied:**
- Nothing in the markup is absent from the page or the site.
- No ratings, reviews, prices, licences, certifications, client counts or founding dates.
- The Service description carries the same software-only disclaimer the page carries.

## 2. Primary JSON-LD (`@graph`): WebPage + BreadcrumbList + Service + Organization

Place it in `<head>` or at the end of `<body>`. If the site template already outputs Organization and WebSite sitewide, remove the Organization node here and keep the `@id` reference.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://clickmastersblockchaintechnologies.com/services/asset-tokenization-platform#webpage",
      "url": "https://clickmastersblockchaintechnologies.com/services/asset-tokenization-platform",
      "name": "Asset Tokenization Platform Development Company | ClickMasters",
      "description": "Asset tokenization platform development for real estate, funds, private credit and commodities: ERC-3643 tokens, KYC, registers, distributions and APIs.",
      "inLanguage": "en-US",
      "isPartOf": {
        "@id": "https://clickmastersblockchaintechnologies.com/#website"
      },
      "about": {
        "@id": "https://clickmastersblockchaintechnologies.com/services/asset-tokenization-platform#service"
      },
      "breadcrumb": {
        "@id": "https://clickmastersblockchaintechnologies.com/services/asset-tokenization-platform#breadcrumb"
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://clickmastersblockchaintechnologies.com/media/asset-tokenization-platform-architecture.webp"
      },
      "dateModified": "2026-12-01"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://clickmastersblockchaintechnologies.com/services/asset-tokenization-platform#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://clickmastersblockchaintechnologies.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://clickmastersblockchaintechnologies.com/service"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Asset Tokenization Platform Development",
          "item": "https://clickmastersblockchaintechnologies.com/services/asset-tokenization-platform"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://clickmastersblockchaintechnologies.com/services/asset-tokenization-platform#service",
      "name": "Asset Tokenization Platform Development",
      "serviceType": "Asset tokenization platform development",
      "description": "Design and development of software for tokenized real-world assets: permissioned token contracts, investor onboarding and KYC integrations, ownership registers and transfer-agent integration, distributions and redemptions, custody and wallet integrations, dashboards and APIs. ClickMasters provides software development services; it is not a broker-dealer, transfer agent, trading venue, custodian or law firm.",
      "url": "https://clickmastersblockchaintechnologies.com/services/asset-tokenization-platform",
      "provider": {
        "@id": "https://clickmastersblockchaintechnologies.com/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Worldwide"
      },
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Asset issuers, fund managers, real estate firms, private credit funds, fintech companies"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Tokenization platform components",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Permissioned token and compliance contract development (ERC-3643)"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Investor onboarding and KYC/AML integration"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Ownership registry, cap table and transfer-agent integration"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Distribution, corporate action and redemption engines"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Wallet and custody integration"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Secondary-market venue connectivity"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Issuer, investor and admin dashboards"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Tokenization APIs and third-party integrations"
            }
          }
        ]
      }
    },
    {
      "@type": "Organization",
      "@id": "https://clickmastersblockchaintechnologies.com/#organization",
      "name": "ClickMasters",
      "url": "https://clickmastersblockchaintechnologies.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://clickmastersblockchaintechnologies.com/media/logo.webp",
        "width": 256,
        "height": 51
      },
      "email": "sales@clickmastersblockchaintechnologies.com",
      "description": "Blockchain and Web3 development services covering smart contracts, decentralized applications, crypto wallets, and enterprise systems."
    }
  ]
}
```

**Notes:**
- `primaryImageOfPage` points to the new architecture diagram recommended in 09 §2. **[CONFIRM]** the final image path, or remove the property until the image exists.
- `dateModified` must match the publishing date.
- The WebSite node (`/#website`) is already output sitewide by the template, so it is referenced here, not duplicated.

## 3. Optional FAQPage JSON-LD

The text below is generated directly from the FAQ section of 08, with editor comments and link markup stripped, so it matches the visible copy. **Regenerate it if any FAQ wording changes during editing.** FAQ answers carrying `[LEGAL REVIEW]` markers in 08 must be approved before this markup is published.

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://clickmastersblockchaintechnologies.com/services/asset-tokenization-platform#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is an asset tokenization platform?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Software that issues digital tokens representing interests in a real-world asset, such as shares in a property SPV, fund units or notes. It also verifies investors, enforces transfer rules, keeps the ownership record and handles distributions, redemptions and transfers. The token contract is only one part of it."
      }
    },
    {
      "@type": "Question",
      "name": "Does a token give investors legal ownership of the underlying asset?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Not by itself. In most structures the token represents an interest in a legal entity, such as an SPV, fund or note issuer, that owns the asset. Investors' rights come from that entity's documents and the applicable law. The platform keeps the on-chain record consistent with those rights."
      }
    },
    {
      "@type": "Question",
      "name": "Will the platform you build be \"SEC-compliant\"?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No software is compliant on its own. Compliance depends on the offering structure, the issuer's conduct and the licensed parties involved. We build software that enforces the rules your counsel defines, such as investor eligibility, lock-ups and holder limits, and that records the evidence. ClickMasters isn't a broker-dealer, transfer agent, ATS, custodian or law firm, and doesn't give legal advice."
      }
    },
    {
      "@type": "Question",
      "name": "Which token standard should we use?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For regulated securities on EVM networks, we usually recommend ERC-3643, a finalized standard with identity-based transfer checks, freezing, forced transfer and wallet recovery. ERC-7540 adds asynchronous subscriptions and redemptions for funds. ERC-1400-style partitions suit tranches or share classes. Plain ERC-20 suits settlement tokens but not securities on its own."
      }
    },
    {
      "@type": "Question",
      "name": "Can tokenized securities trade on secondary markets or decentralized exchanges?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "They stay subject to securities law and resale restrictions. In the US, organised secondary trading typically happens on an alternative trading system operated by an SEC-registered, FINRA-member broker-dealer, or on another regulated venue. Some private transfers between eligible investors are possible under exemptions. Open, permissionless DEX pools generally can't enforce investor eligibility. We build venue connectivity and transfer workflows. We can't guarantee liquidity."
      }
    },
    {
      "@type": "Question",
      "name": "Can you integrate our existing KYC provider, transfer agent, custodian or fund administrator?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Integration is a core part of the build. We connect the providers you or your licensed partners have chosen through their APIs or file interfaces, and design the platform so the official record, the investor data and the chain stay reconciled."
      }
    },
    {
      "@type": "Question",
      "name": "How are distributions paid to token holders?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Entitlements are calculated at a record date from a snapshot of balances. Payment is then pushed to holders in batches, claimed by holders against a published Merkle root, reinvested as new tokens, or paid in fiat through a paying agent using a file the platform generates. Each method has trade-offs in cost, scale and investor experience."
      }
    },
    {
      "@type": "Question",
      "name": "What happens if an investor loses access to their wallet?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "With ERC-3643, an authorised agent can move the balance from the lost wallet to a new wallet linked to the same verified identity, following your documented recovery procedure. Embedded MPC wallets and smart-account wallets can also offer recovery, so losing a device doesn't mean losing access."
      }
    },
    {
      "@type": "Question",
      "name": "Should we build a custom platform or use a white-label tokenization platform?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For a single standard offering, a white-label platform or a licensed full-stack provider is usually faster and cheaper. A custom or hybrid build makes sense when you'll issue repeatedly, when your workflows don't fit templates, when you need deep integration with your existing systems, or when tokenization is your product. We'll tell you which route fits."
      }
    },
    {
      "@type": "Question",
      "name": "Which blockchain is best for asset tokenization?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "There's no universal best. Ethereum and its layer-2 networks offer the broadest custody and standards support. Solana, Stellar, Hedera and XRPL have native permission controls. Canton and private EVM networks offer privacy and control. We recommend a network based on your regulators, custodians, investors, privacy needs and integration targets."
      }
    },
    {
      "@type": "Question",
      "name": "How long does it take and what does it cost?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on scope: the number of assets, the asset classes, the integrations, secondary-market needs and the audit scope. Our asset tokenization cost guide gives indicative ranges, and discovery ends with a scoped plan."
      }
    },
    {
      "@type": "Question",
      "name": "Who owns the code and controls the admin keys after launch?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You do. We deploy to your infrastructure and repositories, hand ownership and agent roles to keys you control (typically MPC, HSM or multisig), and document every privileged function in runbooks."
      }
    }
  ]
}
```

## 4. Validation

- Both blocks were parsed with Python's `json` module on 1 Dec 2026: **valid JSON**.
- The types and properties used (WebPage, BreadcrumbList, Service, Offer, OfferCatalog, Organization, ImageObject, Place, BusinessAudience, FAQPage, Question, Answer) are standard schema.org vocabulary.
- **Before publishing**, run both through Google's Rich Results Test and the Schema.org Validator (https://validator.schema.org/). Neither could be run from the research environment.
- Remove the old Service and FAQPage blocks the page currently outputs, so you don't publish duplicate or conflicting entities. The old blocks contain "SEC-compliant" and the inaccurate ATS answer.
