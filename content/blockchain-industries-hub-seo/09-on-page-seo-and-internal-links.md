# 09 — On-Page SEO and Internal Links

## 1. Metadata

| Element | Value | Length |
|---|---|---|
| SEO title | Blockchain Solutions by Industry \| Clickmasters | 47 |
| Page 2 title | Blockchain Solutions by Industry \| Page 2 of 3 (+ suffix) | via `withPageContext` |
| Meta description | Blockchain solutions by industry: compare 18 sectors by what is live, the rules that apply and first-project costs, then open the guide for your industry. | 154 |
| H1 | Blockchain Solutions by Industry | 32 |
| URL | /industries (library pages 2–3: /industries/page/2, /page/3) | — |
| Breadcrumb | Home › Industries | — |
| OG image | /images/blockchain-industries-hub/og-blockchain-solutions-by-industry.webp | 1200×630 |
| Body | ~2,300 words incl. tables; 10 FAQs; 5 in-body images + hero | — |

No title/description overrides were added: like `/hire`, metadata comes from the content page so pagination context still applies.

## 2. Heading tree

H1 → Find Your Industry · The Six Core Industries (H3 × 6) · Browse All Industry Guides (library: card titles H3) · What Separates Live Systems From Failed Pilots · Rules and Deadlines That Shape Industry Projects · Public, Private or Hybrid · What Industry Projects Cost · How We Work Across Industries · Related · FAQ (H3 × 10) · Discuss Your Industry Project.

## 3. The map

| Nav item | Page | Link on hub |
|---|---|---|
| **By Industry** (heading) | **/industries** | — |
| Real Estate | /industries/blockchain-development-real-estate | table + "blockchain development for real estate" |
| Healthcare | /industries/blockchain-development-healthcare | table + "blockchain development for healthcare" |
| Gaming | /industries/blockchain-development-gaming | table + "blockchain development for gaming" |
| Supply Chain | /industries/blockchain-development-supply-chain | table + "blockchain development for supply chain" |
| Insurance | /industries/blockchain-development-insurance | table + "blockchain development for insurance" |
| Retail & E-commerce | /industries/blockchain-development-retail | table + "blockchain development for retail" |
| Other 12 industries | /industries/… | table label link + library card |

**Navigation:** `nav-config.ts` "By Industry" group now has `href: "/industries"` (checked in the browser). **Up-links:** `PillarLinks` renders a "Who We Serve · By Industry" card linking to `/industries` on the six core pages (checked on all six).

## 4. Other internal links

29 unique destinations in the body (all 200): the 18 industry pages, `/services/blockchain-development-for-businesses`, `/solution`, `/services/enterprise-blockchain-solutions`, `/services/blockchain-engineering`, `/case-studies`, `/blogs/how-blockchain-is-transforming-industries`, `/blogs/how-to-choose-the-right-blockchain`, `/cost/enterprise-blockchain-cost`, `/process`, `/contact`, `/calculators/blockchain-development-cost-estimator`.

## 5. Schema (rendered)

`FAQPage` 1 (10 Q&As), `Service` 1, `BreadcrumbList` 2 (site-wide emitter plus the content page's own, same as other content hubs).

## 6. Recommended

- Add a `/industries/` manufacturing page, then point the nav's "Manufacturing" item at it.
- Give "More Sectors" an `href` to `/industries#browse-all-industry-guides` if you want those items mapped too.
