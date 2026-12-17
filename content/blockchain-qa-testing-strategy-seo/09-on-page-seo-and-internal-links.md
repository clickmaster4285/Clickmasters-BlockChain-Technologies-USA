# 09 — On-Page SEO, Internal Links and Schema

## 1. Metadata

| Element | Value | Notes |
|---|---|---|
| Title | Blockchain Testing Services and QA \| Clickmasters | 49 chars; new override in `config/title-overrides-2026.ts` (none existed); primary keyword first |
| Meta description | Blockchain testing services for smart contracts and dApps: invariant and fuzz testing, mutation scores, fork and testnet rehearsals, and wallet E2E tests. | 154 chars; new override in `config/description-overrides.ts` and in the `pages.mjs` entry. Old: the legacy title reused (86 chars) |
| H1 | Blockchain QA and Testing Services for Smart Contracts and dApps | 64 chars; carries "QA", "testing services", "smart contracts", "dApps" |
| URL | /services/blockchain-qa-testing-strategy | Unchanged (nav and five content pages link to it) |
| Canonical | Self | Template |
| Breadcrumb | Home › Services › QA and Testing | Was the full legacy title |
| OG image | /images/blockchain-qa-testing-strategy/og-blockchain-qa-testing-strategy.webp | 1200×630; was the site default |
| Hero image | blockchain-qa-testing-strategy-test-layers.webp | Alt text in §4 |

## 2. Heading tree (published)

```
H1 Blockchain QA and Testing Services for Smart Contracts and dApps
  H2 What Our Blockchain Testing Services Cover
  H2 Why Testing Still Matters When Most Losses Are Not Code Bugs
  H2 Coverage Is Not the Measure
  H2 Which Technique Catches Which Bug
  H2 Invariant and Fuzz Testing
  H2 Forks, Testnets and Release Rehearsals
  H2 Frontend and Wallet End-to-End Testing
  H2 Solana and Other Chains
  H2 Testing, Audits and Bug Bounties
  H2 AI in Testing: Useful, With Limits
  H2 What You Receive
  H2 The PROVE Testing Method
  H2 Cost and Timeline Ranges
  H2 When We Are Not the Right Fit
  H2 Clickmasters Compared With a Typical Blockchain QA Vendor
  H2 Related Services and Guides
  H2 Frequently Asked Questions (12 H3s)
  H2 Discuss Your Testing Strategy
```

The render shows 20 H2 and 12 H3 including template elements.

## 3. Snippet and answer-engine targets

| Query | Target block | Format |
|---|---|---|
| what do blockchain testing services include | Definition card; FAQ 1 | Paragraph |
| blockchain testing vs smart contract audit | Testing/audit/bounty table; FAQ 2 | Table and 3 sentences |
| blockchain QA cost | Cost table; FAQ 3 | Table |
| smart contract test coverage before audit | Coverage H2; FAQ 5 | Table and paragraph |
| what is invariant testing | Invariant H2; FAQ 6 | 2 sentences plus code |
| fuzz testing vs formal verification | Technique table; FAQ 7 | Table |
| solana program testing | Solana H2; FAQ 8 | Paragraph |
| dapp wallet end-to-end testing | Wallet H2; FAQ 10 | List |
| testing smart contracts on a mainnet fork | Forks H2 | Paragraph |
| can AI write smart contract tests | AI H2; FAQ 11 | Paragraph |
| mutation testing smart contracts | Coverage H2 | Paragraph and table |

## 4. Image alt text

The hero and nine section images use the alt text in `scripts/content-images/pages/blockchain-qa-testing-strategy.mjs`, copied into the `pages.mjs` entry. Each alt states the data shown (incidents, amounts, techniques, environments). Full list in `10-images.md`.

## 5. Internal links (all HTTP 200 on the local server, 4 Dec 2026)

| Destination | Anchor | Section |
|---|---|---|
| /contact | Book a Free Strategy Call ×2; Request a test strategy review | Hero; CTA |
| /process/smart-contract-audit-process | smart contract audit process; audit process | Scope; testing vs audit |
| /services/smart-contract-upgrade-patterns | smart contract upgrade patterns | Forks |
| /news/ethereum-pectra-upgrade | Pectra upgrade explainer | Forks |
| /services/crypto-wallet-development | crypto wallet development | Wallets |
| /services/dapp-development | dApp development | Wallets (200; missing from the sitemap: known issue) |
| /comparison/solidity-vs-rust-smart-contracts | Solidity vs Rust | Solana |
| /tools/smart-contract-security-checklist | pre-audit security checklist | Testing vs audit |
| /services/blockchain-development-services | blockchain development services | Cost |
| /services/blockchain-development-startups | startups | Cost |
| /hire/hire-smart-contract-auditor | hire a smart contract auditor | Not the right fit |
| /process/crypto-wallet-key-management | crypto wallet key management | Not the right fit |
| /process/blockchain-architecture-design | blockchain architecture design | Not the right fit |
| /services/smart-contract-development | Smart contract development | Related |
| /services/defi-development-company | DeFi development | Related |
| /process/defi-protocol-security | DeFi protocol security | Related |
| /process/blockchain-oracle-integration | Blockchain oracle integration | Related |
| /process/cross-chain-bridge-architecture | cross-chain bridge architecture | Related |
| /services/enterprise-blockchain-solutions | Enterprise blockchain solutions | Related |
| /comparison/hardhat-vs-foundry | Hardhat vs Foundry | Related |
| /howto/how-to-set-up-blockchain-monitoring | Blockchain monitoring setup | Related |

21 unique destinations. External citations: 27 unique URLs, all 200.

## 6. Inbound links to add (not edited in this task)

| From | Anchor | Why |
|---|---|---|
| `/services/smart-contract-development` ("Smart Contract Security and Testing" H2) | blockchain testing services | Development → testing hub |
| `/process/blockchain-architecture-design` ("Test and audit plan" deliverable) | testing strategy | Architecture produces the test plan |
| `/services/defi-development-company` ("build with invariant and fuzz tests" step) | invariant and fuzz testing | Context |
| `/services/blockchain-development-startups` (audit section) | audit-readiness testing | Startups buying audits |
| `/tools/smart-contract-security-checklist`, `/resources/smart-contract-audit-preparation`, `/howto/how-to-conduct-smart-contract-audit` (coverage items) | mutation testing and invariant evidence | Replace "95% coverage" advice and link here |
| `/comparison/hardhat-vs-foundry` | blockchain QA and testing | Tooling → service |

Existing inbound links: `/process/smart-contract-audit-process`, `/services/dapp-development`, `/services/blockchain-solutions` (×2), `/services/cosmos-sdk-appchain-development`, `/process/blockchain-oracle-integration`, and the mega menu.

## 7. Schema

Rendered: Organization, WebSite, Service, BreadcrumbList ×2 (content page plus site template: known site-wide duplicate), FAQPage with 12 questions (was 1), ImageObject.

## 8. Pre-publish checks

- [x] `[CONFIRM]` items stripped from the build (0 in render); resolve with the company (file 10 §5)
- [x] Internal links 200; all in the sitemap except `/services/dapp-development`
- [x] External links 200 (27 of 27)
- [x] Forbidden words and British spellings: 0
- [x] `npx tsc --noEmit`: 0 errors
- [ ] Production build and deploy (not run, per instructions)
- [ ] Search Console URL inspection after deploy
