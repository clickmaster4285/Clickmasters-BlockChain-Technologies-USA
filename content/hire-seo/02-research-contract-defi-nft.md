# Hire-role landing pages: research pack (as of 15 Dec 2026)

## A. Search intent per role

**1. "hire solidity developer"**
Top results: toptal.com/developers/solidity (marketplace), freelancer.com/hire/solidity (marketplace), usebraintrust.com/hire/solidity-developers (marketplace), bairesdev.com/technologies/solidity/hire-developers (staffing agency), uplers.com/hire-solidity-developers (staffing), ziprecruiter.com how-to-hire (job board guide), cryptojobslist.com/talent/solidity (crypto job board), lemon.io, contra.com, 8ration.com (agency).
Intent: transactional. People want a vetted Solidity dev fast and some reassurance about how screening works.
Gaps: (1) version-specific skills (0.8.x vs the new 0.9.0, custom errors in `require`, transient storage); (2) tooling literacy (Foundry 1.x vs Hardhat 3 Solidity tests); (3) concrete vetting exercises (spot the bug in a vault or ERC-20, write a fuzz/invariant test); (4) post-Pectra assumptions (EIP-7702 breaks `tx.origin == msg.sender`); (5) none gives an actual review checklist for a candidate's GitHub.

**2. "hire smart contract developer"**
Top results: upwork.com/hire/smart-contracts-freelancers (marketplace), toptal.com/developers/smart-contract (marketplace), ziprecruiter how-to-hire (job board), flexiple.com/smart-contract (marketplace), arc.dev/hire-developers/smartcontracts (marketplace), bairesdev.com/solutions/smart-contract/hire (agency), cryptojobslist (job board).
Intent: transactional, and less tied to one language. Buyers often haven't picked a chain yet.
Gaps: (1) choosing a chain/language first (EVM/Solidity vs Solana/Rust/Anchor vs Sui/Aptos Move); (2) contract architecture choices (upgradeable proxies vs immutable, modular/hook designs, account abstraction); (3) a test and audit-readiness checklist as a hiring signal; (4) how to scope before you interview (spec, threat model); (5) most results treat "smart contract developer" as Solidity-only.

**3. "hire smart contract auditor"**
Top results: fiverr.com audit gigs (several, freelance marketplace), medium.com/coinmonks "Hire a Smart Contract Auditing Company" checklist (guide), arc.dev/hire-developers/smart-contract-auditor (marketplace), coingecko.com/learn/11-best-smart-contract-auditing-companies (listicle), finder.com.au "4 features to look for" (guide), usebraintrust.com/hire/blockchain-security-auditors (marketplace), cryptojobslist blog list of audit companies.
Intent: mixed. Some searchers want a cheap freelancer (Fiverr dominates), others want to compare firms. The real job is choosing a firm or approach.
Gaps: (1) private audit vs competitive contest vs bug bounty, and when to use each; (2) the current platform landscape (Code4rena shut down in 2026, which no result reflects); (3) what "audit-ready" means (frozen commit, docs, tests, invariants) and how that affects quality; (4) how to read a sample report (severity taxonomy, fix review); (5) a red-flags list (cheap one-day audits, automated-only scans).

**4. "hire defi developer"**
Top results: toptal.com/developers/defi (marketplace), bairesdev.com/solutions/defi/hire (agency), flexiple.com/defi (marketplace), ziprecruiter how-to-hire (job board), revelo.com/blog/hire-defi-developers (guide), arc.dev/hire-developers/defi (marketplace), turing.com, usebraintrust.com, coderslink.com guide, procoders.tech guide.
Intent: transactional. Usually a product team that needs a dApp/integration built.
Gaps: (1) current protocol versions to integrate (Uniswap v4 hooks, Aave v4 hub/spoke vs v3); (2) oracle-safety skills (staleness checks, heartbeat); (3) ERC-4626 vault integration pitfalls (rounding, inflation attack); (4) concrete integration exercises (fork-test a swap or deposit against mainnet state); (5) frontend/indexing stack (viem, subgraphs). UNVERIFIED as a SERP fact; only inferred from the absence of these topics in the result snippets.

**5. "hire defi protocol developer"**
Top results are almost the same set as #4: toptal.com/defi, flexiple.com/defi, bairesdev, ziprecruiter, arc.dev/defi, toptal DeFi product managers, braintrust, revelo, cryptojobslist/talent/defi-protocols.
Intent: Google treats it as the same as #4 today. No result is written for core-protocol teams. That makes this an open niche, but search volume is likely small (UNVERIFIED; no volume data checked).
Gaps: (1) mechanism design (AMM curves, interest-rate models, liquidation design); (2) invariant/fuzz testing and formal verification as hiring criteria; (3) economic and agent-based simulation, and oracle-manipulation modelling; (4) governance/upgrade and emergency-pause design (e.g. Aave v4 hub caps and emergency stops); (5) audit-contest preparation.

**6. "hire nft developer"**
Top results: toptal.com/developers/nft (marketplace), bairesdev.com/solutions/nft/hire (agency), upwork.com/hire/nft-developers (marketplace), flexiple.com/nft, lemon.io/hire/nft-developers, devsdata.com, revelo.com blog, arc.dev, plus many agencies (scand, solulab, 8ration, suntec) and guides (cmarix 2026, qulix, osdire).
Intent: transactional with an agency tilt. Buyers are often deciding what they need: contract only, mint site, or a full marketplace.
Gaps: (1) royalty reality (ERC-2981 is voluntary; OpenSea retired its operator filter); (2) storage durability (NFT.Storage Classic stopped uploads in 2024; how pinning is done today); (3) standard choice (721 vs 721A vs 1155 vs token-bound accounts, ERC-6551); (4) mint-mechanics vetting (allowlists via Merkle/signatures, gas for batch mints, reveal); (5) metadata immutability and update policy.

## B. Verified technical facts

**Solidity / EVM (pages 1, 2)**
1. Solidity **0.9.0** was released 8 Dec 2026, the first breaking release since 0.8.0. It removes ABI coder v1/ABIEncoderV2 pragma, virtual modifiers, old EVM versions (homestead through byzantium) and the SMTChecker BMC engine. The team says it is moving to more frequent breaking releases. The planned switch to via-IR as the default was dropped from 0.9.0. Sources: https://github.com/ethereum/solidity/releases ; https://soliditylang.org/blog/ (as of 15 Dec 2026)
2. **0.8.39** (19 Nov 2026) fixed a storage-corruption bug in recursive struct copies. It also warns about larger code/initcode size limits under the Amsterdam EVM version (EIP-7954). Several 2026 security alerts were published (Jul, Sep, Oct, Nov), which supports a "candidates should track compiler bug alerts" point. Source: same (as of 15 Dec 2026)
3. **Custom errors in `require`** came in 0.8.26. A bug in named-parameter ordering was fixed in 0.8.37 (Sep 2026). Source: https://soliditylang.org/blog/ (as of 15 Dec 2026)
4. Transient storage (TSTORE/TLOAD in assembly from 0.8.24; `transient` state variables in 0.8.28): **UNVERIFIED**, because I did not read the primary source. OpenZeppelin's 5.8.0-rc.0 uses transient storage in AccessManager (https://github.com/OpenZeppelin/openzeppelin-contracts/releases, as of 15 Dec 2026).
5. **EIP-7702** is Final (type 0x04 tx; an EOA sets a delegation indicator to contract code). Its security notes say it breaks the assumption that `msg.sender == tx.origin` only holds in the top-level frame, which weakens tx.origin-based reentrancy and flash-loan guards. It also warns of **initialization front-running**: wallets must verify signed init data. Source: https://eips.ethereum.org/EIPS/eip-7702 (as of 15 Dec 2026). Pectra/May 2025 activation date: UNVERIFIED (not read).
6. **Foundry v1.0** was announced Feb 2025 by Paradigm as the first stable release. The optimizer is off by default in v1, and later 1.x releases added `forge lint` (1.3). Sources: https://paradigm.xyz/2025/02/announcing-foundry-v1-0 , https://www.getfoundry.sh/guides/migrations/foundry-v1 (from search snippets). The GitHub release page now shows only nightlies. Latest stable 1.x number: UNVERIFIED (search snippet mentions v1.10.0).
7. **Hardhat 3**: the docs are "Getting started with Hardhat 3" and support Solidity tests (`.t.sol`) alongside TypeScript/viem tests, plus Ignition deployments. The latest release is v3.25.0 (9 Dec 2026), which fixes coverage for Solidity 0.9 projects. Sources: https://hardhat.org/docs/getting-started , https://github.com/NomicFoundation/hardhat/releases (as of 15 Dec 2026). Formal "production-ready" claim: UNVERIFIED.
8. **OpenZeppelin Contracts**: latest stable is v5.7.0 (29 July; year not shown, presumably 2026). It added ERC-4337 paymasters, cross-chain bridges for ERC-20/721/1155, and Create3. v5.8.0-rc.0 (7 Dec) contains EIP-7702 helpers. Source: https://github.com/OpenZeppelin/openzeppelin-contracts/releases (as of 15 Dec 2026)
9. **Vyper**: latest stable is v0.4.3. The v0.5.0b3 beta came out 7 Dec. Source: https://github.com/vyperlang/vyper/releases (as of 15 Dec 2026)

**Multi-chain (page 2)**
10. **Anchor (Solana)** 1.0.0 was released 2 Apr 2026. It added a `Migration` account type, and `anchor test`/`localnet` now use Surfpool by default. The latest is 1.2.2 (late Oct 2026; changelog says 22 Oct, releases page shows 28 Oct). The repo is now `solana-foundation/anchor`. Sources: https://github.com/solana-foundation/anchor/releases , CHANGELOG.md (as of 15 Dec 2026)
11. **Sui Move** uses object-centric storage, not global storage. Objects have unique IDs, which lets transactions with non-overlapping inputs run in parallel. Source: https://docs.sui.io/concepts/sui-move-concepts (as of 15 Dec 2026). Aptos and Move 2024 edition details: UNVERIFIED.

**Auditor (page 3)**
12. **Code4rena** announced a wind-down on 13 May 2026. Open contests and bounties were to finish, and **Immunefi** is taking over its bug-bounty customers. Zellic had acquired Code4rena in 2024. Source: The Block, https://www.theblock.co/news/regulation/2026-05-13-immufefi-absorb-code4rena-bug-bounty-customers-shutdown-decision-401179 (from search summary; there is no primary Code4rena statement beyond a reported X post).
13. **Sherlock** (contests plus coverage), **Cantina** (contests plus Spearbit-backed reviews) and **CodeHawks** (Cyfrin) appear active. No shutdown reports were found. Sources: https://www.sherlock.xyz/audit-contests ; secondary comparisons only. Treat Cantina/CodeHawks status as UNVERIFIED by primary source.

**DeFi integration / protocol (pages 4, 5)**
14. **Uniswap v4** went live on 31 Jan 2025 across multiple chains. Hooks are external contracts attached to pools for custom logic. The docs now publish a hook Security Framework (a risk-assessment model for hooks) and have moved to developers.uniswap.org. Sources: https://blog.uniswap.org/uniswap-v4-is-here (snippet), https://developers.uniswap.org/contracts/v4/overview (as of 15 Dec 2026)
15. **Aave v4** launched on Ethereum mainnet 30 Mar 2026 (The Block). It uses a hub-and-spoke design: the Liquidity Hub holds system-wide accounting and gives each Spoke supply and borrow caps plus emergency stops, and users interact with Spokes. It later expanded to Avalanche (15 Jul 2026), per the Aave changelog via search. v3 docs and integrations remain live. Sources: https://aave.com/docs/aave-v4 , https://www.theblock.co/news/defi/2026-03-30-aave-v4-launches-ethereum-mainnet-395617 , https://aave.com/docs/resources/changelog (as of 15 Dec 2026)
16. **ERC-4626** is Final. The spec says rounding should favour the vault (round down on shares/assets out, up on amounts required), and preview functions can be manipulated. The spec doesn't cover the inflation attack itself. OpenZeppelin mitigates it with a decimals offset plus virtual shares/assets. Sources: https://eips.ethereum.org/EIPS/eip-4626 , https://docs.openzeppelin.com/contracts/5.x/erc4626 (as of 15 Dec 2026)
17. **Chainlink feeds** update on a deviation threshold or heartbeat. Developers must check `updatedAt` from `latestRoundData()` against their own staleness limit. Tokenized-equity feeds pause when markets are closed. Scheduled (cron) updates for some feeds end around 30 Sep 2026. Source: https://docs.chain.link/docs/data-feeds/ and changelog (from search summary, as of 15 Dec 2026). L2 sequencer uptime feed: UNVERIFIED.

**NFT (page 6)**
18. **ERC-2981** is Final and says royalty payment "must be voluntary". Marketplaces that don't implement it pay nothing. Source: https://eips.ethereum.org/EIPS/eip-2981 (as of 15 Dec 2026)
19. **OpenSea** retired its Operator Filter on 31 Aug 2023. Collections that had it enabled kept enforced fees until 29 Feb 2024, and creator fees have been optional since then. Source: https://opensea.io/blog/articles/on-creator-fees ; The Block 2023 (from search summary). No later change was found.
20. **ERC-6551** (token-bound accounts) is still in **Review**, not Final. The registry is at `0x000000006551c19487814612e58FE06813775758`. Source: https://eips.ethereum.org/EIPS/eip-6551 (as of 15 Dec 2026)
21. **NFT.Storage Classic** stopped new uploads and pinning on 30 Jun 2024. Existing data stays retrievable through IPFS/Filecoin but may degrade, and it recommends migrating to Pinata or Lighthouse. Source: https://nft.storage/nft-storage-classic , https://docs.pinata.cloud/frameworks/migrating-from-nft-storage (from search summary)
22. ERC-721A, ERC-1155, ERC-7572 and Arweave status: UNVERIFIED (not checked).

## C. Distinctness

**1 vs 2:** The intents are close but separable. "Solidity developer" is a language-specific query from buyers already committed to the EVM, so that page should go deep on Solidity versions, tooling and EVM pitfalls. "Smart contract developer" is chain-agnostic, and its SERP mixes generic marketplace pages. That page should lead with chain/language selection (EVM, Solana/Anchor, Move) and contract architecture. Some Toptal pages rank for both, so keep the Solidity-specific depth off page 2 to avoid cannibalisation.

**4 vs 5:** Google currently returns almost identical results for both (Toptal, Flexiple, BairesDev, Arc, Braintrust), so the search intent is effectively the same today. Page 5 can only be distinct if its content targets core-protocol buyers (mechanism design, invariants, economic modelling, audit-contest preparation), with page 4 kept on integrating existing protocols. Expect page 5 to win long-tail queries ("AMM developer", "lending protocol developer") rather than its head term. If cannibalisation shows up in GSC, merging it into page 4 is a reasonable fallback.
