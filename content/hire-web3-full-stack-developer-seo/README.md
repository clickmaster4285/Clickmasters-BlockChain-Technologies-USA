# /services/hire-web3-full-stack-developer: Consolidation Package

**Page:** https://clickmastersblockchaintechnologies.com/services/hire-web3-full-stack-developer (legacy `slug: "hire-web3-full-stack-developer"`, `data/services.ts` lines 1968–2027, which renders, and an identical dead copy at 3059–3118)
**Prepared:** 8 December 2026
**Status:** decision documented. **Lightweight package** (no content page, no draft). Nothing registered, no redirect added; no file outside this folder edited. The owner applies the redirect.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | What the legacy page renders (from source), every claim with its problem, topic coverage elsewhere |
| `05-cannibalization-audit.md` | Decision and evidence, related pages, inbound links (repo grep), keyword ownership, optional gaps |

## Decision

**Not distinct. 301 to `/hire/hire-web3-developer`.**

- Same hiring intent as the existing guide "Hire Web3 Developer — Full-Stack dApp Development Skills and Market Rates", which the `/hire` hub already links as "Web3 full-stack developers". The hire hub's keyword research had already flagged this overlap.
- It is a hiring guide filed under `/services/`. Same case as `/services/hire-gamefi-developer`, already 301'd to `/hire/hire-gamefi-developer`.
- A new `/hire/hire-web3-full-stack-developer` was considered and rejected: it would split one intent across two hire guides.
- Legacy-only content is an unsourced "$140,000–$200,000" salary range and an unsourced "rarest and most in-demand" superlative. Everything accurate is already on the target or `/services/dapp-development`.
- **Gaps: none required.** Two optional additions for the target are listed in file 05 §5.

## Redirect spec

| From | To | Type |
|---|---|---|
| `/services/hire-web3-full-stack-developer` | `/hire/hire-web3-developer` | 301 |

```json
"/services/hire-web3-full-stack-developer": "/hire/hire-web3-developer"
```

Add to `config/content-redirects.json` → `redirects` (one hop via `middleware.ts`; the target is not itself redirected; the sitemap drops the source via `lib/sitemap.ts`). Delete **both** `data/services.ts` entries (1968–2027 and 3059–3118) so the `/services` listing and related cards stop linking to it.

## Internal links to repoint

| # | Source | Line | Current | Action |
|---|---|---|---|---|
| 1 | `content/dapp-development-seo/06-new-dapp-development-content.md` | 416 | "You can also [hire a Web3 full-stack developer](/services/hire-web3-full-stack-developer)." | Replace with "You can also [hire Web3 full-stack developers](/hire/hire-web3-developer)."; rebuild |
| 2 | `data/content-pages/dapp-development.json` | generated | same link | `node scripts/content-pages/build.mjs` |
| 3 | `data/services.ts` duplicate entry | 3059–3118 | dead copy | Delete |
| 4 | `/services` listing, related cards | generated | — | Disappear when the entries are removed |

The target page does not link to this URL, so there is no self-link to remove. No title or description override exists for this URL. Planning-doc mentions are listed in file 05 §3 (note only).

## Owner notes

- **The redirect target has its own claims problems (not in scope, not edited).** `/hire/hire-web3-developer` (`data/hire.js` ~2080–2165) carries unsourced hourly rates ("$130–$350/hr", "$100–$220/hr" etc.), an unsourced team cost ("$42,000–$77,000" a month), "2–4 months" to learn Web3 tooling, and "WalletConnect 2.0" naming. WalletConnect Inc. rebranded as Reown in September 2024 and Web3Modal became Reown AppKit ([Reown blog](https://reown.com/blog/walletconnect-is-now-reown); [Reown docs: deprecations](https://docs.reown.com/advanced/walletconnect-deprecations)). Worth a full `/hire/*` package next; the redirect is still correct because the intent match does not depend on that copy.
- Two other `/services/hire-*` entries remain in `data/services.ts`: `hire-dao-governance-consultant` (~2484) and `hire-solidity-developer` (~9628, which shares its slug with `/hire/hire-solidity-developer`). Likely the same pattern; worth the same check.
- Render check: not run. Per instructions the dev server on :3011 was not started, stopped or used; nothing here changes rendered output.
