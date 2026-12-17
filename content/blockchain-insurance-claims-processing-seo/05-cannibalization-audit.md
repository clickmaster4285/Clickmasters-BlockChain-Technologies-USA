# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (no live crawl) over `app`, `components`, `lib`, `config`, `data` (generated `data/content-pages/*.json` noted separately), `middleware.ts`, `content/gsc-keywords` and all 96 `source:` markdown files registered in `scripts/content-pages/pages.mjs` (including values on the line after `source:`), for `/services/blockchain-insurance-claims-processing` followed by `"`, `'`, `)`, `#`, `?` or line end. Compared against `content/blockchain-development-insurance-seo/11-page-content.md` (current industry copy) and the legacy entry `enterprise-blockchain-insurance` (`data/services.ts` 7943).

## 1. Decision: not distinct. 301 to the insurance industry page

1. **Same query cluster.** "Blockchain insurance claims processing" sits inside the industry page's H1 ("Parametric, Claims and Fraud"), its claims-automation H3, its subrogation H3 and two FAQs. `content/blockchain-development-insurance-seo/07-content-strategy.md` line 10 lists "blockchain claims processing" as a secondary keyword of the industry page.
2. **No distinct queries to own.** No GSC keyword file mentions this URL, subrogation or insurance claims (`content/gsc-keywords`). The only possible niche, "subrogation smart contract", is small, and the industry page already covers subrogation with a sourced production example.
3. **Legacy-only content is not worth keeping.** About 35 words of prose (one overclaim) and a contract that does not compile and, if completed as written, would let one carrier pull a unilateral amount from another carrier's approved balance (file 01). The one accurate FAQ is already on the industry page.
4. **Same call as its twin.** `/services/blockchain-insurance-solutions` and `/services/blockchain-development-insurance` already 301 to the industry page (`config/content-redirects.json` lines 58 and 53) for the same reasons.

**Reversal of the 3 December note.** `content/blockchain-development-insurance-seo/05-cannibalization-audit.md` lines 27 and 39 kept this URL as the "code-level" owner of "blockchain insurance claims processing; subrogation smart contract", and the industry page links it from the subrogation H3. Making it a real code-level page would mean deleting the code, writing a new contract that models two-party agreement, netting and disputes, and adding prose under a title that matches the industry page's intent. The `/services/blockchain-insurance-solutions` package (8 December) reversed the same kind of note; this follows it. If the owner later wants a code-level subrogation page, it should be a new URL with a reviewed, tested example (for example under `/process/`), not this one.

**Rejected target:** `/services/enterprise-blockchain-insurance` (legacy, still unaudited; unsourced "45–60 days" and AXA fizzy wording per the 3 December audit; a later redirect would create a chain).

## 2. Related pages

| Page | Overlap | Resolution |
|---|---|---|
| `/industries/blockchain-development-insurance` (registered; nav "Insurance") | Total on intent; covers every accurate idea here | **Redirect target.** Links this URL from its subrogation paragraph (§3 row 1): remove the link |
| `/services/blockchain-insurance-solutions`, `/services/blockchain-development-insurance` | Same cluster | Already 301 → industry page |
| `/services/enterprise-blockchain-insurance` (legacy, `data/services.ts` 7943) | Medium: parametric and fraud architecture | Out of scope; last unaudited insurance twin. Linked next to this URL on the enterprise solutions page |
| `/services/enterprise-blockchain-solutions` (registered) | Insurance use-case paragraph links here (§3 row 3) | Repoint to the industry page |

## 3. Inbound links to `/services/blockchain-insurance-claims-processing`

| # | Source | Line | Form | Action |
|---|---|---|---|---|
| 1 | `content/blockchain-development-insurance-seo/11-page-content.md` (**target page itself**) | 83 | `[insurance claims processing service](/services/blockchain-insurance-claims-processing)` in the subrogation paragraph | Remove the link; keep the paragraph (exact strings in README) |
| 2 | `data/content-pages/blockchain-development-insurance.json` | generated | same | Rebuild |
| 3 | `content/enterprise-blockchain-solutions-seo/05-new-enterprise-blockchain-content.md` | 275 | `[insurance claims processing on blockchain](/services/blockchain-insurance-claims-processing)` | Repoint to `/industries/blockchain-development-insurance` (that page does not link the industry page yet, so no duplicate) |
| 4 | `data/content-pages/enterprise-blockchain-solutions.json` | generated | same | Rebuild |
| 5 | `data/industries.js` insurance entry (static entry for the industry page; the registered content page renders instead) | 2083 | same sentence as row 1 | Same edit as row 1, to keep the two in step |
| 6 | `data/services.ts` entry | 2652–2689 | the page itself | Delete |
| 7 | `/services` listing, related cards (`lib/related-links.ts`) | generated | card | Disappear with the entry |

Not referenced in: `config/title-overrides-2026.ts`, `config/description-overrides.ts`, `config/content-redirects.json`, `components`, `app`, `lib`, `middleware.ts`, `content/gsc-keywords`, other registered sources. Old-format `"/blockchain-insurance-claims-processing/"`: only the entry's own `url:` (2656); no other `internalLinks` use it. `data/md-services.js` 5316 and 6637 hold copies of the legacy H1 (file not imported by `app` or `lib`; note only).

## 4. Keyword ownership

| Keyword | Owner |
|---|---|
| blockchain insurance claims processing; smart contract insurance claims; insurance claims automation blockchain; subrogation blockchain; insurance fraud blockchain | `/industries/blockchain-development-insurance` |
| `/services/blockchain-insurance-claims-processing` | **None — redirect** |

## 5. Content gaps

**None required.** Optional, for the industry page's subrogation H3 (~83), once the link is removed: one sentence that a shared ledger records demands, agreed amounts and settlements but does not replace the inter-company arbitration carriers already use for disputed subrogation (Arbitration Forums, Inc., https://arbitrationforums.org/ — **verify** the current program names before citing; not fetched for this package). This replaces the legacy code's unused `ARBITRATION` state with an accurate statement. The legacy contract itself is rejected (file 01).
