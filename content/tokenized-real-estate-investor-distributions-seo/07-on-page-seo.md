# 07 — On-Page SEO

## Metadata

| Field | Value | Length |
|---|---|---|
| URL | `/blogs/tokenized-real-estate-investor-distributions` | — |
| SEO title (rendered) | Real Estate Tokenization Income Distribution \| Clickmasters | 59 |
| `meta.title` (the site template appends " \| Clickmasters") | Real Estate Tokenization Income Distribution | 44 |
| Meta description | Real estate tokenization income distribution explained: record dates, Merkle claims, stablecoin vs bank rails, wallet recovery, security and compliance. | 152 |
| H1 | How Tokenized Real Estate Platforms Distribute Income to Investors: Smart Contracts, Wallets and Payment Architecture | — |
| Blog card excerpt (≤160) | How tokenized property pays investors: the on-chain and off-chain lifecycle, record dates, a worked payout example, Merkle claims and stablecoin vs bank rails. | 159 |
| OG title | How Tokenized Real Estate Platforms Pay Investors | 49 |
| OG description | Same as the meta description | — |
| Category / author | Guides / Clickmasters Blockchain Team | — |
| Read time | about 15 minutes (≈3,000 prose words plus tables) | — |

Lengths were counted with the shell (`printf %s "…" | wc -c`). A longer variant, "Real Estate Tokenization Income Distribution Guide | Clickmasters", is 65 characters and was rejected as over 60.

## Heading structure

- 1 H1, 14 H2s (including Sources), 10 H3s (the FAQ questions). No skipped levels.
- The primary keyword appears in H2 #1, the first paragraph and the meta description.

## Schema (site template)

- **BlogPosting:** headline = H1; datePublished set on publication; author Organization "Clickmasters Blockchain Team"; image = hero.
- **FAQPage:** the 10 FAQ Q&As, matching the visible text.
- **BreadcrumbList:** Home → Blogs → article.
- No Review, Rating, HowTo or FinancialProduct schema. The article doesn't support these, and FinancialProduct would imply an investment offer.

## Images (to generate if published)

| # | Placement | Content | Alt text |
|---|---|---|---|
| 1 | Hero | Property → entity → register ↔ chain → investors (wallet / bank) | "Tokenized real estate income distribution: rent flows to the property entity, distributable cash is approved, and investors are paid by stablecoin claim or bank transfer" |
| 2 | Lifecycle H2 | The 9 stages, with on-chain stages highlighted | (see the comment in 06) |
| 3 | Push vs pull H2 | Batch push vs. Merkle root + claims | "Push payouts send each holder funds in a batch; pull payouts publish a Merkle root and holders claim with a proof" |
| OG | 1200×630 | Title card | — |

Generate with the existing `scripts/content-images/` pipeline (`blog-tokenized-real-estate-investor-distributions.mjs`) when the owner approves publication.

## Implementation steps (when approved; none were done)

1. Copy the body of 06 to `content/blog-tokenized-real-estate-investor-distributions-seo/11-page-content.md` (drop the HTML comments).
2. Register in `scripts/content-pages/pages.mjs` at `/blogs/tokenized-real-estate-investor-distributions`, key `blog-tokenized-real-estate-investor-distributions`.
3. Add entries to `data/blogs.ts` and `data/content-pages/index.ts`, and add the URL to `md/BlogUrls.md`.
4. Build: `node scripts/content-pages/build.mjs`, then revert only the unrelated tracked JSON files.
5. Run `npx next build`. Check status, canonical, schema, links and mobile overflow on port 3110.
6. Add the inbound links from 05.
