# 05 — Cannibalization Audit

**Checked:** 4 December 2026, against the local sitemap (`/sitemap-*.xml`), `config/content-redirects.json`, the content-page JSON files and local renders.

## 1. Pages that touch "blockchain case studies"

| Page | Overlap | Owner of |
|---|---|---|
| **/case-studies** (this page) | — | **"blockchain case studies", "blockchain project examples", "blockchain use case examples" (real deployments)** |
| 20 × /case-studies/case-study-* | Low; each targets one project type | Their own long-tail ("NFT ticketing case study" etc.) |
| /news/web3-login-integration-case-study | Low-medium; uses "case study" in a news title | Web3 login news |
| /templates/blockchain-case-study-template | Low; "case study template" | Template intent (old /resources URL 301s here) |
| /industries/* pages | Low; link individual studies (currently labelled "illustrative") | Industry intents |
| /services/* pages (web3, NFT, DeFi, startups) | Low; link studies (currently labelled "illustrative") | Service intents |

No other page targets the hub's primary keyword.

## 2. Internal duplication inside the library

| Pair | Recommendation |
|---|---|
| case-study-tokenized-real-estate-fund / case-study-real-estate-tokenization | Very similar (Reg D 506(c), $1,000 minimum, 4-minute distributions). If these are two projects, make the difference explicit in titles and figures; if they describe one project, merge and 301 the other |
| case-study-blockchain-settlement-financial-services / case-study-cross-border-payment-blockchain | Both cross-border payment savings; keep one enterprise (Fabric) and one stablecoin (USDC) angle, and make the difference explicit in titles |
| case-study-defi-protocol-launch-arbitrum / case-study-defi-yield-aggregator | Both Arbitrum yield vaults; differentiate titles, or merge if they are the same project |
| case-study-supply-chain-blockchain-pharma / case-study-manufacturing-supply-chain-blockchain | Same "$84,000 audit cost" figure; check the figures against project records |

## 3. Ownership decisions

- The hub owns the head term and adds **sourced public deployments**, which no single study page can rank for.
- Study pages keep their long-tail intents; the hub links each once, grouped by industry.
- The hub repeats only a few figures, each attributed to its study and chosen from figures that do not recur across studies (see 01 §3).

## 4. Anchor plan

| Anchor | Destination |
|---|---|
| blockchain case studies / project examples | /case-studies |
| [industry] case study | the specific study |
| blockchain development process | /process |
| blockchain case study template | /templates/blockchain-case-study-template |
