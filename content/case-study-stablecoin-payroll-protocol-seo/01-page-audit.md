# 01 — Page Audit: /case-studies/case-study-stablecoin-payroll-protocol

**Audited:** 4 December 2026

## 1. Current page (before)

| Item | Finding |
|---|---|
| Title | "USDC Contractor Payroll \| Clickmasters" (template cut the data title "USDC Contractor Payroll: 340 Contractors, 47 Countries, $0.10 Gas Cost") |
| H1 | "USDC Contractor Payroll: 340 Contractors, 47 Countries, $0.10 Gas Cost": leads with gas, not the saving |
| Meta description | Excerpt cut: "…was spending $42,000–$63,000 per month on wire fees." |
| Length | About 300 words: featured answer, 4 H2s (one is "Payroll smart contract:" with a trailing colon), a 5-row results table, 1 FAQ |
| Structure | No section on tax or legal points beyond one FAQ; no contractor cash-out costs; no lessons |
| Image | Hero cover and OG image exist; no diagrams |
| Schema | FAQPage detected; 1 question |
| Notice | "Illustrative case study … not verified client results" |
| Date | 2025-06-23 in data |

## 2. Problems

1. **Wire cost does not add up as written.** "$42,000–$63,000 per month on wire fees" for 340 transfers at $35–$45 would be $11,900–$15,300. The table calls it "monthly payment processing cost" ($52,500 average), which is the safer label.
2. **Tax FAQ is incomplete.** It says "1099 reporting uses USD value", but the 340 contractors are international; non-US contractors generally provide Form W-8BEN rather than receiving a 1099.
3. "2 minutes" onboarding message vs "average time: 8 minutes" without explanation.
4. No internal links in the body, no external sources, no "stablecoin payroll" phrasing although that is the slug.

## 3. Decision

Rebuild as a content page targeting "stablecoin payroll case study" (with "USDC contractor payroll" as the H1 phrase), using the table figures and "payment processing cost" wording; add onboarding and contract detail, a sourced tax and legal section, contractor-side costs, lessons, 6 FAQs and 3 diagrams.
