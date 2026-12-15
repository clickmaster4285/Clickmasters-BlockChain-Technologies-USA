# Hire-role pages: research (as of 15 Dec 2026)

Notes on method. The SERP lists come from one US web search per head query, so treat the ordering as approximate. A fact is marked "verified" only if I read the official page. Where the only source was news or law-firm summaries, the fact is marked as such. I have left out every rate and salary figure, even where a SERP page showed one.

---

## 1. hire-blockchain-developer

**A. SERP for "hire blockchain developers"**
1. upwork.com/hire/blockchain-developers: talent marketplace
2. toptal.com/developers/blockchain: vetted talent network
3. bairesdev.com/blog/hire-blockchain-developers: nearshore agency guide
4. block.fiverr.com/hire/blockchain-development: freelance marketplace
5. arc.dev/hire-developers/blockchain, lemon.io, proxify.io: vetted remote marketplaces
6. cmarix.com, bacancytechnology.com, devteam.space: offshore agencies

**Intent:** commercial. Searchers want a fast, low-risk source of vetted developers, and most of the results are marketplace sales pages.

**Gaps:**
- No result separates core/protocol engineers (clients, consensus, Rust/Go) from application engineers (Solidity, frontend).
- None explains how to choose a developer by chain: EVM vs Solana vs Cosmos SDK.
- Security vetting gets only a passing mention. No result covers audit history, testing frameworks (Foundry/Hardhat) or post-Pectra wallet changes (EIP-7702).
- No result offers a work sample or paid trial rubric.
- No result covers ownership terms: IP, deployer keys, admin multisig handover.

**B. Facts**
- **ERC-4337 is Final.** It adds account abstraction through an alt mempool, bundlers and a singleton EntryPoint, without consensus changes. Source: https://eips.ethereum.org/EIPS/eip-4337 (as of 15 Dec 2026)
- **Pectra activated on 7 May 2025 at 10:05 UTC (epoch 364032).** It includes EIP-7702, which lets EOAs take on smart-contract behaviour (batching, sponsored gas, recovery), and EIP-7691, which raises blob target/max to 6/9. Source: https://ethereum.org/roadmap/pectra/ (as of 15 Dec 2026)
- **ERC-1155 (Multi Token Standard) is Final.** Source: https://eips.ethereum.org/EIPS/eip-1155 (as of 15 Dec 2026)
- **ERC-4361 (Sign-In with Ethereum) is Final.** Source: https://eips.ethereum.org/EIPS/eip-4361 (as of 15 Dec 2026)
- **Current library versions:** wagmi latest is 3.7.12 and viem latest is 2.58.13. Sources: https://registry.npmjs.org/wagmi/latest and https://registry.npmjs.org/viem/latest (as of 15 Dec 2026). Say "wagmi v3 / viem v2", not v1/v2.
- **Core vs app split:** a CryptoJobsList/Revelo-type guide notes that "a new blockchain protocol requires a core blockchain developer". This is a SERP observation only; I have no official source for the split.

---

## 2. hire-blockchain-developer-startup

**A. SERP for "hire blockchain developer for startup"**
Upwork (several URLs), Toptal, wellfound.com/hire/blockchain-developers (startup job board), lemon.io, contra.com, and a Patreon listicle.

**Intent:** a founder wants to know where to find someone and whether to hire full-time or freelance. The SERP is almost the same as #1, with Wellfound added.

**Gaps:**
- No result gives stage-based guidance: pre-seed MVP, then seed first hire, then Series A team.
- No result tests whether the product needs a chain at all. Only one listicle mentions it.
- No result compares a technical cofounder, a first hire and an agency-built MVP.
- No result covers handover from an agency to an in-house team: repo, keys, multisig, audits.
- No result addresses non-technical founders evaluating Solidity.

**B. Facts**
- **YC on agencies as a hiring channel:** Harj Taggar, "How to Hire Your First Engineer" (YC blog, 21 Aug 2018), ranks personal networks first and marketplaces second. He calls traditional recruiting agencies a poor use of time because of adverse selection. He also advises writing down explicit hiring criteria and scoring candidates against them. Source: https://www.ycombinator.com/blog/how-to-hire-your-first-engineer
  - Caveat: he means recruiting agencies, not dev shops. The author co-founded Triplebyte, a hiring marketplace.
- **YC on technical cofounders:** Dalton Caldwell, "Why you really do need a technical co-founder" (YC blog, 30 Nov 2023), says YC has seen companies without one underperform. It argues against relying on dev shops, part-time consultants or no-code tools as a substitute. Source: https://www.ycombinator.com/blog/why-you-really-do-need-a-technical-co-founder
  - This is awkward for an agency page. Address it honestly: an agency builds or validates the MVP, while the cofounder or first hire owns the architecture.
- **Wellfound positioning:** Wellfound markets itself as startup-specific: "vast majority of candidates … interested in joining a startup". Source: https://wellfound.com/hire/blockchain-developers (vendor claim)
- **Chain-specific facts:** reuse the EIP and library facts from #1.
- **UNVERIFIED:** I did not read a fractional-CTO source that I could cite.

---

## 3. hire-web3-developer

**A. SERP for "hire web3 developer"**
1. toptal.com/developers/web3-js: vetted network
2. ziprecruiter.com/hiring/how-to-hire/web3-developer: job board
3. wellfound.com/hire/web3-developers: startup job board
4. upwork.com/hire/web3.js-freelancers: marketplace
5. arc.dev, lemon.io, usebraintrust.com: vetted marketplaces
6. hacken.io guide and procoders.tech/revelo.com blogs: guides

**Intent:** commercial, as in #1. The SERP is keyed on "web3.js", which is a dated library framing.

**Gaps:**
- No result covers the current stack (wagmi v3, viem v2) instead of web3.js/ethers.
- None covers wallet connection standards: EIP-6963 discovery and Reown AppKit/WalletConnect.
- None covers SIWE authentication, smart accounts (4337/7702) or the indexing choice (subgraph vs Ponder/Envio).
- None covers RPC and failover, or transaction UX (simulation, pending/replace states).

**B. Facts**
- **EIP-6963 (Multi Injected Provider Discovery) is Final.** Wallets announce EIP-1193 providers through window events instead of contending for `window.ethereum`. Source: https://eips.ethereum.org/EIPS/eip-6963 (as of 15 Dec 2026)
- **Reown AppKit replaces Web3Modal.** WalletConnect Inc. became Reown, and the `@web3modal/*` packages were deprecated in favour of `@reown/appkit-*`. The deprecation deadline was 17 Feb 2025. AppKit supports React, Next.js, Vue, Svelte, Nuxt, JS, React Native, Flutter, Android, iOS and Unity. It covers EVM, Solana on most frameworks, and Bitcoin on most web/mobile. Sources: https://docs.reown.com/advanced/walletconnect-deprecations, https://docs.reown.com/appkit/overview, https://docs.reown.com/appkit/upgrade/to-reown-appkit-web (as of 15 Dec 2026)
  - I read the overview directly. The rename and deadline come from search excerpts of the Reown docs.
- **wagmi and viem versions:** wagmi 3.7.12 and viem 2.58.13. Sources: npm registry, as in #1 (15 Dec 2026)
- **SIWE is Final (ERC-4361).** Source: https://eips.ethereum.org/EIPS/eip-4361
- **EIP-7702 is live since Pectra (7 May 2025) and ERC-4337 is Final.** Sources: as in #1
- **The Graph:** a subgraph has three parts: a manifest (subgraph.yaml), a schema (schema.graphql) and AssemblyScript mappings. Subgraph Studio is free, rate-limited and private, and is intended for dev/test. Publishing to The Graph Network is an on-chain action that uses decentralised indexers and removes rate limits. Source: https://thegraph.com/docs/en/subgraphs/quick-start/ (as of 15 Dec 2026)
- **Ponder:** an open-source TypeScript framework that indexes EVM data into a Postgres schema. Source: https://ponder.sh/docs/get-started
- **Envio HyperIndex:** TypeScript handlers on a Rust engine, supporting EVM, SVM and Fuel chains. Solana support is stable as of v3.11. Source: https://docs.envio.dev/docs/HyperIndex/overview
- **Goldsky:** offers hosted Subgraphs and Turbo, which streams chain data into your own DB. Source: https://docs.goldsky.com/introduction
  - UNVERIFIED: Goldsky's compatibility with The Graph subgraphs is not stated on the page I read.

---

## 4. hire-crypto-exchange-developer

**A. SERP for "hire crypto exchange developer"**
1. arc.dev/hire-developers/crypto-exchange-design: vetted marketplace
2. codementor.io article (vendor guest post): guide
3. block.fiverr.com/hire/exchange-website and fiverr white-label gigs: marketplace
4. upwork.com/hire/bitcoin-freelancers: marketplace
5. cryptojobslist.com/talent/exchange (city variants): job board / talent
6. toptal.com/cypto-wallet: vetted network

**Intent:** buyers looking for a dev or vendor to build an exchange, often white-label. The SERP is thin and low quality.

**Gaps:**
- No result breaks the work into roles: matching engine/low-latency, wallet/custody, market-data and trading APIs (REST/WebSocket/FIX), risk/ledger, and compliance integrations.
- None checks a candidate's regulatory literacy: Travel Rule, MiCA, BitLicense, MSB.
- None covers custody key management (MPC/HSM, hot/cold).
- None covers proof-of-reserves engineering.
- None covers testing for matching-engine determinism.

**B. Facts**
- **FIX:** FIX Latest is the recommended version and is upgraded through extension packs. FIX 4.2 and 4.4 are still supported for legacy use. Messages can be carried over TCP, multicast or WebSocket, in tag-value, binary or JSON encodings. Source: https://www.fixtrading.org/standards/fix-protocol/ (as of 15 Dec 2026)
- **FATF Recommendation 16 (Travel Rule):** revised at the June 2025 plenary. The adoption date was 13 June per CGAP and published 18 June per Japan's FSA. The revision broadens R.16 from wire transfers to cross-border payments and value transfers more generally, and strengthens originator/beneficiary information. Compliance is required by end-2030. FATF opened a consultation on implementation guidance on 24 June 2026.
  - Sources: https://www.fatf-gafi.org/en/publications/Fatfrecommendations/update-Recommendation-16-payment-transparency-june-2025.html (returned 403 to me) and https://www.cgap.org/blog/fatfs-revised-travel-rule-key-changes-for-payment-transparency
  - Verified via search excerpts. I could not fetch the FATF page itself. The VASP-specific Travel Rule details are UNVERIFIED.
- **FinCEN MSB registration:** file FinCEN Form 107 within 180 days of establishment and renew every 24 months. Source: https://www.fincen.gov/resources/money-services-business-msb-registration (as of 15 Dec 2026)
  - FinCEN guidance FIN-2019-G001 (9 May 2019) consolidates how MSB rules apply to convertible-virtual-currency exchangers, who are money transmitters. Source: https://www.fincen.gov/sites/default/files/2019-05/FinCEN%20Guidance%20CVC%20FINAL%20508.pdf. I took this from law-firm summaries and did not read the PDF.
- **NYDFS:** Virtual Currency Business Activity involving New York or NY residents needs a BitLicense (23 NYCRR Part 200) or a limited-purpose trust charter. Exchange services, custody, and transmission all trigger licensing. "Purely technical software development" generally does not. Source: https://www.dfs.ny.gov/virtual_currency_businesses (as of 15 Dec 2026)
  - The software-development exemption is useful for an agency page.
- **MiCA:** the grandfathering/transitional period under Art. 143(3) ended no later than 1 July 2026. ESMA's 23 June 2026 statement (ESMA75-113276571-1710) tells unauthorised CASPs to wind down in an orderly way. It also reminds firms that CASPs cannot outsource custody to non-CASPs.
  - Sources: https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica and https://www.esma.europa.eu/document/esma-public-statement-end-mica-transitional-period
  - The overview page was read. The statement details come from search excerpts.
  - Do not cite the "335 authorised CASPs" figure. It comes from a slide deck.
- **UNVERIFIED (not read):**
  - Proof-of-reserves best practice (Merkle-tree liabilities plus on-chain attestations)
  - Chainalysis, Elliptic and TRM product names and capabilities

  Name them only generically ("blockchain analytics/screening providers").

---

## 5. hire-crypto-exchange-engineering-team

**A. SERP for "crypto exchange engineering team hire build"**
The results are mostly job postings and news:
- coindesk.com (Revolut hiring a tech lead to build an exchange, 2021)
- dlnews.com (exchange recruiting volume)
- Greenhouse, Workable and join.com postings ("Founding Exchange Engineer", CTO roles)
- cryptojobslist.com CTO listings
- arc.dev

There is no clear commercial head term. The "white label crypto exchange" queries are a separate, much stronger commercial SERP (not searched here).

**Intent:** ambiguous. Mostly job seekers and employers posting roles. Buyers assembling a team tend to search "crypto exchange development company" or "white label exchange".

**Gaps:**
- No result covers team composition and sequencing: architect/CTO, then matching engine, ledger, custody, then security/SRE, then compliance engineering.
- None compares in-house, a vendor build and white-label: what you own vs license, and regulator outsourcing rules.
- None covers what regulators expect of the team, such as the MiCA custody-outsourcing restriction.
- None gives a build timeline by phase.

**B. Facts**
- **Postings show exchange-specific skills:** matching-engine experience (Revolut tech lead, coindesk 2021) and security, redundancy and regulatory requirements (CTO posting). These are anecdotal observations, not a standard.
- **MiCA custody outsourcing:** CASPs may not outsource custody to entities that are not authorised CASPs (ESMA, 23 June 2026, per excerpt). This matters for vendor/white-label custody decisions.
- **BitLicense outsourcing:** a BitLicensee also needs a separate money transmitter licence for fiat transmission. Source: https://www.dfs.ny.gov/virtual_currency_businesses
- **App-store distribution:** Apple 3.1.5(iii) lets apps facilitate crypto transactions "on an approved exchange, provided they are offered only in countries or regions where the app has appropriate licensing". Apps for crypto futures or crypto-securities trading must come from established financial institutions (3.1.5(iv)). Wallets must come from developers enrolled as an organisation (3.1.5(i)). Source: https://developer.apple.com/app-store/review/guidelines/ (as of 15 Dec 2026)
- **Google Play:** crypto buying, holding and exchange should go through certified services in regulated jurisdictions, and Play may request licensing documents. Source: https://support.google.com/googleplay/android-developer/answer/13607354
- **Plus:** the FATF, FinCEN and MiCA facts from #4.

---

## 6. hire-gamefi-developer

**A. SERP for "hire gamefi developer"**
1. cryptojobslist.com/talent/gamefi: talent board
2. pro.fiverr.com game development: marketplace
3. freelancer.com game development: marketplace
4. upwork.com/hire/game-developers: marketplace
5. blockchain.smartosc.com, "what you need to find in a good gamefi developer": agency guide
6. smartdev.com and ventionteams.com: agencies

**Intent:** mixed. Generic game-dev marketplaces dominate, and GameFi-specific depth is nearly absent.

**Gaps:**
- No result covers designing a sustainable game economy (sinks/faucets, avoiding play-to-earn collapse).
- None covers store policies (Steam ban, Apple/Google rules) or how they shape architecture.
- None covers engine SDKs (Unity/Unreal) and embedded/passkey wallets.
- None covers chain choice (Immutable zkEVM, Ronin L2, Base, etc.) or on-chain vs off-chain item state.

**B. Facts**
- **Steam:** "What you shouldn't publish on Steam" includes "Applications built on blockchain technology that issue or allow exchange of cryptocurrencies or NFTs." Source: https://partner.steamgames.com/doc/gettingstarted/onboarding (as of 15 Dec 2026)
- **Apple 3.1.1:**
  - Apps may use in-app purchase for NFT services (minting, listing, transferring).
  - Apps may show users their own NFTs only if "NFT ownership does not unlock features or functionality within the app".
  - Outside the US storefront, apps may not link to non-IAP NFT purchase mechanisms.
  - 3.1.5(ii): no on-device mining. 3.1.5(v): no crypto rewards for tasks.

  Source: https://developer.apple.com/app-store/review/guidelines/ (as of 15 Dec 2026)
- **Google Play (blockchain-based content):**
  - Declare Tokenized Digital Assets on the Financial features declaration.
  - Label in-app products that are tokenized assets.
  - No paying for a chance at NFTs of unknown value unless the app is an approved gambling app.
  - Purchased NFTs should be used in-game.
  - No promoting or glamorising earnings.

  Source: https://support.google.com/googleplay/android-developer/answer/13607354 (as of 15 Dec 2026)
- **Epic Games Store:** allows blockchain games that follow the law, disclose terms and are age-rated. It makes an AO-rating exception where the rating is due solely to blockchain/NFT use. Sources: news reports (pcgamer.com, gamedeveloper.com). Epic's own Blockchain Technology Requirements page was not read: UNVERIFIED.
- **ERC-1155 is Final:** a single contract manages fungible and non-fungible items. Source: https://eips.ethereum.org/EIPS/eip-1155
- **Immutable:**
  - Immutable X is being merged into Immutable zkEVM. This was announced April 2025.
  - Feb 2026 reports say games and staking had moved, and the migration-contracts repo says Immutable X will be sunset in early 2026.
  - Source: https://github.com/immutable/imx-migration-contracts (via search excerpt) and decrypt.co/314139. The final sunset date is UNVERIFIED.
  - Write for zkEVM only.
- **Immutable Unity SDK:** github.com/immutable/unity-immutable-sdk is active and not archived (1,690 commits). Its README scopes it to Immutable Passport integration, with samples for Unity 2021.3 and Unity 6. Source: https://github.com/immutable/unity-immutable-sdk (15 Dec 2026)
- **thirdweb:** the Unity SDK v6 is current (there is a v5→v6 migration guide). The repo is not archived and there is no deprecation notice. An Unreal Engine SDK is listed in the docs. Sources: https://portal.thirdweb.com/unity and https://github.com/thirdweb-dev/unity-sdk (15 Dec 2026)
- **Reown AppKit has a Unity SDK.** Source: https://docs.reown.com/appkit/overview
- **Ronin:**
  - Migrated from a sidechain to an OP Stack Ethereum L2 at block 55,577,490 on 12 May 2026 (reported complete 12–13 May).
  - RON remains the gas token.
  - Sources: theblock.co/post/400732 and kucoin.com news (news only, not Ronin docs). Treat as reported. Inflation figures conflict, so omit them.

---

## C. Distinctness

**1 vs 2 vs 3**
- **#1 vs #2:** effectively the same SERP. Upwork and Toptal dominate both, and #2 only adds Wellfound. There is no real separate head intent; "for startup" is a modifier.
  - Keep #2 only if it is a genuinely different page: stage-based guidance (MVP agency vs first hire vs cofounder, YC framing, handover). Otherwise fold it into #1 as a section, and canonicalise or 301 it.
- **#3 is distinct.** "Web3 developer" pulls web3.js/full-stack and dApp-frontend results and different Toptal/Arc URLs. A stack-focused page (wallet connection, indexing, SIWE) has its own intent. Keep it.

**4 vs 5**
- **#4** has a thin but real commercial intent: buyers seeking an exchange developer or vendor.
- **#5** ("engineering team") has no commercial SERP of its own. It returns job postings and news, so search intent is mostly job seekers.
- The buyer intent behind #5 really lives in "crypto exchange development company / white-label exchange" queries.
- **Recommendation:** consolidate #5 into #4 as a "building a full team / in-house vs vendor vs white-label" section. Alternatively, retarget #5 at the white-label vs in-house decision, after checking that SERP, which I did not search.
