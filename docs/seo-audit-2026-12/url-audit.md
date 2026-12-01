# URL audit: 31 URLs (December 2026)

**URL list.** The brief mentioned a "supplied 30-URL list", but the list itself was not attached. The audited set is defined in [audited-urls.json](audited-urls.json): every `/news/*` URL with a 2025 slug, plus every `/templates/blockchain-news-*` and `/resources/blockchain-news-*` URL. That gives **31 URLs** and includes every URL the brief named. If the intended list differed, add the missing URLs to `audited-urls.json` and re-run `npm run test:seo`; the validator checks whatever is listed there.

**Live checks (production, 1 Dec 2026):**
- 16 of the 31 URLs returned **200** within 21 s.
- The other 15 **timed out at 21 s** on the first pass. On a 90 s retry, 7 more returned 200 and 8 timed out again.
- `/robots.txt` and `/sitemap.xml` also timed out once.
- Every page that responded had a self-referencing absolute canonical, `index, follow`, and exactly one `<h1>`.

The timeouts are a server or deployment problem (see Critical issue C1 in the [README](README.md)), not a content problem.

## Key

- **Duplicate group:** A = DeFi regulation; B = Ethereum roadmap; C1 = tokenized Treasuries/funds; C2 = RWA/institutional tokenization; D = institutional DeFi; E = MiCA.
- **Action:**
  - *Kept:* the page stays as it is.
  - *Updated:* the page stays, with substantive edits and `dateModified` set to 2026-12-01.
  - *Consolidated → X:* the page was merged into X and now 301s there.
  - *Moved → X:* the page moved to the correct section and now 301s there.

| # | URL | Live status | Page type (actual) | Main topic | Dup. group | Canonical (before) | Indexable (before) | Problems found | Action taken |
|---|---|---|---|---|---|---|---|---|---|
| 1 | /news/rwa-tokenization-market-2025 | 200 (10.2 s) | News analysis | RWA market size and asset classes | C2 (winner) | self | yes | "$5B RWA" mid-2025 figure was wrong (rwa.xyz: about $24.3B). Title promised "$10T" while the body cited $16T and $2T. Overlapped #21 and #27. | **Updated** with merged content, corrected figures, sources and a 2026 update. |
| 2 | /news/defi-regulation-us-2025 | 200 (6.3 s) | News analysis | US DeFi regulation | A (winner) | self | yes | Outdated: FIT21 "pending Senate", SEC "active enforcement posture", Uniswap "ongoing". Duplicated #6. | **Updated** with the 2025–2026 regulatory timeline, 2023–2025 kept as history, 17 sources and a new FAQ. |
| 3 | /news/ethereum-roadmap-2025 | 200 (2.8 s) | News analysis | Ethereum roadmap | B (winner) | self | yes | Pectra described as "scheduled". Fusaka, Glamsterdam and the move from Verkle to a binary tree were missing. Duplicated #7. | **Updated** to separate shipped, in-testing and research items, with 7 sources and FAQs. |
| 4 | /news/tokenized-funds-2025 | 200 (16.8 s) | News analysis | Tokenized funds | C1 | self | yes | Near-duplicate of #8 (same "$5B", same issuers, same "$28T / 0.018%" line). Unsourced AUM figures. | **Consolidated → /news/tokenized-treasuries-2025** |
| 5 | /news/cross-chain-2025 | 200 (1.9 s) | News analysis | Cross-chain interoperability | – | self | yes | No 2025–2026 incidents. Security-model specifics (e.g. "5-of-9 attestation") unverified. | **Updated** with a 2026 update (CCIP on Solana, April 2026 exploit). Security-model specifics flagged for review. |
| 6 | /news/defi-regulation-2025 | 200 (16.3 s) | News analysis | US DeFi regulation | A | self | yes | Same date, intent and featured answer as #2. | **Consolidated → /news/defi-regulation-us-2025** |
| 7 | /news/ethereum-roadmap-2025-surge-scourge-verge | 200 (8.7 s) | News analysis | Ethereum roadmap | B | self | yes | Duplicate of #3. Factual error: "1 ETH → 2,048 ETH" (the old cap was 32 ETH). | **Consolidated → /news/ethereum-roadmap-2025** |
| 8 | /news/tokenized-treasuries-2025 | 200 (16.9 s) | News analysis | Tokenized US Treasuries | C1 (winner) | self | yes | "$5B" market size was wrong for mid-2025 (about $7.4B). Unsourced AUM figures. | **Updated** with merged content, sourced figures, no unverifiable 2026 total, and a 2026 update. |
| 9 | /news/defi-insurance-2025 | 200 (3.6 s) | News analysis | DeFi insurance | – | self | yes | Market figures not re-verified. | **Kept.** Flagged for editorial review. |
| 10 | /news/cftc-crypto-derivatives-2025 | timeout | News analysis | CFTC: derivative venues | – | self (per build) | yes | Missing US on-shore perps (July 2025) and listed spot (Dec 2025). | **Updated** (2026 update + sources) |
| 11 | /news/web3-social-2025 | 200 (2.8 s) | News analysis | Farcaster / Lens | – | self | yes | Outdated: Lens "on Polygon", "Frames" naming, no 2026 ownership changes. User counts unverified. | **Updated** (2026 update, Lens text corrected, sources) |
| 12 | /news/hyperledger-fabric-3-2025 | 200 (2.7 s) | News analysis | Hyperledger Fabric 3 | – | self | yes | Not a priority subject. Release details not re-verified. | **Kept.** Flagged for review. |
| 13 | /news/layer3-networks-2025 | timeout | News analysis | L3 networks | – | self (per build) | yes | Cost figures unverified. | **Kept.** Flagged for review. |
| 14 | /news/cftc-digital-asset-rules-2025 | 200 (3.0 s) | News analysis | CFTC and DeFi | – | self | yes | FIT21 "if passed" is outdated. No crypto sprint, new chair or joint taxonomy. | **Updated** (2026 update + 7 sources) |
| 15 | /news/solana-mobile-chapter2-2025 | timeout | News | Solana Mobile | – | self (per build) | yes | Device has since shipped as Seeker (Aug 2025). | **Updated** (one-line update + source) |
| 16 | /news/mica-eu-regulation-2025 | timeout | News analysis | MiCA implementation | E (winner) | self (per build) | yes | No transition-period end. Said "registration" where MiCA requires "authorization". Duplicated #31. | **Updated** with merged content, transition-end section and sources. |
| 17 | /news/ethereum-staking-yields-2025 | 200 (4.8 s) | News analysis | ETH staking yields | – | self | yes | Yield figures are market-dependent and unverified for 2026. | **Kept.** Flagged for review. |
| 18 | /news/crypto-mergers-acquisitions-2025 | 200 (16.8 s) | News analysis | Crypto M&A | – | self | yes | Deal figures not re-verified. | **Kept.** Flagged for review. |
| 19 | /news/bitcoin-layer2-2025 | 200 (1.8 s) | News analysis | Bitcoin L2 | – | self | yes | Missing sBTC, Babylon and Citrea launches. Lightning and Stacks figures unverified. | **Updated** (2026 update + sources) |
| 20 | /news/sec-enforcement-2025 | 200 (2.8 s) | News analysis | SEC token guidance | – | self | yes | "Aggressive posture" framing contradicted by 2025–2026 events. | **Updated** (2026 update box, original kept as history, 6 sources) |
| 21 | /news/institutional-tokenization-2025 | timeout | News analysis | Institutional tokenization | C2 | self (per build) | yes | Same projections, barriers and issuers as #1. | **Consolidated → /news/rwa-tokenization-market-2025** (JPM Kinexys, Hamilton Lane and the Fink quote preserved) |
| 22 | /templates/blockchain-news-us-businesses | 200 (10.2 s) | "News hub" text in Templates | What the news section covers | – | self | yes | Not a template. Duplicates the purpose of /news. Promised a weekly alert email that does not exist. | **Moved → /news** |
| 23 | /templates/blockchain-news-solana-ecosystem-2025 | 200 (1.8 s) | News article in Templates | Solana ecosystem | – | self | yes | Misclassified. "DEX volume exceeded Ethereum's in 2024" is overstated (true for one month). Unsourced Jupiter volume. JUP airdrop "1M+" (actually about 955k). | **Moved → /news/solana-ecosystem-2025** and corrected |
| 24 | /templates/blockchain-news-institutional-defi-2025 | 200 (2.8 s) | News article in Templates | Institutional DeFi | D | self | yes | Misclassified. Overlaps #29. | **Moved + consolidated → /news/institutional-defi-2025** |
| 25 | /templates/blockchain-news-nft-market-2025 | 200 (4.8 s) | News article in Templates | NFT market | – | self | yes | Misclassified. Headline figure "$25B monthly (2022) → $400M (2023)" is wrong. | **Moved → /news/nft-market-2025** with DappRadar figures |
| 26 | /templates/blockchain-news-polkadot-2025 | timeout | News article in Templates | Polkadot | – | self (per build) | yes | Misclassified. Calls XCM v3 current (v5 is). No Asset Hub migration. | **Moved → /news/polkadot-ecosystem-2025** and updated |
| 27 | /templates/blockchain-news-rwa-tokenization-2025 | 200 (16.9 s) | News article in Templates | RWA tokenization | C2 | self | yes | Misclassified and duplicate. Misattributes "$4T–$16T, central $10T" to McKinsey. | **Consolidated → /news/rwa-tokenization-market-2025** |
| 28 | /templates/blockchain-news-ai-blockchain-convergence-2025 | timeout | News article in Templates | AI × blockchain | – | self (per build) | yes | Misclassified. Dated model-name comparison. | **Moved → /news/ai-blockchain-convergence-2025** (wording de-dated) |
| 29 | /templates/blockchain-news-institutional-defi-protocols-2025 | 200 (2.9 s) | News article in Templates | Institutional DeFi | D | self | yes | Misclassified. Errors: "Compound v4 (Comet)" (it is Compound III), "Compound is a Coinbase Labs product" (false), "BlackRock deployed a MetaMorpho BUIDL vault" (no evidence). | **Consolidated → /news/institutional-defi-2025** with corrections |
| 30 | /resources/blockchain-news-ethereum-sequencer-decentralization-2025 | timeout | One-paragraph news note in Resources | L2 sequencers | – | self (per build) | yes | Thin: one paragraph, repeated twice. Misclassified. | **Consolidated → /news/ethereum-l2-defi-volume** (new section) |
| 31 | /resources/blockchain-news-mica-eu-regulation-implementation | 200 (16.9 s) | News note in Resources | MiCA | E | self | yes | Duplicates #16 (paragraph repeats its own featured answer). | **Consolidated → /news/mica-eu-regulation-2025** |

"self (per build)" means production timed out during the audit. The canonical was confirmed from the same code path on pages that did respond, and on the local production build.

## Issues found outside the 31 URLs (site-wide)

| Area | Issue | Action |
|---|---|---|
| `/news/schema-organization`, `/news/location-pages-schema` | Internal JSON-LD developer templates published as news. One asserts "founded 2014" and "50 employees", which are unverified company claims. | Set `noIndex: true`. Removed from the news listing, related links and the sitemap. **Human decision needed:** unpublish? |
| `/news/blockchain-glossary-protocol-level`, `/news/*-faq` (3), `/news/web3-login-integration-case-study` | Glossary, FAQ and case-study content filed under News. The case study claims "84% reduction" for an unnamed client. | Not moved, to avoid unnecessary migrations outside scope. Recommended taxonomy follow-up. The case-study claim needs evidence or a softer framing. |
| `/news/[slug]` related articles | `getRelatedNews` returned the **same first 4 articles on every page** (repeated, irrelevant related content). | Fixed: ranked by category and shared topic terms, with a deterministic order. |
| `/news/[slug]` Article schema | `dateModified` was always set to `datePublished`. OG `publishedTime` and image were not passed. | Fixed: real `dateModified`, plus OG article time and image. |
| `/news/[slug]` | No visible "Updated" date, no sources, no editorial notes. | Added "Updated" date (`<time>`), a Sources list and an editorial note. |
| Redirect handling | An upper-case URL for moved content would have chained two redirects (lower-casing, then content). | Fixed: middleware resolves both in a single 301. |
