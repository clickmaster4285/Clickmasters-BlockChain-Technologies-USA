# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (no live crawl) over `app`, `components`, `lib`, `config`, `data` (generated `data/content-pages/*.json` included in a separate pass), `middleware.ts`, `content/gsc-keywords` and all `source:` markdown files registered in `scripts/content-pages/pages.mjs`, for `/services/hire-solidity-developer` followed by `"`, `'`, `)`, `#`, `?` or line end. Compared against `/hire` (registered, key `hire-blockchain-developers`), `/hire/hire-solidity-developer` and `/hire/hire-smart-contract-developer` (`data/hire.js`), `/services/smart-contract-development` (registered), and the `/services/hire-gamefi-developer` and `/services/hire-web3-full-stack-developer` precedents.

## 1. Decision: not distinct. 301 to `/hire/hire-solidity-developer`

1. **Same head term, same slug, same intent.** "How to hire a Solidity developer" and "Hire Solidity Developer" are one query cluster. The `/hire/` guide's description override already promises "the skills to test, the security experience to look for, and how to evaluate candidates", which is this page's subject.
2. **Same page type, wrong folder.** A hiring guide with no service offer. The owner resolved the identical cases `/services/hire-gamefi-developer` → `/hire/hire-gamefi-developer` and `/services/hire-web3-full-stack-developer` → `/hire/hire-web3-developer` (`config/content-redirects.json`).
3. **Two pages publish different pay figures for the same role** (legacy Senior "$180K–$250K"; target Senior "$220K–$380K"), both unsourced. One URL removes the contradiction.
4. **The target has the equity.** Linked from the `/hire` hub, second in `lib/hire.ts` featured hire pages, has a description override. The legacy URL has no inbound links at all.
5. **No GSC data** for this URL.
6. **Not worth keeping as a separate "how to vet" page.** A `/hire/how-to-vet-a-solidity-developer` split would divide one intent across two hire guides. The vetting structure is better added to the target (§5).

## 2. Related pages

| Page | Overlap | Resolution |
|---|---|---|
| `/hire/hire-solidity-developer` (`data/hire.js` 1747–1826) | Total | **Redirect target.** Not a key in `config/content-redirects.json`. Does not link this URL (no self-link) |
| `/hire` (registered) | Hub; links the target as "Solidity developers" (07 line 64) | Unaffected |
| `/hire/hire-smart-contract-developer` | Adjacent role; owns the EVM/Solidity interview questions | Unaffected |
| `/services/smart-contract-development` (registered) | Building contracts as a service | Unaffected; does not link this URL |
| `/services/hire-gamefi-developer`, `/services/hire-web3-full-stack-developer` | Precedents | Already 301 to `/hire/` twins |

## 3. Inbound links to `/services/hire-solidity-developer`

| # | Source | Line | Current | Replacement |
|---|---|---|---|---|
| 1 | `data/services.ts` entry | 8983–9050 | the page | Delete |
| 2 | `/services` listing, related cards | generated from `data/services.ts` | card "How to Hire a Solidity Developer — …" | Disappear when the entry is removed |

**No content links.** Nothing in `app`, `components`, `lib`, `config` (no title or description override for this URL; `config/description-overrides.ts` 153 is for the `/hire/` target), `middleware.ts`, `content/gsc-keywords`, any registered source markdown or any generated `data/content-pages/*.json` links `/services/hire-solidity-developer`. `lib/hire.ts` 407 lists the slug `hire-solidity-developer` for the `/hire/` route only.

Old-format `url: "/hire-solidity-developer/"` at `data/services.ts` 8987 goes with the entry; `data/md-services.js` 15005 is an unimported copy (note only). Planning-doc mention: `content/hire-web3-full-stack-developer-seo/README.md` owner notes (stale line number ~9628).

## 4. Keyword ownership

| Keyword | Owner |
|---|---|
| hire solidity developer; how to hire a solidity developer; solidity developer vetting; solidity developer rates / salary | `/hire/hire-solidity-developer` |
| hire smart contract developer; smart contract developer interview questions | `/hire/hire-smart-contract-developer` |
| hire blockchain developers; engagement models | `/hire` |
| smart contract development services | `/services/smart-contract-development` |
| `/services/hire-solidity-developer` | **None — redirect** |

## 5. Content gaps (optional, for the target; not applied)

If the owner later rewrites `/hire/hire-solidity-developer`, three accurate legacy ideas are worth carrying over:

1. **Check shipped code first:** ask for mainnet contract addresses and review verified source and real transaction history on a block explorer.
2. **Three screening questions:** reentrancy and checks-effects-interactions; manipulation of a spot-price oracle with a flash loan (fix: time-weighted or external price feeds); upgradeable-proxy storage layout (update to mention ERC-7201 namespaced storage used by OpenZeppelin Contracts 5.x, verify in OpenZeppelin docs).
3. **A seeded-vulnerability code review exercise**, graded on whether Critical and High issues are found; and the FAQ point that audit-competition findings (Code4rena, Cyfrin CodeHawks) show security knowledge, while deployed mainnet contracts show delivery.

Rejected: the compensation and equity table, the remote/contract-rate rule, "flooded with candidates who completed tutorials", "Filters Out Pretenders", "borrows $1B".
