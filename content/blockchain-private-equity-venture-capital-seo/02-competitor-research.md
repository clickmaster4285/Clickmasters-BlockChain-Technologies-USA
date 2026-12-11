# 02 — Competitor Research

**Research date:** 10 December 2026. Results come from the WebSearch tool's index (US), not a live Google SERP; positions are indicative only. No rank-tracking or volume tool was connected.

## Queries

1. `private equity fund tokenization development company`
2. `blockchain for private equity and venture capital firms`
3. `tokenized LP interests transfer restrictions GP consent publicly traded partnership 2% safe harbor tokenization`

## What ranks

| Query | Result types seen | Notes |
|---|---|---|
| 1 | News (TechCrunch on KKR/Avalanche 2022; Cointelegraph), explainers (chain.link "Tokenized Private Equity", "Tokenized Private Funds"), law-firm notes (Skadden Jan 2026, Cleary, Foley Nov 2025), vendor blogs (Kaleido, Debut Infotech, Coinpaprika), Hamilton Lane coverage | No agency page with fund-specific build detail. Debut Infotech returned 403 to fetch |
| 2 | Deloitte PE blockchain papers (2023–2024), Bain Global PE Report 2023 (web3 chapter) | Consulting thought leadership; no build guidance, no rules table |
| 3 | SEC EDGAR filings with PTP transfer clauses, Travers Smith "Talking secondaries: US tax rules on PTPs" (2025) | Nothing connects PTP safe harbors to token transfer design. **Gap** |

## Pages reviewed

| Page | Type | Strengths | Weaknesses | Rough score /100 |
|---|---|---|---|---|
| Kaleido, "Tokenization in Private Equity" (27 Nov 2023, ~970 words) | Vendor blog | Clear benefits framing; CTAs | No Reg D, ICA, transfer agent, PTP or custody; "$24 trillion by 2027" market figure via a link only; ends with SLA/24/7 promotion | 35 |
| Skadden, "Tokenization Is Coming to a Fund Near You" (13 Jan 2026) | Law-firm note | Master-feeder recommendation; fungibility needs fully funded commitments; whitelisting; settlement finality | No holder counts, PTP, ERISA, custody; not a build guide | 55 (informational) |
| chain.link articles on tokenized private equity / private funds | Protocol explainer | Broad overview, examples | Promotes oracle use; general; no US rule detail | 40 |
| Deloitte, PE blockchain adoption | Consulting | Use cases (carry calculation, QP eligibility), "parallel with traditional processes" | 2023–2024; no rules; no build | 40 |
| Debut Infotech, "Private equity tokenization process" | Agency blog | Process outline (per search snippet: SPV or feeder first) | Not fetchable (403); typical agency format | n/a |

**Typical competitor ≈ 42.**

## Gaps this page fills

1. **Transfer rules as code:** GP-approved request flow, investor (not wallet) holder counts, eligibility expiry, PTP 2% transfer budget with excluded transfers. No competitor shows this; a compiled sketch is included.
2. **Dated 2025–2026 SEC record:** March 2025 506(c) letter, CFI 260.40 (21 July 2026), January 2026 staff statement, September 2026 transfer agent proposal, October 2026 custody proposal, and what the September 2026 "innovation exemption" does not cover.
3. **QVCF current figure:** $12 million (17 CFR 270.3c-7), which many pages still give as $10 million.
4. **Fund-side register and onboarding** as the main work, with who signs each step.
5. **Honest liquidity answer:** tokens do not make LP interests liquid.


---

## 11 December 2026: ranking pages read in full

Searched "private equity fund tokenization" and "blockchain for private equity and venture capital" (US results) and read six ranking pages in full.

| Page | Type, date | Strengths | Weaknesses |
|---|---|---|---|
| Chainlink, "Tokenized Private Equity" | Oracle vendor, updated Feb 2026 | Process (structuring, fractionalization, lifecycle); feeder as most common structure | Sells its own products throughout; claims "unprecedented liquidity" while admitting fragmentation; unsourced minimums ($1–5M down to $10,000); no US rules |
| Skadden, "Tokenization Is Coming to a Fund Near You" | Law firm, Jan 2026 | Master-feeder; fungibility needs fully funded commitments; recycling needs a separate class; whitelisting; settlement-finality disputes | No examples, no US holder or tax rules |
| Cleary Gottlieb, "The Private Markets Tokenization Journey" | Law firm, Jun 2026 | Obstacles list; early movers (Partners Group, Hamilton Lane, KKR, Apollo); survey data (Broadridge 2025: 73% name unclear regulation) | Survey footnotes not shown; no build detail |
| Foley & Lardner, "Tokenization of Fund Interests" | Law firm, Nov 2025 | Business case; transfer agent and broker-dealer custody; examples with footnotes | General tokenized-securities piece; regulatory status as of Nov 2025 |
| Bain, "…$400 Billion Opportunity…" | Consultancy with J.P. Morgan Onyx, Dec 2023 | Market sizing; pathways (share class, feeder); notes settlement alone will not create liquidity | 2023 data; estimates built on assumptions |
| Cointelegraph Magazine, "Private equity tokens aim to bring greater liquidity…" | Media, May 2023 | Interviews; drawbacks section | Dated; overstates liquidity; 2027 forecasts unsourced |

### Coverage compared

All six cover liquidity, KYC and whitelisting, and efficiency. Five cover feeder or SPV structures, four capital-call automation and transfer agents, three collateral and lending. None covers PTP tax limits, holder counting under 3(c)(1), the 2025–2026 SEC record, or gives code. Our page covered those and the feeder structure. It did not have:
- the KKR and Apollo examples (it had Hamilton Lane only);
- using fund interests as collateral;
- non-US investors under Regulation S.

### Added on 11 December

1. A table of public examples: KKR Health Care Strategic Growth Fund II feeder on Avalanche (13 Sep 2022, Rule 506(c)) and Apollo ACRED feeder (30 Jan 2025, Securitize as transfer agent and administrator), with the common pattern spelled out: the main fund is unchanged, a feeder is tokenized, and a regulated platform keeps the register.
2. FAQ "Can tokenized fund interests be used as collateral for a loan?"
3. FAQ "Can non-US investors hold the fund tokens?" (Regulation S alongside Regulation D)

Not added: market-size forecasts ($400bn, $24tn by 2027). They are estimates or unsourced, and they do not help a GP decide anything.
