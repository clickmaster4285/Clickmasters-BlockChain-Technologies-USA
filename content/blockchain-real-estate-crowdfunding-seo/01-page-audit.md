# 01 — Page Audit (legacy page)

**Audited:** 10 December 2026. **URL:** https://clickmastersblockchaintechnologies.com/services/blockchain-real-estate-crowdfunding

## 1. Where the live page came from

| Source | Location | Notes |
|---|---|---|
| `data/services.ts` | One entry, `slug: "blockchain-real-estate-crowdfunding"` (~line 4991) | The only rendering source before this package. No duplicate entry for the slug |
| `data/md-services.js` | Same text twice (~lines 3013 and 3769) | Not rendered on this URL; stale copies |
| `md/services/04_final_enterprise_deep_dives.md`, `md/services/06_final_58.md`, `md/faq_hubs/04_final_faq_news_resources.md` | Same text (~line 210–218 in each) | Markdown sources of the legacy copy |

## 2. Legacy content

- **Title:** "Blockchain for Real Estate Crowdfunding — Regulation CF and Regulation A+ Compliance" (default title rendered as "Blockchain for Real Estate Crowdfunding | Clickmasters"; no override existed).
- **Structure:** three short text sections ("Regulation CF (Equity Crowdfunding)", "Regulation A+ (Mini-IPO)", "Blockchain's Role"), one FAQ, CTA. About 250 words.
- **internalLinks:** `/real-estate-tokenization-platform/`, `/asset-tokenization-platform/`, `/blockchain-regulatory-compliance-us/`.
- **Schema declared:** Service, FAQPage, BreadcrumbList.

## 3. Errors found

| # | Legacy text | Problem |
|---|---|---|
| 1 | "Regulation CF and Regulation A+ **Compliance**" (title) | Compliance claim the company cannot make; the brief forbids "compliant"/compliance as an outcome |
| 2 | "Requires **FINRA-registered** funding portal" | Wrong: a funding portal registers with the **SEC** (Form Funding Portal) and becomes a **FINRA member** (17 CFR 227.400(a)). Also omits that a registered broker-dealer can be the intermediary |
| 3 | "Up to $5M per offering" | The $5,000,000 cap is per issuer group over 12 months, not per offering (227.100(a)(1), (c)) |
| 4 | "open to all US investors (not just accredited)" | Omits the investment limits for non-accredited investors (227.100(a)(2)) |
| 5 | "some platforms allow $100–500 investments" | Unsourced figure; minimums are not the rule that matters |
| 6 | "Regulation A+: Up to $75M per offering, all US investors" | $75M is Tier 2 per 12 months; Tier 1 ($20M) omitted; Tier 2 10% limit for non-accredited investors omitted (230.251) |
| 7 | "Can list on ATS for secondary liquidity" | Implies liquidity; an ATS listing needs a broker-dealer/ATS and buyers |
| 8 | "Fundrise, RealtyMogul, CrowdStreet model" | Third-party names presented as a model without source or "no relationship"; several such platforms use Reg A or Reg D, not Reg CF |
| 9 | "automated distribution calculations (faster than spreadsheet-based waterfall calculations)" | Unsourced comparative claim |
| 10 | FAQ: tokenized interests "can only be traded on registered ATSs or between qualifying investors according to applicable holding period requirements" | Wrong for Reg A (not restricted securities under Rule 144(a)(3)); vague for Reg CF, where Rule 501 sets a one-year restriction with four specific exceptions |
| 11 | No mention of the qualified third party for funds, the cancellation rules, Form C annual reports, Rule 12g-6 or the Section 3(c) exclusion from Reg CF | Missing the rules that actually shape a crowdfunding platform |
| 12 | `/blockchain-regulatory-compliance-us/` | **Dead link** (no such page under any route) |
| 13 | `/real-estate-tokenization-platform/`, `/asset-tokenization-platform/` | Old root-level URL forms; live pages are under `/services/` |

No code on the legacy page.

## 4. Inbound links found

- `data/content-pages/real-estate-tokenization-platform.json` (Related: "real estate crowdfunding on blockchain").
- `data/content-pages/asset-tokenization-platform.json`.
- `data/industries.js` ~4435 (`/industries/blockchain-development-real-estate`, "blockchain for real estate crowdfunding").

All three point at the same URL, which is unchanged.
