# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (no live crawl) over `app`, `components`, `lib`, `config`, `data` (generated `data/content-pages/*.json` noted separately), `middleware.ts`, `content/gsc-keywords` and all 95 `source:` markdown files registered in `scripts/content-pages/pages.mjs`, for `/services/crypto-exchange-kyc-aml` followed by `"`, `'`, `)`, `#`, `?` or line end. Compared against `/services/crypto-exchange-aml-compliance` (registered today; package `content/crypto-exchange-aml-compliance-seo/`), `/services/crypto-exchange-development` (registered), `/services/crypto-exchange-regulatory-strategy` (legacy, `data/services.ts` ~6777) and `/hire/how-to-set-up-crypto-exchange-us-compliance` (`data/hire.js` ~215). No other registered exchange compliance page exists (all 95 registered paths checked).

## 1. Decision: distinct slot. Keep the URL and rebuild it as the KYC / onboarding page

1. **The current copy is a duplicate; the slot is not.** About half of the legacy page (address screening, transaction screening, SAR triggers, the SAR-deadline FAQ) is monitoring and reporting, which `/services/crypto-exchange-aml-compliance` now owns with sources. That half should go. The other half (identity verification, verification tiers, onboarding sanctions/PEP screening) has no owner page.
2. **The split is already agreed and built in.** The crypto exchange development package (keyword research 02 line 134: "They overlap. Sharpen the split") and today's AML package (03 line 25, 05 §2) assign "crypto exchange KYC, KYC/AML integration, identity verification, KYC pipeline" to this URL. The AML page excludes onboarding in its answer box ("This page starts after the customer is verified", 11 line 26) and links here twice (11 lines 26 and 178).
3. **Different job, different buyer moment.** KYC is onboarding: identity documents, liveness, business verification, tiering, onboarding sanctions and PEP checks, re-verification, biometric data handling. AML monitoring starts after the account exists. A redirect to the AML page would send "crypto exchange KYC" searchers to a page that says it does not cover their topic.
4. **Inbound links already describe onboarding.** Six rendered pages link here with KYC anchors (§3). Only one anchor ("covers identity checks and transaction monitoring") needs tightening after the split.
5. **Rejected: 301 to `/services/crypto-exchange-aml-compliance`.** Workable only if that page is widened to cover onboarding (new H2, answer box and FAQ rewrite, title change away from its tested "AML Compliance Systems" focus). That undoes a page built today and still leaves "crypto exchange KYC" as a secondary topic on a monitoring page. If the owner will not fund a KYC package, the fallback spec is in the README.
6. **Rejected: 301 to `/services/crypto-exchange-development`.** The parent covers KYC in one bullet list; it cannot rank for a KYC query and should not grow a KYC section.
7. **Duplicate definition.** The slug is defined twice in `data/services.ts` (identical); the dead copy must go regardless.

**Decision:** keep `/services/crypto-exchange-kyc-aml`. No redirect. Full package next (README "What a full package should target"). Not registered here.

**Update (8 December 2026, later the same day):** the full package was built and the page registered as a content page at the same URL; see README and file 10.

## 2. Related pages

| Page | Overlap with the legacy copy | Resolution |
|---|---|---|
| `/services/crypto-exchange-aml-compliance` (registered today) | **High** on the monitoring / SAR half; none on onboarding | Owns monitoring, screening of transactions and addresses, Travel Rule, SAR case management. KYC page links to it and drops its SAR section |
| `/services/crypto-exchange-development` (registered) | Medium: "KYC/AML and Compliance Integrations" H2 lists identity verification and tiers as one bullet | Parent. Keeps the one-bullet summary; links both depth pages (07 line 307) |
| `/services/crypto-exchange-regulatory-strategy` (legacy) | Low: licensing, MSB registration | Owns licensing; KYC page links for state licensing context |
| `/hire/how-to-set-up-crypto-exchange-us-compliance` (`data/hire.js` ~215) | Low–medium: a compliance setup guide in the `/hire/` folder | Out of scope; flagged in README owner notes |
| `/cost/crypto-exchange-development-cost` | Low: KYC/AML integration cost lines | Linked for budgets; no prices on the KYC page |
| `/services/crypto-wallet-development`, `/services/asset-tokenization-platform`, `/industries/blockchain-development-finance`, `/services/blockchain-advisory-security`, `/solution` | Low: link here for KYC | Keep links (§3); one anchor fix |

## 3. Inbound links to `/services/crypto-exchange-kyc-aml`

Rendered (registered source markdown):

| # | Source | Line | Current (verbatim) | Action if kept (recommended) |
|---|---|---|---|---|
| 1 | `content/crypto-exchange-development-seo/07-new-crypto-exchange-development-content.md` (renders `/services/crypto-exchange-development`) | 307 | `See [crypto exchange KYC/AML integration](/services/crypto-exchange-kyc-aml) and [AML compliance architecture](/services/crypto-exchange-aml-compliance).` | Keep. Optional (AML package 05 §4.3): `See [crypto exchange KYC integration](/services/crypto-exchange-kyc-aml) and [crypto exchange AML compliance](/services/crypto-exchange-aml-compliance).` |
| 2 | `content/crypto-exchange-aml-compliance-seo/11-page-content.md` | 26 | `> - **Onboarding and identity checks** are covered on our [crypto exchange KYC/AML integration](/services/crypto-exchange-kyc-aml) page. This page starts after the customer is verified.` | Keep |
| 3 | same | 178 | `- [Crypto exchange KYC/AML integration](/services/crypto-exchange-kyc-aml) for onboarding and identity verification.` | Keep |
| 4 | `content/blockchain-advisory-security-seo/11-page-content.md` | 211 | `Rules are current to 5 December 2026. For exchanges, our [crypto exchange KYC and AML](/services/crypto-exchange-kyc-aml) page covers identity checks and transaction monitoring.` | **Fix (wrong after the split):** `Rules are current to 5 December 2026. For exchanges, see [crypto exchange KYC](/services/crypto-exchange-kyc-aml) for identity checks and [crypto exchange AML compliance](/services/crypto-exchange-aml-compliance) for transaction monitoring.` |
| 5 | `content/blockchain-development-finance-seo/11-page-content.md` (renders `/industries/blockchain-development-finance`) | 163 | `We build these controls with your compliance team. The identity, screening and monitoring components share architecture with our [KYC and AML compliance builds](/services/crypto-exchange-kyc-aml).` | Keep. Optional: append ` and [crypto exchange AML compliance systems](/services/crypto-exchange-aml-compliance)` before the final period |
| 6 | `content/crypto-wallet-development-seo/06-new-crypto-wallet-development-content.md` | 416 | `- KYC and sanctions screening for custodial products ([KYC/AML pipelines](/services/crypto-exchange-kyc-aml))` | Keep |
| 7 | `content/asset-tokenization-platform-seo/08-new-asset-tokenization-platform-content.md` | 253 | `We have built a similar compliance architecture for trading platforms; see [KYC/AML pipeline design](/services/crypto-exchange-kyc-aml).` | Keep |
| 8 | `content/blockchain-solutions-hub-seo/08-new-blockchain-solutions-hub-content.md` (renders `/solution`) | 101 | `[Exchange KYC/AML pipelines](https://clickmastersblockchaintechnologies.com/services/crypto-exchange-kyc-aml)` (inside a `·`-separated line) | Keep |

Generated (rebuild with `node scripts/content-pages/build.mjs` after any source edit): `data/content-pages/` `crypto-exchange-development.json`, `crypto-exchange-aml-compliance.json`, `blockchain-advisory-security.json`, `blockchain-development-finance.json`, `crypto-wallet-development.json`, `asset-tokenization-platform.json`, `blockchain-solutions.json`.

Unrendered fallbacks (the registered content page wins): `app/solution/page.tsx` 125 `        href: "/services/crypto-exchange-kyc-aml",` (label "Exchange KYC/AML pipelines"); `data/industries.js` 400 (same sentence as row 5).

Other: `data/services.ts` second entry 3088–3139 (dead copy, delete); `/services` listing and related cards (generated from `data/services.ts`, follow the first entry). Line 10 of the AML page's `11-page-content.md` mentions the URL inside the `<!-- PAGE METADATA -->` comment (not rendered).

Not referenced in: `config/title-overrides-2026.ts`, `config/description-overrides.ts`, `config/content-redirects.json`, `components/landing/nav-config.ts`, `lib`, `middleware.ts`, `content/gsc-keywords`. No old-style `"/crypto-exchange-kyc-aml/"` in any other entry's `internalLinks` (only the two entries' own `url:` fields, 2220 and 3092).

Not rendered (note only): planning docs in `content/crypto-exchange-aml-compliance-seo/` (03, 05, 08, 09, 10, README), `content/crypto-exchange-development-seo/` (02, 09, 10), `content/blockchain-advisory-security-seo/` (01, 08, 09), `content/blockchain-development-finance-seo/` (05, 08, 09), `content/blockchain-development-finance-service-seo/05`, `content/asset-tokenization-platform-seo/10`, `content/blockchain-solutions-hub-seo/` (01, 04, 05, 10), `content/blockchain-consulting-seo/01`, `content/blockchain-development-legal-seo/` (08, 09).

## 4. Keyword ownership

| Keyword | Owner |
|---|---|
| crypto exchange KYC; KYC for crypto exchanges; crypto exchange KYC integration; identity verification for crypto exchanges; KYC tiers / verification levels; KYB for crypto exchanges | **`/services/crypto-exchange-kyc-aml`** (after rebuild) |
| crypto exchange AML compliance; transaction monitoring; KYT; Travel Rule; sanctions / address screening; SAR case management | `/services/crypto-exchange-aml-compliance` |
| crypto exchange license; MSB registration; money transmitter licensing | `/services/crypto-exchange-regulatory-strategy` |
| crypto exchange development | `/services/crypto-exchange-development` |
| crypto exchange development cost; KYC/AML integration cost | `/cost/crypto-exchange-development-cost` |

"KYC/AML" as one phrase stays with this URL (it is in the slug) but the rebuilt page must not target "AML compliance", "transaction monitoring" or "SAR".

## 5. Content gaps

On the **AML page** (the redirect fallback target): none required while this URL stays. If the owner chooses the fallback redirect, the AML page would need an onboarding section (identity verification, tiers, onboarding sanctions/PEP screening, re-verification) and its answer box line 26 and Related line 178 removed; see README.

For the **KYC rebuild** (what the full package should cover): README "What a full package should target".
