# 06 — Fact-Check and Evidence

All checks 9 December 2026. "Read" = page or statute text read via fetch; "Search" = confirmed from search result text and the named source; "Compiled" = verified by compiling.

## Claims used on the page

| Claim | Source | Status |
|---|---|---|
| GENIUS Act signed 18 July 2025; Public Law 119-27 | OCC Bulletin 2026-50 ("enacted July 18, 2025"); CRS report R49351 title "GENIUS Act (P.L. 119-27)" | Search + OCC page read. congress.gov returned 403 to automated fetch |
| Only permitted payment stablecoin issuers may issue in the US; three types (subsidiary of approved insured depository institution, federal qualified, state qualified) | Enrolled bill text, govinfo BILLS-119s1582enr, Sec. 3(a), Sec. 2(23) | Read |
| At least 1:1 reserves in listed assets (coins and currency, insured deposits, short-dated Treasuries, certain repos, government money market funds) | Sec. 4(a)(1)(A) | Read. 93-day Treasury limit confirmed in the OCC final rule summary (Davis Polk) |
| Monthly public reserve composition; monthly examination by registered public accounting firm; CEO/CFO certification | Sec. 4(a)(1)(C), 4(a)(3) | Read |
| No interest or yield to holders solely for holding, using or retaining | Sec. 4(a)(11) | Read |
| Payment stablecoin from a permitted issuer is not a security or commodity; definition excludes national currency, deposits and securities | Sec. 17; Sec. 2(22)(B) | Read |
| State regime option up to $10 billion outstanding | Sec. 4(c)(1), 4(d) | Read |
| Effective date: earlier of 18 months after enactment or 120 days after final regulations (→ 18 January 2027) | Sec. 20; OCC Bulletin 2026-50 | Read |
| Treasury study of non-payment stablecoins incl. "endogenously collateralized" (relies solely on another digital asset of the same originator); due within 365 days | Sec. 14 | Read. Publication of the study not confirmed, so the page says only that the Act "ordered"/"asked" it |
| OCC final rule issued 21 October 2026, effective 18 January 2027, mostly new 12 CFR 15 | https://occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html | Read |
| OCC rule: two-business-day redemption outer limit; 40% single-counterparty limit; Treasuries ≤93 days; $5 million capital floor; 12-month operational backstop | Davis Polk via CLS Blue Sky, 17 Nov 2026 | Read (law-firm summary of the final rule; bulletin itself does not list figures) |
| FDIC (Dec 2025, Apr 2026), Federal Reserve (Sep 2026), Treasury proposals; no final FDIC/Fed/NCUA rules found | Davis Polk 17 Nov 2026; FDIC press releases; search on 9 Dec 2026 | Search. Page says "we found no final versions as of 9 December 2026" |
| Circle: most USDC reserves in Circle Reserve Fund (USDXX), SEC-registered 2a-7 government MMF managed by BlackRock; rest cash at large banks; monthly attestations by a Big Four firm | https://www.circle.com/transparency (data as of 3 Dec 2026) | Read |
| 10 March 2023: $3.3 billion of USDC reserves at SVB; USDC as low as about $0.88; DAI also near $0.90 | Circle press release 13 Mar 2023; The Block 11 Mar 2023 | Search (issuer + trade press) |
| Sky: DAI↔USDS 1:1 converter, no fees | https://developers.skyeco.com/protocol/tokens/usds/ | Read |
| Sky LitePSM swaps DAI/USDS↔USDC without slippage; fees not active | https://developers.skyeco.com/protocol/liquidity/litepsm | Read |
| Sky liquidations: Dutch auctions that settle instantly; liquidation penalty (`chop`) | https://developers.skyeco.com/protocol/vaults/collateral-liquidation/ | Read |
| Liquity V2: redemption at face value, lowest interest rate first; user-set rates | https://docs.liquity.org/v2-faq/redemptions-and-delegation | Read |
| Liquity V2 Stability Pool issue Feb 2025, users told to withdraw; redeployed, live 19 May 2025 | The Block 12 Feb 2025; Liquity blog | Search. Attributed "according to Liquity" |
| crvUSD converts collateral gradually across price bands (soft liquidation) | Curve docs, LLAMMA explainer | Search (official docs) |
| Black Thursday 12 March 2020: zero-DAI auction wins; MKR minted and sold to cover bad debt | The Block (12 Mar 2020); Cointelegraph | Search. Dollar figures vary by source ($4M–$8.3M), so **no figure used** |
| Ethena: USDe a "synthetic dollar"; hedged with short futures; liquid stables unhedged; mint/redeem only for approved market makers after KYC/KYB; reserve fund; listed risks | https://docs.ethena.fi/llms-full.txt | Read |
| USDe ~$0.65 on one exchange 10–11 Oct 2025, on-chain markets near $1 | Bloomberg Law; Cointelegraph | Search |
| Frax voted Feb 2023 to move FRAX to 100% collateral ratio | CoinDesk 22 Feb 2023 | Search |
| UST collapse May 2022; SEC: "wiped out $40 billion in market value nearly overnight"; jury verdict 5 April 2024; settlement over $4.5 billion, 13 June 2024 | https://www.sec.gov/news/press-release/2024-73 | Read |
| Do Kwon sentenced to 15 years, 11 December 2025, after guilty plea (August 2025) | Bloomberg 11 Dec 2025; DOJ SDNY release (search snippet; page did not render for fetch) | Search |
| Worked mint (10 ETH at $3,000, 150%, liquidation at $2,250) | Arithmetic | Checked; labelled illustrative |
| MintGuard sketch | solc 0.8.28 (npm `solc`), `@openzeppelin/contracts@5.4.0`, scratch folder outside repo | **Compiled: 0 errors, 0 warnings.** Labelled illustrative, not tested or audited |
| Cost: collateral-backed stablecoin protocol $220,000–$420,000 incl. audit, 26–38 weeks | `data/costs.ts` (`defi-development-cost`, line 760), `/cost/defi-development-cost` | Copied from our cost guide; matches `/services/defi-development-company` |

## Hedged statements

- Whether a CDP coin without an issuer redemption promise is a "payment stablecoin": presented as a question for counsel.
- How the yield ban applies to rewards paid by third parties: "being worked out by regulators" (OCC dropped the proposed presumption; Fed and FDIC proposals include one).

## Legacy claims removed

| Legacy claim | Why |
|---|---|
| "BUIDL → backs USDC via Circle" | Wrong (Circle reserves are in USDXX) |
| USDe as RWA-backed | Wrong category |
| "$40B destroyed in ~72 hours" | "72 hours" unverified; replaced with SEC wording |
| "66% LTV for ETH on MakerDAO" | Unsourced parameter |
| "USDC … regulatory clarity, proven reliability" | Puffery |
| USDY as a default integration | Security with holder restrictions; product not named |
| `/stablecoin-development/` link | Dead |

## Not used

Market-size figures (total stablecoin supply), GHO mechanics (no official doc retrieved), Ondo USDY terms, MiCA details, USDe September 2026 Binance wobble (single secondary source).
