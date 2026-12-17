# 01 — Page Audit

**Audited:** 8 December 2026, local dev server (http://192.168.88.38:3000/service/concentrated-liquidity-market-making), before registration.

## Before

| Item | State |
|---|---|
| Source | Legacy `slug: "concentrated-liquidity-market-making"` entry in `data/services.ts`, **defined twice** (id 4 at line ~296 and id 7 at line ~478, near-identical), rendered by the generic service template. A third legacy copy of the text sits in `data/md-services.js` |
| Title | "Concentrated Liquidity Market Making \| Clickmasters" (head term only) |
| Meta description | "Uniswap V3's concentrated liquidity model allows LPs to specify a price range — earning fees only within that range." |
| H1 | "Concentrated Liquidity Market Making" (hero subtitle "Uniswap V3 LP Strategy Architecture — … up to 4,000x capital efficiency compared to V2") |
| Body | One featured answer, one H2, one ~25-line Python block, one FAQ. Template blocks: "Technical deliverables", "Integrations" (The Graph, Alchemy/Infura, OpenZeppelin Defender), "Discovery 1–2 weeks / Build 3–8 weeks / Launch 1–2 weeks", "Quick estimate: Small module 2–4 weeks…" |
| Credibility tags | "V3 position mathematics", "Rebalancing strategy", "Capital efficiency", "Impermanent loss analysis" |
| Dated | "2025-06-23", byline "ClickMasters Team", "7 min read" |
| Images | OG falls back to the site-wide `/media/hero.webp`; card image `/assets/concentrated-liquidity.webp` |
| Sources | None linked |
| Schema | Service only; no FAQPage, no BreadcrumbList |
| Inbound links | `/services/defi-development-company` (×2, anchor "concentrated liquidity market making"), `/services/crypto-exchange-development` ("concentrated liquidity market making"), `/services/defi-yield-strategy-optimization` (related card), `/services` listing card |

## Errors in the legacy copy

| Legacy claim | Problem | Correct position (file 06) |
|---|---|---|
| "achieving up to 4,000x capital efficiency compared to V2" (title area, excerpt, hero) | Stated without its condition. Uniswap's figure is the maximum "for LPs providing liquidity within a single 0.10% price range", and only while the price stays in range | Capital-efficiency table by range width; 4,000x explained as the single-0.10%-range maximum |
| "within ±10% of current price, 50-100x more capital per unit price" | Wrong. From the v3 reserve formulas, a ±10% range is about 20x a full-range position | ±10% ≈ 20x, ±5% ≈ 40x, ±1% ≈ 200x (derivation in file 06) |
| "V2 (full range) … only ~0.02% earns fees at any price point" | Unsourced and not meaningful as stated (all in-range liquidity earns fees pro rata) | Removed; full-range vs concentrated explained qualitatively |
| Python: `print(f"Capital efficiency vs V2: ~{1 / pos['range_pct'] * 100:.0f}x")` | Formula is invented: for the example (1,818–2,222) it prints ~4.5x; the correct value is ~20x. The liquidity formulas above it are correct, but the code adds nothing a buyer needs | Code removed; efficiency formula 1 − (Pa/Pb)^¼ given as a labelled derivation |
| "Automated rebalancing triggers when price exits the middle 50% of the range" | Presented as a rule; it is one arbitrary heuristic and ignores cost | "Rebalancing loop": act only when expected gain covers gas, swap fees, impact and realized loss |
| "Optimal range width: ±10–15% for ETH/USDC" (featured answer and FAQ) | Unsourced, undated and close to investment advice; ignores volatility, fee tier, volume, protocol fees and gas | "There is no single best range width"; backtests per pair against hold and rebalancing benchmarks |
| "±50% range: near V2 efficiency" | ±50% is still ~4x full range | Table |
| Only Uniswap V3 | Uniswap v4 (live 31 Jan 2025), hooks, other CLAMMs, fee switch (Dec 2025) absent | "What Changed in 2025 and 2026", "Choosing the Venue" |
| No LVR, JIT, MEV on rebalances, vault exploits, regulation | Missing the issues that decide whether an LP system makes or loses money | Dedicated sections |
| CTA "Let's design automated LP strategies for Uniswap V3" with no scope statement | Reads as if the company runs strategies; no "we are not a market maker / adviser" line | "What we are not" box, US regulation section, FAQ "Will you run the strategy or guarantee returns?" |
| Template "Build 3–8 weeks", "Quick estimate" | Generic, not about this service | Removed |

## Decision

Replace the legacy entry with a content page at the same URL (no redirect). `data/services.ts` untouched; the content-page registry takes precedence in `app/service/[...slug]`.
