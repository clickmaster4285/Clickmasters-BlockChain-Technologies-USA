# Blog package: DeFi Protocol Upgrades

- **URL:** /blogs/defi-protocol-upgrades
- **Supports:** /services/defi-protocol-upgradeability (main), /services/smart-contract-upgrade-patterns, /services/defi-protocol-fork-analysis
- **Primary keyword:** DeFi protocol upgrades (SERP gap; no measured demand). Measured secondaries: smart contract upgrade, smart contract migration. "Smart contract upgrade patterns" stays with the patterns service page; "upgradeable vs immutable" with the comparison page.
- **Status:** implemented and validated locally on 22 December 2026. Not deployed. Not committed.

## Files
- `00-research-report.md`: site overlap, keyword demand evidence (Trends, autocomplete, Stack Exchange), SERP and competitor findings, content gap, keyword strategy.
- `06-fact-check-and-evidence.md`: every factual claim with its source and status; what was left out.
- `10-images.md`: generated image list.
- `11-page-content.md`: the article.
- `code/`: the tested example (`VaultV1`, `VaultV2`, `VaultV2Broken`, `Imports`, `upgrade.test.js`, `hardhat.config.js`) as `.txt` so the site's TypeScript/ESLint ignore them. To reproduce: Hardhat 2.30, @nomicfoundation/hardhat-ethers 3, hardhat-chai-matchers 2, ethers 6, chai 4, @openzeppelin/contracts(-upgradeable) 5.6.1, @openzeppelin/upgrades-core 1.48; `npx hardhat test` (4 passing); `npx @openzeppelin/upgrades-core validate artifacts/build-info --contract VaultV2` (SUCCESS) and `--contract VaultV2Broken` (FAILED: inserted variable). Run `npx hardhat clean` before validating, or split build-info hides the reference contract.

## Registration
- `scripts/content-pages/pages.mjs`: entry `blog-defi-protocol-upgrades`.
- `data/content-pages/blog-defi-protocol-upgrades.json`, `paths.json` (generated).
- `data/content-pages/index.ts`: require line.
- `data/blogs.ts`: listing entry (2026-12-22, 24 min).
- `config/title-overrides-2026.ts`: branded title.
- `md/BlogUrls.md`: URL appended.
- Images: `scripts/content-images/pages/blog-defi-protocol-upgrades.mjs` → `public/images/blogs/defi-protocol-upgrades/`.
- Inbound link: `relatedGuides` added to the defi-protocol-upgradeability entry in `data/services.ts`.

## Owner decisions
1. Exact volumes need Ubersuggest or GSC; relative evidence is in 00 §2.
2. The scenario ("Harbor Lend") is fictional and labelled.
3. Code is illustrative and tested, not audited.
