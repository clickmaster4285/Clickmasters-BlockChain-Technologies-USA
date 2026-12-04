# 01 — Page Audit: /case-studies/case-study-nft-ticketing-music-festival

**Audited:** 4 December 2026

## 1. Current page (before)

| Item | Finding |
|---|---|
| Title | Override: "NFT Ticketing for a Music Festival \| Clickmasters"; data title "NFT Ticketing for Music Festival — Eliminating Scalper Revenue" |
| Meta description | Falls back to the excerpt: "A mid-size music festival implemented ERC-1155 NFT tickets with 20% secondary market royalty, capturing $47,200 in secondary revenue." (no gate or price-cap result) |
| Length | About 200 words: label-style "Client:", "Problem:", "Solution:", "Timeline:", "Investment:" blocks and a 5-row table |
| Structure | 1 real H2 (Results); no explanation of how the cap or royalty is enforced; no FAQ |
| Claims | Credential "147% ROI" is actually royalty revenue as a share of build cost (ROI would be about 47.5%); "312 over-face-value resale attempts blocked" conflicts with a 2.5× cap |
| Image | Generated 4K cover and OG exist; no in-body diagrams |
| Schema | No FAQPage |
| Inbound anchors | Media and retail pages call it an "illustrative" or "example scenario" study |

## 2. Problems

1. Thin; reads as a spec card, not a case study.
2. Does not explain why a royalty in an NFT is not automatically paid, which is the main technical question buyers have.
3. No legal context (BOTS Act, FTC action) though scalping is the core problem.
4. No internal links or external sources.

## 3. Decision

Rebuild as a content page in the case-file layout: client and problem, what we built (contract, resale cap and royalty with EIP-2981 context, gate entry), scalping and the law (sourced), results with cost and timeline, lessons, 6 FAQs, 2 diagrams.
