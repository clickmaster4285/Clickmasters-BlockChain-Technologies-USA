# Research report: /services/defi-impermanent-loss-deep-dive

Date: 31 December 2026.

## 1. Page audit (before → after)

| Audit finding (score 54) | Before | After |
|---|---|---|
| Keyword not in title | Live title lacked the keyword | "Impermanent Loss: Formula and Modelling" (pages.mjs and config/title-overrides-2026.ts) |
| Meta description 77 chars, no keyword | Auto-generated | 141 characters, keyword first |
| Keyword not in H1 | Legacy long title | "Impermanent Loss: Formula, Examples and Loss Modelling for DeFi Teams" |
| Keyword in no H2 | 5 H2s | 16 H2s, keyword in 7 |
| Thin: 735 unique words | 5 short sections | About 2,300 words, 8 tables, a tested code sample |
| Keyword not in first 100 words | — | First two words |
| No source links | 0 | 10 external sources |
| Service schema incomplete | Article only | Service, Article with dateModified, FAQPage, BreadcrumbList |
| No FAQ | 1 question | 7 questions, matching FAQPage schema |
| No images | 0 | Hero and 2 diagrams with alt text and sizes, plus an OG image |

Limitations found beyond the audit table:

- **Wrong break-even example.** The code applied the 5.7% loss to the $10,000 deposit ($570, 28.5 days). The loss is measured against the $15,000 hold value: $858 and about 43 days.
- **"Stablecoin pairs (no IL)".** Wrong when a peg breaks. A concentrated stable position loses about 5% against holding on a fall to $0.90.
- **Dead example.** WBTC/renBTC was listed as a correlated pair. renBTC has been defunct since 2022.
- **Unsourced claim** that long-term ETH/USDC LPs did worse than holding.
- **No concentrated liquidity numbers, no weighted pools, no LVR,** although other pages on the site point here for the formula.
- **Not a service page.** No offer, deliverables or process.
- **Dead internal links** in the data entry (/amm-dex-development/, /amm-pricing-math/, /defi-yield-farming-mechanics/).

## 2. Competitor review

Searches run: "impermanent loss", "impermanent loss calculator formula concentrated liquidity Uniswap v3 explained", "impermanent loss mitigation AMM design dynamic fees LVR 2026 research protocol developers".

| Page | Date | Strengths | Weaknesses |
|---|---|---|---|
| Binance Academy, Impermanent Loss Explained | updated May 2026 | Clear worked example; 5 FAQs; correct price-change list | No formula; no weighted pools, LVR or hedging; says single-sided liquidity "eliminates" the loss |
| Chainlink, impermanent loss in DeFi | updated Apr 2026 | Worked example with reserves | No formula, no FAQ, no concentrated liquidity; says stable pairs "virtually eliminate" the loss; sells Chainlink products |
| Balancer docs | undated | Authoritative definition | About 150 words; no weights maths |
| Etherwave Labs, LVR explained | Dec 2026 | Best technical page: LVR formulas, mitigation table, studies | No impermanent loss formula; no weighted or stable pools; ends in product pitches |
| Kraken, CoinTracker, Blockworks | not read (connection reset, 403, 403) | — | The search summary flagged CoinTracker's formula as missing the square root |

### Table stakes (on 3 or more pages)

Definition as an opportunity cost; a worked constant-product example; the price-change list (×1.25, ×1.5, ×2, ×5); stable pairs as low risk; fees as an offset.

### Gaps used on the page

1. **The formula itself.** Neither Binance nor Chainlink prints it. The page gives it for standard and weighted pools.
2. **Weighted pools.** No competitor gives 80/20 numbers. The page has a side-by-side table.
3. **Concentrated liquidity multiples.** A five-row table computed for this page.
4. **Depeg scenario** with a computed loss, where competitors say "no" or "negligible".
5. **LVR beside impermanent loss,** with a yearly cost table.
6. **The protocol and issuer view:** design options with caveats, what a loss model must include, and treasury liquidity planning. No competitor covers these.
7. **A tested code sample** that also corrects the common break-even mistake.

Phrases taken from ranking pages into headings and FAQs: "what is impermanent loss", "in simple terms", "can impermanent loss be avoided", "impermanent loss formula", "impermanent loss example".

## 3. Keywords

No volumes are given: Ubersuggest needs sign-in on claude.ai and was not available. Choices are based on the SERP.

| Keyword | Type | Where used |
|---|---|---|
| impermanent loss | Primary | Title, H1, description, first words, 7 H2s, FAQ |
| impermanent loss formula | Secondary | H2, FAQ |
| impermanent loss example / calculator | Secondary | H2, code sample, deliverables |
| impermanent loss concentrated liquidity / Uniswap v3 | Secondary | H2, FAQ |
| loss-versus-rebalancing, LVR | Secondary | H2, FAQ |
| how to reduce / avoid impermanent loss | Long tail | Design table, FAQ |
| stablecoin impermanent loss | Long tail | H2, FAQ |

## 4. Search intent

Mostly informational ("what is", formula, calculator). The page answers that first and fully, then presents modelling work for the smaller commercial audience: pool designers, token issuers and vault teams.

## 5. Cannibalization

| Page | Keeps | This page avoids |
|---|---|---|
| /services/concentrated-liquidity-market-making | Range strategies, LP vault development | Vault design and strategy patterns |
| /blogs/uniswap-v3-price-range | Choosing a range | Range selection steps |
| /blogs/concentrated-liquidity-strategy-backtesting | Backtesting method | Backtest framework detail |
| /blogs/automated-liquidity-management-concentrated-liquidity | Rebalancer design | Rebalance policy |

Each of those pages already names this URL as the owner of "impermanent loss" and links to it.

## 6. Applied changes

- New page source, registered in scripts/content-pages/pages.mjs and data/content-pages/index.ts.
- Title override in config/title-overrides-2026.ts updated to the new title.
- Three diagrams and an OG image (scripts/content-images/pages/defi-impermanent-loss-deep-dive.mjs).
- data/services.ts entry replaced with a slim listing entry (legacy sections, wrong example and dead links removed).
- URL unchanged.

## 7. Checks run

- check-titles: 0 failures. seo-validate --static: 1,215 passed, 0 failed.
- Rendered on a temporary local server: one H1, 16 H2s, Service + Article + FAQPage (7) + BreadcrumbList schema, 10 external links, 3 images, 8 tables, the code block, a visible publish date, no hidden content; internal links return 200.
