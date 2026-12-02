# 11 — Structured Data Recommendations

## 1. Current markup on the live page (verified from HTML, 2 Dec 2026)

`Organization`, `WebSite`, `BreadcrumbList` (3 items: Home › Process › page), `FAQPage` (3 Q&As), `ImageObject`. No `Article`/`TechArticle`/`WebPage` node. The site uses `@id` anchors such as `https://clickmastersblockchaintechnologies.com/#organization` and `https://clickmastersblockchaintechnologies.com/#website`.

## 2. Evaluation

| Type | Use? | Reasoning |
|---|---|---|
| **WebPage** | Yes | Describes the page; ties breadcrumb and main entity together. |
| **TechArticle** (subtype of Article) | Yes (as `mainEntity`) | The page is a technical guide with a headline, dates and publisher. `Article` is also acceptable; `TechArticle` is more specific and valid schema.org. Google's Article documentation accepts Article subtypes. |
| **BreadcrumbList** | Yes | Matches visible breadcrumb (Home › Process › Smart Contract Audit Process). |
| **Organization** | Reference only | Already defined site-wide; reference by `@id` instead of duplicating. |
| **FAQPage** | Optional | Google **no longer shows FAQ rich results for any site** (feature removed from Search from 7 May 2026; documentation removed June 2026 — https://developers.google.com/search/updates). Earlier (Aug 2023) it had been restricted to authoritative government/health sites. The markup is still valid schema.org and harmless if it exactly matches visible FAQs; it provides no Google rich result. Keep only if it reflects the visible FAQ verbatim; otherwise remove. |
| **HowTo** | No | HowTo rich results were deprecated in 2023, and the page is a process explanation rather than step-by-step instructions to complete a task. |
| **Review / AggregateRating** | No | No genuine reviews; self-serving reviews are not eligible and would be misleading. |
| **Service** | No | This is not a service page. |

## 3. Data that must NOT be fabricated

- **Author:** use a real, named person with a real profile page, or omit `author` person and use the Organization as author. Do not invent names or credentials.
- **datePublished / dateModified:** use actual CMS dates in ISO 8601. The placeholder values below must be replaced.
- **Certifications, audit credentials, partnerships, ratings:** none included.
- **Image:** use a real hosted image URL; the existing `og:image` (`/assets/audit-process.webp`) is shown as a placeholder until the new image exists.

## 4. Recommended JSON-LD

Replace bracketed values `[…]` before publishing. The block below is valid JSON (validated with a JSON parser; placeholders are strings).

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://clickmastersblockchaintechnologies.com/process/smart-contract-audit-process#webpage",
      "url": "https://clickmastersblockchaintechnologies.com/process/smart-contract-audit-process",
      "name": "Smart Contract Audit Process: Scope, Review & Launch Readiness",
      "description": "How the smart contract audit process works, from scope and preparation to manual review, findings, fix review and launch readiness — and what an audit cannot guarantee.",
      "inLanguage": "en",
      "isPartOf": { "@id": "https://clickmastersblockchaintechnologies.com/#website" },
      "breadcrumb": { "@id": "https://clickmastersblockchaintechnologies.com/process/smart-contract-audit-process#breadcrumb" },
      "mainEntity": { "@id": "https://clickmastersblockchaintechnologies.com/process/smart-contract-audit-process#article" },
      "primaryImageOfPage": { "@id": "https://clickmastersblockchaintechnologies.com/process/smart-contract-audit-process#primaryimage" }
    },
    {
      "@type": "TechArticle",
      "@id": "https://clickmastersblockchaintechnologies.com/process/smart-contract-audit-process#article",
      "headline": "Smart Contract Audit Process: Scope, Review, Findings and Launch Readiness",
      "description": "A step-by-step guide to how smart contract audits are scoped, performed, fixed and verified, and what else must be in place before launch.",
      "url": "https://clickmastersblockchaintechnologies.com/process/smart-contract-audit-process",
      "mainEntityOfPage": { "@id": "https://clickmastersblockchaintechnologies.com/process/smart-contract-audit-process#webpage" },
      "image": { "@id": "https://clickmastersblockchaintechnologies.com/process/smart-contract-audit-process#primaryimage" },
      "datePublished": "[YYYY-MM-DD original publication date from CMS]",
      "dateModified": "[YYYY-MM-DD date this revision is published]",
      "author": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" },
      "publisher": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" },
      "inLanguage": "en",
      "articleSection": "Process guides",
      "proficiencyLevel": "Expert",
      "about": [
        { "@type": "Thing", "name": "Smart contract audit" },
        { "@type": "Thing", "name": "Blockchain security" }
      ],
      "keywords": "smart contract audit process, smart contract security review, audit preparation, threat modeling, remediation, fix review, launch readiness"
    },
    {
      "@type": "ImageObject",
      "@id": "https://clickmastersblockchaintechnologies.com/process/smart-contract-audit-process#primaryimage",
      "url": "https://clickmastersblockchaintechnologies.com/assets/audit-process.webp",
      "caption": "Stages of the smart contract audit process from scope definition to launch readiness"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://clickmastersblockchaintechnologies.com/process/smart-contract-audit-process#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/" },
        { "@type": "ListItem", "position": 2, "name": "Process", "item": "https://clickmastersblockchaintechnologies.com/process" },
        { "@type": "ListItem", "position": 3, "name": "Smart Contract Audit Process" }
      ]
    }
  ]
}
```

**Author note:** if a named technical reviewer is approved, replace `author` with:
```json
{ "@type": "Person", "name": "[Real name]", "jobTitle": "[Real role]", "url": "[Real profile URL on the site]" }
```

## 5. Optional FAQPage block (no Google rich result; include only if FAQs are visible verbatim)

Shown with 3 of the 10 FAQs; extend with the remaining questions using the exact visible text.

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://clickmastersblockchaintechnologies.com/process/smart-contract-audit-process#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does an audit guarantee our contracts are secure?",
      "acceptedAnswer": { "@type": "Answer", "text": "No. An audit reduces risk within a defined scope at a specific commit. It does not cover later changes, out-of-scope systems or operational security, and it does not certify regulatory compliance." }
    },
    {
      "@type": "Question",
      "name": "Are automated tools enough without a manual audit?",
      "acceptedAnswer": { "@type": "Answer", "text": "No. Tools are valuable for catching known patterns and testing properties, but they do not understand intended behaviour or economic incentives. A clean tool run tells you that the tool found nothing. It does not establish that the code is secure." }
    },
    {
      "@type": "Question",
      "name": "Is a re-audit included?",
      "acceptedAnswer": { "@type": "Answer", "text": "It depends on the provider. Many include a fix review of remediation commits, but the number of rounds and the time window vary. New features or significant refactors usually need additional review." }
    }
  ]
}
```

## 6. Implementation notes

- Remove the existing `FAQPage` items that reference the old FAQs ("Who audits smart contracts?", Code4rena question, post-audit vulnerability) — they will no longer match visible content.
- Keep `Organization` and `WebSite` definitions site-wide (do not duplicate per page).
- Validate with the Schema.org validator (https://validator.schema.org/) and Google's Rich Results Test for Article/Breadcrumb eligibility after deployment.
