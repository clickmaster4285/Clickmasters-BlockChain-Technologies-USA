# Crypto Exchange KYC (service depth page under Crypto Exchange Development): SEO Content Package

**Page:** https://clickmastersblockchaintechnologies.com/services/crypto-exchange-kyc-aml (URL unchanged)
**Prepared:** 8 December 2026
**Status:** cannibalization decision (keep as the KYC / onboarding page, no redirect) followed by the full package. Registered (`scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, title and description overrides) and built (15 sections, 10 FAQs), replacing the legacy `data/services.ts` entry at the same URL (that file is untouched). `seo-validate --static` (763/0/0) and `tsc` pass. **Not render-checked**: no dev server was running and none was started. Not committed or deployed.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | Legacy state and its errors (auto-SAR on OFAC match, $10,000 CTR figure as a SAR trigger, invented tier limits, unsigned webhook, name screening sent to address screening) |
| `02-competitor-research.md` | 4 queries; vendor, platform, agency pages scored (typical ≈ 45, best ≈ 58); gaps |
| `03-keyword-research.md` | Primary "crypto exchange KYC"; title distinct from the AML page; must-not-target list |
| `04-audience-and-search-intent.md` | Segments (founder, compliance officer, operator, engineer, fraud, counsel, KYB) |
| `05-cannibalization-audit.md` | **Decision: distinct, keep**; related pages; inbound links; keyword ownership |
| `06-fact-check-and-evidence.md` | ~30 facts with status (eCFR, FinCEN, Federal Register, NYDFS via LII, NIST, state biometric laws); claims not used |
| `07-content-strategy.md` | Positioning, KYC/AML split table, outline |
| **`08-recommended-page-draft.md`** | **Metadata, owner-confirm items, plus a body identical to file 11** |
| `09-on-page-seo-and-internal-links.md` | Metadata, heading tree, 12 internal destinations, inbound recommendations, schema |
| `10-images.md` | Images and alt text (generated) |
| `10-quality-review.md` | Verification, **SEO score 25 → 88** (typical competitor ~45), owner confirmations, problems on other pages |
| `11-page-content.md` | Build source |
| `registration.json` | `PAGES` entry |

Images: `scripts/content-images/pages/crypto-exchange-kyc-aml.mjs` → `public/images/crypto-exchange-kyc-aml/` (`node scripts/content-images/generate.mjs crypto-exchange-kyc-aml`).

## Metadata

- **SEO title (60, 544px):** Crypto Exchange KYC and Identity Verification | Clickmasters (no override existed; legacy title "Crypto Exchange KYC/AML Pipeline — Complete Compliance Architecture")
- **Meta description (149):** Crypto exchange KYC built into onboarding: ID and liveness checks, deepfake defenses, KYB beneficial owners and risk tiers your compliance team sets.
- **H1 (69):** Crypto Exchange KYC Integration: Identity Verification and Onboarding

## Key decisions

1. **Distinct, not a redirect** (file 05). This page owns onboarding; `/services/crypto-exchange-aml-compliance` owns monitoring, address screening, Travel Rule and SAR. Onboarding name screening is one step here, with the detail linked to the AML page by anchor.
2. **Rules stated by scope:** MSB identity verification sits in the AML program rule (31 CFR 1022.210(d)(1)(i)(A)), with no stand-alone CIP rule; the CDD beneficial ownership rule applies to "covered financial institutions" (1010.605(e)(1) list excludes MSBs), so KYB ownership checks are framed as a risk-based choice to confirm with counsel; NYDFS 200.15(h) and 200.12 (seven years) for New York licensees; BSA records five years (1010.430(d)).
3. **Freshness:** BOI exemption for US companies (IFR 26 Mar 2025, final 14 Aug 2026), FIN-2026-R001 (13 Feb 2026), CDD NPRM (19 Nov 2026), NIST SP 800-63-4 (July 2025).
4. **Deepfakes:** FinCEN FIN-2024-Alert004 red flags mapped to controls.
5. **Biometric data:** KYC selfies vs device biometrics; BIPA (incl. 2024 single-violation amendment and the GLBA exemption question), Texas CUBI, Washington RCW 19.375; retention per data class decided by counsel.
6. **Legacy errors corrected in public** ("Onboarding Mistakes We Correct").
7. **No invented proof:** providers named as examples only; one labelled cost starting point from the cost guide; "written scope and estimate"; not legal advice.

## Owner to confirm

Onboarding / KYC / KYB integration and "takeover or rescue" as offered services; identity providers actually integrated; the cost row; legal review of the rule table, the state biometric law summaries and the sanctions-match FAQ (file 10 §5).

## Corrections found during research

- **Brief:** the FinCEN deepfake alert link in the earlier README (`…DeepFake-Alert508FINAL.pdf`) is a 404; the working PDF is `https://www.fincen.gov/system/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf`.
- **`data/services.ts`:** the duplicate dead copy of this slug noted in 01/05 is gone (one entry, line 2219, on 8 Dec 2026).
- **`content/blockchain-advisory-security-seo/11-page-content.md` line 211:** already split into separate KYC and AML links; no edit needed.

## Owner notes (carried over)

- **`config/content-redirects.json` corrupted values** ("C:/Program Files/Git/…" targets) noted in the decision step: no longer present in the working copy on 8 Dec 2026 (fixed elsewhere; not edited here).
- Problems on the cost guide, the `/hire` compliance how-to and the parent exchange page: file 10 §6.
