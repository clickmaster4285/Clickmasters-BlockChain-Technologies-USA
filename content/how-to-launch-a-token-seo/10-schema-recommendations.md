# 10 — Structured Data Recommendations

**Current page schema (from the page source):** Organization, WebSite and BreadcrumbList (Home › How-To Guides › How To Launch A Token). No Article schema was observed in the captured JSON-LD.

**Rules applied:**
- No invented authors, dates, ratings or credentials.
- `[CONFIRM]` placeholders must be replaced or removed.
- The JSON below was syntax-checked.

## 1. Recommended types

| Type | Use? | Why | Needs verified info |
|---|---|---|---|
| **Article** (or TechArticle) | ✅ | The page is an editorial guide | Headline, dates, author/publisher, image |
| BlogPosting | ❌ | The page sits in /howto/, not a blog. Article is the better fit | — |
| **BreadcrumbList** | ✅ (exists) | Navigation | Keep the existing one; update the item name to match the H1 |
| **Organization** | ✅ (exists sitewide) | Publisher entity | Reuse the existing `@id` |
| **Person** | Only if a real, named author or reviewer is confirmed | E-E-A-T | **[CONFIRM]** name, role, profile URL |
| FAQPage | Optional, low priority | Since Aug 2023, Google shows FAQ rich results only for well-known government and health sites. Markup is permitted because the FAQs are visible | Exact visible Q&A text |
| HowTo | ❌ | Google deprecated HowTo rich results; the article is not a single procedure | — |

## 2. Article + Breadcrumb JSON-LD

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://clickmastersblockchaintechnologies.com/howto/how-to-launch-a-token#article",
      "headline": "How to Launch a Token: A Step-by-Step Guide from Token Design to Post-Launch",
      "description": "How to launch a crypto token step by step: purpose, blockchain, tokenomics, vesting, legal review, smart contracts, audits, TGE, liquidity and post-launch.",
      "mainEntityOfPage": "https://clickmastersblockchaintechnologies.com/howto/how-to-launch-a-token",
      "url": "https://clickmastersblockchaintechnologies.com/howto/how-to-launch-a-token",
      "image": "https://clickmastersblockchaintechnologies.com/[CONFIRM-new-og-image].webp",
      "datePublished": "2025-06-23",
      "dateModified": "[CONFIRM: actual publication date of the rewrite, ISO 8601]",
      "inLanguage": "en-US",
      "author": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" },
      "publisher": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" },
      "isPartOf": { "@id": "https://clickmastersblockchaintechnologies.com/#website" },
      "about": ["Token launch", "Tokenomics", "Token generation event", "Smart contracts"]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://clickmastersblockchaintechnologies.com/howto/how-to-launch-a-token#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/" },
        { "@type": "ListItem", "position": 2, "name": "How-To Guides", "item": "https://clickmastersblockchaintechnologies.com/howto" },
        { "@type": "ListItem", "position": 3, "name": "How to Launch a Token", "item": "https://clickmastersblockchaintechnologies.com/howto/how-to-launch-a-token" }
      ]
    }
  ]
}
```

**Notes**
- `datePublished` is the date displayed on the current page (2025-06-23). Keep it only if the URL keeps its history. Otherwise use the rewrite's publication date.
- `author` points to the Organization, matching the current byline "ClickMasters Team". If a named person is confirmed, replace it with a Person node:

```json
{
  "@type": "Person",
  "@id": "https://clickmastersblockchaintechnologies.com/#author-[CONFIRM-slug]",
  "name": "[CONFIRM full name]",
  "jobTitle": "[CONFIRM role]",
  "worksFor": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" },
  "url": "[CONFIRM author profile URL]"
}
```

## 3. FAQPage (optional)

If you implement it, the `text` values must match the visible answers exactly. Example (first two questions; extend to all 12):

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://clickmastersblockchaintechnologies.com/howto/how-to-launch-a-token#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is a token generation event (TGE)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A TGE is when a project's tokens are created on-chain and the planned allocations move to their destinations: vesting contracts, the treasury, liquidity pools, and claim contracts for airdrops or sales. It is often also when the token first becomes transferable or tradable."
      }
    },
    {
      "@type": "Question",
      "name": "How long does it take to launch a token?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Deploying a token contract can take minutes, but a properly prepared launch usually takes months. Legal advice, tokenomics, contract development, independent audits, custody setup and distribution preparation all have lead times. Auditor scheduling and custody onboarding often decide the date."
      }
    }
  ]
}
```

**Not included:**
- `aggregateRating` / `review` (none exist)
- `speakable` (not needed)
- credentials or awards
