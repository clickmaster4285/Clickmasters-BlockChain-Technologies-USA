# Batch 09 findings (52 pages: 7 locations + 2 location hubs, news hub + page 2 + 33 articles, partners hub + 8 partner pages)

Average score 68.6. Strongest: partner pages (80-87), /news/defi-regulation-us-2025, ethereum-roadmap, rwa-tokenization, tokenized-treasuries, NY/SF locations. Weakest: pricing FAQ, location pagination, news page 2, web3-login case study, BUIDL, EigenLayer, Layer 3, MiCA-vs-US.

## Section observations

### Locations (rebuilt city guides)
- Re-audited independently. They are a real improvement: each page leads with state-specific law (Tenn. Code 47-10-201/202, A.R.S. 44-7061, ORS ch. 80, DFAL 1 July 2026, NYDFS Part 200), says what blockchain is NOT required for, and admits no office ("ClickMasters does not list a New York office"). No US-based/office claims found.
- Weaknesses: shared template chrome ("Regional Product Delivery", "Secure blockchain solutions for X", "3 min read"), 24-32% 5-gram overlap, local statistics cited without a source on the page, and "Book a Free Strategy Call" in the footer CTA ("free" consultation is not corroborated). Phoenix and Portland show service cards with missing titles (3 of 4 on Phoenix, 2 of 4 on Portland).
- Stale or incomplete: Phoenix "$65 billion" TSMC investment (raised to $165B in 2025); Seattle never mentions Amazon Managed Blockchain closure (29 Oct 2026) and points to a discontinued ConsenSys Quorum service.
- Hubs (/locations/page/2, /page/3): H1 "Across Global Markets" but all 20 guides are US cities; page 3 has two cards and ~36 unique words. Pagination dilutes; consider one listing with a filter.

### News
- Many 2025 articles were retro-updated with a "2026 update" box and a Sources list; the best (defi-regulation, roadmap, rwa, tokenized treasuries, M&A) are well sourced and candidly corrected. The pattern that fails: the update box is added but the headline, summary, meta and FAQ still carry the old claims (SEC enforcement, MiCA vs US, Web3 social, staking yields, insurance, Polkadot).
- Every article has a "Download the X Guide" CTA that points back to /news; no guides exist. Several have "Our team has deep experience..." filler.
- Evergreen items (pricing FAQ, enterprise FAQ, NFT FAQ, glossary, case study) are filed as news and compete with /cost, /faqs, /glossary.

### Partners (rebuilt)
- Re-audited independently. Best content in the batch: relationship box states plainly who holds accounts, "we do not claim membership", dated pricing, version-specific guidance (OpenZeppelin v5.7.0, Defender retired 1 Jul 2026, AMB end of support 29 Oct 2026 / 29 Sep 2027, S&P-OpenZeppelin confirmed by web search). Fireblocks/Magic/AWS owner-confirmed partners are used within limits.
- Issues: "Partnership" in titles and the hub FAQ "Are these official partnerships? Yes" versus body text "No agreement with Chainlink is required" / "not an Alchemy reseller" - align wording. Template chrome ("Integration / Integration", "Production-ready integration with X Partnership") and empty "Requirement Analysis / Integration Design / Launch and Support" headings on every page.

## Critical and high-impact issues

1. /news/blockchain-development-pricing-faq - unsupported company claims / weak trust. Quotes: "Our minimum engagement size is $40,000"; "US/Western team ... published audit reports"; "We have never had a dispute requiring escalation"; "we accept USDC and ETH"; summary "Timeline accuracy (within 2 weeks for 80% of projects)" vs Q7 "We do not publish a timeline-accuracy statistic". Why: unsupplied company facts, internal contradiction, conflicts with illustrative case studies and "no US office". Fix: remove or have owner confirm each commercial term; reframe as market ranges with sources; reconcile with /cost pages.
2. /news/ethereum-pectra-upgrade - factual error. "point to a smart contract implementation for a single transaction" - EIP-7702 delegation persists until changed; omit of phishing/sweeper risk. Roadmap page states it correctly. Fix and add security section.
3. /news/web3-login-integration-case-study vs /partners/blockchain-partner-magic-privy - conflict. Case study: keys "protected by their device's secure hardware - not by Magic Link's servers"; partner page: "Magic protects keys with its TEE Key Management System". Also very precise results ($847,000, 89% to 14%) behind one "Illustrative" label. Fix text, make illustrative status prominent, round numbers.
4. /news/layer3-networks-2025 - factual error/outdated. Base, Zora, Mode listed as L3s; Polygon CDK users (Immutable zkEVM, OKX X1, Astar zkEVM) stale; Polygon zkEVM being sunset. No 2026 update.
5. /news/cross-chain-2025 - "Technical accuracy verified" badge vs editorial note "flagged for technical re-review"; LayerZero V1 mis-described; CCIP "5-of-9" omits Risk Management Network (Chainlink partner page includes it).
6. /news/sec-enforcement-2025 and /news/mica-regulation-vs-us-policy - outdated lede/meta contradicts the update (SEC "aggressive"/"accelerated enforcement" vs dismissals; MiCA page lacks 1 July 2026 transition end).
7. /news/blackrock-buidl-fund-analysis - "$1.5B+ AUM in months" vs site's own "passed $1 billion in March 2025"; "Their compliance team cleared it with the SEC"; "exactly the pattern we implement for all security token clients" (unsupported company claim).
8. /news/defi-insurance-2025 - premium ranges contradict (1-5%, 2-8%, 5-10%); providers called unconfirmed in update but presented as alternatives in summary/FAQ.
9. /news/ethereum-l2-defi-volume - L1 gas "$5-$50" outdated; unrefreshed TVL; Radiant Capital recommended.
10. /news/bitcoin-layer2-2025 - "60,000+ nodes, 15,000+ BTC channel capacity" looks wrong (public capacity ~5,000 BTC; verify).
11. /news/eigenlayer-restaking-analysis, /news/ethereum-staking-yields-2025, /news/hyperledger-fabric-3-2025 - stale (no update; yields "not current"; "plan migration in 2025").
12. /news/nft-enterprise-applications-faq - "successful ... Starbucks Odyssey, Nike .SWOOSH" while other pages say Odyssey ended Mar 2024 and RTFKT closed Jan 2025.
13. Unsupported "Our team has deep experience with Substrate and XCM / Solana development" on /news/polkadot-ecosystem-2025 and /news/solana-ecosystem-2025.
14. /partners hub - "Every contract we deliver is reviewed by an independent auditor before it handles real funds" (delivery guarantee, uncorroborated). /partners/blockchain-partner-alchemy pricing ($0.50/$0.45 tiers) disagrees with Alchemy docs ($0.525 flat) per web search - recheck at publish time.
15. /locations/blockchain-development-phoenix - TSMC "$65 billion" outdated; /locations/blockchain-development-seattle - missing AMB closure.
16. /news/blockchain-glossary-protocol-level - promises 50 terms, delivers ~23; "Abstract Account... EIP-3074 and EIP-7702" outdated.
17. /news/us-stablecoin-legislation - missing: statutory effective date is by 18 Jan 2027 at the latest, status of OCC/Treasury rules, Tether US plans.

## Cannibalization / merge candidates (all "needs evidence": check GSC)
- /news/mica-eu-regulation-2025 vs /news/mica-regulation-vs-us-policy: same intent (MiCA for US builders), second is older and thinner, 13-15% shared 5-grams. Merge into the first, 301 the second.
- /news/sec-enforcement-2025, /news/cftc-digital-asset-rules-2025, /news/defi-regulation-us-2025: same 2025-26 US timeline (Coinbase dismissal, taxonomy, Selig, CLARITY); defi-regulation already "consolidated" with another article. Keep defi-regulation as hub, trim the others to SEC-only and CFTC-only angles.
- /news/ethereum-pectra-upgrade vs /news/ethereum-roadmap-2025: Pectra covered twice, pages disagree on 7702. Keep Pectra as a wallet-developer deep dive only after correcting.
- /news/blackrock-buidl-fund-analysis vs /news/tokenized-treasuries-2025 vs /news/rwa-tokenization-market-2025: BUIDL facts split three ways with conflicting AUM; fold BUIDL into tokenized treasuries.
- /news/blockchain-development-pricing-faq vs /cost/blockchain-development-cost; /news/enterprise-blockchain-faq-it-operations vs /faqs/enterprise-blockchain-faq; /news/nft-enterprise-applications-faq vs /faqs/nft-development-faq; /news/blockchain-glossary-protocol-level vs /glossary/*. Evergreen items in /news; consider moving to their native sections.
- /news/layer3-networks-2025 vs /comparison/layer3-blockchain-development (medium).
- /news and /news/page/2 vs /resources/blockchain-research-reports: card blurbs duplicated (54% / 78% shared).

## Improve, do not remove
All pages. Priority fixes: pricing FAQ, Pectra, Layer 3, cross-chain, SEC enforcement, web3 login case study, BUIDL, staking yields, EigenLayer, Fabric 3.0 (need updates or retirement of stale numbers); location pages (add sources, fill missing card titles, Seattle/Phoenix updates); partners (align "partnership" wording, remove empty process headings, drop the auditor guarantee wording, recheck Alchemy pricing).

## Web searches used (2 of 6)
- Alchemy pricing: docs show 30M free CUs, flat $0.525/M CU; pricing snippet $0.50/$0.45; older $0.45/$0.40.
- S&P Global completed OpenZeppelin acquisition 26 Oct 2026 (press release): page claim confirmed.
Post-cutoff 2026 facts in news articles (Senate 49-50 vote, Farcaster ownership, KelpDAO exploit, Citrea mainnet, Glamsterdam dates) were not independently verified; they carry source links on the pages.
