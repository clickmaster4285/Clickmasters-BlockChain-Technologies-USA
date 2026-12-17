# 01 — Page Audit

**Audited:** 8 December 2026, from source: the `data/services.ts` entry plus the generic service template `app/service/[...slug]/page.tsx`. The live page was not fetched for this package; the render description follows the template as observed on the supply chain twin (`content/blockchain-development-supply-chain-service-seo/01-page-audit.md`).

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `id: 25, slug: "blockchain-development-hr"` in `data/services.ts` (~line 2692–2790), generic service template. Not a registered content page |
| Duplicate entries | None. The slug appears once in `data/services.ts` |
| Title | `config/title-overrides-2026.ts` ~463: "Blockchain for HR: Credentials & Payroll \| Clickmasters" |
| Meta description | Excerpt-derived: "We build HR blockchain solutions: credential verification, global payroll, benefits automation, and employee onboarding." |
| Canonical / robots | Self-canonical `/services/blockchain-development-hr`; indexable; in `sitemap-services.xml` |
| H1 | "Blockchain for HR — Credential Verification, Payroll, and Benefits" |
| Body | Featured answer, four H3 groups with bullets (Credential Verification, Global Payroll (USDC), Benefits Automation, Employee Onboarding), template deliverables / integrations / timeline / quick-estimate blocks. About 250 words of page-specific text |
| FAQs | "Is USDC payroll legal in the US?" and "Can we verify a job applicant's credentials on blockchain instantly?" — both asked word for word on the industry page |
| Dated | "2025-06-23", "ClickMasters Team", "5 min read" |
| Image | `/assets/hr-blockchain.webp` |
| Sources | None |
| Nav | No nav item for the legacy URL |

## Claims in the legacy copy

| Legacy claim | Problem | Position on the industry page (`content/blockchain-development-hr-seo/11-page-content.md`) |
|---|---|---|
| "We build USDC payroll on Polygon for 340 contractors in 47 countries: $41/month vs $42,000–$63,000/month wire fees, 91% contractor satisfaction" | Presented as a delivered client result with no source or case study; implied client; unsourced figures. Must not be revived | Not used; the industry page links an illustrative case study labelled "not a verified client result" |
| "4 minutes vs 3–7 business days"; "94% cost reduction vs wire transfer"; "91% contractor satisfaction (vs 54% wire)" | Unsourced metrics | Contractor payouts H3 (~95): "in minutes", no percentages |
| "Verification in seconds vs 3–7 days"; "31% of applicants misrepresent credentials" | Unsourced statistic | Problems table (~39) uses sourced figures |
| "Employee degrees, licenses, and employment history on-chain" | Personal data on-chain conflicts with privacy and FCRA dispute/correction duties | "Why worker data stays off-chain" (~136); signed credentials, status on ledger |
| "I-9 verification on immutable record" | Form I-9 has retention and destruction rules and stays in the employer's system; "immutable" is the wrong property | "Onboarding and compliance records" (~107) and "Form I-9 and E-Verify" (~172) |
| "Insurance eligibility verification on-chain"; "Benefits claim automation"; "Provider credentialing (instant verification)" | Vague; benefits eligibility is health and plan data that should not go on a ledger; no mechanism | Not covered, deliberately (see file 05 §5) |
| FAQ "Is USDC payroll legal in the US?" | Substantively right (employees paid in dollars, contractors by agreement) but unsourced | Same FAQ (~278), sourced, adds 1099 and GENIUS Act |
| Template "Build 3-8 weeks"; "OpenZeppelin Defender" | Contradicts industry cost table; Defender retired 1 July 2026 | "Cost and Timeline Ranges" (~202) |

No NDA, fixed-price, award or "compliant" claims on the legacy page; the 340-contractor figure is the one implied client result.

## Topic coverage compared with the industry page

| Legacy topic | Industry page section |
|---|---|
| Credential verification (degrees, licences, employment history) | "Employment history and reference verification" (~83), "Education and licence checks" (~87), FAQs (~266, ~270, ~274) |
| USDC global contractor payroll | "Contractor payouts in stablecoins" (~95), "Employee payroll" (~99), wage and stablecoin regulatory H3s, FAQs (~278, ~282) |
| Onboarding, I-9, training certifications | "Onboarding and compliance records" (~107), "Form I-9 and E-Verify" (~172) |
| Benefits automation | Not covered (deliberately; no gap, file 05 §5) |
| Polygon | "Choosing a Platform for an HR Project" (~148) |

## Decision

Not distinct (file 05). 301 to `/industries/blockchain-development-hr`.
