# 07 — Content Strategy

## 1. Summary

Replace the legacy template (one truncated paragraph, two FAQs with conflicting prices and generic template blocks) with a full content page. The page should answer the vendor-comparison query and the builder questions that guides currently own. It leads on what competitors leave out: mechanism simulation, oracle design, admin-key controls, licenses for forks, launch guardrails, audit sequencing and the 2026 US rules. Every figure is dated and sourced.

## 2. Positioning

"A DeFi development company that starts with the economics and the keys, not the clone." The page presents Clickmasters as a team that writes the mechanism and risk specification first, checks what code may legally be reused, simulates parameters, gets an independent audit and launches with caps. That framing is backed by the 2025–2026 loss data: rounding errors, admin takeovers and weak collateral listing caused the largest losses, not missing features.

## 3. Differentiation (from file 02 gaps)

| Gap | How the page fills it |
|---|---|
| No mechanism design or simulation | H3 "Economic modeling before code", step 3, CAPITAL stage 3, citing Gauntlet's agent-based method |
| Shallow oracle coverage | H3 "Oracle design": feeds vs pull oracles, Pyth confidence bounds, TWAP as a sanity check, staleness and deviation checks |
| Admin keys ignored | H3 "Admin keys and upgrades" and FAQ 7, tied to Drift and Kelp DAO |
| No licenses for forks | License table (Uniswap v3/v4, Aave V3/V4, Curve, Balancer, ERC-4626) and FAQ 3 |
| No launch guardrails | Step 8 and H3 "Launch guardrails" (caps, isolation, rate limits, vault seeding) |
| No audit sequencing | Security table with 2026 costs; contest market changes (Code4rena wind-down) |
| No US position | Five H3s: SEC front ends and staking, CFTC perps and Ooki DAO, Tornado Cash, broker rule repeal, GENIUS Act |
| Prices without audits | Cost table aligned with the cost guide, audit included, running costs listed separately |
| Undated statistics | DefiLlama data dated 4 Dec 2026; each incident dated and linked |

## 4. Outline (as published)

H1 → hero, CTA, trust bullets, At a glance → What Our DeFi Development Services Cover → The DeFi Market in December 2026 → Build, Fork or Integrate: Start With the License → How DeFi Protocols Failed in 2025 and 2026 → Three Failure Modes (3 H3s) → What We Build (6 H3s) → Mechanism Design, Oracles and Simulation (3 H3s) → From Specification to Mainnet, Step by Step → Reference Architecture (2 H3s) → Choosing a Chain → Security: Audits, Contests and Bounties → US Regulatory and Legal Requirements (5 H3s) → The CAPITAL Delivery Method → Cost and Timeline Ranges → When We Are Not the Right Fit → Comparison → Related → FAQs (12) → Discuss Your DeFi Protocol.

## 5. Keep / change / remove

| Item | Action | Reason |
|---|---|---|
| Protocol types (AMM, lending, yield, staking, perps) | Keep, rewritten | Core of the service; now with current designs (v4 hooks, GM pools, CRE) |
| Stablecoin mechanisms | Added | Present in the nav description and deep-dive pages |
| Economic attack simulation | Keep as the main differentiator | Rewritten as a method with an external reference |
| "−70% death spiral" test | Reworded | Not an industry standard; replaced by "sharp drawdowns, liquidity withdrawals and oracle delays" |
| "Chainlink TWAP" | Corrected | Feeds and TWAPs are different oracle types |
| GLP-style pools, dYdX-style order book | Updated | GLP retired, GMX v1 exploited; order books named with the app-chain requirement |
| Chainlink Automation | Replaced | Deprecated mid-2026; CRE, Gelato or self-run keepers |
| 3-of-5 multisig, 48h timelock | Kept as practice, generalized | "Commonly 24–72 hours", with OpenZeppelin and Trail of Bits references |
| Prices ($80K–$180K; $300K–$500K; $120K–$260K; $400K–$680K) | Replaced | One table matching `/cost/defi-development-cost` |
| Template: Defender, "Build 3–8 weeks" | Removed | Defender discontinued; timeline contradicted the cost guide |
| Unrendered `md-services.js` case study ($14M TVL) | Not used | Unverified |
| CAPITAL framework (from the unrendered draft) | Kept as the delivery method | Marked `[CONFIRM]` |

## 6. Trust and evidence plan

- Primary sources first: DefiLlama, GitHub LICENSE files, Aave, EIP-4626, Chainlink, Pyth and OpenZeppelin docs, SEC, CFTC, House Ways and Means.
- Security firms for incident analysis: Trail of Bits (Balancer, v4 hooks, key risk).
- Secondary news only where no primary exists (The Block, CoinDesk, Cointelegraph), attributed by name.
- Staff statements labeled as staff views; legal section framed as questions for counsel with a "not legal advice" footer.
- Company claims (since 2014, 1,000+ projects, NDA, CAPITAL, post-launch service) marked `[CONFIRM]` and stripped from the published build until approved.
- Case studies linked only with "illustrative" in the anchor text.

## 7. Conversion plan

- Primary CTA "Book a Free Strategy Call" in the hero and the closing section; a secondary "Request a DeFi architecture review".
- A three-step "what happens next" list in the CTA section that ends in a fixed-scope proposal with audit costs shown separately.
- "When We Are Not the Right Fit" filters out clone and no-audit requests, which improves lead quality.
- An in-page anchor from the hero to the delivery method.
