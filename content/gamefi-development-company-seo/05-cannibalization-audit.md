# 05 — Cannibalization Audit

**Checked:** 8 December 2026 against the dev-server sitemap (552 URLs), `components/landing/nav-config.ts`, `data/content-pages/*.json` and the registered packages for the gaming industry page and the GameFi case study.

## Related pages

| URL | Title / H1 (live) | Intent | Overlap | Decision |
|---|---|---|---|---|
| `/industries/blockchain-development-gaming` | "Blockchain Development for Gaming" / "...NFT Assets and Player Economies" (registered package, 3 Dec 2026) | Industry overview: use cases, stores, US law, chains | **High topic overlap** (chains, wallets, stores, regulation) but different intent | **Keep and differentiate.** Industry page owns "blockchain development for gaming", use cases and the full regulation section. This page owns the vendor/service query: deliverables, stack, wallet architecture, security limits, buyer questions, engagement models. This page links to the industry page's store, chain and regulation anchors instead of repeating them in full |
| `/cost/gamefi-development-cost` | "GameFi Development Cost" | Cost investigation | Medium | Keep. This page quotes five rows from it, attributed and labelled indicative, and links for the rest |
| `/services/gamefi-smart-contract-suite` | "GameFi Smart Contract Suite" | Contract code depth page | Medium (contracts) | Keep as a depth page; linked from the workstream table and the security section. It still shows the legacy template (Defender, "Build 3-8 weeks") |
| `/services/sustainable-play-to-earn-design` | "P2E 2.0 — Sustainable Play-to-Earn Design..." | Economy method | Medium (economy) | Keep; linked as the economy method page |
| `/services/blockchain-gaming-economy-design` | "Blockchain Gaming Economy Design — From Player Acquisition to Long-Term Retention" | Economy / retention | **High with the sustainable P2E page** ("fun first, tokens as reward layer" in both) | Keep for now and link; **recommend merging** into `/services/sustainable-play-to-earn-design` with a 301 when either is upgraded (see below) |
| `/services/nft-game-asset-royalties` | "NFT Royalties for Game Assets" | Royalty implementation | Low | Keep; linked from the marketplace row |
| `/hire/hire-gamefi-developer` | "Hire GameFi Developer — Tokenomics, NFT Items, Game Server Integration" | Staff augmentation | Low–medium | Keep; linked in Related |
| `/services/hire-gamefi-developer` | "Hire GameFi Developer" (same H1 as above) | Same as `/hire/...` | **Duplicate** of `/hire/hire-gamefi-developer` | **301 `/services/hire-gamefi-developer` → `/hire/hire-gamefi-developer`** |
| `/case-studies/case-study-gamefi-tokenomics-bear-market` | "GameFi Tokenomics: Illustrative Case Study" | Illustrative scenario | Low | Keep; linked once with "illustrative" wording. The legacy page's "documented case study" claim is removed |
| `/comparison/gamefi-vs-traditional-gaming` | "GameFi vs Traditional Gaming — Economic Model Comparison" | Comparison | Low | Keep; linked in Related |
| `/faqs/gamefi-development-faq` | "GameFi FAQ — How Blockchain Games Work and What They Cost to Build" | Definitions | Low–medium (FAQ questions on cost and chains) | Keep; this page's FAQ answers vendor questions, the hub owns definitions. Its prices match the cost guide |
| `/services/nft-development-company` | "NFT Development Company for Tokens That Do Something" | NFT vendor | Low (mentions games) | Keep; cross-linked (style guide GameFi → NFT) |
| `/services/token-burn-mechanisms`, `/calculators/token-economics-simulator`, `/comparison/hire-tokenomics-designer` | Tokenomics depth | Low | Keep; first two linked from the economy section |
| `/howto/how-to-integrate-chainlink-vrf` | VRF how-to | Low | Keep; linked from the randomness row |
| `/technologies/immutable-x-development` | "Immutable X Development" | Chain page | Low | Keep; not linked from the body because its H1 names the closed Immutable X (issue below) |
| Listicles (`/listicles/best-blockchains-for-nft-projects`, `/listicles/best-blockchain-for-nfts`) | NFT chain lists | Low | No action for this page |

## Keyword ownership

| Keyword | Owner |
|---|---|
| GameFi development company; GameFi development services; blockchain game development company | **This page** |
| blockchain development for gaming | `/industries/blockchain-development-gaming` |
| GameFi development cost | `/cost/gamefi-development-cost` |
| hire GameFi developer | `/hire/hire-gamefi-developer` |
| GameFi smart contracts | `/services/gamefi-smart-contract-suite` |
| sustainable play-to-earn / P2E design | `/services/sustainable-play-to-earn-design` |
| GameFi FAQ / what is GameFi | `/faqs/gamefi-development-faq` |

## Redirect recommendations

1. **`/services/hire-gamefi-developer` → `/hire/hire-gamefi-developer` (301).** Same H1, same intent; both appear as related cards on this URL's legacy template. Update footer/related-link sources and the sitemap after the redirect.
2. **`/services/blockchain-gaming-economy-design` → `/services/sustainable-play-to-earn-design` (301, when either is upgraded).** Both are thin legacy pages arguing the same "fun first, rewards from revenue" thesis; merge the segmentation and retention content into the surviving page first.

No redirect for this URL: it is the slug-exact owner of the service query and receives the footer link.

## Issues found on other pages

- `/services/gamefi-smart-contract-suite`, `/services/nft-game-asset-royalties`, `/services/sustainable-play-to-earn-design`, `/services/blockchain-gaming-economy-design`, `/services/hire-gamefi-developer`: still on the legacy template with "OpenZeppelin Defender" (retired 1 July 2026) and "Build 3-8 weeks" timelines.
- `/services/nft-game-asset-royalties` FAQ states game royalties "typically 2.5-5%" without a source; its Unity sample uses a Thirdweb SDK call pattern that may be outdated.
- `/services/sustainable-play-to-earn-design` claims "Sustainable P2E games retain 70%+ of players even when reward rates decrease" without a source.
- `/technologies/immutable-x-development` H1 still says "Immutable X Development" although Immutable X closed on 11 February 2026 (its description mentions zkEVM).
- `/services/web3-digital-assets` (Digital Assets pillar) does not link to this page in its body; recommend adding "GameFi development company" to its services list (file 09 §6).
- `data/schemas.js` holds a stale Service schema draft for `/gamefi-development-company/` with a truncated `priceRange` string; not rendered, but should not be reused.
