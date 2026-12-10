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
