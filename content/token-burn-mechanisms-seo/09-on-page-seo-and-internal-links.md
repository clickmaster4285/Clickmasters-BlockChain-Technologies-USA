# 09 — On-Page SEO and Internal Links

## 1. Metadata

| Element | Value | Length |
|---|---|---|
| SEO title | Token Burn Mechanisms: Design and Contracts \| Clickmasters | 58 chars, 555px (limit 60 / 561px, `scripts/check-titles.cjs` method) |
| Meta description | Token burn mechanisms designed and built: fee burns, buyback-and-burn, redemption burns and ERC-20 burn contracts, with supply models and audits. | 145 |
| H1 | Token Burn Mechanisms: Fee Burns, Buyback-and-Burn and Burn Contracts | 69 |
| URL | /services/token-burn-mechanisms (unchanged) | — |
| Breadcrumb | Home › Services › Token Burn Mechanisms | — |
| Kicker / navLabel | Token Development / Token Burn Mechanisms | — |
| OG image | /images/token-burn-mechanisms/og-token-burn-mechanisms.webp | 1200×630 |
| Body | ~3,900 words + ~680 FAQ words; 10 FAQs; hero + 3 in-body images; one Solidity sketch | — |

## 2. Heading tree

H1 → What a Token Burn Is, and What Only Looks Like One · The Main Burn Mechanisms · How the Largest Burns Work (H3: Ethereum: the base fee burn · BNB: a quarterly formula plus a gas burn · Uniswap: fees that can only be claimed by burning UNI · Hyperliquid: buybacks treated as burned) · What Changed in 2025 and 2026 · Do Burns Raise the Price? · Designing a Burn Mechanism: The Decisions · Burn Contracts on EVM Chains and Solana · Lessons From Burn Mechanism Failures · US Legal, Tax and Accounting Points · How We Build It · Related · FAQ (H3 × 10) · Plan Your Token Burn Mechanism.

"Tokenomics", "launch a token", "smart contract development" and "ERC-20 template" do not appear in any heading.

## 3. Snippet targets

- Definition: first sentence ("A token burn mechanism is the set of rules and smart contract code that permanently removes tokens from supply…").
- Table: four burn methods × whether `totalSupply()` falls (answers "burn address vs burn").
- Table: eight mechanisms × funding and risk (answers "types of token burn").
- Table: ETH supply data (answers "is ETH deflationary" with dated figures, no price view).
- Numbered list: nine design decisions; code sketch for "buyback and burn smart contract".
- FAQ answers on price, dead address, EIP-1559, BNB auto-burn, SEC on buybacks, tax.

## 4. Map position

Depth page under token contracts. Nav "Token Development" (What We Do › Development) points to `/howto/how-to-launch-a-token`, which links here with the exact anchor. No nav item, no pillar card (file 05 §4).

## 5. Internal links (26 unique body paths incl. /contact, all 200 on 8 Dec 2026; 67 unique internal hrefs incl. site chrome, all 200)

/contact (×2); /calculators/token-economics-simulator; /comparison/hire-tokenomics-designer; /templates/tokenomics-audit-template; /templates/erc20-token-template; /howto/how-to-launch-a-token (×2); /services/smart-contract-development; /services/defi-mev-protection; /services/flash-loan-attack-simulation; /services/vetoken-governance-economics; /services/defi-vesting-attack-vectors; /services/blockchain-post-launch-support; /process/blockchain-oracle-integration; /process/crypto-wallet-key-management; /process/smart-contract-audit-process; /process/dao-governance-design; /tools/blockchain-technical-due-diligence; /tools/token-launch-checklist; /cost/smart-contract-development-cost; /hire/hire-smart-contract-developer; /partners/blockchain-partner-openzeppelin; /partners/blockchain-partner-chainlink; /partners/blockchain-partner-fireblocks; /partners/partners-trail-of-bits; /partners/partners-certora; /partners/partners-blockchain-legal-counsel.

**Inbound (existing):** `/howto/how-to-launch-a-token` ("token burn mechanisms"), `/services` listing (×2, legacy text), related cards on six tokenomics/launch pages and on `/services/healthcare-token-burn-mechanisms`.

**Recommended inbound changes (not actioned):** add a contextual link from `/services/smart-contract-development` ("whether burns are user-initiated, fee-based or programmatic") with anchor "token burn mechanisms"; link from `/calculators/token-economics-simulator` near "Annual burn rate"; 301 the healthcare duplicate here (file 05 §1); fix the duplicated `/services` listing card (file 05 §5.1).

**External (30 unique, 35 links):** EIPs ×4, ethereum.org, EF blog ×2, ultrasound.money, BNB Chain ×2, BEP-95 on GitHub, Binance blog, Uniswap ×3, Hyperliquid docs, Aave governance, OpenZeppelin docs, Chainlink docs, Solana docs, Zellic, CertiK, Verichains, sec.gov ×3, IRS ×2, FASB, The Block, CNBC.

## 6. Schema (rendered by the content-page template)

FAQPage (10 Q&As), Service, BreadcrumbList, plus site-wide Organization/WebSite.
