# 01 — Page Audit (Gap Audit: No Existing Page)

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-engineering (new)
**Audited:** 5 December 2026, against this repository and the local dev server (port 3000).

## 1. Current state

| Item | Finding | Assessment |
|---|---|---|
| URL `/services/blockchain-engineering` | **404** on the local server (5 Dec 2026). No entry in `data/services.ts`, no content page in `scripts/content-pages/pages.mjs` | The page does not exist |
| Nav heading "Blockchain Engineering" | In the committed `components/landing/nav-config.ts` the group heading was **plain text**: it linked nowhere. The working tree (uncommitted, by the coordinator) adds `href: "/services/blockchain-engineering"` to the group and a `MenuGroup.href` type; `Navbar.tsx` renders the heading as a link when `href` is set | Until this page is registered, the new heading link points at a 404 |
| Route | `app/service/[...slug]/page.tsx` `generateStaticParams` already adds content-page paths under `/services/` that have no `data/services.ts` entry ("What We Do pillar hubs") | Registering the content page is enough to serve the URL; no new route needed |
| Section side card | "What We Do" summary: "Blockchain engineering from first smart contract to enterprise-grade networks, built security-first." `overview` links to `/services` ("View all services") | The phrase is already the site's framing for this menu; no page explains it |
| Sitemap / internal links | No page on the site links to `/services/blockchain-engineering` | Inbound links needed (file 09 §6) |

## 2. What exists under the heading (child pages)

All six children are registered content pages with full copy (checked in `data/content-pages/*.json`, 5 Dec 2026; all return HTTP 200).

| Nav label | URL | H1 (live) | Meta title | FAQs | Published prices |
|---|---|---|---|---|---|
| Blockchain Development | /services/blockchain-development-services | Blockchain Development Services | Blockchain Development Services for Business | 13 | None; timelines PoC 3–6 wk, MVP 2–4 mo, production 4–9 mo, enterprise 6–12+ mo |
| Custom Blockchain Development | /services/cosmos-sdk-appchain-development | Cosmos SDK Appchain Development Services | Cosmos SDK Appchain Development Services | 17 | None; public PoS appchain usually 6+ months |
| Blockchain App Development | /services/web3-mobile-app-development | Web3 Mobile App Development Services for iOS and Android | Web3 Mobile App Development for iOS & Android | 12 | $17K–$40K wallet integration; $60K–$140K app; wallets $47K–$165K |
| Smart Contract Development | /services/smart-contract-development | Smart Contract Development Services for Products That Hold Real Value | Smart Contract Development Services | 13 | None; dev + test 3–8 weeks; links cost guide |
| Enterprise Blockchain Development | /services/enterprise-blockchain-solutions | Enterprise Blockchain Solutions for Business Processes That Cross Company Lines | Enterprise Blockchain Solutions & Development | 14 | None; links enterprise cost guide |
| Blockchain Integration | /process/blockchain-oracle-integration | Blockchain Oracle Integration Services for Smart Contracts That Depend on Real-World Data | Blockchain Oracle Integration Services | 14 | None; fixed quote after discovery |

Adjacent pages the pillar should route to: `/process/blockchain-architecture-design` (architecture pricing $5K–$60K), `/process` (six-phase process hub with phase prices), `/services/blockchain-qa-testing-strategy` (testing sprint $12K–$35K), `/technologies` (platform hub), `/solution` (use-case hub), `/services/blockchain-consulting`, `/cost/*` guides, `/hire`.

## 3. What is missing

1. **A page for the heading itself.** Users clicking "Blockchain Engineering" get nothing (committed nav) or a 404 (working-tree nav).
2. **A routing layer.** Nav labels ("Custom Blockchain Development", "Blockchain Integration") differ from the child pages' H1s ("Cosmos SDK Appchain…", "Blockchain Oracle Integration…"). Nothing explains why "custom blockchain" means a Cosmos appchain, or that "integration" covers ERP as well as oracles.
3. **A definition of the discipline.** The site uses "blockchain engineering" in the menu summary and in nine city-page excerpts ("Remote blockchain engineering for…"), but never defines it.
4. **A cross-track view.** Each child explains its own layer. No page shows how network, contracts, off-chain services, integrations, apps and keys fit together, or which page owns each layer.
5. **One place for comparative cost and timeline.** Prices are spread across child pages, the architecture page, the process hub and `/cost/*`; several children publish no figures.
6. **Post-launch operations as an engineering topic.** Network upgrades (Pectra, Fusaka, Glamsterdam), testnet retirement (Holesky) and tool sunsets (OpenZeppelin Defender) are not covered together anywhere.

## 4. Overlap risks found during the audit

- `/services/complete-blockchain-services-overview` (legacy `data/services.ts` entry, "An overview of our blockchain services…") is a generic all-services overview. It overlaps the `/services` index more than this pillar, but it is a third "hub-like" page; see file 05.
- `/services/blockchain-development-services` already describes itself as "a blockchain development company that designs, builds and runs blockchain software" and carries a process and cost section. The pillar must not compete for "blockchain development services/company".

## 5. Keep / fix / build

| Item | Action |
|---|---|
| Nav heading link (working tree) | Keep; register this page so it resolves |
| "What We Do" summary wording | Keep; the pillar's definition matches it |
| Child pages | No change in this task; inbound links recommended (file 09 §6) |
| New page | Build from `11-page-content.md` with `registration.json` |

## 6. Topic map for the new page

Definition and terms → six-track router → layers of a system → platform choice → lifecycle (matches `/process`) → security across layers → operations after launch → failure modes → cost and timeline by track → engagement models → fit → comparison → related → FAQs → CTA.
