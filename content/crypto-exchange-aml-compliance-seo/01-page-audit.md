# 01 — Page Audit

**Audited:** 8 December 2026, local dev server (http://192.168.88.38:3000/service/crypto-exchange-aml-compliance)

## Before

| Item | State |
|---|---|
| Source | Legacy `slug: "crypto-exchange-aml-compliance"` entry (id 1) in `data/services.ts`, rendered by the generic service template |
| Title | "CEX Compliance Engine \| Clickmasters" (no target keyword) |
| Meta description | "FinCEN's BSA/AML requirements for cryptocurrency exchanges (MSB registration required for US operators) mandate transaction monitoring, SAR filing." (truncated sentence) |
| H1 | "CEX Compliance Engine" |
| Body | One featured answer, a six-item BSA list, a long TypeScript code block, one FAQ. Template blocks: "Technical deliverables", "Integrations", "Timeline (Discovery/Build/Launch)", "Quick estimate", related lists |
| Dated | "2025-06-23", byline "ClickMasters Team" |
| Images | One generic `/assets/aml-compliance.webp` |
| Sources | None linked |
| Inbound links | `/services/crypto-exchange-development` ("AML compliance architecture"), `/industries/blockchain-development-fintech` (×2, "crypto exchange AML compliance"), `data/industries.js` |

## Errors in the legacy copy

| Legacy claim | Problem | Correct position (file 06) |
|---|---|---|
| "SAR filing for suspicious transactions over $5,000" | $5,000 is the bank threshold | MSBs: at least $2,000 (31 CFR 1022.320) |
| "CTR filing for transactions over $10,000" listed as a core crypto duty | CTRs cover physical currency only | Crypto-only exchanges rarely file CTRs |
| "Travel Rule (FinCEN 1073)" | No such designation | 31 CFR 1010.410(e)/(f), $3,000 |
| "CipherTrace (acquired by Mastercard)" offered as an alternative | Stale vendor information | Removed; providers named only as examples |
| "Cost: $50,000–$250,000 annually" for analytics | Unsourced third-party pricing | Removed; budget questions go to the cost guide |
| Code block presented as "production compliance engine" | Illustrative, untested, no tests or rationale | Replaced by an architecture table and diagram |
| No mention of 2025–2026 changes | Tornado Cash delisting, GENIUS Act, withdrawn proposals all missing | New dated section |
| No statement of role | Reads as if the firm provides compliance | "Engineering firm, not a law firm or compliance provider" stated three times |

## Decision

Replace the legacy entry with a content page at the same URL (no redirect needed). Keep `data/services.ts` untouched; the content-page registry takes precedence in `app/service/[...slug]`.
