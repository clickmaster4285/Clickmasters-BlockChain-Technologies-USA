# /service/crypto-exchange-kyc-aml: Consolidation Check

**Page:** https://clickmastersblockchaintechnologies.com/service/crypto-exchange-kyc-aml (legacy `slug: "crypto-exchange-kyc-aml"`, `data/services.ts` lines 2216–2267, which renders, and an identical dead copy at 3088–3139)
**Prepared:** 8 December 2026
**Status:** decision documented. **Lightweight package** (no content page, no draft). Nothing registered, no redirect added; no file outside this folder edited.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | What the legacy page renders (from source), every claim and code problem, topic coverage elsewhere |
| `05-cannibalization-audit.md` | Decision and evidence, related pages, inbound links (repo grep), keyword ownership |

## Decision

**Distinct. Keep the URL; do not redirect. Rebuild it as the KYC / onboarding page with a full package.**

- The legacy copy is half duplicate: its address screening, transaction screening, SAR triggers and SAR-deadline FAQ are now owned, with sources, by `/service/crypto-exchange-aml-compliance` (registered today). That half has errors too (automatic SAR filing on an OFAC match, the $10,000 CTR figure used as a SAR trigger, name screening sent to an address-screening call; file 01).
- The other half, onboarding (identity verification, tiers, onboarding sanctions and PEP checks), has no other owner. The AML page excludes it on purpose ("This page starts after the customer is verified") and links here twice; the exchange development and AML packages both assigned "crypto exchange KYC / KYC/AML integration / identity verification" to this URL.
- Redirecting to the AML page would send KYC searchers to a page that says it does not cover KYC, and would mean rewriting a page built today.
- **Best redirect target if the owner rejects a rebuild:** `/service/crypto-exchange-aml-compliance` (spec below, with the onboarding gap it would need).

## Redirect spec

**None (recommended).**

Fallback only, if no KYC package will be funded:

| From | To | Type |
|---|---|---|
| `/service/crypto-exchange-kyc-aml` | `/service/crypto-exchange-aml-compliance` | 301 |

```json
"/service/crypto-exchange-kyc-aml": "/service/crypto-exchange-aml-compliance"
```

The target is not a key in `config/content-redirects.json` (checked 8 December 2026), so no chain. With the fallback, delete both `data/services.ts` entries and add an onboarding H2 to the AML page (file 05 §5).

## Are the two `services.ts` entries identical?

Yes. `diff <(sed -n 2216,2267p data/services.ts) <(sed -n 3088,3139p data/services.ts)`: no output (byte-identical, 52 lines each). The first renders; the second is dead. **Delete 3088–3139 now**, whatever the decision. (Line numbers are from the working copy, which has uncommitted `data/services.ts` changes.)

## Inbound links

Grep for `/service/crypto-exchange-kyc-aml` followed by `"`, `'`, `)`, `#`, `?` or line end over `app`, `components`, `lib`, `config`, `data` (excluding generated `data/content-pages/*.json`), `middleware.ts`, `content/gsc-keywords` and all 95 registered `source:` markdown files.

| # | File | Line | Current (verbatim) | Replacement if kept (recommended) | Replacement if redirected (fallback) |
|---|---|---|---|---|---|
| 1 | `content/blockchain-advisory-security-seo/11-page-content.md` | 211 | `Rules are current to 5 December 2026. For exchanges, our [crypto exchange KYC and AML](/service/crypto-exchange-kyc-aml) page covers identity checks and transaction monitoring.` | `Rules are current to 5 December 2026. For exchanges, see [crypto exchange KYC](/service/crypto-exchange-kyc-aml) for identity checks and [crypto exchange AML compliance](/service/crypto-exchange-aml-compliance) for transaction monitoring.` | `Rules are current to 5 December 2026. For exchanges, our [crypto exchange AML compliance](/service/crypto-exchange-aml-compliance) page covers screening and transaction monitoring.` |
| 2 | `content/crypto-exchange-development-seo/07-new-crypto-exchange-development-content.md` | 307 | `See [crypto exchange KYC/AML integration](/service/crypto-exchange-kyc-aml) and [AML compliance architecture](/service/crypto-exchange-aml-compliance).` | Keep (optional: `See [crypto exchange KYC integration](/service/crypto-exchange-kyc-aml) and [crypto exchange AML compliance](/service/crypto-exchange-aml-compliance).`) | `See [crypto exchange AML compliance](/service/crypto-exchange-aml-compliance).` |
| 3 | `content/crypto-exchange-aml-compliance-seo/11-page-content.md` (fallback target) | 26 | `> - **Onboarding and identity checks** are covered on our [crypto exchange KYC/AML integration](/service/crypto-exchange-kyc-aml) page. This page starts after the customer is verified.` | Keep | **Remove the item** (whole line) |
| 4 | same (fallback target) | 178 | `- [Crypto exchange KYC/AML integration](/service/crypto-exchange-kyc-aml) for onboarding and identity verification.` | Keep | **Remove the item** (whole line) |
| 5 | `content/blockchain-development-finance-seo/11-page-content.md` | 163 | `We build these controls with your compliance team. The identity, screening and monitoring components share architecture with our [KYC and AML compliance builds](/service/crypto-exchange-kyc-aml).` | Keep | `We build these controls with your compliance team. The identity, screening and monitoring components share architecture with our [crypto exchange AML compliance systems](/service/crypto-exchange-aml-compliance).` |
| 6 | `content/crypto-wallet-development-seo/06-new-crypto-wallet-development-content.md` | 416 | `- KYC and sanctions screening for custodial products ([KYC/AML pipelines](/service/crypto-exchange-kyc-aml))` | Keep | `- KYC and sanctions screening for custodial products ([AML compliance systems](/service/crypto-exchange-aml-compliance))` |
| 7 | `content/asset-tokenization-platform-seo/08-new-asset-tokenization-platform-content.md` | 253 | `We have built a similar compliance architecture for trading platforms; see [KYC/AML pipeline design](/service/crypto-exchange-kyc-aml).` | Keep | `We have built a similar compliance architecture for trading platforms; see [crypto exchange AML compliance](/service/crypto-exchange-aml-compliance).` |
| 8 | `content/blockchain-solutions-hub-seo/08-new-blockchain-solutions-hub-content.md` | 101 | `[Exchange KYC/AML pipelines](https://clickmastersblockchaintechnologies.com/service/crypto-exchange-kyc-aml)` | Keep | `[Exchange AML compliance](https://clickmastersblockchaintechnologies.com/service/crypto-exchange-aml-compliance)` |
| 9 | `app/solution/page.tsx` (unrendered fallback; `/solution` is a registered content page) | 124–125 | `        label: "Exchange KYC/AML pipelines",` / `        href: "/service/crypto-exchange-kyc-aml",` | Keep | `        label: "Exchange AML compliance",` / `        href: "/service/crypto-exchange-aml-compliance",` |
| 10 | `data/industries.js` (unrendered fallback for the finance industry page) | 400 | same sentence as row 5, inside `text: "…"` | Keep | Same replacement as row 5 |
| 11 | `data/services.ts` duplicate entry | 3088–3139 | dead copy | **Delete** | Delete (and 2216–2267) |
| 12 | `/service` listing, related cards | generated | — | Follow the first entry | Disappear when the entries are removed |

After any source edit: `node scripts/content-pages/build.mjs` regenerates `data/content-pages/` (`blockchain-advisory-security`, `crypto-exchange-development`, `crypto-exchange-aml-compliance`, `blockchain-development-finance`, `crypto-wallet-development`, `asset-tokenization-platform`, `blockchain-solutions`).

Line 10 of the AML page's `11-page-content.md` names this URL inside the `<!-- PAGE METADATA -->` comment (not rendered); update its "Not targeted" note only under the fallback.

**Title / description overrides:** none for `/service/crypto-exchange-kyc-aml` in `config/title-overrides-2026.ts` or `config/description-overrides.ts`. The rebuild will need both.

**Old-style unrendered `internalLinks` (`"/crypto-exchange-kyc-aml/"`) in `data/services.ts`:** none in other entries. Only the two entries' own `url:` fields (2220, 3092). The entry's own old-format links (`/crypto-exchange-development/`, `/crypto-exchange-fincen-compliance/`, `/blockchain-regulatory-compliance-us/`; the last two are not routes) go with the entry.

## What a full package should target

**URL:** keep `/service/crypto-exchange-kyc-aml`. **Primary keyword:** "crypto exchange KYC" (secondary: crypto exchange KYC integration, identity verification for crypto exchanges, KYC tiers, KYB for crypto exchanges). Suggested H1: "Crypto Exchange KYC Integration: Identity Verification and Onboarding". Must not target "AML compliance", "transaction monitoring", "Travel Rule" or "SAR" (AML page) or licensing (regulatory strategy page).

Cover, with sources checked in the package's 06 file:

1. **What the rules require at onboarding.** An MSB's AML program must include verifying customer identification ([31 CFR 1022.210(d)(1)(i)(A)](https://www.ecfr.gov/current/title-31/section-1022.210)). Records kept five years ([31 CFR 1010.430(d)](https://www.ecfr.gov/current/title-31/section-1010.430)). Beneficial-ownership checks under the CDD rule ([31 CFR 1010.230](https://www.ecfr.gov/current/title-31/section-1010.230)) apply to "covered financial institutions"; confirm with counsel whether and how the exchange applies KYB beneficial-ownership checks as a risk-based choice. New York licensees: the BitLicense AML rule, 23 NYCRR 200.15 (verify current text on dfs.ny.gov). Global context: FATF's virtual asset guidance ([FATF, October 2021](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Guidance-rba-virtual-assets-2021.html)).
2. **Verification tiers** as a program choice the compliance officer sets: what each tier unlocks, and what triggers step-up verification. No dollar limits presented as standard.
3. **Identity verification flow:** document capture, selfie and liveness, database checks, manual review queue, retries and declines, re-verification on profile change or expiry.
4. **Onboarding sanctions and PEP name screening** against the SDN list ([OFAC Sanctions List Search](https://sanctionssearch.ofac.treas.gov/)), fuzzy-match handling and analyst review; hand-off to the AML page for ongoing monitoring and address screening.
5. **KYB** for business accounts: entity documents, controllers and owners, ongoing changes.
6. **Deepfake and synthetic identity fraud:** FinCEN alert on deepfake media in identity verification ([FIN-2024-Alert004, 13 November 2024](https://www.fincen.gov/sites/default/files/shared/FinCEN-Alert-DeepFake-Alert508FINAL.pdf); verify link).
7. **Biometric and personal data handling:** selfie and face-geometry data under state law such as Illinois BIPA ([740 ILCS 14](https://www.ilga.gov/legislation/ilcs/ilcs3.asp?ActID=3004&ChapterID=57)); retention, deletion, access control, vendor data processing terms.
8. **Engineering:** provider integration with signed, idempotent webhooks, a provider-agnostic verification state machine, evidence store, audit trail, fallbacks when a provider is down, and switching providers without re-onboarding everyone. Providers named only as integration options, the same way the parent exchange page does.
9. **Responsibility split:** the exchange's compliance officer and counsel own the program, tiers and every decision; ClickMasters builds and integrates. Same table style as the AML page.

**Approved claims only:** building blockchain systems since 2014; 1,000+ projects; US primary market; the client owns the code, keys and vendor accounts; independent audit before launch (for any smart contract code); one project lead; four ways to work. **Never:** NDA, fixed price or fixed scope, awards, client names, 24/7, uptime, "compliant" as a property of the software ("supports your compliance program" is the safe framing), unmarked prices (link `/cost/crypto-exchange-development-cost` instead), unsourced statistics.

## Owner notes

- **`config/content-redirects.json` has two corrupted values (not edited; outside this folder).** Lines 58–59, committed in `73f11f7`: `"/service/blockchain-insurance-solutions": "C:/Program Files/Git/industries/blockchain-development-insurance",` and `"/service/hire-web3-full-stack-developer": "C:/Program Files/Git/hire/hire-web3-developer",`. Git Bash rewrote the leading `/` into its install path. Values should be `/industries/blockchain-development-insurance` and `/hire/hire-web3-developer`. As committed, these two 301s point at an invalid location.
- `/hire/how-to-set-up-crypto-exchange-us-compliance` (`data/hire.js` ~215, "FinCEN, MTL, and KYC") is a how-to guide in the `/hire/` folder. Check it against this page and the regulatory strategy page when the KYC package is built.
- Render check: not run. The dev server was not used; nothing here changes rendered output.
