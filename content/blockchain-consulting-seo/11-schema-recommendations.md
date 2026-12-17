# 11 — Schema Recommendations

## 1. Current structured data (verified from page HTML, 2 Dec 2026)

| Type | Content | Assessment |
|---|---|---|
| `Organization` (`#organization`) | Name, URL, logo, image, description, email | OK. No address, phone or `sameAs`; don't add them unless the client supplies verified values |
| `WebSite` (`#website`) | Name, URL, publisher | OK |
| `BreadcrumbList` | Home › Services › Blockchain consulting | OK; matches the visible breadcrumb |
| `Service` (`#service`) | name, description, url, serviceType "Blockchain consulting", provider (embedded Organization), `areaServed` Country "United States" | Mostly appropriate. **`areaServed` needs client confirmation.** The embedded provider duplicates the Organization node; a reference by `@id` is cleaner |
| `FAQPage` | 5 Q&As matching the visible FAQ | Valid, but **Google stopped showing FAQ rich results for all sites from 7 May 2026** (Google Search Central documentation updates, accessed 2 Dec 2026). Keep only if it matches the visible FAQ exactly |

## 2. Suitable types

| Type | Use? | Why |
|---|---|---|
| **Service** | Yes | The page describes a professional service. Only visible, verified facts are used |
| **BreadcrumbList** | Yes | Matches the visible breadcrumb |
| **WebPage** | Yes | Links the page, breadcrumb and service |
| **Organization** | Reference only | Already defined site-wide |
| **OfferCatalog / hasOfferCatalog** | Optional | Lists the consulting service types (feasibility, platform selection, architecture, vendor review). Include due diligence only if CONFIRM-1 is approved. No prices |
| **FAQPage** | Optional | No rich result; harmless if it matches the visible FAQs |
| **Offer with price** | **No** | No published prices |
| **AggregateRating / Review** | **No** | No verified reviews; self-serving reviews are not eligible |
| **ProfessionalService / LocalBusiness** | **No** | Requires a verified physical address. None supplied |
| **Person** (consultants) | Not yet | Only after the client supplies real, verifiable consultant profiles |

## 3. Recommended JSON-LD

Uses only facts already visible on the page or in the existing markup. `areaServed` is omitted until confirmed. Validated as JSON.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://clickmastersblockchaintechnologies.com/services/blockchain-consulting#webpage",
      "url": "https://clickmastersblockchaintechnologies.com/services/blockchain-consulting",
      "name": "Blockchain Consulting Services: Feasibility, Platform & Vendor",
      "description": "Blockchain consulting for feasibility, platform selection, architecture planning and vendor evaluation. See deliverables, a sample assessment and how fees are set.",
      "inLanguage": "en-US",
      "isPartOf": { "@id": "https://clickmastersblockchaintechnologies.com/#website" },
      "breadcrumb": { "@id": "https://clickmastersblockchaintechnologies.com/services/blockchain-consulting#breadcrumb" },
      "mainEntity": { "@id": "https://clickmastersblockchaintechnologies.com/services/blockchain-consulting#service" }
    },
    {
      "@type": "Service",
      "@id": "https://clickmastersblockchaintechnologies.com/services/blockchain-consulting#service",
      "name": "Blockchain Consulting Services",
      "serviceType": "Blockchain consulting",
      "description": "Consulting to assess blockchain feasibility, compare network types and platforms, plan architecture and review vendor proposals, delivered as written recommendations. Implementation is scoped separately.",
      "url": "https://clickmastersblockchaintechnologies.com/services/blockchain-consulting",
      "provider": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Blockchain consulting engagements",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Blockchain feasibility assessment" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Network type and platform selection" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Blockchain architecture planning" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Vendor and proposal evaluation" } }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://clickmastersblockchaintechnologies.com/services/blockchain-consulting#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://clickmastersblockchaintechnologies.com/service" },
        { "@type": "ListItem", "position": 3, "name": "Blockchain consulting", "item": "https://clickmastersblockchaintechnologies.com/services/blockchain-consulting" }
      ]
    }
  ]
}
```

**Conditional additions:**
- If CONFIRM-1 is approved, add `{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Blockchain technical due diligence" } }`.
- If the geographic scope is confirmed, add `"areaServed"` with the confirmed countries, for example `[{ "@type": "Country", "name": "United States" }]`.

## 4. Optional FAQPage

If kept, regenerate it from the final visible FAQ text (file 08, "Questions before engaging"), word for word. Example of one entry:

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://clickmastersblockchaintechnologies.com/services/blockchain-consulting#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can the outcome be that we shouldn't use blockchain?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. If a conventional database, an integration or a hybrid design meets the requirement more simply, the feasibility brief will say so and explain why." }
    }
  ]
}
```

Do not include the conditional FAQ ("Do you recommend a particular platform or vendor?") unless CONFIRM-7 is approved and the question is visible on the page.

## 5. Items requiring developer or client confirmation

| Item | Owner |
|---|---|
| `areaServed` countries | Client |
| Due diligence offer | Client |
| Replace the embedded provider with an `@id` reference (confirm the Organization node is on every page) | Developer |
| Keep or remove FAQPage | Client and developer |
| Organization address, phone, `sameAs` | Client, only if verified. Not required |

Validate with https://validator.schema.org/ after deployment.
