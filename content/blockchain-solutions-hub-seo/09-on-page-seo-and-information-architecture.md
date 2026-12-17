# 09 — On-Page SEO and Information Architecture

No search metrics are stated anywhere in this file. They were unavailable (see file 03).

## 1. Title tag and meta description

| Element | Recommendation | Rationale |
|---|---|---|
| **Title** | `Blockchain Solutions by Use Case & Industry \| Clickmasters` (≈57 chars) | Primary keyword first; states what the hub organises; differs from `/industries` (recommend that page be retitled "Blockchain for Industries…") |
| Fallback title (if /industries keeps "Blockchain Solutions by Industry") | `Blockchain Solutions by Use Case \| Clickmasters` | Avoids a direct collision |
| **Meta description** | `Find the blockchain solution that fits your business need, industry or project stage, from smart contracts to tokenization, and see when blockchain isn't needed.` (≈158 chars) | Promise of routing plus honesty |
| OG title | `Blockchain Solutions: Find the Right Path for Your Business` | |
| OG description | `Browse blockchain solutions by business need, industry or project stage, with notes on when each fits and when a conventional system is better.` | |
| og:type | `website` (current; keep) | |

## 2. H1 and heading hierarchy

```
H1 Blockchain Solutions by Use Case, Industry and Project Stage
  H2 Find a solution by business need            #by-need
    H3 × 9 category cards (job label; category sub-label as <p> or <span>)
  H2 Find a solution by industry                 #by-industry
    (list, no H3s)
  H2 Find a solution by project stage            #by-stage
    H3 × 5 stages
  H2 When blockchain isn't the right tool        #not-the-right-tool
  H2 How we approach any blockchain solution
  H2 Not sure which solution fits?
```

Rules:
- One H1.
- Category sub-labels ("Smart contracts", "Asset tokenization") should be styled text, not headings, so the outline stays clean. They should still be crawlable text.
- Keep stable anchor IDs for the jump links.

## 3. URL

**Retain `/solution`.** It is canonical, indexed and linked from the global footer. Changing it to `/solutions` would be marginally more conventional, but that gives no documented benefit that outweighs the redirect risk. If the owner ever renames it, use a 301 and update every internal link.

The breadcrumb label "Solutions" is fine.

## 4. Information architecture across hubs

| Hub | Role (recommended) | Change needed |
|---|---|---|
| **/solution** | Problem-first router: need → industry → stage | This draft |
| /services | Exhaustive service directory (129 services, 12 categories) | None for the hub. Owner should fix the label mismatch |
| /industries | Industry guides directory | **Retitle** away from "Blockchain Solutions by Industry". Consolidate the `/services/blockchain-development-[industry]` duplicates |
| /technologies | Platform guides | None. Refresh dated figures |
| /case-studies | Examples | **Resolve verified vs illustrative status** before any hub links |
| Homepage | Company/brand page ("blockchain development company") | Link to /solution from the body (e.g., "Explore solutions by use case") |

**Navigation recommendations:**
- Use `/solution` as the destination of a main-navigation item such as "Solutions" under "What We Do". Current nav targets could not be confirmed, so this needs developer confirmation.
- Keep the category names on `/solution` identical to the `/services` category names, such as "Asset Tokenization" and "Crypto Wallet Development", with the job label as the heading. This keeps the vocabulary consistent across the site.
- Use the same industry labels as `/industries`.

## 5. Crawlability and discoverability

1. **All cards and links are server-rendered `<a href>` elements.** The current page already does this. Don't move the content behind client-side filters or tabs that only render on interaction.
2. Use descriptive anchors that match the destination's primary term (file 10).
3. **One URL per topic.** Link to `/industries/*` rather than the duplicate `/services/*` industry URLs.
4. Add `/solution` to `sitemap-main.xml` with an accurate `lastmod`. It is already listed there.
5. Use **ItemList** structured data for the categories (file 11), consistent with the visible list.
6. About 50 links on one page is acceptable for a hub. Avoid duplicating the full `/services` list.
7. Add contextual inbound links from the homepage, `/services` and `/industries` (file 10 §3).

## 6. Images and alt text

| Image | Placement | Alt text |
|---|---|---|
| Three-way navigation graphic (need · industry · stage) | Under the intro | "Three ways to browse blockchain solutions: by business need, by industry and by project stage" |
| Simple icons per category (decorative) | Cards | Empty `alt=""` if decorative. Otherwise "Icon for [category]" |
| Decision graphic for "When blockchain isn't the right tool" | That section | "Questions to decide whether a project needs a blockchain or a conventional database" |
| Page-specific OG image | Social | — |

Keep images light (SVG or WebP). The page should be mostly text and links.

## 7. Keyword placement

| Location | Term |
|---|---|
| Title, H1, first sentence, meta | blockchain solutions (by use case / industry) |
| H2s | "by business need", "by industry", "by project stage" |
| Category sub-labels | category terms (smart contracts, enterprise blockchain, asset tokenization, wallets and crypto payments, DeFi, crypto exchanges, Web3/NFT/games) |
| Anchors | each destination's own term |

Don't repeat "blockchain solutions" in every H3.

## 8. Content length rationale

- **Intent:** routing. Visitors scan, pick a path and leave for a detail page. Long explanations slow them down.
- **Competitors:** hub pages range from icon grids (thin, no decision help) to 20+ section service pages (file 02). Neither suits a router.
- **Draft:** about 1,850 words. That is roughly 120 words per category, enough for a job, a fit line and an alternative line, plus short industry and stage routes and one limitations section. It's longer than the current page (≈700 words) because each card now carries an alternatives line and the two new axes. It stays scannable through headings, bullets and link rows.

## 9. CTA recommendations

- Primary: "Talk to our team" (/contact), in the intro (text link) and the closing block.
- Secondary: "Start with a consulting discussion" (/services/blockchain-consulting) for undecided visitors.
- Don't promise free calls, NDAs, response times or quotes unless the client confirms them.
