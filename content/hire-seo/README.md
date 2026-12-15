# Hire pages rebuild (Step 5, 15 Dec 2026)

Scope: the 18 `/hire/<slug>` guides in `data/hire.js` (category "Hire"). `hire-blockchain-consultant` is category "Consulting" and not a hire page, so it was left alone. URLs, sitemap membership, robots and redirects are unchanged.

## Files in this package

- `pages-1.mjs`, `pages-2.mjs`, `pages-3.mjs`: source copy for all 18 pages (merged into `data/hire.js`).
- `02-research-*.md`: search-intent review (top results per head query), verified technical facts with sources and dates, and distinctness notes. Ubersuggest was unavailable, so there are no volumes or difficulty figures.

## Code and config changed

- `lib/hire.ts`: new fields `roleName`, `services`, `links`, `relatedSlugs`; heading `level`; curated related pages (before, most pages showed the same alphabetical first three).
- `app/hire/[slug]/page.tsx`:
  - **Removed unverified claims:** the "24–72h Expert match" card, the "Expert match ready" badge, and the "Specialist reviewed" / "Security focused" chips.
  - **Removed generic text:** the "Everything You Need to Know" intro (which repeated the excerpt), and the sidebar sentence shown on every page.
  - **Added:** "Where a {role} Fits in Our Services" cards, a Further Reading list, and a role-specific FAQ heading.
  - **Headings and buttons:** sub-headings render as real h3/h4, related cards are h3, and the hero button reads "Discuss Your Project".
- `data/hire.js`: the 18 hire entries were replaced. The 12 non-hire entries are byte-identical.
- `config/description-overrides.ts`: 7 hire descriptions rewritten to match the new copy, removing "typical rates" and "engagement models" promises.
- `config/title-overrides-2026.ts`: 4 branded titles added (blockchain developer, DeFi protocol, auditor, Solidity), so every hire title ends "| Clickmasters".

## Primary intent per page

| Page | Primary intent | How it differs from its nearest page |
|---|---|---|
| hire-blockchain-developer | Which blockchain role does my project need | Routing guide; links down to role pages |
| hire-blockchain-developer-startup | Stage-based hiring for startups | Funding stages, first hire vs scoped build, founder-owned keys |
| hire-web3-developer | Full-stack dApp developer | wagmi/viem, EIP-6963, SIWE, indexing, front-end security |
| hire-solidity-developer | Solidity/EVM language specialist | Compiler versions (0.9.0), EVM internals, vetting exercises |
| hire-smart-contract-developer | Contract developer across chains | Chain choice first, contract architecture, cross-chain interview questions |
| hire-smart-contract-auditor | Choosing an auditor | Audit vs contest vs bounty, verifying records, report quality |
| hire-defi-developer | Integrating existing DeFi protocols | Uniswap v4, Aave v4, ERC-4626, token quirks, fork tests |
| hire-defi-protocol-developer | Team for a new DeFi mechanism | Mechanism design, invariants, staged launch |
| hire-nft-developer | NFT contracts, storage, mint | Royalty reality, storage durability, launch day |
| hire-gamefi-developer | Blockchain game developer | Economy design, engine SDKs, Steam/Apple/Google rules |
| hire-solana-developer | Solana programs | Account model, Anchor 1.x, compute and priority fees |
| hire-polkadot-developer | Polkadot SDK, Hub contracts, XCM | Coretime, Solidity on Polkadot Hub, ink! deprioritised |
| hire-hyperledger-developer | Which Hyperledger stack | Fabric vs Besu vs FireFly; Besu specifics |
| hire-hyperledger-fabric-developer | Fabric-specific roles | Chaincode/network/Gateway roles, versions, screening exercise |
| hire-enterprise-blockchain-developer | Enterprise blockchain generally | Platform choice, ERP/identity integration, privacy, governance |
| hire-security-token-developer | Security tokens | ERC-3643, issuer controls, distributions, transfer agents |
| hire-crypto-exchange-developer | Individual exchange roles | Matching engine, custody, ledger, API, compliance roles |
| hire-crypto-exchange-engineering-team | Staffing a whole exchange build | Team by phase, build vs white-label, licences, handover |

## Remaining overlap (owner decision, nothing redirected)

The research found these pairs return near-identical search results:
1. `hire-hyperledger-developer` / `hire-hyperledger-fabric-developer`: "Hyperledger developer" mostly means Fabric. The pages are now split (stack choice vs Fabric depth). If Search Console shows both ranking for the same queries, consolidate into the Fabric page.
2. `hire-defi-developer` / `hire-defi-protocol-developer`: same results today. Now split into integration vs new-mechanism. Expect the protocol page to win longer queries (AMM or lending protocol developer), not the head term.
3. `hire-blockchain-developer` / `hire-blockchain-developer-startup`: "for startup" is a modifier on the same results page. Now split (role routing vs stage-based). Consolidation is the fallback.
4. `hire-crypto-exchange-developer` / `hire-crypto-exchange-engineering-team`: the team query mostly returns job postings. Now split (individual roles vs team phases).

Recommend reviewing Search Console query data for each pair after re-crawl before merging anything.

## Measurements (local production build, text in `<main>`, 5-word shingles, same script and settings before and after)

| Metric | Before | After |
|---|---|---|
| Average shared 5-grams per page | 39.1% | 22.5% |
| Average highest overlap with one other hire page | 35.4% | 14.9% |
| Highest pairwise overlap | 60.7% (exchange developer vs team) | 17.7% |
| Average words in main | 837 | 1,043 |
| Average page-specific words (words × unshared share) | ~542 | ~823 |
| Text blocks on 10+ pages | 6 | 1 (site-wide related-links card) |
| Text blocks on 2+ pages | 22 | 31 |

The 2+ count rose because related cards now vary by page, so more distinct card titles and excerpts each appear on 2–9 pages. Every one of the 31 is a related-card title or excerpt; none is body copy. The Hyperledger Fabric page is longest because of its existing Search Console keyword supplement.

## Content removed

- **Unsourced figures:** dollar figures (salary, hourly, cost) on 15 of 18 pages; "fewer than 500 globally"; build-cost and timeline figures (for example "8–12 engineers, 12–18 months, $2M–$5M", "$30,000–$80,000 per audit").
- **Unverified claims:** the "US-Focused" title, the 24–72h matching claim, and "Specialist reviewed".
- **Outdated tech:** the ink!-centred Polkadot copy, slot-auction framing, Fabric-only content on the Hyperledger page, the legacy SDK assumption, Tessera privacy, and named ATS venues (INX was acquired by Republic).
- **Duplicate H1:** the exchange team page reused the exchange developer page's title.

## Claims to keep an eye on

These are press-reported or secondary sources only:
- Code4rena's May 2026 shutdown (the page says "according to press reports").
- Cantina and CodeHawks being active.
- ink! deprioritisation.
- The SEC's September 2026 transfer-agent proposal (described as a proposal).

Not used because unverified: Corda version details, FATF R.16 2025 specifics, proof-of-reserves practice, Ronin's OP Stack move, the Immutable X sunset date.

## Owner follow-ups (from content/hire-page-seo CONFIRM list)

1. **Dedicated-developer model.** The hire hub offers it, but nothing else corroborates it. The new copy mentions only fixed-scope builds, dedicated teams and advisory retainers.
2. **Process and terms.** Confirm whether clients can interview proposed developers, the code and IP ownership terms, and post-launch support terms before adding them to these pages.
3. **Hub claims.** Matching time, availability and "free" consultation claims on the /hire hub are still unconfirmed. The hub was out of scope and was not changed.
4. **Search volumes.** Re-authorise Ubersuggest if volumes are needed.
