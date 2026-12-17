# 03 — Competitor and SERP Research

**Date:** 17 December 2026
**Queries run:**
- "real estate tokenization income distribution smart contract rental income investors"
- "tokenized real estate rent distribution stablecoin USDC wallet investors how payouts work"
- "tokenized real estate distributions record date snapshot Merkle claim stablecoin security token dividends Securitize Tokeny"

**Method and limits:** Results were assessed from search-result summaries and page snippets. Pages were not all opened in full. No ranking positions, traffic or performance figures are claimed for any competitor; none were measured.

## What appears in the results

| Source (type) | URL | What it covers | Gap the article fills |
|---|---|---|---|
| arXiv SoK on RWA tokenization (academic) | https://arxiv.org/pdf/2604.06608 | SPV/LLC equity-token model, legal interoperability | Not a how-to; no payout mechanics |
| Ledger Academy glossary (vendor education) | https://www.ledger.com/academy/glossary/tokenized-real-estate | Definition-level explainer | No architecture, no rails comparison |
| Hedera blog, "Reimagining REIT cashflows" (vendor) | https://hedera.com/blog/reimagining-reit-cashflows | USDC rent into an on-chain treasury per building | Promotional; does not address freezes, reconciliation or the register |
| Allium, "Corporate actions for tokenized securities" (data vendor) | https://allium.so/blog/corporate-actions-for-tokenized-securities/ | Record block vs. calendar record date; snapshot-and-pay flow | Closest technical match; no worked example, wallet recovery or compliance map |
| Platform GitBooks (Liquid Estate, Subunit, RentFi and others) | e.g. https://liquidestate.gitbook.io/docs/documentation/real-estate-integration/rent-distribution-flow | Their own claim/stake/threshold rules | Single-platform, investor-facing; no design trade-offs |
| Chainscore Labs blog (dev agency) | chainscorelabs.com (stablecoins in tokenized real estate funds) | Why stablecoins suit payouts | Marketing-led; little on stablecoin risk |
| QuickNode builders guide, RealT listing (directory) | https://www.quicknode.com/builders-guide/tools/realt-by-realt-platform-llc | Describes RealT's stablecoin rent payouts | Directory listing, no depth |
| BIS Working Paper 1311, "When bricks meet bytes" (central bank research) | https://www.bis.org/publ/work1311.pdf | Economics of tokenised real estate markets | Not implementation-focused |
| Tokenizer.Estate blog, li.fi knowledge hub, Spark research (media/education) | various | Ownership, cash flow and exit overviews | General; repeat "smart contracts automate payouts" without limits |
| rwa.xyz real estate dashboard (data) | https://rwa.xyz/real-estate | Market data on tokenized real estate | Data source, not a guide. Market figures were not used in the article, because the detail is gated and unverified |

## Patterns observed

1. **"Smart contracts automate rental income"** is the dominant claim. It is usually unqualified: it skips the off-chain accounting, approval and reconciliation steps, and implies the contract handles income it cannot see. The article corrects this directly.
2. **Platform-specific rules appear as if they were universal.** Examples: minimum claim thresholds, staking to earn rent, and "20% reserve" splits. The article presents these as operating-agreement choices.
3. **Stablecoin risk is rarely discussed.** No result in the set explained issuer blacklist functions or a bank fallback.
4. **No result showed a full worked calculation** from gross rent to per-holder payout with rounding.
5. **Library and standard details are missing:** OZ v5 removals, ERC20Votes delegation, ERC-3643 recovery.
6. **Regulation is either absent or generic.** None of the results labelled rules by jurisdiction or referenced the OCC GENIUS Act final rule.

## Content requirements derived

- A 9-stage on-/off-chain lifecycle table
- A worked example with explicit hypothetical labelling
- Push vs. pull and stablecoin vs. bank comparison tables
- Wallet recovery and unclaimed funds, tied to primary rules
- Security controls that don't promise security
- A jurisdiction-labelled compliance map, with the engineering-not-advice statement
- 10 FAQs matching question phrasing seen on platform help pages
