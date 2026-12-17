# 01 — Page Audit

**Audited:** 8 December 2026, from source: the two `data/services.ts` entries plus the generic service template `app/service/[...slug]/page.tsx`. The live page was not fetched for this package (the local dev server was not used; see README).

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "crypto-exchange-kyc-aml"` in `data/services.ts`, rendered by the generic service template. Not a registered content page |
| Duplicate entries | **Two identical entries**: lines 2216–2267 (renders, first match) and 3088–3139 (dead copy). `diff` of the two blocks: no output (52 lines each) |
| Title | No entry in `config/title-overrides-2026.ts`; derived from the entry title "Crypto Exchange KYC/AML Pipeline — Complete Compliance Architecture" |
| Meta description | No entry in `config/description-overrides.ts`; excerpt-derived from the first section |
| Canonical / robots | Self-canonical `/services/crypto-exchange-kyc-aml`; indexable; in the services sitemap (no redirect in `config/content-redirects.json`) |
| H1 | Same as the entry title |
| Body | One intro sentence, one "Pipeline Stages" paragraph (tiers 1–3 plus ongoing monitoring), two TypeScript samples (Persona webhook + OFAC screening + transaction screening; SAR trigger rules). Plus the template's generic deliverables / timeline / estimate blocks |
| FAQs | One: SAR filing deadline (30 days, 60 if no suspect) |
| Sources | None |
| `internalLinks` (not rendered) | `/crypto-exchange-development/`, `/crypto-exchange-fincen-compliance/`, `/blockchain-regulatory-compliance-us/` (old URL format; the last two do not exist as routes) |
| Nav | No nav item |
| Page type | Half KYC onboarding, half AML monitoring and SAR. The title ("Complete Compliance Architecture") claims the whole compliance stack, which is now the scope of `/services/crypto-exchange-aml-compliance` minus onboarding |

## Claims and code in the legacy copy

| Legacy item | Problem | Where it belongs |
|---|---|---|
| Title "Complete Compliance Architecture" | Overclaims; overlaps the AML page's whole scope | Retitle around KYC / onboarding (README) |
| Tier limits "$1,000/day deposit, no withdrawal", "$10,000/day", "$100,000+/day", "$50,000+ daily volume" for Tier 3 | Invented figures presented as standard. No rule sets these; limits are a risk-based program choice | Drop the figures; explain tiering as a pattern the compliance officer sets |
| "Twilio Verify", "Persona/Jumio/Onfido", "Chainalysis/TRM Labs" | Vendor names with no context. The parent exchange page names providers as "integration options, not endorsements" with a `[CONFIRM]` on which ones ClickMasters has integrated | Same framing as the parent page; no partnership implied |
| `import { PersonaClient } from '@persona/node'` | Package name not verified; Persona documents a REST API and signed webhooks | Do not ship vendor SDK code you cannot verify |
| Webhook handler with no signature check, no idempotency | A KYC webhook that does not verify the sender lets anyone mark a user verified. Security defect in sample code | A rebuild should show signature verification and idempotent handling, or show no code |
| `chainalysis.screenAddress({ name, dateOfBirth, address })` | Conflates two different checks: blockchain address screening (analytics provider) and name screening against the OFAC SDN list (sanctions list screening). The call shown does not match either | Name screening at onboarding is KYC scope; address screening is on the AML page |
| On OFAC match: `fileSARWithFinCEN(...)` automatically | Wrong process. A confirmed sanctions match means block or reject and report to OFAC (blocked or rejected transaction reports within 10 business days, [31 CFR 501.603–501.604](https://www.ecfr.gov/current/title-31/section-501.603)); whether to file a SAR is the compliance officer's decision, not code's | AML page already states the officer owns every filing |
| `riskScore.score > 70` → medium alert | Arbitrary threshold presented as a pattern | AML page scope |
| "SAR Filing Triggers": "Multiple transactions just below $10K reporting threshold" | $10,000 is the currency transaction report threshold for cash, not a SAR threshold. The MSB SAR threshold is $2,000 ([31 CFR 1022.320(a)(2)](https://www.ecfr.gov/current/title-31/section-1022.320)) | AML page scope (it covers SAR thresholds correctly) |
| "Mixing service (Tornado Cash, etc.)" | Tornado Cash was removed from the SDN list on 21 March 2025 (dated on the AML page) | AML page scope |
| `velocityAnomaly: '10x+ above account history'`, "< 1 hour" rapid movement, "`< 100`" amount match | Arbitrary parameters | AML page scope |
| FAQ: SAR within 30 calendar days, 60 if no suspect identified | Correct ([31 CFR 1022.320(b)(3)](https://www.ecfr.gov/current/title-31/section-1022.320)) | Already answered on the AML page (SAR case management, 30-day clock) |

No NDA, fixed-price, award, client-name, 24/7 or uptime claims on the legacy page. No ClickMasters offer either: no process, no ownership terms, no engagement model.

## Topic coverage compared with existing pages

| Legacy topic | Where it is already covered |
|---|---|
| Sanctions and address screening, transaction monitoring, KYT | `/services/crypto-exchange-aml-compliance` (screening, monitoring rules, FAQ "What is KYT, and how is it different from KYC?") |
| SAR triggers, SAR deadline, case management | `/services/crypto-exchange-aml-compliance` ("SAR Case Management: From Alert to Filing") |
| Identity verification, verification tiers, PEP screening at onboarding | **Only a bullet** on `/services/crypto-exchange-development` ("KYC/AML and Compliance Integrations": "Identity verification (documents, selfie and liveness, business verification), with verification tiers…"). The AML page explicitly excludes it: "This page starts after the customer is verified." |
| Licensing, MSB registration | `/services/crypto-exchange-regulatory-strategy` |

The monitoring half of the legacy page is fully duplicated. The onboarding half (identity verification, tiers, onboarding screening) has no owner page other than this URL.

## Decision

Distinct slot, duplicate copy (file 05). Keep the URL; rebuild it as the KYC / onboarding page with a full package. Strip the monitoring and SAR material. Delete the dead `data/services.ts` copy now. Nothing registered; nothing outside this folder edited.

**Update (8 December 2026, later the same day):** the full package was built and the page registered as a content page at the same URL; see README and file 10.
