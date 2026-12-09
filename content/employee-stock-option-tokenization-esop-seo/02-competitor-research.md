# 02 — Competitor Research

Checked 9 December 2026 with web search (US results). No rank-tracking tool is connected, so positions are not measured.

## Queries

| Query | What ranks | Typical quality |
|---|---|---|
| ESOP tokenization blockchain employee stock options | A 2020 US patent application (Justia), vendor pages (Tokenize.it "Token Option Plans", InvestaX "DESOP"), a Medium post from a vesting-tool vendor, a crypto accounting blog (KoinX), trade press (WorldatWork, Entrepreneur India), a lifestyle site | ~35–45. Mostly vendor marketing or European/Asian framing; little US law; none separates ERISA ESOPs from option plans |
| tokenized cap table on-chain equity management startups vesting smart contract | Chainlink explainer, SettleMint docs, Tokenize.it contracts on npm, TechCrunch 2022 on LiquiFi ("Carta of web3"), The Block on Vertalo, Eqvista, a developer guide (Chainscore) | ~40–50. Technical but generic; Delaware §224 rarely cited; no Rule 701 / 409A / ISO handling |
| token grants employees crypto startup restricted token units vesting tax 83(b) | SEC EDGAR exhibits for ordinary restricted unit plans, Schwab on restricted stock taxes | No page joins token grants, vesting contracts and US tax rules; gap |

## What competitors do well

- Vendor pages explain vesting dashboards and employee-facing UX clearly.
- Chainlink and SettleMint explain the registry idea (a ledger as the source of truth for ownership).
- Accounting blogs mention valuation and reporting for token-based plans.

## Gaps this page fills

1. **Which "ESOP":** none separate the ERISA employee stock ownership plan from an employee stock option plan.
2. **US rules mapped to system behaviour:** Rule 701 limits and $10M disclosure, Rule 144 holding periods, Form S-8, 409A strike floor, ISO $100,000 and non-transferability, 83(b) and the 2025 online filing option, transfer agent registration, all as "what the system must do".
3. **2026 position:** SEC staff statement on tokenized securities (28 Jan 2026) and release 33-11412 ("a security is a security … offchain or onchain"); the release's footnote on compensation.
4. **Privacy:** on a public chain, strike prices and grant sizes are public. Competitors ignore this.
5. **Token grants** for crypto-native teams: tax as wages (IRS FAQs), withholding, ending a grant, with a compiled contract.
6. **No liquidity promise:** competitors sell "liquidity"; this page explains restricted securities and tender offers.

Typical competitor score on the rubric in file 10: about 40.
