# 07: On-Page SEO

| Item | Recommendation |
|---|---|
| **SEO title** | NFT Ownership vs Copyright: What Buyers Own \| Clickmasters (58 characters) |
| **Meta description** | Buying an NFT doesn't give you the copyright. What NFT owners actually get, how licences, resale and royalties work, and what to check before buying. (149 characters) |
| **URL** | /blogs/nft-ownership-vs-copyright. The site's blog route is /blogs/, not the brief's /blog/. Live 404 and unused in the repo, so no conflict. |
| **H1** | NFT Ownership vs. Copyright: What Do Buyers Actually Own When They Purchase an NFT? |
| **Primary keyword** | NFT ownership vs copyright |
| **Secondary keywords** | See 02-keyword-research.md |
| **Search intent** | Informational, with a commercial-investigation layer for businesses |
| **Excerpt (≤160 characters)** | Buying an NFT gets you a token, not the copyright. What buyers actually own, how NFT licences and resale work, and what creators and businesses should set out. (159 characters) |
| **Category, author, date** | Guides; Clickmasters Blockchain Team (the site's existing byline; no individual credentials claimed); date set to the actual publication date |

## Featured image

- **Concept:** a diagram in the site's existing style (navy and amber, generated with scripts/content-images). On the left, a token card: "Token ID #42 · owner 0x…". In the middle, a dashed link labelled "tokenURI → metadata → image". On the right, a separate document card: "Copyright · stays with the creator". Below sits a licence strip, "Licence: personal / commercial / exclusive / CC0", connecting the two. No real artwork, logos or collections.
- **Alt text:** "NFT ownership vs copyright: a token held in the buyer's wallet points through metadata to an artwork, while the copyright in the artwork stays with the creator and the buyer's permitted uses come from a separate licence"

## Schema recommendations

- **BlogPosting** (the site's blog template already emits it): headline = H1, description = meta description, datePublished and dateModified = real dates, image = OG image, author and publisher = Organization (Clickmasters). No individual author, reviewer or legal credentials.
- **FAQPage:** the 10 FAQ questions and answers exactly as visible. Note: Google limits FAQ rich results to certain authoritative sites, so the markup may not produce a rich result. It still describes the content accurately.
- **BreadcrumbList:** Home › Blog › article (emitted site-wide).
- **Not recommended:** Review, Rating, LegalService or any schema implying legal advice.

## Open Graph

- **og:title:** NFT Ownership vs Copyright: What Do NFT Buyers Actually Own?
- **og:description:** An NFT is a token, not the copyright. How licences, resale rights and royalties really work, for buyers, creators and businesses.
- **og:image:** a 1200×630 version of the featured diagram

## Implementation note (if approved later)

The brief forbids site changes, so nothing was registered. Publishing would follow the site's blog convention:
- copy the article into content/blog-nft-ownership-vs-copyright-seo/11-page-content.md
- register it in scripts/content-pages/pages.mjs at /blogs/nft-ownership-vs-copyright
- add an entry to data/blogs.ts (services rail: NFT development, smart contract development, NFT marketplace)
- add an import to data/content-pages/index.ts
- create an image script under scripts/content-images/pages/
- add the URL to md/BlogUrls.md
