# 05 — Cannibalization and Twin Audit

**Checked:** 10 December 2026, before any content work. Sources searched: `data/services.ts`, `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/technologies.ts`, `data/technology.js`, registered pages in `scripts/content-pages/pages.mjs`, `config/content-redirects.json`, and every package under `content/` that mentions "data marketplace", "compute-to-data" or "Ocean Protocol".

## Decision: **distinct, keep; full package** (no 301)

No live page targets "blockchain data marketplace" with the same intent. The nearest page, `/services/healthcare-data-exchange-blockchain`, explicitly declines health data marketplaces and owns provider-to-provider health information exchange. Data-related comparison and process pages own storage, oracles and databases, not marketplaces.

## Twin table

| Page | What it owns | Overlap with this URL | Outcome |
|---|---|---|---|
| `/services/healthcare-data-exchange-blockchain` (registered) | Consent registries, record locators and audit trails beside FHIR/TEFCA; its 03 lists "health data marketplace / health data tokens" as **not served**, and its page says it will not build a patient data marketplace without a legal basis | **Low–medium.** Both keep personal data off-chain; different job (exchange between health organizations vs licensing datasets for payment) and audience | Keep. Linked as "healthcare data exchange blockchain" (key points, Related); health terms not targeted |
| `/industries/blockchain-development-healthcare` | Healthcare industry hub; mentions "health data marketplace" only as a red flag | None | Not linked |
| `/process/blockchain-oracle-integration` (registered); `/comparison/blockchain-oracle-comparison`, `/comparison/chainlink-vs-band-vs-pyth` | Bringing outside data into contracts | Low. "Data" in a different sense (price and event feeds) | One pointer link to the process page |
| `/comparison/on-chain-vs-off-chain-storage`, `/comparison/ipfs-vs-arweave-vs-on-chain-nft` | Where to store data | Low. This page uses off-chain storage | One pointer link to on-chain vs off-chain |
| `/comparison/blockchain-vs-traditional-database` | When a ledger beats a database | Low. Used in "When a Blockchain Is the Wrong Tool" | Linked once |
| `/services/enterprise-blockchain-solutions` (registered) | Enterprise permissioned networks generally | Low. Consortium data sharing is one use | Linked (Related) as the parent |
| `/services/hyperledger-fabric-network-setup`, `/process/enterprise-blockchain-governance` | Fabric setup; consortium governance | Low | Linked once each |
| `/comparison/blockchain-customer-identity-management` | Self-sovereign identity | Low (legacy page linked it with a dead flat path) | Not linked (identity is not part of this page's scope) |
| `/services/nft-development-company` | NFT marketplaces | Low. "Marketplace" shared, different asset | Not targeted; not linked |
| `/cost/web3-development-cost`, `/cost/enterprise-blockchain-cost` | Cost intent | None | Starting points copied and linked |
| `/news/ai-blockchain-convergence-2025` (redirect target in `content-redirects.json`) | News | None | — |
| `config/content-redirects.json` | No entry for this slug or any "data marketplace" URL | — | — |
| No `/industries/…data`, `/hire/…data`, `/howto/…data-marketplace` or `/process/…data-marketplace` page exists | | | |

Duplicate entries: only one `data/services.ts` entry for the slug (~line 4897). The content page shadows it; the entry is left in place, as with every other upgraded service page.

## Distinct angle

**Building a marketplace that licenses datasets:** listings, time-limited licences paid in stablecoins, the key service and compute gateway that check a licence before access, access models, the privacy design that keeps personal data off-chain, and the EU and US data rules for marketplace operators. Not health information exchange, not oracles, not storage, not general enterprise blockchain.

## Inbound links

No page links here in copy today (only the template's related cards). Recommended (not applied; other pages are not edited): `/services/enterprise-blockchain-solutions` use-case list → this page ("blockchain data marketplace"); `/comparison/on-chain-vs-off-chain-storage` → this page where it discusses selling access to off-chain data.
