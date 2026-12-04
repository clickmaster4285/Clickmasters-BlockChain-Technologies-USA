# 06 — Fact Check and Evidence

## 1. Client figures (from `data/case-studies.js`; company says studies are real)

| Claim | Status |
|---|---|
| $5M mixed-use property; $310,000 NOI; 6.2% cap rate | Consistent (310,000 / 5,000,000 = 6.2%) |
| Delaware LLC SPV; 5,000 membership units = 100% equity; $1,000 each; Rule 506(c) | From study |
| Traditional plan: 8–15 institutional investors, $250k–$500k minimum, 60–90 days, ACH 3 business days, $15–$30 per wire, $12,000–$25,000 a year | From study (client's estimate; labeled as such on the page) |
| 340 investors; fully subscribed in 22 days; 4-minute quarterly distributions; $12 gas | From study |
| Improvements 250×, 23–43×, 63–76%, 1,080×, 99.9% | All recalculated and correct (1,080× = 3 × 24 h ÷ 4 min) |
| $12,600 distribution cost for 340 holders | **Inconsistent basis:** 340 × $15–$30 = $5,100–$10,200. Page labels $12,600 as the developer's estimate; company to confirm the basis |
| $148,000 development cost | From study. No timeline stated in the source; sidebar shows cost only |
| Parallel Markets KYC | From study credentials |
| Chain | **Not stated** in the source; page does not name one. Company to confirm |
| "Investor #7" testimonial | **Removed.** Anonymous, unverifiable endorsement; risk under the FTC rule on consumer reviews and testimonials ([16 CFR Part 465](https://www.ecfr.gov/current/title-16/part-465), 200) |
| Old FAQ: Reg A+ "135 million US adult households"; "3–6 months, $80,000–$200,000" | **Removed.** Household figure is wrong in both number and unit; cost range had no source. Replaced with SEC-sourced Tier 2 limits |

### Added process detail — company to confirm

1. Client goal wording ("recapitalize the property with outside equity").
2. Allowlist after verification; units issued after payment cleared; holder list matches the LLC register.
3. Testing invariants and test-network rehearsal of a distribution.
4. "Online verification let investors subscribe without paper documents passing back and forth" (FAQ 2).

## 2. Public facts

| Claim | Status | Source |
|---|---|---|
| Rule 506(c): advertising allowed, all purchasers accredited, reasonable steps to verify, Form D within 15 days after first sale, restricted securities | Supported (last reviewed 17 Mar 2026) | [SEC Rule 506(c)](https://www.sec.gov/resources-small-businesses/exempt-offerings/general-solicitation-rule-506c) — 403 to scripted curl; confirmed via WebFetch |
| Accredited investor tests | Supported | [17 CFR 230.501](https://www.ecfr.gov/current/title-17/section-230.501) — 200; [SEC accredited investors](https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/accredited-investors) — 403 to curl, confirmed via WebFetch |
| Reg A Tier 2: up to $75M in 12 months; non-accredited investors limited to 10% of the greater of income or net worth unless listed on an exchange | Supported | [SEC Regulation A guidance for issuers](https://www.sec.gov/resources-small-businesses/small-business-compliance-guides/regulation-guidance-issuers) — 403 to curl; confirmed via search |
