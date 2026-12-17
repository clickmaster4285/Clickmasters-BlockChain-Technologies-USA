# 05 — Cannibalization Audit

**Checked:** 4 December 2026 against the sitemap list (521 paths) and the local render (port 3000) of each page below. All return HTTP 200.

## 1. Related pages

| Page | Live title | Intent | Overlap with this page |
|---|---|---|---|
| `/hire/hire-blockchain-developer-startup` | Hire Blockchain Developer for Your Startup \| Clickmasters | Hiring strategy by funding stage | **High on "startup" + stage framing; conflicting prices.** It says pre-seed: strategy $15K–$30K + MVP $50K–$120K; audit $15K–$60K; full-time developer $150K–$350K/year. This page said MVP $45K–$90K |
| `/cost/blockchain-development-cost` | Blockchain Development Cost Guide \| Clickmasters | Cost guide | **Medium; conflicting price.** FAQ "How much does blockchain development cost for a startup?" answers $8,000–$30,000 for a focused MVP contract, $40K–$60K white-label, $150K+ full DeFi protocol |
| `/services/blockchain-development-services` (rewritten) | Blockchain Development Services for Business | Main service hub | Medium. Owns "blockchain development services/company"; lists startups as an audience; timelines PoC 3–6 weeks, MVP 2–4 months, production with audit 4–9 months. This page should match those timelines |
| `/services/web3-development-company` (rewritten) | Web3 Development Company | Web3 agency intent | Medium for "web3 startup development"; link |
| `/services/smart-contract-development`, `/services/dapp-development`, `/services/defi-development-company` | Service pages | Build types | Low–medium; link as build-type detail |
| `/services/blockchain-consulting` (rewritten) | Blockchain Consulting Services | Strategy before build | Low–medium; link for "should we use blockchain" depth |
| `/services/blockchain-vs-traditional-database` | When to Use Blockchain Over a Database | Decision guide | Low; link from the "build on-chain at all?" section |
| `/howto/how-to-launch-a-token` (rewritten), `/tools/token-launch-checklist` | Token launch guide and checklist | Token launch | Medium for "token or no token"; this page decides, those pages execute |
| `/process/smart-contract-audit-process` (rewritten), `/listicles/top-smart-contract-auditors` | Audit process; auditor list | Audit | Low; link from security section |
| `/howto/how-to-choose-blockchain-development-company` and `/resources/how-to-choose-blockchain-development-company` | Vendor choice guides (two near-duplicates) | Vendor evaluation | Low–medium for "development partner for startups"; link the how-to only |
| `/resources/blockchain-grant-funding` | Blockchain Grant Funding Guide | Grants | Low; **its figures are dated** ("$500M+ annually", "Optimism RPGF $30M–$100M", "Polygon Village"). Link only if refreshed; this page states current programs with sources instead |
| `/case-studies/case-study-defi-protocol-launch-arbitrum` | DeFi Launch on Arbitrum: $15M TVL | Case study, labelled illustrative on the page | Low; link with "illustrative" in the anchor |
| `/cost/smart-contract-development-cost`, `/cost/web3-development-cost`, `/cost/defi-development-cost` | Cost guides | Cost | Link from the cost section |
| `/services/blockchain-private-equity-venture-capital` | Blockchain for Private Equity & VC | Fund operations, not startups | None; do not link |
| `/hire` (rewritten) | Hire Blockchain Developers & Dedicated Teams | Staffing | Low; link for teams that want staff, not a project |

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | This page's role |
|---|---|---|
| blockchain development for startups; blockchain development company for startups; web3 startup development partner | **This page** | Own |
| blockchain MVP development; blockchain MVP cost/timeline | **This page** (startup stage framing); cost guide owns generic cost | Own MVP intent; link cost guides |
| hire blockchain developer for startup; in-house vs agency by stage | Hire startup page | Link once; do not repeat its salary content |
| blockchain development cost | Cost guide | Link |
| how to launch a token / token launch checklist | Token how-to and tool | Link; this page covers only "token or no token" |
| smart contract audit process / auditors | Audit process page | Link |
| blockchain development services/company (generic) | Services hub | Link |

## 3. Price conflicts to resolve (not actioned in this task)

| Page | Startup MVP figure | Recommendation |
|---|---|---|
| This page (old) | $45K–$90K, 10–14 weeks | Replaced by the evidence-based ranges in file 08 |
| `/cost/blockchain-development-cost` FAQ | $8K–$30K "focused smart contract deployment" | Reword as "single contract, not a full MVP" or align with file 08 |
| `/hire/hire-blockchain-developer-startup` | $50K–$120K MVP; audit $15K–$60K | Align with file 08 ranges and link to this page for budgets |

The new page separates the three things the other pages mix up: a single contract (low five figures), an MVP with a usable app (mid five to low six figures), and a production launch with an independent audit. That lets each figure be true at once.

## 4. Other actions suggested

- Template "Timeline" block (Build 3–8 weeks) and the "OpenZeppelin Defender" integration line disappear once the content page is registered; no template edit needed.
- Refresh or retire `/resources/blockchain-grant-funding` (dated grant figures).
- Merge or canonicalise the two "how to choose a blockchain development company" pages.
