# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (no live crawl) over `app`, `components`, `lib`, `config`, `data` (generated `data/content-pages/*.json` included in a separate pass), `middleware.ts`, `content/gsc-keywords` and all `source:` markdown files registered in `scripts/content-pages/pages.mjs`, for `/service/complete-blockchain-services-overview` followed by `"`, `'`, `)`, `#`, `?` or line end. Compared against `/service` (`app/service/page.tsx`), `/service/blockchain-development-services` (registered pillar), `/solution` (registered), and the What We Do pillars `/service/blockchain-engineering`, `/service/web3-digital-assets`, `/service/blockchain-advisory-security`.

## 1. Decision: not distinct. 301 to `/service`

1. **It is the services index written as an article.** Its title override "Blockchain Services Overview" and description ("An overview of our blockchain services: development, smart contracts, DeFi, NFTs, wallets, exchanges, tokenization, enterprise and consulting") describe exactly what `/service` is. `config/keywords.ts` 54 already assigns "blockchain services" and "blockchain development services" to `/service`.
2. **Every section is covered in more depth elsewhere** (file 01 table), and the three What We Do pillars now split the same four service groups.
3. **It links nowhere.** A catalogue with no links to the services it lists is a dead end; the index and the pillars do the routing job.
4. **No inbound content links, no GSC data.** Only the title override references it.
5. **Earlier audit agrees:** `content/blockchain-engineering-seo/05-cannibalization-audit.md` 61: "retire the legacy overview in favor of `/service`".
6. **Legacy-only content is a liability:** an NDA-like confidentiality line, an undocumented white-label offer, three engagement models instead of the approved four, and a price list inconsistent with the DeFi page.

**Why `/service` and not `/service/blockchain-development-services`:** the overview spans DeFi, exchanges, payments, NFTs, GameFi, wallets, enterprise and consulting, which belong to sibling pillars. The development-services pillar owns "blockchain development services" for building software; pointing a catalogue of all services at it would push its scope wider. `/service` is the parent of all of them and is in the breadcrumb of every service page. The pillar is the second-best target if the owner prefers a content page over a listing.

**Why not `/solution`:** it routes by use case and industry ("Blockchain Solutions by Use Case"), a different intent from "what services do you offer".

## 2. Related pages

| Page | Overlap | Resolution |
|---|---|---|
| `/service` index (`app/service/page.tsx`; listing of `data/services.ts`, paginated `/service?page=N`) | Total on intent | **Redirect target.** Not a key in `config/content-redirects.json`. Lists this entry as a card until the entry is deleted |
| `/service/blockchain-development-services` (registered) | High: service map, process, ways to work, when not to use blockchain | Unaffected; does not link this URL |
| `/service/blockchain-engineering`, `/service/web3-digital-assets`, `/service/blockchain-advisory-security` (registered pillars) | Each covers one or two of the overview's groups | Unaffected; none link this URL |
| `/solution` (registered) | Medium: "when blockchain isn't the right tool", routing | Unaffected; does not link this URL |
| `/service/blockchain-consulting` | "Start with consulting" FAQ | Unaffected |

## 3. Inbound links to `/service/complete-blockchain-services-overview`

| # | Source | Line | Current (verbatim) | Replacement |
|---|---|---|---|---|
| 1 | `config/title-overrides-2026.ts` | 497–498 | `"/service/complete-blockchain-services-overview":` / `"Blockchain Services Overview \| Clickmasters",` | Delete both lines |
| 2 | `data/services.ts` entry | 5852–5954 | the page | Delete |
| 3 | `/service` listing and related cards | generated from `data/services.ts` | card "Blockchain Consulting and Development — Complete Service Overview" | Disappears when the entry is removed |

**No content links.** Nothing in `app`, `components`, `lib`, `middleware.ts`, `config/description-overrides.ts`, `content/gsc-keywords`, any registered source markdown, or any generated `data/content-pages/*.json` links this URL. The entry's own old-format `url: "/complete-blockchain-services-overview/"` (5857) goes with it.

Not rendered (note only): `content/blockchain-engineering-seo/05-cannibalization-audit.md` lines 19 and 61.

## 4. Keyword ownership

| Keyword | Owner |
|---|---|
| blockchain services; blockchain services overview; our blockchain services; blockchain and web3 services | `/service` |
| blockchain development services; blockchain software development services | `/service/blockchain-development-services` |
| blockchain engineering; web3 and digital assets; blockchain advisory and security | the three What We Do pillars |
| blockchain solutions; blockchain use cases | `/solution` |
| `/service/complete-blockchain-services-overview` | **None — redirect** |

## 5. Content gaps (optional, for `/service`; not applied)

`/service` is a card listing with a short hero. If the owner wants it to answer "what services do you offer" in prose, the one idea worth moving is a short "Where to start" block above the cards: three links to the What We Do pillars plus "Not sure blockchain fits? Start with [blockchain consulting](/service/blockchain-consulting)." Use approved claims only (since 2014, 1,000+ projects, client owns code/keys/accounts, independent audit before launch, one project lead, four ways to work). Do not move the price list, the confidentiality line or the white-label line.
