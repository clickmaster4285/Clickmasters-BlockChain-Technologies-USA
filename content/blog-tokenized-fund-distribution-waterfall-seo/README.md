# Blog package: Tokenized Fund Distribution Waterfalls

- **URL:** /blogs/tokenized-fund-distribution-waterfall
- **Supports:** /services/blockchain-private-equity-venture-capital (main, had no supporting blog), /services/asset-tokenization-multi-tranche-architecture, /services/asset-tokenization-platform
- **Primary keyword:** tokenized fund distribution waterfall. "Waterfall distribution smart contract" and "multi-tranche tokenization" stay with the multi-tranche page; "private equity fund tokenization" stays with the PE/VC page.
- **Status:** implemented and validated locally on 21 December 2026. Not deployed. Not committed.

## Files
- `00-research-report.md`: service-cluster selection, site overlap, SERP and competitor findings, content gaps, keyword strategy (no volumes available), internal links.
- `06-fact-check-and-evidence.md`: every factual claim with its source, what was left out, how the numbers and code were validated.
- `10-images.md`: generated image list.
- `11-page-content.md`: the article.
- `code/` (rename away `.txt` to run):
  - `waterfall.ts`, `allocate.ts`, `waterfall.test.ts`: reference waterfall engine and largest-remainder allocator; 11 node:test cases (`node --experimental-strip-types --test waterfall.test.ts`, Node 24).
  - `example.ts`, `feeder.ts`: produce every figure in the worked example.
  - `DistributionClaims.sol`: the published contract, byte-identical to the article.
  - `DistributionClaims.test.cjs`: 13 runtime checks on an in-process ganache chain (needs solc, @openzeppelin/contracts 5, @openzeppelin/merkle-tree, ethers 6, ganache).

## Registration
- `scripts/content-pages/pages.mjs`: entry `blog-tokenized-fund-distribution-waterfall` (meta title "Tokenized Fund Distribution Waterfalls", 474px with brand).
- `data/content-pages/blog-tokenized-fund-distribution-waterfall.json` and `paths.json`.
- `data/content-pages/index.ts`: require line. `data/blogs.ts`: listing entry (2026-12-21, 16 min, Guides). `md/BlogUrls.md`: URL appended.
- Images: `scripts/content-images/pages/blog-tokenized-fund-distribution-waterfall.mjs` → `public/images/blogs/tokenized-fund-distribution-waterfall/`.
- Inbound links (one line each, plus regenerated JSON):
  - Related list of `content/blockchain-private-equity-venture-capital-seo/11-page-content.md`
  - Related list of `content/asset-tokenization-multi-tranche-architecture-seo/11-page-content.md`
  - one sentence after "Watch out for" in the Distributions H3 of `content/asset-tokenization-platform-seo/08-new-asset-tokenization-platform-content.md`

## Owner decisions
1. Keyword volumes and difficulty were not measured: Ubersuggest is not connected in this session. Authorize it in claude.ai connector settings to add them.
2. Fund-law and tax statements are general and qualified. Fund counsel should review the clawback, record-date and side-letter passages before promotion to GPs.
3. The worked example (fund, exits, feeder share, feeder costs) is fictional, and the article says so.
