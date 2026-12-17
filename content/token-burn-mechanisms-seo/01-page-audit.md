# 01 — Page Audit

**Audited:** 8 December 2026, local dev server (http://192.168.88.38:3000/service/token-burn-mechanisms), before registration.

## Before

| Item | State |
|---|---|
| Source | Legacy `slug: "token-burn-mechanisms"` entry in `data/services.ts`, **defined twice** (id 5 at line ~350 and id 8 at line ~532, identical), rendered by the generic service template. Legacy copies also sit in `md/services/01_concentrated_liquidity_healthcare_token_burn.md` and `md/services/03_healthcare_token_burn.md` |
| Title | "Token Burn Mechanisms \| Clickmasters" (head term only) |
| Meta description | "Token burn reduces circulating supply, creating deflationary pressure if burn rate exceeds emission rate. Here are the production burn mechanism designs." (the excerpt; no services, no audience) |
| H1 | "Token Burn Mechanisms" with subtitle "Design Patterns for Deflationary Token Economics" |
| Body (rendered) | An "Overview" block cut off mid-sentence ("Type 4 — Penalty Burns: tokens..."), four credibility tags, template blocks "Technical deliverables", "Integrations" (The Graph, Alchemy/Infura, OpenZeppelin Defender), "Timeline: Discovery 1–2 weeks / Build 3–8 weeks / Launch 1–2 weeks", "Quick estimate: Small module 2–4 weeks…", one FAQ |
| Body (source, not rendered) | Two headings ("Type 1: Fee Burns", "Type 2: Buyback-and-Burn") and two Solidity snippets, which the template does not display |
| Dated | "2025-06-23", byline "ClickMasters Team", "7 min read" |
| Images | OG falls back to the site-wide `/media/hero.webp`; card image `/assets/token-burn-mechanisms.webp` |
| Sources | None |
| Schema | Service and BreadcrumbList only; no FAQPage |
| Related cards | Links to "Concentrated Liquidity Healthcare Tokenomics" (`/services/healthcare-token-burn-mechanisms`, a garbled duplicate topic, see file 05) |
| Inbound links | `/howto/how-to-launch-a-token` (anchor "token burn mechanisms"), `/services` listing card (×2, one per duplicate entry), related cards on `/comparison/how-to-launch-a-token`, `/howto/how-to-launch-token-checklist`, `/tools/token-launch-checklist`, `/templates/tokenomics-audit-template`, `/templates/token-economics-whitepaper-template`, `/howto/how-to-build-token-launchpad`, `/services/healthcare-token-burn-mechanisms` |

## Errors in the legacy copy

| Legacy claim | Problem | Correct position (file 06) |
|---|---|---|
| Overview text truncated at "Penalty Burns: tokens..." | The only rendered explanation stops mid-sentence | Full mechanism table with funding source and main risk per type |
| Buyback code: `amountOutMinimum: 0, sqrtPriceLimitX96: 0` with `onlyKeeper` and no limits | A swap with zero minimum output can be sandwiched; the keeper can spend any amount at any time. This is the pattern that loses money in production | Bounded sketch: size cap, cooldown, oracle-derived minimum output, burn in the same call; listed in the failures table as "This page's previous code" |
| "Token burn reduces circulating supply, creating deflationary pressure if burn rate exceeds emission rate" | Half right: a dead-address "burn" does not reduce `totalSupply()`, and burning non-circulating treasury tokens does not reduce the float | "What a Token Burn Is, and What Only Looks Like One" table |
| "Price = demand / supply" (FAQ) | Not a price model; implies a mechanical price effect | "Do Burns Raise the Price?": net supply, float, opportunity cost, execution leakage; no price predictions |
| "Most effective when combined with genuine protocol usage" | Unsourced; reads as a price promise | Ethereum supply data (burn of ~4.65M ETH, supply still +0.83% in 12 months) shows the conditions |
| Four types only (fee, buyback, redemption, penalty) | Misses dead-address vs true burns, protocol-level burns, burn-and-mint, formula burns, transfer-tax burns and cross-chain burn/mint | Eight-row mechanism table + four-row method table |
| No security content | Burn functions are a recurring exploit class (SafeMoon 2023; SOF, LAXO, BFB in 2026) | "Lessons From Burn Mechanism Failures" |
| No legal, tax or accounting content | Buybacks and burns were named in the SEC's 2019 framework; the SEC issued new guidance in March and September 2026 | "US Legal, Tax and Accounting Points" |
| Template "Build 3–8 weeks", "Quick estimate" | Generic timelines, not about this service | Removed; cost guide linked without figures |
| CTA "Let's build deflationary token economics for your protocol" | Promises an outcome ("deflationary") that depends on usage and issuance | "Plan Your Token Burn Mechanism" with no outcome promise |

## Decision

Replace the legacy entry with a content page at the same URL (no redirect). `data/services.ts` untouched; the content-page registry takes precedence in `app/service/[...slug]`.
