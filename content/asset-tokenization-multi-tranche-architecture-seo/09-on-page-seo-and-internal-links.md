# 09 — On-Page SEO and Internal Links

## 1. Metadata

| Element | Value | Length |
|---|---|---|
| SEO title | Multi-Tranche Tokenization and Waterfalls \| Clickmasters | 56 chars, 505px (limit 561px / 60). Replaces the earlier override "Multi-Tranche Tokenization Contracts \| Clickmasters" (51, 463px) to add "waterfalls" |
| Meta description | Multi-tranche tokenization built as contracts: senior and junior tranche tokens, waterfalls, arrears, bottom-up losses, OC/IC triggers and pull payouts. | 152 |
| H1 | Multi-Tranche Tokenization: Waterfall Smart Contract Architecture | 65 |
| URL | /services/asset-tokenization-multi-tranche-architecture (unchanged) | — |
| Breadcrumb | Home › Services › Multi-Tranche Tokenization | — |
| Kicker / navLabel | Asset Tokenization / Multi-Tranche Tokenization | — |
| OG image | /images/asset-tokenization-multi-tranche-architecture/og-asset-tokenization-multi-tranche-architecture.webp | 1200×630 |
| Body | ~4,800 words incl. FAQ and code; 10 FAQs; hero + 3 in-body diagrams; one Solidity block | — |

## 2. Heading tree

H1 → What a Tranche Is (and What It Is Not) · How a Payment Waterfall Works · Losses, Write-Downs and Triggers · Where the Waterfall Math Runs · Representing Tranches On-Chain: Separate Tokens or Partitions · Subscriptions and Redemptions With ERC-7540 · Paying Holders: Stablecoin Distributions and Pull Claims · Transfer Rules per Tranche · Who Stays Off-Chain · A Live Example: Centrifuge's Tranches · Failure Modes We Design Against · A Corrected Contract Sketch (Illustrative, Not Audited) · How We Build It · Cost · Related · FAQ (H3 × 10) · Plan Your Tranche Structure.

No title, H1 or H2 uses "asset tokenization platform" or "real estate tokenization".

## 3. Snippet targets

- Definition: first sentence ("Multi-tranche tokenization splits one pool of assets into several classes of tokens …").
- Tables: tranche classes; sequential / pro rata / switching; triggers; off-chain vs on-chain; standards with statuses; transfer rules; roles; failure modes.
- Ordered list: the six-step waterfall.
- FAQ answers stand alone (sequential vs pro rata, loss allocation, arrears, ERC-7540).

## 4. Map position

Depth page under What We Do › Build › Asset Tokenization (pillar `/services/asset-tokenization-platform`). No nav item and no pillar card, consistent with the real estate depth page.

## 5. Internal links (14 unique body paths)

/contact; /services/asset-tokenization-platform (key-points box + Related; the pillar links here at its line 133); /services/real-estate-tokenization-platform (body + Related); /services/blockchain-reit-tokenization; /process/asset-tokenization-legal-structure; /comparison/regulation-d-vs-regulation-a-plus-vs-cf; /hire/hire-security-token-developer; /glossary/regulatory-glossary; /cost/asset-tokenization-cost (Cost + FAQ); /services/smart-contract-development; /process/smart-contract-audit-process; /tools/smart-contract-security-checklist; /tools/blockchain-technical-due-diligence; /services/blockchain-post-launch-support. `seo-validate --static` reported no broken or redirected internal links.

**Deliberately not linked:** `/services/private-credit-tokenization` (legacy, unaudited, unsourced "$1.7T AUM"; file 05 says link only after its own check).

## 6. Inbound links

| Source | Anchor | Action |
|---|---|---|
| `/services/asset-tokenization-platform` (08 md line 133) | "multi-tranche tokenization architecture" | Keep |
| `/services/real-estate-tokenization-platform` (11 md line 75) | "multi-tranche tokenization contracts" | Keep |

**Recommended (not edited, other pages' owners):** the pillar's "Private Credit and Debt" tranche bullet could add "with arrears tracking and bottom-up loss allocation" (file 05 note); the pillar's Distributions section could link here for tranche-specific payouts.

**External (16 links, 12 unique URLs):** eips.ethereum.org (EIP-3643, EIP-7540; 2 each), GitHub ×4 (EIPs #1411, centrifuge/tinlake, liquidity-pools, protocol), eCFR ×6 (230.506 twice, 230.502, 230.144, 230.903, 229.1100), docs.centrifuge.io ×1. Primary sources only.

## 7. Schema (rendered by the content-page template)

FAQPage (10 Q&As), Service, BreadcrumbList, plus site-wide Organization/WebSite. The legacy `Article` schema on a `/services/` URL goes away with the content page.
