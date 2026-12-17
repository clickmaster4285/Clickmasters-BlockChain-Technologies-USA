# G. Prioritised action plan

The plan is ordered by risk and impact, not by effort. Every item can be done without deleting a URL.
- Items marked **[owner]** need a business decision or facts only the owner can supply.
- Items marked **[GSC]** need Search Console data before any merge or redirect.

## Critical: fix first (trust, accuracy and legal exposure)

1. **Remove or reword unsupported company claims sitewide.** Page lists are in `03-critical-issues.md` §1.
   - "Free" consultation or call wording: 57 pages. Change to "Book a strategy call" unless the owner confirms it is free. [owner]
   - "US blockchain development company", "US engineering firm", "company in the USA": the home page and 17 city pages. Change to "serving US organizations". "US-based and regulated" on `/templates/about-clickmasters-blockchain`.
   - "1,000+ projects" tied to blockchain or a niche: 51 pages, plus the chain tiles on `/technologies/*`. Use one sentence everywhere: "ClickMasters, founded in 2022, has delivered 1,000+ projects."
   - The Chainlink denial on `/services/smart-contract-design-patterns` and `/process/blockchain-oracle-integration`.
   - Client counts, client geography, deployment counts, "we have built", DFARS/ITAR, "since their launches", "200+ startups", "50+ exchange deployments", "12 documented deployments", "200+ project quotes", "50+ DeFi engagements".
   - Commercial terms on `/news/blockchain-development-pricing-faq`: $40k minimum, "US/Western team", "never had a dispute", 80% on time. [owner]
   - The dedicated-developer / team-extension model: `/hire`, `/hire/page/2`, `/about`, and the advisory, NFT, web3 and Cosmos service pages. [owner: confirm or remove]
   - Staffing guarantees ("same project lead", "senior architect, not sales", "every contract independently audited", "engineers not generalists").
   - Programme offers: the law-firm 10% referral, the partner-program benefits, the $5–10k AML template, white-label pricing. [owner]
   - "AI Assisted / 24/7 Available" chrome on the tool pages.
   - Resolve the audit contradiction: does ClickMasters perform audits? [owner] Then align the home page FAQ, the audit how-tos and `/hire/hire-smart-contract-auditor`.
2. **Remove the legacy keyword block on `/hire/hire-hyperledger-fabric-developer`.** It holds US hourly rates, "vetted in 1–3 weeks", "run Fabric in production" and about 25 exact-match repeats. Its source is the entry for that path in `data/keyword-supplements.json`. Also check the other 51 keyword-supplement entries for similar claims.
3. **Delete published editing notes.**
   - Remove every "earlier / older / previous / live version of this page" sentence on 53 pages. Keep the corrected facts themselves.
   - Remove "our fetcher" and "evidence file" wording on 16 pages. Link the sources instead.
4. **Relabel illustrative results.**
   - Put a visible "Illustrative scenario: modelled figures, not a client result" notice at the top of every case study.
   - Replace "as reported by the client" with "modelled".
   - Remove "confidential: active protocol".
   - Change "Documented ROI" badges to "Illustrative".
5. **Correct the factual errors in `03-critical-issues.md` §4,** starting with those readers could act on:
   - the VRF coordinator address;
   - the `/services` card thresholds (SAR, §7704, FSMA 204);
   - Chainlink TWAP on 5+ pages;
   - Ethereum finality figures;
   - Reg A+ resale;
   - EIP-2981 "enforced";
   - EIP-7702 persistence;
   - the Ronin/Beanstalk audit claim;
   - the FATF threshold;
   - the EntryPoint address;
   - the calculator arithmetic;
   - code samples that do not compile (`/templates/smart-contract-templates`, `/process/nft-royalty-mechanics`, `/howto/how-to-implement-chainlink-automation`, the Dune SQL).
6. **Fix `/privacy-policy`.** The final section is cut off ("See also our"), and no legal entity is named. [owner, with counsel]

## High: biggest ranking and quality gains

7. **Deploy the current build.** 315 live pages differ from source, including all 18 rebuilt hire pages. Deploy only after the Critical items above, which affect the rebuilt pages too. See `live-vs-local.csv`.
8. **Fix the duplicate hubs** (`05-consolidation-opportunities.md` §1):
   - give `/services/page/N` curated teasers;
   - keep long hub essays and FAQPage schema on page 1 only;
   - write a unique intro for each category page;
   - make the page size large enough that one-card page-2s disappear.
9. **Rebuild the `/technologies/*` chain pages** (avg 44):
   - remove the boilerplate;
   - align the facts with the current `/technologies` hub (Avalanche L1s, Polygon zkEVM shutdown, Polkadot coretime, Arbitrum ~6.4-day window, Base off the OP Stack, Fabric 3.x);
   - start with Polkadot (29), Base, Avalanche, Polygon and Hyperledger.
10. **Rebuild or retitle the calculators** (avg 48.5):
    - make them calculate, or retitle them as guides;
    - fix the arithmetic;
    - remove the invented internal data;
    - merge the two gas calculators [GSC].
11. **Fix Hyperledger Fabric content end to end.** Cover `/howto/how-to-set-up-hyperledger-fabric`, `/services/hyperledger-fabric-network-setup` and `/technologies/hyperledger-development`:
    - Fabric 3.x;
    - the channel participation API instead of the system channel;
    - an official install script instead of a bit.ly pipe;
    - architecture concepts.
12. **Decide the top same-intent clusters with Search Console data** [GSC]:
    - proof of work vs proof of stake ×3;
    - public vs private ×3;
    - token launch ×5;
    - "how to choose a development company" ×7;
    - smart contract audit;
    - DeFi build ×5;
    - Ethereum vs Fabric ×4;
    - "why ClickMasters" ×7;
    - development services vs engineering.
13. **Fix broken promises:**
    - make each title count match its content (FAQ "20 questions", glossary "100 terms", "30-point", "12 slides", "45-point", "35 steps", "12 industries");
    - either add real downloadable files or remove the 129 dead "Download …" buttons;
    - change `/listicles/best-blockchain-development-companies` into an honest buyer's guide with a matching title.
14. **Add commercial specifics to the money pages:**
    - price and timeline anchors from the `/cost` ranges;
    - billing models (fixed-scope builds, dedicated teams, advisory retainers);
    - "what happens after you contact us".

    Applies to the wallet, consulting, development-services, exchange, tokenization, enterprise and web3 pages and all hire pages.
15. **Author and reviewer bylines.** Add a named author or technical reviewer with a short bio to commercial and YMYL pages: healthcare, cost, audit, regulation, real estate and tokenization. [owner: who can be named]
16. **Make the vendor-selection pages honest about ClickMasters.** They tell buyers to demand named teams, client references and an on-chain portfolio. Either show how ClickMasters meets each criterion or soften the criteria. [owner]

## Medium: currency, depth and consistency

17. **Update dated technology facts sitewide:**
    - Defender tense (5 pages);
    - "compiles with Solidity 0.8.28 / OpenZeppelin 5.4.0" notes (28 pages): re-test on Solidity 0.9.0 and OpenZeppelin 5.7, or say "tested on X on date";
    - L2BEAT → ETHBEAT;
    - Immutable X;
    - the Alchemy free tier;
    - The Graph hosted service;
    - Code4rena;
    - GMX GLP, dYdX v3, Lyra and Dopex;
    - TradeLens and Everledger;
    - Tornado Cash delisting;
    - CMMC Phase 2;
    - Ethereum L1 fee figures.
18. **Fix news pages whose update box contradicts the headline, meta or FAQ.** Rewrite the lede and meta to match: SEC enforcement, MiCA vs US, Layer 3, staking yields, EigenLayer, Fabric 3.0, cross-chain (remove the "Technical accuracy verified" badge until re-reviewed).
19. **Rebuild the legacy service stubs to the rebuilt-page standard:**
    - the five exchange spokes;
    - DeFi perpetuals, options, MEV, liquidation, flash-loan and impermanent loss;
    - bridge security;
    - commodity tokenization and private credit;
    - veToken;
    - the GameFi suite;
    - the three comparison sector stubs (telecom, manufacturing, identity).
20. **Complete or retitle the template pages.** Affected: SOW, contract, whitepaper, pitch deck, tokenomics audit, specification and glossary. Combine the agreement documents. Keep one scope template.
21. **Rebuild the resources section.**
    - Consolidate the six hubs into clear jobs.
    - Remove or source "90% of blockchain projects fail".
    - Refresh the June-2025 leaves: hiring guide, learning path, grant funding.
22. **City pages** (`/services/blockchain-development-company-*`):
    - add a short plain answer to the "company in <city>" question at the top: remote delivery, what we build, how to compare;
    - cut the repeated no-office disclaimers to one plus the FAQ;
    - check the Corpus Christi EU methane date and the Huntsville CMMC tense;
    - rebuild Fremont and Ontario CA, and align their "site visits" and "Pacific hours" wording with the other pages.
23. **Location pages:**
    - update the six stale meta descriptions (Boston, Charlotte, Chicago, Denver, Detroit, Las Vegas);
    - add the no-office line to every city page;
    - fix the hub H1 "Across Global Markets";
    - update the Phoenix TSMC figure;
    - add the Amazon Managed Blockchain closure to the Seattle page;
    - fill in the missing card titles on Phoenix and Portland.
24. **Partner pages:**
    - align the "official partnership" vs "no agreement required" wording;
    - remove the empty process headings;
    - recheck the Alchemy and Certora prices against vendor pages.
25. **Reconcile figures that differ across pages:**
    - vesting defaults (12/48, 12/36, 6/36);
    - PayPal promo end date;
    - pilot duration (12–18 vs 12–20 weeks);
    - asset-tokenization totals;
    - CEX/DEX costs;
    - DeFi timelines;
    - on-chain storage cost;
    - audit cost ranges.

    Keep one maintained source for each figure.
26. **Replace the same-everywhere "related" link blocks with topical links.**
    - The four comparison links, the four how-to cards and the three "Keep reading" blog posts.
    - Fix the empty or mismatched anchors (cosmos-sdk anchors, "contract review follows our .").

## Low: polish

27. Template grammar: "a Enterprise …", "a NFT …", the " : FAQs" spacing, and the duplicated H1/intro on legacy comparison pages.
28. Remove "2025" from titles and cards of pages reviewed in December 2026 where the content is current. Cut the exact-match repetition ("Ethereum vs Solana comparison 2025").
29. Trim the industry guides' FAQ answers that restate body sections word for word. Vary the identical cost ladder per vertical, or explain it once.
30. Remove the off-topic "crypto fund databases" section from `/listicles`.
31. Complete `/terms` with the legal entity and governing law. [owner, with counsel]
32. Spot-check the late-2026 regulatory and market events the reviewers could not verify. These include SEC and CFTC releases, OCC final rules, FinCEN actions and incident figures. They are cited on the pages and listed per page in `url-audit.csv` (`factual_notes`). Assign each high-traffic page an owner and a "last checked" date.

## Owner decisions needed before writing starts

| Decision | Affects |
|---|---|
| Is the initial call free? | 57 pages |
| Is there a dedicated-developer / team-extension model? | 7+ pages |
| Does ClickMasters perform audits itself? | Home, audit pages, hire auditor page |
| Where are the engineers based (wording for "US" claims)? | Home, 17 city pages |
| Who can be named as author or reviewer? | All YMYL and commercial pages |
| Do the law-firm referral and partner programmes exist? | 2 pages |
| Any real, permitted case studies or review-site profiles? | Case studies, all money pages |
| Index policy for pagination and category pages | ~20 hub URLs |
