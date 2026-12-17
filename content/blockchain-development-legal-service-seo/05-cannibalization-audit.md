# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (no live crawl) of `app`, `components`, `lib`, `data` (excluding generated `data/content-pages/*.json`), `config`, `content/gsc-keywords` and every `source:` markdown file registered in `scripts/content-pages/pages.mjs`, for `/services/blockchain-development-legal` followed by `"`, `'`, `)`, `#`, `?` or line end; plus a grep for the old URL format `/blockchain-development-legal/`.

## 1. Decision: not distinct. 301 to the legal industry page

1. **Same slug, same topic, same queries.** Both URLs target "blockchain for legal" / "legal blockchain development" / "smart contract escrow for law firms". The industry package (`content/blockchain-development-legal-seo/05-cannibalization-audit.md`) assigns these to the industry page.
2. **Total content overlap.** Every legacy H3 (escrow, notarization/timestamps, evidence, IP) and both FAQs are covered on the industry page with sources, and the industry intro explicitly retracts the legacy "21-day closing → 48 hours" figure.
3. **The legacy page adds only problems:** the unsourced closing figure, "legally admissible under UETA and ESIGN" (wrong law for admissibility), "court-admissible audit trail", "copyright registration with on-chain timestamp", "patent priority evidence", and unsourced "several courts have admitted" claims.
4. **Adjacent intents are owned elsewhere:** contract engineering by `/services/smart-contract-development`; courts and public records by `/industries/blockchain-development-government`; deeds and closings by `/industries/blockchain-development-real-estate`; DAO governance by `/process/dao-governance-design`; tokenized securities by `/process/asset-tokenization-legal-structure`.
5. **Inbound equity is small and internal:** one inline self-link on the industry page intro plus generated listing and related cards (§3).

**Decision:** 301 `/services/blockchain-development-legal` → `/industries/blockchain-development-legal`.

## 2. Keyword overlap

| Keyword | Owner after redirect |
|---|---|
| blockchain for legal; blockchain development for legal services; legal blockchain development company / services; smart contract escrow law firm; blockchain document timestamping / notarization; blockchain evidence chain of custody; DAO LLC | `/industries/blockchain-development-legal` |
| smart contract development | `/services/smart-contract-development` |
| court records, public records blockchain | `/industries/blockchain-development-government` |
| `/services/blockchain-development-legal` | **None — redirect** |

## 3. Inbound links to `/services/blockchain-development-legal`

| # | File:line | What | Replacement |
|---|---|---|---|
| 1 | `content/blockchain-development-legal-seo/11-page-content.md:35` | Inline in the intro paragraph: "Contract engineering is covered on our [smart contract development](/services/smart-contract-development) page and our [legal blockchain development services](/services/blockchain-development-legal) page." Self-link after the redirect | **Remove the link** by rewriting that sentence to: `Contract engineering is covered on our [smart contract development](/services/smart-contract-development) page.` (rest of the paragraph unchanged); then rebuild |
| 2 | `data/industries.js:9628` | Same sentence inside the legacy industries entry's `text:` string | Same rewrite: `Contract engineering is covered on our [smart contract development](/services/smart-contract-development) page.` |
| 3 | `data/content-pages/blockchain-development-legal.json` | Generated from row 1 | Regenerates on rebuild |
| 4 | `/services`, `/services/page/N` listing | Generated from `data/services.ts` | Disappears when the entry is retired |
| 5 | Related-card blocks (`lib/related-links.ts`, keyword match on "legal") | Generated from `data/services.ts` | Disappears when the entry is retired |

No old-format `/blockchain-development-legal/` links in `data/services.ts` or `data/industries.js`. No hits in nav, footer, `components/landing/Audience.tsx`, `config/*`, `content/gsc-keywords` or other registered content sources.

**Planning docs only (not rendered, note only):** `content/blockchain-development-legal-seo/05-cannibalization-audit.md:9`, `:30`, `08-recommended-page-draft.md:56`, `09-on-page-seo-and-internal-links.md:42`, `:67`, `10-quality-review.md:93`, `README.md:57`.

## 4. Content gaps

**One optional addition.** The legacy FAQ named Nevada among states that recognise blockchain records; the industry page's "E-signatures, electronic records and smart contracts" H3 (`content/blockchain-development-legal-seo/11-page-content.md` ~168) lists Arizona, Tennessee and Illinois only. Nevada's 2017 law (SB 398) amended its Uniform Electronic Transactions Act chapter to cover blockchain records. Suggested change to the last sentence of that H3:

> Arizona ([A.R.S. §44-7061](https://www.azleg.gov/ars/44/07061.htm)), Nevada ([NRS Chapter 719](https://www.leg.state.nv.us/nrs/nrs-719.html)), Tennessee and Illinois have statutes saying blockchain signatures, records or smart contract terms cannot be denied effect for that reason alone.

**Verify before publishing** (not fetched): confirm the NRS 719 section that defines "blockchain" and gives blockchain records effect (enacted by 2017 SB 398) still reads that way. If it does not, skip this change; nothing else on the legacy page is worth merging.

Not worth merging: "cost reduction vs traditional notarization", "court-admissible", "legally admissible under UETA and ESIGN", the closing figure, "several courts have admitted" (all unsupported or wrong).

## 5. Issues on the industry page (not actioned)

`content/blockchain-development-legal-seo/11-page-content.md`: trust bullet "Mutual NDA before the first call [CONFIRM]" (~21); CTA "with a mutual NDA signed before the call" (~311); CTA step "You receive a fixed-scope proposal, or a written recommendation not to build" (~315). Suggested: drop the bullet and clause; "You receive a written scope and estimate, or a written recommendation not to build."
