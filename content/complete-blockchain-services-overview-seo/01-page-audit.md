# 01 — Page Audit

**Audited:** 8 December 2026, from source: the `data/services.ts` entry, the generic service template `app/service/[...slug]/page.tsx`, the `/services` index `app/service/page.tsx`, and the registered pages `/services/blockchain-development-services`, `/solution` and the three "What We Do" pillars. The live page was not fetched (no dev server used; see README).

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "complete-blockchain-services-overview"` in `data/services.ts` (5852–5954 on 8 Dec 2026), rendered by the generic service template. Not a registered content page |
| Duplicate entries | One (`grep -c` → 1). No diff needed |
| Title | Override `config/title-overrides-2026.ts` 499–500: "Blockchain Services Overview \| Clickmasters". Entry title "Blockchain Consulting and Development — Complete Service Overview" |
| Meta description | No `config/description-overrides.ts` entry; the entry carries its own `description:` field ("An overview of our blockchain services: development, smart contracts, DeFi, NFTs, wallets, exchanges, tokenization, enterprise and consulting.") |
| Canonical / robots | Self-canonical; indexable; in the services sitemap |
| Body | Six short sections with bullets (~650 words): engineering; DeFi, exchanges and payments; NFTs, GameFi and wallets; enterprise, tokenization and consulting; how engagements run; choosing a service or not using blockchain |
| FAQs | Four: where to start; project cost; which chains; audits before launch |
| Sources | None |
| Links | **No in-body links** to any service page; old-format `internalLinks` only (`/blockchain-development-services/`, `/enterprise-blockchain-solutions/`, `/hire-blockchain-developers/`, not rendered) |
| Inbound | None from content; only the title override references the URL (file 05 §3) |
| Page type | A catalogue of every service, i.e. what the `/services` index is for, written as an article that links nowhere |

This entry is newer and cleaner than most legacy pages (it has `description` and `excerpt` fields and no code samples), but it duplicates hub content.

## Claims in the legacy copy

| Legacy item | Problem |
|---|---|
| "If you need them, confidentiality terms are agreed before you share sensitive details" | Functionally an NDA-before-sharing promise. NDA wording is not an approved claim (the owner removed "NDA before call" from the pillars) |
| "White-label partnerships for agencies serving their own clients" | Not an approved claim; no white-label offer is documented elsewhere |
| "Projects run as builds with a written scope and estimate, dedicated teams or advisory retainers" | Lists three engagement models; the approved claim is "four ways to work". Inconsistent |
| FAQ cost: "a single audited smart contract starts around $8,000, a crypto payment gateway around $15,000, a white-label NFT marketplace around $40,000, and a full DeFi protocol from about $150,000" | Marked "Indicatively" but unsourced, and inconsistent with `/services/defi-development-company` (its cost table runs from "$90,000–$180,000" for an AMM to "$400,000–$680,000+" for a full DeFi suite) |
| "Monitoring, incident response and support after launch" | Fine as a service description; `/services/blockchain-post-launch-support` owns it |
| "Independent third-party audit for contracts that hold user funds" | Matches the approved "independent audit before launch" |
| Chains (EVM + L2s, Solana, Cosmos; Fabric, Corda) | Accurate |

No fixed-price, award, client-name, 24/7 or uptime claims.

## Topic coverage compared with existing pages

| Legacy section | Where it is already covered |
|---|---|
| Every service in one place; head term "blockchain services" | `/services` index (`app/service/page.tsx`; title "Blockchain & Web3 Development Services"; `config/keywords.ts` 54 assigns it "blockchain services", "blockchain development services", "web3 development services" etc.) |
| Engineering (contracts, dApps, oracles, L2) | `/services/blockchain-engineering` pillar; `/services/blockchain-development-services` (registered) "Our Blockchain Development Services" |
| DeFi, exchanges, payments, NFTs, GameFi, wallets | `/services/web3-digital-assets` pillar; `/services/blockchain-development-services` "Specialized Blockchain Solutions" table (source 148–160) |
| Enterprise, tokenization, consulting | `/services/blockchain-advisory-security` pillar; `/services/enterprise-blockchain-solutions`; `/services/blockchain-consulting` |
| How engagements run | `/services/blockchain-development-services` "How We Build" and "Ways to Work With Us"; `/services/blockchain-project-planning` |
| When not to use blockchain | `/services/blockchain-development-services` "When Blockchain Is the Right Choice, and When It Isn't"; `/solution` "When blockchain isn't the right tool"; `/comparison/blockchain-vs-traditional-database` |
| Use-case routing | `/solution` ("Blockchain Solutions by Use Case") |

Every section is covered, usually in more depth and with links. Legacy-only content is the NDA-like line, the white-label line and an inconsistent price list.

## Decision

Not distinct (file 05). 301 to `/services`. Remove the `data/services.ts` entry and the title override. Owner applies; nothing outside this folder edited.
