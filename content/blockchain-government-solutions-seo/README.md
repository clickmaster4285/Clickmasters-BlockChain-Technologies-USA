# /services/blockchain-government-solutions: Consolidation Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-government-solutions (legacy `slug: "blockchain-government-solutions"`, `data/services.ts` lines 2019–2080, which renders, and an identical dead copy at 3050–3111)
**Prepared:** 8 December 2026
**Status:** decision documented. **Lightweight package** (no content page, no draft). Nothing registered, no redirect added; no file outside this folder edited. The owner applies the redirect.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | What the legacy page renders (from source), every claim with its problem, topic coverage on the industry page |
| `05-cannibalization-audit.md` | Decision and evidence, related pages, inbound links (repo grep), keyword ownership, optional gaps |

## Decision

**Not distinct. 301 to `/industries/blockchain-development-government`.**

- The legacy page is "Blockchain for Government Procurement". The industry page already owns procurement: H3 "Procurement audit trails" (~88), a seven-step "How a Procurement Audit Trail Works" (~112), procurement law (~172) and the FAQ "Can blockchain stop procurement fraud?" (~282). No GSC data or distinct query cluster for this URL.
- The industry page links here saying it "covers this in more detail". It does not: about 330 words, no sources, no flow.
- Legacy-only content is wrong or risky: CPARS data on a shared ledger (restricted past-performance information), FAR 32.904 mis-cited as "assignment of claims" (it is payment due dates), "Hyperledger Fabric on Azure Government is FedRAMP authorized" (Fabric holds no authorization; Azure Blockchain Service retired 10 September 2021), an unverified AWS GovCloud claim, "prevents retroactive scoring adjustments" (corrective action is lawful), unsourced "$700B+" and "30–90 day" figures, and an unsourced deployments FAQ (USDA, Colorado DMV, Wyoming land titles).
- Same outcome as `/services/blockchain-development-government`, 301'd to the same target today.
- **Gaps: none required.** Two optional, sourced additions for the industry page in file 05 §5.

## Redirect spec

| From | To | Type |
|---|---|---|
| `/services/blockchain-government-solutions` | `/industries/blockchain-development-government` | 301 |

```json
"/services/blockchain-government-solutions": "/industries/blockchain-development-government"
```

Add to `config/content-redirects.json` → `redirects` (one hop via `middleware.ts`; the target is not itself redirected; the sitemap drops the source via `lib/sitemap.ts`). Delete **both** `data/services.ts` entries (2019–2080 and 3050–3111) so the `/services` listing and related cards stop linking to it.

**Do not touch `/comparison/blockchain-government-solutions`.** It shares the slug but is a different page (`data/comparisons.js` 468) with its own overrides. Any find-and-replace must match the full `/services/blockchain-government-solutions` path.

## Are the two `services.ts` entries identical?

Yes. `sed -n 2019,2080p` and `sed -n 3050,3111p` of `data/services.ts`, compared with `diff`: no output (byte-identical, 62 lines each). The first renders; the second is dead.

## Internal links to repoint

| # | Source | Line | Current (verbatim) | Replacement |
|---|---|---|---|---|
| 1 | `content/blockchain-development-government-seo/11-page-content.md` (target page) | 90 | `Our [government procurement blockchain service](/services/blockchain-government-solutions) covers this in more detail, and our [illustrative procurement case study]` | `The step-by-step flow below shows how this works, and our [illustrative procurement case study]` |
| 2 | same file (target page) | 253 | `- [Government procurement blockchain](/services/blockchain-government-solutions) for procurement audit trails.` | **Remove the item** (whole line) |
| 3 | `content/enterprise-blockchain-solutions-seo/05-new-enterprise-blockchain-content.md` | 287 | `See [blockchain for government procurement](/services/blockchain-government-solutions).` | `See [blockchain for government](/industries/blockchain-development-government).` |
| 4 | `data/content-pages/blockchain-development-government.json`, `enterprise-blockchain-solutions.json` | generated | same | `node scripts/content-pages/build.mjs` |
| 5 | `data/industries.js` (unrendered fallback for this slug) | 7762 | same string as row 1 | Same replacement as row 1 |
| 6 | `data/industries.js` (unrendered fallback) | 8049 | `          "[Government procurement blockchain](/services/blockchain-government-solutions) for procurement audit trails.",` | Remove the item (whole line) |
| 7 | `data/services.ts` duplicate entry | 3050–3111 | dead copy | Delete |
| 8 | `/services` listing, related cards | generated | — | Disappear when the entries are removed |

Row 1 keeps the illustrative case-study link and points the reader to the flow on the same page (~112). The rest of that sentence is unchanged: `illustrative procurement case study](/case-studies/case-study-blockchain-government-procurement) shows an example scenario, not a verified result.`

**Title / description overrides:** none for `/services/blockchain-government-solutions`. The only matches, `config/title-overrides-2026.ts:100` (`"Blockchain for Government Use Cases | Clickmasters"`) and `config/description-overrides.ts:461`, are keyed to `/comparison/blockchain-government-solutions` and stay.

**Old-style unrendered `internalLinks` in `data/services.ts`** (`"/blockchain-government-solutions/",`): line 2904 (`blockchain-political-campaign-finance`), 5201 (`blockchain-development-company-tallahassee`), 5851 (`blockchain-development-company-columbia-sc`). Optional tidy: `"/industries/blockchain-development-government",`. The entry itself also lists old-format `/enterprise-blockchain-solutions/`, `/blockchain-development-services/`, `/blockchain-regulatory-compliance-us/`; they go with the entry.

Non-rendered `md/` and planning-doc mentions: file 05 §3 (note only).

## If revisited

Only if GSC later shows a procurement-only query cluster the industry page does not win (for example e-procurement vendors searching "procurement audit trail software"). A full package should then target a **new** URL (not this slug), aimed at e-procurement and GovTech vendors rather than agencies, and cover: integrating bid-receipt fingerprints into existing e-procurement systems; protest and corrective-action records (recorded, not blocked); FAR 3.104 / Procurement Integrity Act handling; Prompt Payment (FAR 32.904) as context, not automation; and state procurement codes. Positioning limited to approved claims: since 2022, 1,000+ projects, US primary market, client owns code, keys and accounts, independent audit before launch, one project lead, four ways to work. No "compliant" systems, no FedRAMP claims, no unsourced savings figures.

## Owner notes

- The industry page (`content/blockchain-development-government-seo/11-page-content.md`) shows as modified in git; line numbers above are from the working copy on 8 December 2026. Recheck lines before replacing; the strings are exact.
- Render check: not run; nothing here changes rendered output.
