# 10 — Final SEO and Competitor Quality Review

**Reviewed:** `06-new-nft-development-company-content.md`, checked against 16 competitor pages (01), the keyword research (02) and the technical facts (03).
**Date:** 30 Nov 2026

## 1. Scorecard

| Criterion | Current live page | New page (06) | Best competitor | Notes |
|---|---|---|---|---|
| Search intent | About 300 words: a feature list, 2 FAQs, contradictory timelines | Services, contracts, minting, marketplace, storage, UX, networks, stack, industries, security, process, why-us, 16 FAQs, CTAs | PixelPlex (contract page), 8ration | Fully answers the commercial-investigation intent |
| Originality | — | Written from scratch. Facts from the live page are reused as facts, not as wording | — | No competitor phrasing used |
| Keyword targeting | Title and H1 lack "company" and "services" | Primary keyword in title, H1, intro, a "Why" H2, FAQ, CTA and meta (6 uses in about 5,900 words). Co-primary keyword in the hero and an H2 | Innowise, PixelPlex | Not stuffed. Marketplace terms kept out of the title (cannibalisation guardrail) |
| NFT topical coverage | Narrow | Standards (721, 721A, 1155, 2981, soulbound), minting, generative work, reveal, launchpad, marketplace, storage, UX, networks, security | PixelPlex | Covers every cluster in 02 |
| Technical accuracy | Lists Defender (sunset). Claims Immutable zkEVM has "zero gas fees" (unverified). Promises "royalty enforcement" | Checked against EIPs, OpenZeppelin, IPFS, OpenSea policy and Seaport. Status labels are accurate (6551 and 7572 aren't presented as final; zkEVM, Blur, Reservoir and NFT.Storage aren't presented as current) | Most competitors overclaim on royalties and storage | Recheck every 6 months (§5) |
| Marketplace coverage | One line | Contracts, auction types, signed orders, indexer, discovery, approvals, admin and moderation | 8ration, Innowise | Links down to the dedicated marketplace contract page |
| Smart contract coverage | A list of standards | A standards table with when to use each, 10 contract features, and an honest royalty explanation | PixelPlex contract page | **No competitor names ERC-2981. This page explains it correctly** |
| Metadata and storage | None | A 4-option trade-off table, pinning, freezing, the NFT.Storage lesson | SCAND, WPWeb (name-only) | A clear advantage over every competitor |
| Business relevance | — | Utility-first industries, each with a "watch for" caveat, plus a "when NFTs aren't the right fit" note | — | Matches the shift since 2022 toward utility use cases |
| Readability | — | Each section opens with a plain-language lead sentence. Tables and lists throughout | — | Use accordions and tabs in the CMS |
| Conversion | One CTA | Hero CTA, a cost-guide CTA, a CTA after the services section, a final CTA, a hire option, and research links | — | A single form destination |
| E-E-A-T | None | Expertise shown through specifics (provenance hashes, ERC-4906 refreshes, royalty caps, approval phishing). **Proof is a placeholder** | — | Weakest area until real projects are added |
| Internal links | Templated blocks, including an irrelevant location link | 32 contextual links, all returning 200, with descriptive anchors | — | See 08 |
| Structured data | The FAQ markup contains claims being removed | A clean `@graph`. FAQPage is optional and flagged as unlikely to produce a rich result | — | See 09 |
| Unsupported claims | Several | None stated as fact. 10 `[CONFIRM]` markers | — | §3 |

## 2. Weaknesses found and fixed

| # | Issue | Fix |
|---|---|---|
| 1 | The primary keyword appeared only 4 times in the first draft | Added to the "Why" H2 and the final CTA. Now 6 |
| 2 | Royalty claims on the live page ("royalty enforcement systems") overstate ERC-2981 | A dedicated "Royalties: What Code Can and Can't Do" H3. ERC-2981's own wording ("voluntary") is reflected, and the OpenSea, ERC721-C and own-marketplace options are explained with their trade-offs |
| 3 | IPFS presented as permanent (common among competitors) | The storage table states that pinning is needed and explains why Arweave's permanence comes from its economic model |
| 4 | **The site's case studies are labelled "Illustrative… not verified client results"** | They're linked as "example scenarios" with no figures quoted. This also **led to a correction on the Web3 page**, where the figures had previously been quoted |
| 5 | Cannibalisation with the marketplace and art pages | The marketplace and generative sections are overviews that link to the owning pages. "Marketplace" is kept out of the title and meta |
| 6 | Dead or changed products | Blur, Reservoir, NFT.Storage, Polygon zkEVM, Immutable X and Defender aren't presented as current |
| 7 | No prices or timelines are available to publish | The FAQs explain cost and timeline drivers and link to the cost guide and calculator |
| 8 | The network list implies broad delivery experience | Marked `[CONFIRM]` for Base, Arbitrum, BNB and Avalanche NFT delivery |
| 9 | Duplicate H3/H2 labels (smart contracts, marketplace) | Recommend non-heading card titles in the CMS (07 §2) |

## 3. Information ClickMasters must confirm

These are marked `[CONFIRM]` in 06:

1. The free 30-minute strategy call and the NDA before the first meeting (homepage).
2. Whether the scope is fixed-price after discovery (homepage).
3. One project lead throughout (homepage).
4. NFT delivery experience on Base, Arbitrum, BNB Chain and Avalanche.
5. The audit model: in-house, named partners, or arranged by the client.
6. Post-launch support terms and packages (2 markers).
7. **Real NFT projects** with client-approved outcomes and contract addresses.
8. Optional trust facts: team size, years, named engineers, Clutch profile, security partners.
9. Area served, for the schema.

Not marked, but worth checking:
- Is the /news/web3-login-integration-case-study write-up a real project? Unlike /case-studies, it has no illustrative label.
- Is the Magic/Privy partner page current?

## 4. Remaining gaps compared with competitors

- **Social proof.** Competitors show logos, counts and Clutch ratings, many of them unverifiable. Our page is more trustworthy but has less proof until real projects are added.
- **Published prices.** PixelPlex, 8ration, Appinventiv and Pragmatic publish ranges. If ClickMasters has real historical costs, add indicative ranges to the cost guide.
- **Directories.** GoodFirms (NFT Token Development) and Clutch (NFT) take up result slots. That's off-page work.
- **A dedicated NFT marketplace development page.** It doesn't exist yet. See 08 §4.

## 5. Maintenance (every 6 months)

Recheck:
- marketplace royalty policies (OpenSea, Magic Eden)
- marketplace closures
- Immutable's chain status
- Solana compressed NFT tooling
- OpenZeppelin major versions
- EIP statuses (6551, 7572)
- NFT storage providers

Show the "Last reviewed" date on the page.

## 6. What this review doesn't promise

This content is designed to satisfy search intent and to be more useful and accurate than competing pages. It **doesn't guarantee** rankings, indexing or traffic. Track impressions, CTR and /contact conversions in Search Console for 8–12 weeks after publishing.

## 7. Checklist

- [x] Folder created, with all 11 deliverables inside.
- [x] Content is new and original, with nothing copied from the live page or competitors.
- [x] No changes to the live site, nothing published, and the URL is unchanged.
- [x] No invented clients, metrics, prices, timelines, volumes or rankings.
- [x] Royalty and metadata limits explained accurately.
- [x] Technical claims checked against official sources.
- [x] All internal links verified (200).
- [x] Information needing confirmation marked `[CONFIRM]` and listed in §3.
