# 02 — Competitor Research

**Date:** 9 December 2026. Three US searches (WebSearch). Results are what the search tool returned that day; rankings move.

## Query 1: "stablecoin mechanisms"

| Type | Examples | Strength | Weakness |
|---|---|---|---|
| Central bank / academic | Federal Reserve FEDS Note "The stable in stablecoins" (Dec 2022); arXiv classification papers; FDIC conference paper | Rigorous taxonomy (collateralized vs uncollateralized), supply management | No build guidance; pre-GENIUS; no 2024–2026 events |
| Infrastructure explainers | Chainlink "How stablecoins work", "Decentralized stablecoins"; Bridge; Sui; Hiro | Clear design types | Vendor framing; undated; little on failure modes |
| Essays | Bits About Money "Stablecoin mechanisms and use cases" | Strong on redemption and banking | Not a builder page |
| Research / media | Galaxy "Digital dollars in depth"; The Block learn | Market context | No US rules as of 2026, no design checklists |

## Query 2: "how do stablecoins maintain their peg collateralized vs algorithmic"

Dominated by explainers (The Block, Chainlink, Cointelegraph learn, Poloniex blog, arXiv SoK). All describe arbitrage and the three or four design families; most cite UST; few cover delta-neutral designs, stability-module contagion (DAI/USDC 2023) or venue-specific price breaks (USDe, October 2025). None show a worked mint/liquidation example with code.

## Query 3: "stablecoin development company"

Agency pages (PixelPlex, Suffescom, Bacancy, Aetsoft, Debut Infotech, SoluLab, 8ration, Octal) and "top 10" listicles, plus Stripe's "Stablecoin development" guide. Typical claims: "50+ stablecoins launched", "regulatory compliance", "200+ audits" — self-reported and unsourced. Few date the GENIUS Act, none we saw mention the OCC final rule (October 2026), and most treat algorithmic designs as a normal option.

## Typical competitor page (scored in file 10)

Explainers: good taxonomy, no build path, undated. Agencies: a services list, compliance promises, no mechanism depth. A typical ranking page scores about 45 on our rubric.

## Gaps this page fills

1. Five designs side by side with "main way it breaks", each tied to a dated event.
2. Builder detail: CDP parameter table with how named protocols implement each piece (sourced to their docs), a worked mint, and a compiled mint-check sketch.
3. US rules as of 9 December 2026: GENIUS Act sections, OCC final rule figures, which agency rules are still proposals.
4. A plain position on algorithmic designs and on the GENIUS "payment stablecoin" boundary for CDP coins (question for counsel).
5. A build / integrate / issue routing table that sends payment and bank intents to the right pages.
