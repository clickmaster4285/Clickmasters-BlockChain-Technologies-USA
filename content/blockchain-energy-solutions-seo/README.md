# /services/blockchain-energy-solutions: Consolidation Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-energy-solutions (legacy `slug: "blockchain-energy-solutions"`, `data/services.ts` lines 2175–2220, which renders, and an identical dead copy at 3206–3251)
**Prepared:** 8 December 2026
**Status:** decision documented. **Lightweight package** (no content page, no draft). Nothing registered, no redirect added; no file outside this folder edited. The owner applies the redirect.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | What the legacy page renders (from source), every claim and both code samples with their problems, topic coverage on the industry page |
| `05-cannibalization-audit.md` | Decision and evidence, related pages, inbound links (repo grep), keyword ownership, gaps |

## Decision

**Not distinct. 301 to `/industries/blockchain-development-energy`.**

- Title "Blockchain Development for Energy Companies — Grid Management and REC Tokenization" is the industry page's primary keyword; the 3 December energy audit rated the overlap High. No GSC data for this URL.
- Body is one sentence plus two Solidity samples that do not compile (`onlyCertificationBody`, `onlyRegisteredProducer` undefined). The REC token is a fungible ERC-20 with no registry lock, so it recreates double counting; the P2P contract settles neighbour-to-neighbour electricity sales in USDC, which most states reserve to utilities or licensed suppliers. The FAQ frames P2P as a FERC question when retail sales are a state matter. "Grid management" is never discussed.
- Every accurate idea is on the industry page with sources (RECs ~83, certificate flow ~115, P2P ~91, FERC/state ~176–182, DER aggregation ~99).
- This reverses the 3 December "do not 301, retitle" suggestion (file 05 §1 explains why). Same outcome as `/services/blockchain-development-energy`, 301'd to the same target today.
- **Gaps: none.**

## Redirect spec

| From | To | Type |
|---|---|---|
| `/services/blockchain-energy-solutions` | `/industries/blockchain-development-energy` | 301 |

```json
"/services/blockchain-energy-solutions": "/industries/blockchain-development-energy"
```

Add to `config/content-redirects.json` → `redirects` (one hop via `middleware.ts`; the target is not itself redirected; the sitemap drops the source via `lib/sitemap.ts`). Delete **both** `data/services.ts` entries (2175–2220 and 3206–3251) so the `/services` listing and related cards stop linking to it.

## Are the two `services.ts` entries identical?

Yes. `sed -n 2175,2220p` and `sed -n 3206,3251p` of `data/services.ts`, compared with `diff`: no output (byte-identical, 46 lines each). The first renders; the second is dead.

## Internal links to repoint

| # | Source | Line | Current (verbatim) | Replacement |
|---|---|---|---|---|
| 1 | `content/blockchain-development-energy-seo/11-page-content.md` (target page) | 270 | `- [Blockchain development for energy companies](/services/blockchain-energy-solutions): REC and microgrid contract patterns for utilities and developers.` | **Remove the item** (whole line) |
| 2 | `data/content-pages/blockchain-development-energy.json` | generated | same | `node scripts/content-pages/build.mjs` |
| 3 | `data/industries.js` (unrendered fallback for this slug) | 4030 | `          "[Blockchain development for energy companies](/services/blockchain-energy-solutions): REC and microgrid contract patterns for utilities and developers.",` | Remove the item (whole line) |
| 4 | `data/services.ts` duplicate entry | 3206–3251 | dead copy | Delete |
| 5 | `/services` listing, related cards | generated | — | Disappear when the entries are removed |

No other rendered page links here.

**Title / description overrides:** none for `/services/blockchain-energy-solutions` in `config/title-overrides-2026.ts` or `config/description-overrides.ts`.

**Old-style unrendered `internalLinks` in `data/services.ts`** (`"/blockchain-energy-solutions/",`): line 4465 (`blockchain-development-company-fort-collins`), 4741 (`-shreveport`), 4925 (`-corpus-christi`), 5017 (`-knoxville`). Optional tidy: `"/industries/blockchain-development-energy",`. The entry's own old-format links (`/enterprise-blockchain-solutions/`, `/carbon-credit-tokenization/`, `/iot-blockchain-integration/`) go with the entry.

Non-rendered `md/` and planning-doc mentions: file 05 §3 (note only).

## If revisited

Only if the owner wants a code-level page. A full package should target a **new** URL (for example under `/process/`), aimed at developers building REC or certificate marketplaces, with a reviewed, tested example: ERC-1155 tokens keyed to registry serial ranges, mint only after the registry confirms a lock, burn-and-retire written back to the registry, role-based access, and a pause control; P2P shown as certificate or bill-credit trading, not electricity sales. Positioning limited to approved claims: since 2022, 1,000+ projects, US primary market, client owns code, keys and accounts, independent audit before launch, one project lead, four ways to work. No "compliant" systems, no unsourced market figures.

## Owner notes

- The industry page (`content/blockchain-development-energy-seo/11-page-content.md`) shows as modified in git; line numbers are from the working copy on 8 December 2026. The strings are exact.
- Render check: not run; nothing here changes rendered output.
