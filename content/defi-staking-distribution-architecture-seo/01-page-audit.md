# 01 Page audit: /services/defi-staking-distribution-architecture (legacy state)

Audited 23 December 2026, during the service-page indexability review.

## What the legacy page was

| Item | Legacy state |
|---|---|
| Source | `data/services.ts` entry, rendered by the legacy service template |
| Title | "DeFi Staking Reward Distribution — The MasterChef Pattern and Scalable Alternatives" (82 characters, too long for search results) |
| Content | 3 sections (about 350 words of source, code included): "The Scaling Challenge", "Solution 1: Merkle-Based Reward Distribution" (code), "Solution 2: veToken Reward Distribution (Curve/Convex Model)"; 1 FAQ |
| Rendered | Before the 23 Dec template fix, each section was cut to 320 characters; afterwards it rendered in full but still totalled about 400 words, the thinnest service page on the site |
| Internal links in source | `/defi-staking-contract-development/`, `/defi-yield-farming-mechanics/` (neither exists), `/defi-development-company/` |
| Inbound | `/services/defi-development-company` links twice ("staking reward distribution"); `content/cosmos-sdk-appchain-seo` links once |

## Errors and unsupported claims removed

| Legacy claim | Problem |
|---|---|
| "MasterChef claim: ~60,000–80,000 gas … Merkle claim: ~30,000–50,000 gas … Merkle distribution is 30–40% more gas-efficient per claim" | No source. Our measurement (file 06): accumulator claim 92,309 gas; Merkle claim 84,651–92,193 gas. Not 30–40% cheaper |
| "At 10,000 simultaneous users claiming rewards: 10,000 separate transactions, each paying gas" | Framed as a flaw of the accumulator; every per-user claim design has one transaction per claimer. Removed |
| Merkle code with a per-epoch `hasClaimed` mapping and `onlyOwner` root updates, no delay | Kept as a pattern, replaced with a cumulative design and trust controls (timelock, published inputs, caps) |
| veToken section presented as a distribution method | ve changes weights, not the payment mechanism; moved to a short section linking `/services/vetoken-governance-economics` |

## Decision

Rebuild as a full content page at the same URL (file 05), targeting "staking smart contract" (file 03), with original measurements (file 06).
