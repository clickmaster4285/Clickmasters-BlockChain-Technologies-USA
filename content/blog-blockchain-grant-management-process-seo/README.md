# Blog package: The Grant Management Process on Blockchain

- **URL:** /blogs/blockchain-grant-management-process
- **Supports:**
  - /services/blockchain-nonprofit-grant-management (main)
  - /services/blockchain-nonprofit-donor-engagement
  - /services/blockchain-political-campaign-finance
- **Primary keyword:** grant management process. Google Trends, US, last 52 weeks: 9.8, while every blockchain-specific grant phrase scored 0. Secondary keywords and evidence are in `00-research-report.md` §2–3.
- **Status:** implemented and validated locally on 22 December 2026. Not deployed and not committed.

## Files
- `00-research-report.md`: overlap, keyword evidence, gap, code verification, SERP and competitor review.
- `06-fact-check-and-evidence.md`: corrections, claims not made, source quotes.
- `10-images.md`: generated image list (hero, lifecycle flow chart, on-chain/off-chain architecture, sequence diagram, OG).
- `11-page-content.md`: the article.
- `code/`: `GrantProgram.sol.txt`, `TestToken.sol.txt`, `grant-program.test.js.txt` and `hardhat.config.js.txt`. To reproduce, rename the files to drop `.txt` and run `npx hardhat test` with Hardhat 2.30, hardhat-ethers 3, hardhat-chai-matchers 2 and @openzeppelin/contracts 5.6.1. 10 tests pass.

## Registration
- `scripts/content-pages/pages.mjs`: entry `blog-blockchain-grant-management-process`, after `blog-how-decentralized-identity-works`.
- `data/content-pages/blog-blockchain-grant-management-process.json` and `paths.json` (generated).
- `data/content-pages/index.ts`: require line.
- `data/blogs.ts`: listing entry (2026-12-22, 24 min, the three services).
- `config/title-overrides-2026.ts`: "Grant Management Process on Blockchain | ClickMasters".
- `md/BlogUrls.md`: URL appended.
- Images: `scripts/content-images/pages/blog-blockchain-grant-management-process.mjs` → `public/images/blogs/blockchain-grant-management-process/`.
- Inbound link: one bullet added to the "Related" list in `content/blockchain-nonprofit-grant-management-seo/11-page-content.md`, which regenerated `blockchain-nonprofit-grant-management.json`.

## Owner decisions
1. Exact search volumes need Search Console or a paid tool.
2. Larkspur is fictional and labelled as such. The contract is tested, not audited.
