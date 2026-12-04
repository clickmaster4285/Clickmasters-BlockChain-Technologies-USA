# 06 — Fact Check and Evidence

## 1. Client figures (from the existing study; company says studies are real)

| Claim | Status |
|---|---|
| 340 contractors, 47 countries, wires via US banks, 3–7 business days, $35–$45 per wire | From study. Page does not name the banks (study names SVB/Chase; not needed and could identify the client) |
| "$42,000–$63,000 per month on wire fees"; $504,000–$756,000 a year | **Conflict:** 340 × $35–$45 = $11,900–$15,300 a month. Page calls $42,000–$63,000 "total monthly payment processing cost" and uses the table's $52,500 average. **Company to confirm** what it includes (FX spread, intermediary and receiving fees, failed-payment handling, more than one payment per contractor a month) |
| $52,500 → $180 a month; $630,000 → $2,160 a year; saving $52,320 / $627,840 | Arithmetic checks |
| Gas $0.08–$0.12 per pay run; one `batchPay()` call for 340 contractors | From study (title rounds to $0.10). Plausible on Polygon PoS for ~340 ERC-20 transfers in one transaction |
| Settlement under 4 minutes; failed payments 8.4 → 0; satisfaction 54% → 91% | From table ("8.4 avg" read as monthly; **company to confirm**) |
| Magic Link onboarding; invitation text; average 8 minutes; 94% within 7 days | From study. Page explains the 2-minute message vs 8-minute average as contractors also confirming payment details (**company to confirm**) |
| $38,000; 8 weeks; payback 22 days | 38,000 ÷ 52,320 × 30 ≈ 22 days; consistent |
| USDC is the contractor's choice; contractors only, not W-2 | From study FAQ |

## 2. Added process detail (company to confirm)

1. The brief framing ("could it pay everyone at once … would contractors actually use it?").
2. Pay-run controls: finance approves the invoice list, the treasury wallet funds the contract with the total, one event per payment for accounting.
3. Development cost scope ("payroll contract, Magic Link onboarding and the pay-run workflow").
4. What happens to the 6% who did not onboard (assumed to stay on wire; not stated on the page).

## 3. Corrections to the old FAQ

The old FAQ said "1099 reporting uses USD value at payment date". That is right for US contractors, but the 340 contractors are international. Non-US contractors generally provide Form W-8BEN; Form 1099-NEC applies to US persons. The page says this and advises getting tax advice for the client's own mix.

## 4. Public facts

| Claim | Status | Source (HTTP status 4 Dec 2026) |
|---|---|---|
| Rise: 53%+ of users opt for stablecoin withdrawals; wires $15–50 plus 2–4% hidden FX cost | Supported (text checked) | Circle case study (200) |
| Remote: contractors save over 1% of payout value with stablecoin payouts | Supported (text checked) | Stripe customer story (200) |
| Digital assets received by an independent contractor are self-employment income at USD fair market value on receipt (Q60, added 15 Dec 2025) | Supported (text checked) | IRS digital asset FAQ (200) |
| Form W-8BEN documents foreign status | Supported | IRS About Form W-8BEN (200) |
| Employee wages in cash or negotiable instrument payable at par | Supported | 29 CFR 531.27 on eCFR (200) |
| GENIUS Act signed 18 July 2025; effective on the earlier of 18 months after enactment or 120 days after final rules | Supported (text checked) | Cornell LII 12 U.S.C. 5901 note (200) |
| Polygon PoS finality in a few seconds | Supported | Polygon docs (200) |
