# 10 — Quality Review

**Reviewed:** 8 December 2026, local dev server (http://192.168.88.38:3000).

## 1. Verification

| Check | Result |
|---|---|
| Build (`node scripts/content-pages/build.mjs`) | `hardware-wallet-integration: 13 sections, 10 FAQs`; only the new JSON and `paths.json` changed |
| `npx tsc --noEmit -p .` | Pass (exit 0, no output) |
| Page | 200 on first request; title "Hardware Wallet Integration: Ledger, Trezor \| Clickmasters", description and H1 match file 09; legacy code block and template blocks gone |
| Schema | FAQPage (10 Questions), Service, BreadcrumbList |
| Images | 5 generated (hero, 3 in-body, OG) and reviewed visually (step numbers in the signing diagram fixed after first render); all 17 served variants (webp, -1920.webp, AVIF 1280/1920, OG) return 200 |
| Internal links (13 unique body paths; 54 unique hrefs incl. site chrome) | All 200 |
| External links (40 unique) | 37 × 200; 3 npmjs.com pages return 403 to scripted clients only; their facts confirmed via the npm registry API |
| Forbidden claims on the rendered page (NDA, fixed price, independent-style, 24/7, uptime, STRATA, awards, ratings) and style-guide forbidden words | 0. "next-gen" appears only inside a Trezor URL slug; "24/7"/"uptime" only in the source metadata comment listing them as not used |
| 08 vs 11 | Body identical (diff clean) |
| CRLF | `data/content-pages/index.ts` 234→236, `config/title-overrides-2026.ts` 541→543, `config/description-overrides.ts` 477→479 CRLF; 0 bare LF in each. `pages.mjs` is LF and stays LF |
| `data/services.ts` | Not edited |

## 2. SEO score

| Criterion | Max | Before (legacy) | After | Typical competitor page | Notes |
|---|---|---|---|---|---|
| Intent match | 15 | 8 | 14 | 9 | Keyword was in the title, but the body was one code block |
| Depth | 15 | 4 | 14 | 6 | Four connection paths, SDK table, clear signing, derivation, custody fit, platform matrix, errors, testing |
| Evidence | 15 | 0 | 14 | 5 | 40 primary sources (Ledger, Trezor, EIPs, BIPs, npm, FBI, NIST, MDN); legacy had none |
| Freshness | 10 | 1 | 10 | 4 | 12 dated changes through 22 Sep 2026; legacy code is deprecated and breaks EIP-712 signing |
| Originality | 15 | 4 | 12 | 5 | Connection-path decision, "what-you-see" testing, custody fit vs HSM/MPC |
| Structure | 10 | 3 | 9 | 7 | Tables, steps, 3 diagrams, 10 FAQs |
| Internal linking | 10 | 4 | 8 | 4 | 13 body links; 8+ inbound; no nav/pillar (by design) |
| E-E-A-T | 10 | 2 | 5 | 5 | Clear scope and dated sources; no named team or client outcomes |
| **Total** | **100** | **26** | **86** | **~45** | Competitor median of 10 pages in file 02; agency pages 25–35 |

**Before → after: 26 → 86.**

## 3. Open issues and owner confirmations

1. **Confirm device scope:** the page says "we integrate devices such as Ledger, Trezor, Keystone and GridPlus Lattice1". The site already states Ledger and Trezor support; confirm Keystone (QR) and Lattice1 are in scope, or drop them from the answer and FAQ 2.
2. **Confirm service scope:** the page offers migration of existing integrations (LedgerJS → DMK, Trezor Connect 10) and ERC-7730 descriptor work. Remove if the company disagrees.
3. **Consolidate `/services/hardware-wallet-dapp-integration`** (file 05 §1): same head term, Ledger Connect Kit code, unsourced statistics. Recommend a 301 to this page and repointing the `/services/dapp-development` link.
4. **Re-check dates:** Ledger's LedgerJS end-of-support details, Trezor Connect 10.x point releases, ERC-7730 status (Draft), Trezor Suite WalletConnect status, NIST CMVP historical-list date (21 vs 22 Sept 2026).
5. Other pages (file 05 §4): "FIPS 140-2 Level 3" on cold storage; "fixed-price scope" on the wallet hub and wallet cost page; legacy titles on related cards.
6. Carried over: the homepage `Comparison.tsx` NDA and fixed-price rows; `Awards.tsx`.
