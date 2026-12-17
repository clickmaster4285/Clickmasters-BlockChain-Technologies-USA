# 01 — Target page audit, content audit and URL decision

Date: 16 December 2026. Supporting article for `/services/asset-tokenization-multi-tranche-architecture`. The live page returned 200 and matches the repository source `content/asset-tokenization-multi-tranche-architecture-seo/11-page-content.md` (about 5,100 words).

## Target service page (read only, not changed)

- SEO title: "Multi-Tranche Tokenization and Waterfalls | Clickmasters"
- Meta: "Multi-tranche tokenization built as contracts: senior and junior tranche tokens, waterfalls, arrears, bottom-up losses, OC/IC triggers and pull payouts."
- H1: "Multi-Tranche Tokenization: Waterfall Smart Contract Architecture"
- H2s: What a Tranche Is (and What It Is Not); How a Payment Waterfall Works; Losses, Write-Downs and Triggers; Where the Waterfall Math Runs; Representing Tranches On-Chain: Separate Tokens or Partitions; Subscriptions and Redemptions With ERC-7540; Paying Holders: Stablecoin Distributions and Pull Claims; Transfer Rules per Tranche; Who Stays Off-Chain; A Live Example: Centrifuge's Tranches; Failure Modes We Design Against; A Corrected Contract Sketch (Illustrative, Not Audited); How We Build It; Cost; Related; FAQ (10 H3s); Plan Your Tranche Structure.
- Intent: commercial, for the "multi-tranche tokenization" head term and the tranche and waterfall build.
- Already covers, in depth: senior, mezzanine and junior mechanics; interest and principal waterfalls; sequential vs pro-rata; arrears; bottom-up write-downs; OC/IC triggers; off-chain calculation with on-chain checks; the two-key propose/approve-and-fund pattern with a figures hash; ERC-3643 vs partitions; ERC-7540 vaults; Merkle pull claims; servicer, calculation agent, trustee and transfer agent roles; ten failure modes; an illustrative Solidity sketch.
- What it says about input data: one table row ("Inputs: loan-level data that is off-chain anyway"), the servicer role ("a signed tape upload with versioning"), the calculation agent role ("a reproducible link from tape to posting"), a "Stale NAV or tape" failure mode and the sentence "What it cannot guarantee is that the model's figures are right". **It never explains how the tape is checked.** That is the gap this article fills.
- Links out: /services/asset-tokenization-platform, /services/real-estate-tokenization-platform, /services/blockchain-reit-tokenization, /process/asset-tokenization-legal-structure, /hire/hire-security-token-developer, /glossary/regulatory-glossary, /tools/smart-contract-security-checklist, /cost/asset-tokenization-cost. CTA: "Plan Your Tranche Structure".

## Existing content audit (repository and live routes)

| Page | Covers loan data validation? | Notes |
|---|---|---|
| /services/asset-tokenization-multi-tranche-architecture | No (mentions signed, versioned tape only) | Target |
| /services/asset-tokenization-platform | No | Pillar; tranches in one bullet |
| /services/private-credit-tokenization (legacy data/services.ts page) | No; generic, with unverified statistics ("$1.7T AUM") and an `Ownable` contract sketch | The multi-tranche page deliberately does not link it ("pending its own audit"); not linked here either |
| /services/blockchain-p2p-lending-platform | Loan and payment record, backup servicer | Different asset model (P2P lending); not about tape validation |
| /blogs/how-to-evaluate-rwa-tokenization-platform-provider | Register reconciliation questions | Buyer's guide; no loan data checks |
| /faqs/asset-tokenization-faq, /cost/asset-tokenization-cost | No | — |
| /tools/smart-contract-security-checklist, /tools/blockchain-technical-due-diligence | Code and controls | Linked for the code side |
| /process/blockchain-oracle-integration | Getting off-chain data on-chain | Linked for signed feeds |
| Any /blogs, /howto, /resources page on loan tapes, servicing reconciliation or structured finance data | None found | `grep -ri "loan tape"` matches only the multi-tranche package and one note in the P2P lending package |

## Content-gap assessment

1. The service page covers the waterfall, the contracts and the roles. It assumes a correct tape.
2. No existing article addresses loan servicing data quality or reconciliation.
3. Loan tape validation has no dedicated page.
4. Missing from the cluster: what a tape contains, the five check types, cross-system reconciliation, lineage and versioning, how input errors reach the waterfall, a validation pipeline, a test matrix and the off-chain/on-chain boundary seen from the data side.
5. The topic is distinct because its intent is informational and operational ("how do I check the data"), not commercial ("build my tranche contracts"). It uses different terms (loan tape, reconciliation, data lineage, cross-time checks).
6. The article supports the target by explaining the upstream half of the target page's "reproducible link from tape to posting". It links there for the waterfall and contract design and does not repeat that material.

## URL decision

The brief's `/howto/loan-tape-data-validation-private-credit` is provisional. New articles on this site use `/blogs/<slug>`; `/howto/` is a legacy route. Final URL: **/blogs/loan-tape-data-validation**, which matches the primary keyword and is not used in data/blogs.ts, data/howtos.js, pages.mjs or paths.json. "private-credit" was dropped from the slug for length; it is in the title and H1.
