# 09 — On-Page SEO, Internal Links and Schema

## 1. Metadata

| Element | Value | Notes |
|---|---|---|
| Title | Blockchain Case Studies and Real Examples \| Clickmasters | 56 chars; new override in `config/title-overrides-2026.ts`; was "Blockchain Case Studies \| Clickmasters" |
| Meta description | Blockchain case studies: 20 illustrative scenarios in 11 industries, plus sourced public deployments, failed projects, and how to check vendor results. | 154 chars; new override in `config/description-overrides.ts` |
| H1 | Blockchain Case Studies: Illustrative Scenarios and Real Deployments | |
| URL / canonical | /case-studies | `/case-studies/page/N` now 308-redirects to `/case-studies` |
| Breadcrumb | Home › Case Studies | |
| OG image | og-blockchain-case-studies.webp (1200×630) | Was the site default |

## 2. Heading tree (published)

```
H1 Blockchain Case Studies: Illustrative Scenarios and Real Deployments
  H2 Illustrative Case Studies by Industry
  H2 Selected Figures From the Illustrative Case Studies
  H2 How We Write Case Studies
  H2 What Public Blockchain Deployments Show
  H2 Blockchain Projects That Failed, and Why
  H2 Lessons Across Client and Public Projects
  H2 How to Check Any Vendor's Case Studies
  H2 All Case Studies (11 H3 industry groups, 20 H4 cards)
  H2 Related Services and Guides
  H2 Frequently Asked Questions (10 H3s)
  H2 Discuss Your Project
```

Render: 1 H1, 13 H2, 21 H3, 20 H4 including template elements. Card titles moved from H2 to H4.

## 3. Snippet targets

| Query | Target | Format |
|---|---|---|
| blockchain case studies / examples | Industry table; public deployments table | Tables |
| why do blockchain projects fail | Failures table; FAQ 5 | Table and paragraph |
| how to verify a blockchain vendor | Checklist; FAQ 9 | List |
| public vs private blockchain examples | FAQ 8 | Paragraph |
| does blockchain reduce costs | FAQ 6 | Paragraph |

## 4. Internal links

27 unique internal destinations in the copy, all 200 on the local server: the 20 case studies (each once in the industry table, some again in the results table), /contact, /process, /services/blockchain-development-services, /services/asset-tokenization-platform, /services/enterprise-blockchain-solutions, /services/defi-development-company, /templates/blockchain-case-study-template. The library adds 20 card links.

External citations: 11 unique URLs; 10 return 200, ftc.gov returns 404 to scripted requests (bot blocking; URL confirmed by search).

## 5. Inbound links to add (not edited in this task)

| From | Anchor |
|---|---|
| Each case study detail page ("Related" area) | all blockchain case studies |
| /services/blockchain-development-services | blockchain case studies |
| /process (What to Send Us) | case studies |
| Industry pages that link one study | more blockchain case studies |

## 6. Schema

Rendered: Organization, WebSite, Service (template), BreadcrumbList ×2 (known site-wide duplicate), FAQPage with 10 questions (was none), ImageObject. An ItemList of the 20 studies would suit the library; not added (template change).

## 7. Pre-publish checks

- [x] `[CONFIRM]` stripped from the render (0)
- [x] Internal links 200
- [x] External links checked (see §4)
- [x] Forbidden words and British spellings: 0
- [x] `npx tsc --noEmit`: 0 errors
- [x] `/case-studies/page/2` → 308 → `/case-studies`
- [ ] Production build and deploy (not run)
