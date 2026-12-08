# 02 — Competitor Research

**Checked:** 8 December 2026 with web search (US results). No rank-tracking or volume tool was connected (Ubersuggest needs re-authorisation), so positions are as observed, not measured.

## Queries

1. crypto exchange KYC integration identity verification onboarding
2. KYC tiers crypto exchange verification levels KYB beneficial owners
3. crypto exchange KYC (SERP pattern, People Also Ask)
4. FinCEN deepfake alert KYC (to see who covers FIN-2024-Alert004 for exchanges)

## Who ranks

| Type | Examples seen | Strengths | Weaknesses |
|---|---|---|---|
| Identity verification vendors | Persona, Jumio (crypto datasheet), Trulioo, Veriff, Sumsub, Shufti Pro, Microblink, SEON | Product depth on documents, liveness, tiers; strong domain authority | Sell one product; regulatory claims generic ("same core requirements across MiCA, FinCEN and FCA"); conversion claims from their own case studies; no build or integration architecture beyond their SDK |
| Payments / platform docs | Stripe crypto on-ramp KYC best practices, Plaid "KYC for crypto" | Clear tier and step-up explanation | Their product's tiers, not the operator's program |
| Analytics vendors' content farms | Elliptic "corpus" pages on exchange KYC standards and risk-based tiering | Many long pages | Generic, auto-generated feel; India-focused pages appear for US queries |
| Exchange blogs / media | WhiteBIT, Binance community, Cointelegraph features | Consumer-level explanation of tiers | Written for users, not operators |
| Compliance consultancies | AML RightSource white papers (KYC control, beneficial ownership) | Good on KYB thresholds (25% vs 10%) | PDFs; no engineering |
| Development agencies | Nadcab-style "KYC verification implementation" posts | Target "integration" intent | Thin, unsourced, invented tier limits, no rule citations |

## Scoring (same rubric as file 10, out of 100)

| Page type | Typical score | Best seen |
|---|---|---|
| Vendor product / guide page | ~50 | ~58 (Persona guide: tactics, tiers, embedding) |
| Platform docs (Stripe, Plaid) | ~45 | ~52 |
| Agency "KYC integration" posts | ~25 | ~32 |
| **Typical across the SERP** | **~45** | |

## Gaps this page fills

1. **US rule-to-system mapping with primary sources**: none of the ranking pages explain that MSBs have no stand-alone CIP rule, that the CDD beneficial ownership rule applies to "covered financial institutions" (not MSBs), or NYDFS 200.15(h) and 200.12 retention.
2. **2025–2026 changes for KYB**: BOI reporting exemption for US companies (IFR March 2025, final August 2026) and FinCEN's February 2026 exceptive relief; no competitor page dated to them.
3. **FinCEN deepfake alert mapped to controls**: vendors mention deepfakes but not the alert's red flags as a control table.
4. **Biometric law for KYC selfies**: BIPA (including the 2024 single-violation amendment and the GLBA exemption question), Texas CUBI, Washington RCW 19.375. Vendors mention "privacy" without statutes.
5. **Provider-neutral architecture**: signed, idempotent webhooks, fail-closed provider outages, switching providers without re-onboarding. Vendors cannot say this.
6. **Responsibility split**: an engineering firm's role vs the compliance officer's; vendors and agencies blur it.
7. **Correcting common errors**: auto-SAR on sanctions matches, $10,000 as a SAR trigger, invented tier limits.

## What not to copy

Vendor conversion statistics ("doubled conversion"), per-verification prices from vendor blogs, MiCA-equivalence claims, and any "compliant out of the box" framing.
