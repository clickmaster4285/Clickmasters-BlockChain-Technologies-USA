# 05 — Cannibalization Audit

**Checked:** 8 December 2026 against the sitemap (552 paths), `data/services.ts`, `content/`, `components/landing/nav-config.ts` and the local render of each page below (all HTTP 200).

## 1. Related pages

| Page | Live title | Overlap | Resolution |
|---|---|---|---|
| `/services/crypto-exchange-kyc-aml` (legacy, two duplicate entries in `data/services.ts`, ids at lines ~3928 and ~5336) | Crypto Exchange KYC/AML Pipeline | **High.** "KYC/AML" in both; its body also has "SAR Filing Triggers" | Split agreed in the crypto-exchange-development package (02 §7, 09): KYC page owns onboarding and identity verification; this page owns monitoring, screening, Travel Rule and SAR case management. This page links to it in the answer box, the Related list and does not target "KYC" |
| `/services/crypto-exchange-regulatory-strategy` (legacy) | Crypto Exchange Regulatory Strategy | Medium: MSB registration, AML program timing, state licensing | This page states the system implications only and links there for licensing planning |
| `/services/crypto-exchange-development` (content page) | Crypto Exchange Development Company | Medium: "KYC/AML and Compliance Integrations" H2 | Parent page; already links here. This page uses the same responsibility split |
| `/cost/crypto-exchange-development-cost` | Crypto Exchange Development Cost | Medium: AML monitoring and SAR workflow cost lines | No prices repeated here; linked for budgets |
| `/howto/how-to-start-crypto-exchange`, `/faqs/crypto-exchange-development-faq`, `/hire/hire-crypto-exchange-developer` | — | Low–medium: mention AML in passing | Linked (how-to) or left alone |
| `/industries/blockchain-development-fintech`, `/industries/blockchain-development-finance` | — | Low: Travel Rule mentions for fintech | Fintech already links here with the primary-keyword anchor |
| `/news/us-stablecoin-legislation` | GENIUS Act: US Stablecoin Law Explained | Low: one FAQ here | Linked; this page doesn't explain the Act |
| `/listicles/us-blockchain-regulations-complete`, `/glossary/regulatory-glossary` | — | Low | Glossary linked |

## 2. Keyword ownership

| Keyword | Owner | This page |
|---|---|---|
| crypto exchange AML compliance; crypto exchange transaction monitoring; Travel Rule compliance for crypto exchanges; crypto sanctions screening; SAR case management | **This page** | Own |
| crypto exchange KYC / KYC/AML integration | `/services/crypto-exchange-kyc-aml` | Link only |
| crypto exchange license / regulatory strategy | `/services/crypto-exchange-regulatory-strategy` | Link only |
| crypto exchange development | `/services/crypto-exchange-development` | Link only |
| crypto exchange development cost | `/cost/crypto-exchange-development-cost` | Link only |

## 3. Nav and pillar

- No nav item should point here: "Crypto Exchange Development" (What We Do › Build) is the parent, and a compliance depth page would crowd that group. No change to `nav-config.ts`.
- No pillar lists this page, so PillarLinks renders nothing. Up-link is in the body and Related list.

## 4. Issues found on other pages (not actioned)

1. `/services/crypto-exchange-kyc-aml` is defined twice in `data/services.ts`, and still carries a "SAR Filing Triggers" section; trim it to onboarding when that page gets its package.
2. `/cost/crypto-exchange-development-cost` FAQ "Do I need a FinCEN license…" says "Yes" and calls registration a license. FinCEN registers MSBs; it does not license them. Reword.
3. The exchange page's inbound anchor is "AML compliance architecture"; changing it to "crypto exchange AML compliance" would strengthen the primary keyword (edit `content/crypto-exchange-development-seo/07-…` and rebuild).
