# 01 — Current Page Audit

**Page:** https://clickmastersblockchaintechnologies.com/service/defi-development-company
**Audited:** 4 December 2026, local render of this repository (port 3000) and the entry in `data/services.ts` (id 3, slug `defi-development-company`).

## 1. Live metadata and technical state

| Item | Live value | Assessment |
|---|---|---|
| `<title>` | DeFi Development Company \| Clickmasters | 39 chars; from `config/title-overrides-2026.ts`; keyword first; keep |
| Meta description | DeFi protocol development: AMM DEXs, lending, yield aggregators and staking, with economic modeling, security audits and post-launch monitoring. | 144 chars; from `config/description-overrides.ts`; accurate but generic |
| H1 | DeFi Development — AMM, Lending, Yield, and Perpetuals Protocols | Missing "company"; dash style; acceptable |
| URL | /service/defi-development-company | Keep |
| Breadcrumb | Home › Services › Defi Development Company | "Defi" casing from slug |
| Schema | Organization, WebSite, BreadcrumbList, Service, FAQPage (2 questions) | Thin FAQPage |
| Template | Legacy service template (no content page registered) | Adds generic "Technical deliverables", "Integrations" (names OpenZeppelin Defender), "Timeline" (Build 3–8 weeks), "Quick estimate" |
| Navigation | Mega menu "Who We Serve › DeFi & Web3 Startups", desc "AMMs, lending, yield and perpetuals protocols." | Main entry point |
| Unrendered draft | `data/md-services.js` holds a longer draft for this slug (CAPITAL framework, an "institutional DeFi lending" case study with $14M TVL at 6 months, "eleven years", comparison table) | Not rendered on this URL; its case study is unverified |

## 2. Heading tree (live)

```
H1 DeFi Development — AMM, Lending, Yield, and Perpetuals Protocols
  H2 Overview                      (featured answer, truncated "…")
  H2 Technical deliverables         (template)
  H2 Integrations                   (template)
  H2 Timeline + Discovery/Build/Launch as H2s (template)
  H2 Frequently asked questions     (2 FAQs)
  H2 Quick estimate / Focus Areas / Project Details / Ready to talk? (template)
```

The entry's own H2s ("DeFi Protocol Types We Build", AMM, lending, yield, perpetuals, security architecture) and lists are **not rendered** by the template; only the featured answer appears, truncated.

## 3. Content inventory (verbatim from the entry)

- **Featured answer:** "DeFi protocol development services: AMM DEXs (Uniswap V2/V3 style…), Lending protocols (collateralized lending, interest rate models, liquidation engines), Yield aggregators (ERC-4626 vaults…), Staking protocols…, Perpetuals DEXs (funding rate, GLP-style multi-asset pools), and Tokenomics modeling (emission schedules, sink mechanisms, death spiral analysis). We run economic attack simulations before deployment. Costs: $80,000–$180,000 for single-protocol launches; $300,000–$500,000 for full DeFi suites."
- **Lists (not rendered):** AMM (V2 constant product, V3 concentrated liquidity, Curve StableSwap, Balancer weighted pools, aggregator routing); lending (over-collateralized, kinked rate curve, tiered liquidation, "Oracle integration (Chainlink TWAP with circuit breakers)"); yield (ERC-4626, pluggable strategies, "Automated harvesting (Chainlink Automation)"); perpetuals (funding rate, "GLP-style multi-asset pool", "dYdX-style" order book, circuit breakers); security ("Death spiral stress test at -70% token price", CEI, "Multi-sig (3-of-5) … timelock (48+ hours)").
- **FAQs (2):** minimum budget "$120,000–$260,000 including economics modeling and security audit… multi-contract suite $400,000–$680,000"; testing ("economic attack simulations, flash loan attack modeling, oracle manipulation modeling… All Critical and High audit findings must be resolved").
- **Visible words:** ~310 including template text.

## 4. Claim inventory

| # | Claim | Status |
|---|---|---|
| 1 | Single-protocol launch $80K–$180K (featured answer) | **Conflicts** with the page's own FAQ ($120K–$260K) and the cost guide (V2 DEX $90K–$180K; basic lending $120K–$230K; CL DEX $150K–$290K) |
| 2 | Full suite $300K–$500K (featured) vs $400K–$680K (FAQ) | **Internal conflict**; cost guide says $400K–$680K+ total |
| 3 | `/faqs/defi-development-faq`: minimum production protocol $150K–$400K | Third figure on the site |
| 4 | "Chainlink TWAP" | Terminology mix-up: Chainlink Data Feeds are aggregated reference prices; TWAPs are Uniswap-style on-chain oracles. File 06 |
| 5 | Chainlink Automation for harvesting; ERC-4626 vaults | Accurate tools; check current status (file 06) |
| 6 | "GLP-style" perps pools | GMX moved to GM/GLV pools (v2); GMX v1 was exploited in July 2025. File 06 |
| 7 | "dYdX-style order book" | dYdX v4 runs on its own Cosmos chain; order-book perps now dominated by app-chains (file 06) |
| 8 | Death spiral stress test at −70% | Internal practice; no external standard. Keep as method, not fact |
| 9 | 3-of-5 multisig, 48h+ timelock | Common practice; supported by OpenZeppelin docs (file 06) |
| 10 | "All Critical and High findings resolved before deployment" | Sound policy; keep |
| 11 | Template: OpenZeppelin Defender | Discontinued (sign-ups closed 30 June 2025; shutdown planned 1 July 2026) |
| 12 | Template: Build 3–8 weeks | Contradicts cost guide timelines (16–36 weeks for DEX/lending) |

## 5. Strengths

- Clear protocol taxonomy and correct emphasis on economic attack modelling, oracles and admin controls.
- Prices exist (most competitors give none).
- Strong nav placement and an existing title/description override.

## 6. Weaknesses

- Body lists never render; visitors see one truncated paragraph, template blocks and two FAQs.
- Three conflicting price sets across the page and the site.
- No sources; no 2025–2026 exploit data; no US regulatory position (broker rule repeal, Tornado Cash, SEC staking statements).
- Dated protocol references (GLP, dYdX order book, Uniswap V3 only; no v4 hooks), licence questions for forks not addressed.
- No launch guardrails, no post-launch operations, no chain choice, no images.

## 7. Keep / fix / remove

| Item | Action |
|---|---|
| Protocol types (AMM, lending, yield, staking, perps, stablecoins) | **Keep**, rewrite with current designs and risks |
| Economic modelling and attack simulation | **Keep** as the core differentiator, with evidence |
| Prices | **Fix:** one table aligned with `/cost/defi-development-cost` |
| "Chainlink TWAP" | **Fix** terminology |
| GLP / dYdX references | **Update** |
| Multisig + timelock | **Keep**, cite |
| Defender, 3–8 week build | **Remove** (template) |
| FAQs (2) | **Expand** to 12 |

## 8. Where every live topic sits in the new page

| Live topic | New location |
|---|---|
| Featured answer | At-a-glance definition + "What we build" |
| AMM / lending / yield / staking / perps lists | "What we build" H3s |
| Tokenomics modelling | "Mechanism design and simulation" |
| Security architecture | Reference architecture + "Security: audits, contests and bounties" |
| Budget FAQ | Cost table + FAQ 1 |
| Testing FAQ | Launch flow + FAQ 5 |
