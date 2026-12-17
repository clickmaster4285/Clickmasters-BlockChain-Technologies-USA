# 05 — Cannibalization Audit

**Prepared:** 5 December 2026

## 1. Ownership

| Keyword | Owner | Handling |
|---|---|---|
| **blockchain solutions by industry; blockchain by industry; industry blockchain solutions** | **/industries (this page)** | Targeted; no competing page was created |
| how blockchain is transforming industries (sector analysis) | Blog | Linked from "What Separates…" and Related; the hub summarizes status, the blog explains it |
| blockchain solutions by use case | `/solution` | Linked in Related |
| blockchain development by business type | `/services/blockchain-development-for-businesses` | Linked after the table and in Related |
| blockchain development for <industry> (×18) | Industry pages | Linked, not targeted |

## 2. Site figures used

| Figure | Source | Status |
|---|---|---|
| Assessment $15,000–$30,000, 2–4 weeks | Most industry pages; enterprise cost guide | Identical (not [CONFIRM] on finance, supply chain, healthcare, agriculture, education, media, logistics, HR, proptech, fintech, legal) |
| Focused pilot development from $80,000, 12–20 weeks | Supply chain, healthcare and 8 other industry pages ("$80,000, depending on scope"; 12–18 or 12–20 weeks) | Range spans the pages' timelines |
| Focused pilot incl. audit $100,000–$200,000, 12–18 weeks; full implementation $185,000–$345,000, 18–28 weeks; consortium $430,000–$840,000+, 36–52 weeks | `/cost/enterprise-blockchain-cost` (totals column) | Identical |
| SAP +$40,000–$100,000; banking core +$50,000–$120,000 | `/cost/enterprise-blockchain-cost` | Identical |

**Not used:** all prices on insurance, gaming, energy and real-estate pages that carry `[CONFIRM: cost and timeline ranges]`; single-contract and add-on rows marked [CONFIRM] on seven pages.

## 3. Conflicts found (not fixed)

1. **[CONFIRM] still publishes figures.** `build.mjs` strips only the marker, so insurance, gaming, energy and real-estate cost tables show unconfirmed prices live.
2. **Manufacturing nav item** points to `/comparison/blockchain-development-manufacturing`, a 2025 legacy comparison article; there is no `/industries/` manufacturing page, so it is absent from this hub.
3. **PayPal crypto fee date conflict:** retail says the 0.99% rate ran to 31 July 2026; small business says until 31 July 2027.
4. **Finance pilot "from $80,000"** reads as a total; the enterprise cost guide's $80,000 is development only (also flagged in the business-type pillar).
5. **Old hub claims** ("24/7 Technical support", "360°") remain in the fallback JSX in `app/industries/page.tsx`; not rendered while the content page exists.
