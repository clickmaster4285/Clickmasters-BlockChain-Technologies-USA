# 07 — Content Strategy

## Positioning

A nonpartisan engineering page for the people who run contribution intake at US campaign committees and PACs, and for the processors and compliance vendors that serve them. The message: a crypto contribution is still a contribution; the controls (identify first, value at receipt, aggregate per person, check sources, sell before spending, report) are the product, and a ledger is useful for provable records, not as a substitute for the filed report. Most committees need a processor and good compliance software; we say so.

## Split from related pages

- **Government page** keeps public agencies, election offices and the "no voting systems" position. This page covers campaigns and PACs only.
- **Nonprofit donor engagement** keeps charitable crypto donations (tax rules).
- **Payment gateway, KYC and AML pages** keep the building blocks; this page links to them as components.
- **Crypto tax reporting** keeps broker tax reporting.

## Outline (as built)

1. H1, bold answer, CTA with anchor to the rules, 3 proof bullets, key points (who, short version, what this page is not)
2. What Blockchain Changes in Campaign Finance, and What It Does Not (table; corrects the legacy "real-time transparency" claim)
3. The Federal Rules a Contribution System Has to Apply (12-row rules-as-requirements table; AO 2014-02 $100 misreading)
4. Contribution Limits for 2025–2026 (FEC table; indexing and dates)
5. Accepting Crypto Contributions Step by Step (six steps; image; processor route)
6. Contributor Identification and Aggregation (image)
7. Prohibited Sources and Red Flags (table)
8. Reporting and the Audit Trail (image; what stays off-chain)
9. State Rules Differ (California, confirmed; others: ask your agency)
10. Where a Ledger Helps and Where It Does Not (options table)
11. Mistakes We Correct; Who Does What; How We Build It (four ways, six steps); Cost (two starting points); Related; FAQ (10); closing CTA

## Tone and rules

Plain, present tense, addressed to the reader. No parties, candidates, causes or opinions. "Your treasurer and counsel decide" wherever a legal judgement is involved. No vendor names, no client claims, no code.

## Why no code sample

The legacy contract did not compile and its design (contributor data on-chain) was the main error. The real work is off-chain compliance logic and integrations; a contract sketch would add risk without helping the reader. "Prefer no code over unverified code."
