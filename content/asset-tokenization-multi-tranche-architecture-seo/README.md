# Multi-Tranche Tokenization (service depth page under Asset Tokenization): SEO Content Package

**Page:** https://clickmastersblockchaintechnologies.com/services/asset-tokenization-multi-tranche-architecture (URL unchanged)
**Prepared:** 8 December 2026
**Status:** cannibalization decision (keep as the tranche / waterfall architecture page, no redirect) followed by the full package. Registered (`scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, title and description overrides) and built (17 sections, 10 FAQs), replacing the legacy `data/services.ts` entry at the same URL (that file is untouched). `seo-validate --static` (764/0/0) and `tsc` pass. **Not render-checked**: no dev server was running and none was started. Not committed or deployed.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | Legacy state and its errors (unsourced IRR ranges and "2-3x" legal cost, non-compiling contract that never pays holders, no arrears, principal paid twice, no loss allocation, "Real Estate Fund" H1) |
| `02-competitor-research.md` | 3 queries; protocol docs, explainers, agency pages scored (typical ≈ 40, best ≈ 55); gaps |
| `03-keyword-research.md` | Primary "multi-tranche tokenization"; head terms kept apart from the pillar and real estate pages; must-not-target list |
| `04-audience-and-search-intent.md` | Segments (issuer, structurer/counsel, administrator, trustee, engineer, operator with inherited code) |
| `05-cannibalization-audit.md` | **Decision: distinct, keep**; related pages; inbound links; keyword ownership |
| `06-fact-check-and-evidence.md` | EIP statuses, ERC-1400 issue, Centrifuge code and READMEs, eCFR (506, 502, 144, 903, 229.1100), compiled sketch; legacy claims removed |
| `07-content-strategy.md` | Positioning, pillar split table, outline |
| **`08-recommended-page-draft.md`** | **Metadata, owner-confirm items, plus a body identical to file 11** |
| `09-on-page-seo-and-internal-links.md` | Metadata, heading tree, 14 internal destinations, inbound links, schema |
| `10-images.md` | Images and alt text (generated) |
| `10-quality-review.md` | Verification, **SEO score 22 → 88** (typical competitor ~40), owner confirmations, problems on other pages |
| `11-page-content.md` | Build source |
| `registration.json` | `PAGES` entry |

Images: `scripts/content-images/pages/asset-tokenization-multi-tranche-architecture.mjs` → `public/images/asset-tokenization-multi-tranche-architecture/` (`node scripts/content-images/generate.mjs asset-tokenization-multi-tranche-architecture`).

## Metadata

- **SEO title (56, 505px):** Multi-Tranche Tokenization and Waterfalls | Clickmasters (was "Multi-Tranche Tokenization Contracts | Clickmasters"; "waterfalls" added)
- **Meta description (152):** Multi-tranche tokenization built as contracts: senior and junior tranche tokens, waterfalls, arrears, bottom-up losses, OC/IC triggers and pull payouts.
- **H1 (65):** Multi-Tranche Tokenization: Waterfall Smart Contract Architecture

## Key decisions

1. **Distinct, not a redirect** (file 05). The pillar `/services/asset-tokenization-platform` keeps platform terms and links here for "tranche contract design"; this page links back from the key-points box and Related. "Asset tokenization platform" and "real estate tokenization" stay out of the title, H1 and H2s.
2. **Off-chain calculation, on-chain check-and-pay**, consistent with the pillar, made concrete as a two-key pattern (calculation agent proposes a hash of the figures; trustee approves and funds the same figures; contract enforces invariants; holders pull with Merkle proofs).
3. **Token per tranche by default** (ERC-3643, Final), ERC-1400-style partitions as an option (never finalized; issue #1411 closed June 2022), ERC-7540 (Final) vaults per tranche for ongoing dealing.
4. **Per-tranche transfer rules from eCFR text:** 506(b) 35 non-accredited / 90 days, 506(c) verification, 502(d) resale limits, 144(d) six months / one year, Reg S Category 3 (debt 40 days, equity one year / six months).
5. **One dated example read from code:** Centrifuge (Tinlake assessor pricing and senior-ratio bounds; one ERC-7540 vault + tranche token per tranche in Liquidity Pools; share classes in the current protocol). No relationship claimed.
6. **Corrected contract sketch** compiled with solc 0.8.28 and OpenZeppelin 5.4.0; labelled illustrative and not audited.
7. **No invented proof:** no return figures, no prices (cost page linked), "written scope and estimate", not legal or investment advice.

## Owner to confirm

Tranche/waterfall work and "takeover or rescue" as offered services; no price on the page; "no relationship with Centrifuge"; legal review of the transfer-rule table and trigger wording; re-check docs.centrifuge.io (403 to automated clients) before publishing (file 10 §5).

## Corrections found during research

- **Dead duplicate entry** (`data/services.ts` 2978–3022 in file 01): already removed by another session; one entry remains at 2268–2312 (now shadowed by the content page).
- **Pillar ERC-7540 wording** ("the price is set when the request is fulfilled"): the standard leaves the rate to the implementation (file 10 §6).

## Owner notes (carried over)

- Legacy text (IRR ranges, "2-3x", the contract) still sits in the shadowed `data/services.ts` entry and in `data/md-services.js` ~580–600; listing cards may still show the old excerpt.
- `/services/private-credit-tokenization` carries an unsourced "$1.7T AUM" claim; not linked from this page until it is checked.
