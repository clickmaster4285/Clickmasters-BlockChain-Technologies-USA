# 06 — Fact Check and Evidence

## 1. Client figures (from `data/case-studies.js`; company says studies are real)

| Claim | Status |
|---|---|
| Texas fund manager; 12-unit multifamily, Austin TX, appraised $2.4M | From study |
| LLC membership interests, Reg D 506(c), ERC-1400 on Polygon PoS, Parallel Markets KYC, Securitize transfer agent | From study |
| 2,000 tokens at $1,000; $2,000,000 raised | Consistent (2,000 × $1,000) |
| 182 investors | **Conflict:** title says 180, table says 182. Page uses 182 (table); company to confirm |
| Average investment $10,989 | Consistent: $2,000,000 / 182 = $10,989 |
| KYC completion 91% of started; first distribution 31 days post-close; 4-minute distributions; 6.8% first-year yield | From results table |
| 18 weeks; $85,000 development + $35,000 legal | From study. Legal = 29% of $120,000 (calculated) |
| $2M raised vs $2.4M property | **Explained, not resolved:** $2M is investor equity, $2.4M appraised value. Source does not say how the remaining $400,000 was funded (sponsor equity, debt or other); company to confirm |
| Minimum "reduced from $250,000" (summary) vs traditional syndication "$25,000" (comparison, "25×") | **Conflict.** Page uses $25,000 (consistent with the 25× claim) and does not repeat $250,000; company to confirm the client's previous minimum |
| Traditional comparison: 47-page PPM, 5 business days wires, 40–80 investors, "2–4×" | From study; 182/80 = 2.3×, 182/40 = 4.6× (rounded "about 2 to 4 times") |
| SPV name "Parallel Syndication LLC" | Removed from page (could identify client); page says "a Delaware LLC" |
| Testimonial | None in this study's source. (The "Investor #7" quote is in case-study-real-estate-tokenization; handled there) |

### Added process detail — company to confirm

1. Client brief wording (three goals) and "had raised capital the traditional way before".
2. Investor flow: online sign-up, subscription documents, then funding.
3. Allowlist check on every transfer; transfer agent records reconciled with on-chain balances.
4. Testing invariants and test-network rehearsal of the transfer agent integration and a full distribution.
5. Development cost scope wording ("token contract, distribution contract and integrations").

## 2. Public facts

| Claim | Status | Source |
|---|---|---|
| Rule 506(c): general solicitation allowed; all purchasers accredited; issuer takes reasonable steps to verify; restricted securities | Supported (page last reviewed 17 Mar 2026) | [SEC Rule 506(c)](https://www.sec.gov/resources-small-businesses/exempt-offerings/general-solicitation-rule-506c) — 403 to scripted curl (SEC blocks undeclared automated clients); content confirmed via WebFetch and search |
| Accredited individual: net worth > $1M excl. primary residence, or income > $200k / $300k joint in each of prior two years; Series 7/65/82 holders | Supported (page last reviewed 24 Apr 2026) | [SEC accredited investors](https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/accredited-investors) — 403 to curl; confirmed via WebFetch |
| ERC-1400: transfer restrictions, document references, controller (forced) transfers | Supported | [SecurityTokenStandard/EIP-Spec](https://github.com/SecurityTokenStandard/EIP-Spec) — 200 |
| Rule 506 text | Reference | [17 CFR 230.506 (eCFR)](https://www.ecfr.gov/current/title-17/section-230.506) — 200 |
| March 2025 SEC no-action letter allowing high minimum investments ($200k individuals / $1M entities) as a verification method | Background only, not on page (not usable at a $1,000 minimum) | Law-firm alerts found in search (DLA Piper, Morgan Lewis) |

## 3. Testimonials

No testimonials quoted on the page (FTC rule on consumer reviews and testimonials, [16 CFR Part 465](https://www.ecfr.gov/current/title-16/part-465), 200).
