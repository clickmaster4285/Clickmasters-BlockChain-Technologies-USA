# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (no live crawl) over `app`, `components`, `lib`, `data` (excluding generated `data/content-pages/*.json`), `config`, `content/gsc-keywords` and every `source:` markdown file in `scripts/content-pages/pages.mjs`, for `/services/blockchain-development-hr` followed by `"`, `'`, `)`, `#`, `?` or line end. Compared against `content/blockchain-development-hr-seo/11-page-content.md`.

## 1. Decision: not distinct. 301 to the HR industry page

1. **Same slug, topic and intent.** Industry H1 "Blockchain Development for HR: Verification, Payroll, Work Records"; legacy H1 "Blockchain for HR — Credential Verification, Payroll, and Benefits".
2. **Content overlap is near total.** Credentials, contractor payroll, onboarding and I-9 each have sourced sections on the industry page; both legacy FAQs appear there with the same wording.
3. **Legacy-only content** is unsourced metrics ("4 minutes", "94%", "91% vs 54%", "31% of applicants"), an implied client result (340 contractors, 47 countries, $41/month), and a vague benefits section.
4. **Inbound equity is internal and small**: one self-link, a title override, the generated listing and related cards, one old-format unrendered link.

**Decision:** 301 `/services/blockchain-development-hr` → `/industries/blockchain-development-hr`.

## 2. Related pages

| Page | Overlap | Resolution |
|---|---|---|
| `/industries/blockchain-development-hr` (registered; nav label "HR and Workforce") | Total | **Redirect target.** Links to this URL from "Related Services for HR Teams" (§3 row 1) |
| `/industries/blockchain-development-education` | Low: diplomas issued by schools vs verified by employers | Keep. Its planning docs mention this URL (§3) |
| `/industries/blockchain-development-fintech` | Low: cross-border payments | Keep |
| `/services/employee-stock-option-tokenization-esop` (legacy) | Low | Keep; its unrendered `internalLinks` list the old-format URL (§3 row 5) |

## 3. Inbound links to `/services/blockchain-development-hr`

| # | Source | Line | Anchor / form | Replacement |
|---|---|---|---|---|
| 1 | `content/blockchain-development-hr-seo/11-page-content.md` (industry page itself) | ~253 | "HR blockchain services overview" | Self-link after redirect: **remove the item**; rebuild |
| 2 | `data/industries.js` (legacy HR entry, same bullet) | ~8544 | "HR blockchain services overview" | **Remove the item** |
| 3 | `data/content-pages/blockchain-development-hr.json` | generated | same bullet | Rebuild |
| 4 | `config/title-overrides-2026.ts` | ~463 | key `"/services/blockchain-development-hr"` | **Remove the override** |
| 5 | `data/services.ts` (`employee-stock-option-tokenization-esop` `internalLinks`) | ~5179 | `/blockchain-development-hr/` (old format, not rendered) | Optional tidy: `/industries/blockchain-development-hr` |
| 6 | `/services` listing and paginated pages | generated | — | Disappears when the entry is retired |
| 7 | Related-card blocks | `lib/related-links.ts` over `data/services.ts` | card | Disappears when the entry is retired |

Not referenced in `config/description-overrides.ts` (only the `/industries/` key), nav, footer, `components/landing/Audience.tsx`, `content/gsc-keywords` or other registered source markdown.

Planning docs only (note, no action required): `content/blockchain-development-hr-seo/05` ~9, ~30, `08` ~273, `09` ~50, ~58; `content/blockchain-development-education-seo/01` ~102, `05` ~11, ~49, `09` ~87, `10` ~92, `README` ~86; `md/BLOCKCHAIN_SEO_FIX_REPORT.md` ~743.

## 4. Keyword ownership

| Keyword | Owner |
|---|---|
| blockchain development for HR; blockchain for HR; HR blockchain solutions; blockchain credential verification (employer side); USDC / stablecoin contractor payroll; blockchain background check | `/industries/blockchain-development-hr` |
| blockchain diplomas / transcripts (issuer side) | `/industries/blockchain-development-education` |
| `/services/blockchain-development-hr` | **None — redirect** |

## 5. Content gaps

**None.** The only legacy topic missing from the industry page is "Benefits Automation" (insurance eligibility on-chain, benefits claim automation, provider credentialing). It is not worth adding: it has no mechanism or source on the legacy page, benefits eligibility is health-plan data that should not sit on a shared ledger, and a responsible treatment would need its own sourced research (ERISA, HIPAA). Leaving it off is correct. "OSHA training certifications" is covered generically by "training completions" in the onboarding H3.

## 6. Issues on the industry page (not actioned)

`11-page-content.md`: "Mutual NDA before the first call [CONFIRM]" (~21; bullet still renders); CTA "with a mutual NDA signed before the call" (~310); "You receive a fixed-scope proposal" (~314). Suggested: drop the NDA bullet and clause; "You receive a written scope and estimate, or a written recommendation not to build". Method intro carries a `[CONFIRM: method name, outputs and week ranges]` marker (~190, stripped on build).
