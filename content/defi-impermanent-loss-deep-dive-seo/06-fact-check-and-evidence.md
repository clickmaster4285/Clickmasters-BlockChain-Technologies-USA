# Fact check and evidence: impermanent loss page

Checked 31 December 2026. "Computed" means the number comes from code/il.cjs in this package.

| Claim on the page | Source | How checked | Confidence |
|---|---|---|---|
| Formula 2√r ÷ (1 + r) − 1 and the 50/50 column | Standard constant-product result | Computed; matches the lists on Binance Academy and Chainlink | High |
| Weighted formula r^w ÷ (w·r + 1 − w) − 1 and the 80/20 column | Derived from the weighted-pool value function | Computed. Balancer's page gives the definition only, not the numbers | High (maths); the link supports the definition |
| $10,000 example: hold $15,000, pool $14,142, gap $858 (5.7%), about 43 days at $20 a day | — | Computed; code/snippet.cjs prints the same values | High |
| Concentrated range multiples (2.0, 3.4, 5.4, 9.5, about 21) | Uniswap v3 position maths | Computed. The ÷2 to ×2 result agrees with the "nearly 4 times" figure in a published explainer | High |
| Fee income per dollar rises by the same multiple | Capital efficiency 1 ÷ (1 − 1/√f) for a range of ÷f to ×f | Computed (same values) | High, while the price stays in range |
| Out-of-range position holds one token and earns no fees | Uniswap docs, concentrated liquidity | Read | High |
| Depeg to $0.90: 0.14% full range, 5.2% for a position within 0.1% of $1 | — | Computed | High (maths). It models a concentrated position, not Curve's exact curve |
| LVR definition; one-eighth of variance per unit of time for a standard pool | Milionis, Moallemi, Roughgarden, Zhang, arXiv 2208.06046 | HTML version read in part; the σ²/8 result confirmed from the paper's formulas and its Section 1.1 | High |
| LVR per year table (2.0%, 4.5%, 8.0%, 12.5%) | σ² ÷ 8 | Computed | High |
| Same average, different spread; most paths give a small loss, a few a large one; fees do little for the average impermanent loss | Alexander, Lambert, Fritz, arXiv 2502.04097 | First part read verbatim; the fee statement comes from a summary of Section 5.2 | Medium-High |
| Hedged LP keeps about fees minus LVR, and the data matched | arXiv 2208.06046, introduction | Read verbatim | High |
| 17 pools, $199.3M fees, $260.1M loss, $60.8M worse than holding | Loesch et al., arXiv 2111.09192 | Abstract read | High. The 49.5% figure is not in the abstract and is not used |
| Uniswap v4 dynamic fee per block or per swap, set by a hook | Uniswap v4 docs, dynamic fees | Read | High |
| CoW AMM: batch auctions, live on Balancer, figures are the vendor's | cow.fi/cow-amm | Read | High for the description; its results are not repeated |
| am-AMM: auctioned pool manager, result proved under assumptions | Adams et al., arXiv 2403.03367 | Abstract read | High |
| Optimal dynamic fees: two regimes | Baggiani, Herdegen, Sánchez-Betancourt, arXiv 2506.02869 (v3, July 2026) | Abstract and first part read | High |
| Dynamic fees pay LPs more for the loss and do not shrink it | Di Nosse and Lillo, arXiv 2606.23070 | Abstract read | Medium-High: a model result |

## Left out because it could not be verified

- Bancor's 2022 pause of impermanent loss protection: both sources returned errors.
- The March 2023 USDC price low and reserve figures: the pages did not load. The depeg section uses a computed scenario instead.
- Curve's own description of depeg behaviour: both documentation URLs returned 404.
- The yield results claimed in arXiv 2609.27937 (trade-size-aware fees): abstract only, authors' own claims.
- Any price or timeline for the service: none is published on the site.

## Legacy errors corrected

- Break-even example: $570 and 28.5 days → $858 and about 43 days.
- "Stablecoin pairs (no IL)" → low risk with a depeg scenario.
- WBTC/renBTC removed.
- The unsourced statement about long-term ETH/USDC LPs removed.

## Company claims

Only approved claims: building since 2022, 1,000+ projects, free strategy call, the client owns the models and code. An independent audit is recommended for contracts we write and is priced by the audit firm. No client or delivered model is claimed.
