# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (no live crawl) of `app`, `components`, `lib`, `data` (excluding generated `data/content-pages/*.json`), `config`, `content/gsc-keywords` and every `source:` markdown file registered in `scripts/content-pages/pages.mjs`, for `/services/blockchain-development-education` followed by `"`, `'`, `)`, `#`, `?` or line end; plus a grep for the old URL format `/blockchain-development-education/`.

## 1. Decision: not distinct. 301 to the education industry page

1. **Same slug, same topic, same queries.** Both URLs target "blockchain for education" / "education blockchain development" / "blockchain credential verification". The industry package (`content/blockchain-development-education-seo/05-cannibalization-audit.md`) assigns these to the industry page.
2. **Total content overlap.** The industry page covers diplomas, transcripts, CPE/CLE/CME and research records, plus both legacy FAQs, and corrects the legacy privacy and patent-priority statements (file 01).
3. **The legacy page adds only problems:** unsourced figures ("3 seconds vs 3–7 days", "seconds vs weeks"), "FERPA-compliant" as a property, "MIT Blockcerts-style" positioning, the false "priority establishment" claim and "hash cannot be reverse-engineered".
4. **Adjacent intents are owned elsewhere:** employer-side checks by `/industries/blockchain-development-hr`; government licences and IDs by `/industries/blockchain-development-government`; self-sovereign identity by `/comparison/blockchain-customer-identity-management`. `/services/blockchain-development-education-institutions` (a different slug) is not part of this decision.
5. **Inbound equity is small and internal:** one self-link from the industry page's related list plus generated listing and related cards (§3). Nav "Education" (`components/landing/nav-config.ts:364`) already points to the industry page.

**Decision:** 301 `/services/blockchain-development-education` → `/industries/blockchain-development-education`.

## 2. Keyword overlap

| Keyword | Owner after redirect |
|---|---|
| blockchain for education; blockchain development for education; education blockchain development company / services; blockchain diplomas / digital diplomas; blockchain transcript verification; continuing education credits blockchain; academic credential verification blockchain | `/industries/blockchain-development-education` |
| blockchain background checks, employment verification | `/industries/blockchain-development-hr` |
| government licences / digital ID | `/industries/blockchain-development-government` |
| `/services/blockchain-development-education` | **None — redirect** |

## 3. Inbound links to `/services/blockchain-development-education`

| # | File:line | What | Replacement |
|---|---|---|---|
| 1 | `content/blockchain-development-education-seo/11-page-content.md:249` | Related-services bullet "[Education blockchain services overview](/services/blockchain-development-education) for a short summary of the same services." on the industry page itself | Self-link after the redirect: **remove the item**, then rebuild |
| 2 | `data/industries.js:6599` | Same bullet in the legacy industries entry | **Remove the item** |
| 3 | `data/content-pages/blockchain-development-education.json` | Generated from row 1 | Regenerates on rebuild |
| 4 | `/services`, `/services/page/N` listing | Generated from `data/services.ts` | Disappears when the entry is retired |
| 5 | Related-card blocks (`lib/related-links.ts`, keyword match on "education") | Generated from `data/services.ts` | Disappears when the entry is retired |

No old-format `/blockchain-development-education/` links in `data/services.ts` or `data/industries.js` (the `/blockchain-development-education-institutions/` hits at `data/services.ts` ~6413, ~6597, ~7247 are a different slug). No hits in nav, footer, `components/landing/Audience.tsx`, `config/*`, `content/gsc-keywords` or other registered content sources.

**Planning docs only (not rendered, note only):** `content/blockchain-development-education-seo/01-page-audit.md:102`, `05-cannibalization-audit.md:9`, `:33`, `08-recommended-page-draft.md:273`, `09-on-page-seo-and-internal-links.md:76`, `:90`, `10-quality-review.md:91`, `README.md:15`, `:61`, `:86`.

## 4. Content gaps

**None.** Transfer-student portability is covered by the CLR H3 and the "Records that do not travel" problem row; grant and IRB records by the research H3 and architecture table. Every figure and "compliant" claim must not be merged.

## 5. Issues on the industry page (not actioned)

`content/blockchain-development-education-seo/11-page-content.md`: trust bullet "Mutual NDA before the first call [CONFIRM]" (~21); CTA "with a mutual NDA signed before the call" (~306); CTA step "You receive a fixed-scope proposal, or a written recommendation not to build" (~310). Suggested: drop the bullet and clause; "You receive a written scope and estimate, or a written recommendation not to build." The meta description's "FERPA-aware design" is fine (not a compliance claim).
