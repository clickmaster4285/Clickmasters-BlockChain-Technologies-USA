# Redirect map: December 2026 SEO audit

All redirects are **301 Moved Permanently**. `middleware.ts` serves them from one map, [config/content-redirects.json](../../config/content-redirects.json), so they are:

- **single-hop:** the lower-casing redirect and the content redirect are resolved together, so `/News/Defi-Regulation-2025` goes straight to `/news/defi-regulation-us-2025` in one hop.
- **query-free:** query strings are dropped on content redirects.
- **chain-free and loop-free:** `scripts/seo-validate.cjs` checks this. No destination may itself be a redirect source, and every destination must be a live page in `data/`.

Next.js `redirects()` with `permanent: true` would send **308**, not 301. That is why these redirects live in middleware.

| # | From (301) | To | Type | Reason |
|---|---|---|---|---|
| 1 | `/news/defi-regulation-2025` | `/news/defi-regulation-us-2025` | Consolidation | Same topic, intent, date and featured answer as the target (US DeFi regulation: SEC + CFTC + FIT21). Its unique history (Coinbase v. SEC, the Uniswap Wells Notice, the FIT21 provisions) was merged into the target as historical context. |
| 2 | `/news/ethereum-roadmap-2025-surge-scourge-verge` | `/news/ethereum-roadmap-2025` | Consolidation | Near-identical featured answer and sections (Surge, Verge, Purge, EIP-7702). Its unique Pectra EIP list and builder guidance were merged. It also stated the old validator cap as "1 ETH" (the cap was 32 ETH); that error is not carried over. |
| 3 | `/news/tokenized-funds-2025` | `/news/tokenized-treasuries-2025` | Consolidation | Both are built around the same "$5B" figure, the same issuers (BUIDL, BENJI, Ondo) and the same "$28T, 0.018% penetrated" line. Treasuries and money-market funds are the substance of both. The unique issuers (Superstate, plus Maple as a non-Treasury contrast) were merged. |
| 4 | `/news/institutional-tokenization-2025` | `/news/rwa-tokenization-market-2025` | Consolidation | Both lead with BUIDL and BENJI, quote the same BCG and McKinsey projections, and list the same three barriers. The unique items (JPMorgan Onyx, now Kinexys; Hamilton Lane SCOPE; the Larry Fink quote) were merged. |
| 5 | `/templates/blockchain-news-rwa-tokenization-2025` | `/news/rwa-tokenization-market-2025` | Taxonomy + consolidation | A news article filed as a template, covering the same topic as #4's destination. Its unique asset-class notes (private equity, gold) were merged. Its "$10T McKinsey central case" claim misstated McKinsey's projection and was dropped. |
| 6 | `/templates/blockchain-news-us-businesses` | `/news` | Taxonomy | A "News hub" description page filed as a template. It duplicates the purpose of `/news`, and it promised a weekly regulatory-alert email that has no implementation on the site. `/news` is the equivalent page, not a generic fallback. |
| 7 | `/templates/blockchain-news-solana-ecosystem-2025` | `/news/solana-ecosystem-2025` | Taxonomy move | News article, not a reusable template. Content preserved. |
| 8 | `/templates/blockchain-news-institutional-defi-2025` | `/news/institutional-defi-2025` | Taxonomy + consolidation | Two thin "institutional DeFi" news items filed as templates, with overlapping intent. Merged into one article. |
| 9 | `/templates/blockchain-news-institutional-defi-protocols-2025` | `/news/institutional-defi-2025` | Taxonomy + consolidation | See #8. Factual errors corrected: Comet is Compound **III**, not "v4", and Compound is not "a Coinbase Labs product". |
| 10 | `/templates/blockchain-news-nft-market-2025` | `/news/nft-market-2025` | Taxonomy move | News article. Content preserved, with volume figures flagged for editorial review. |
| 11 | `/templates/blockchain-news-polkadot-2025` | `/news/polkadot-ecosystem-2025` | Taxonomy move | News article. Content preserved. |
| 12 | `/templates/blockchain-news-ai-blockchain-convergence-2025` | `/news/ai-blockchain-convergence-2025` | Taxonomy move | News article. Content preserved. |
| 13 | `/resources/blockchain-news-ethereum-sequencer-decentralization-2025` | `/news/ethereum-l2-defi-volume` | Taxonomy + consolidation | One paragraph, repeated verbatim twice: too thin to stand as its own page. It became a "Sequencer centralization" section in the L2 ecosystem article. |
| 14 | `/resources/blockchain-news-mica-eu-regulation-implementation` | `/news/mica-eu-regulation-2025` | Taxonomy + consolidation | Duplicates the MiCA implementation article (same dates and requirements). Its unique point (US projects' choices for EU users) was merged. |
| — | `/comparison/cex-vs-dex-exchange` | `/comparison/crypto-exchange-cex-vs-dex` | Pre-existing | Moved from a hard-coded check in middleware into the shared map. Behaviour is unchanged. |

## New URL slugs

Moved articles keep their year (`-2025`) because they describe 2025. The `blockchain-news-` prefix is dropped because it is redundant under `/news/`. No 2025 slug was renamed to 2026.

## Not redirected (deliberately)

| URL | Why it stays |
|---|---|
| `/news/mica-regulation-vs-us-policy` | Different intent: an EU-vs-US comparison for US builders, not an implementation update. Cross-linked instead. |
| `/news/cftc-crypto-derivatives-2025` and `/news/cftc-digital-asset-rules-2025` | Different audiences: derivatives venues (DCM/SEF registration) versus DeFi protocol enforcement. Both updated. |
| `/news/ethereum-pectra-upgrade` | A single-upgrade deep dive (EIP-7702 for wallet developers). The roadmap article links to it. |
| `/news/blackrock-buidl-fund-analysis` | A single-product case study. The Treasuries and RWA articles link to it. |
| `/news/sec-enforcement-2025` | SEC-specific token-issuance guidance, distinct from the cross-agency DeFi regulation article. Updated with the 2025–2026 policy shift. |

## December 2026 additions (BCT-05 / BCT-10 / BCT-09)

| From | To | Why |
|---|---|---|
| `/resources/top-blockchain-conferences-2025` | `/resources/top-blockchain-conferences` | Republished at an evergreen URL; the list is kept current with announced next editions, so the year no longer belongs in the URL or title. |
| `/privacy` | `/privacy-policy` | Common guess for the privacy page; the policy already lives at `/privacy-policy`, which forms and the footer link to. |

## Operational notes

- **ERP/CMS overlay.** SEO overrides stored in the ERP for any of the 14 old paths no longer apply, because the pages now redirect. If editors had customised titles for those paths, re-enter them for the destination paths.
- **Search Console.** After deployment, submit the sitemap index again. URL Inspection can be used on the destinations to speed up recrawl. Watch the "Page with redirect" report; the 14 sources should appear there and nowhere else.
- **External backlinks.** No backlink data was available. The redirects preserve whatever link equity the old URLs had.
