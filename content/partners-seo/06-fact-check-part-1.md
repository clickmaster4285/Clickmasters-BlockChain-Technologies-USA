# Partner fact-check, batch 1 (as of 2026-12-15)

Entries: partners-trail-of-bits, partners-certora, partners-blockchain-legal-counsel (Cooley LLP), blockchain-partner-openzeppelin, blockchain-partner-chainlink. Source file: `d:/blockchain tech/data/partners.js`.

Status key: VERIFIED / OUTDATED / UNSUPPORTED / FALSE / RISK (wording implies a formal programme, endorsement or joint work).

## Cross-cutting relationship-wording risks (all 5 entries)

| Pattern | Where | Risk | Suggested fix |
|---|---|---|---|
| "X Partnership" in title/hero, plus "our audit partner", "our formal verification partner", "our oracle partner", "our smart contract library partner" | All 5 | The relationship type is not documented publicly. "Partner" can read as a formal programme tier or an endorsement. None of the 5 companies list ClickMasters publicly. | Keep "partner" (owner-confirmed), but add no tier, programme name or "official" wording. Consider "we work with" in body copy. |
| OpenZeppelin Contracts and Chainlink Data Feeds/VRF are permissionless: anyone can use them without a relationship | OZ, Chainlink | "Partnership" framing implies that access depends on the relationship, which is misleading. | State plainly that the library and feeds are open/permissionless and that the "partnership" is about how we work, not about access. |
| "we coordinate the Trail of Bits engagement ... fix findings for Trail of Bits' follow-up review"; "Through our Certora partnership, we ... coordinate the verification work"; "we bring in Cooley LLP" | ToB, Certora, Cooley | Implies an established joint delivery process or referral arrangement. No public evidence. | Use conditional wording: "if you engage Trail of Bits, we prepare ... and fix findings". The Cooley entry already says advice is given under the client's own engagement, which is good. |
| "Our standard is an independent audit before mainnet launch" | ToB | Fine as a ClickMasters policy. It does not imply ToB does every audit. | Keep. |

---

## 1. Trail of Bits (partners-trail-of-bits)

### Existing claims

| Claim | Status | Correction | Source |
|---|---|---|---|
| Trail of Bits is a security research and audit firm | VERIFIED | — | https://www.trailofbits.com/services/ ; https://blog.trailofbits.com/categories/audits/ |
| Its team built Slither (Solidity static analyzer) | VERIFIED, incomplete | Slither analyzes **Solidity and Vyper**. Licence AGPL-3.0. Python 3.10+. About 100 detectors. | https://github.com/crytic/slither |
| Its team built Echidna (property-based fuzzer for EVM contracts) | VERIFIED | Written in Haskell, AGPL-3.0, under the crytic org (Trail of Bits). Vyper support limited. | https://github.com/crytic/echidna |
| "Both are open source, so your team can run them in CI" | VERIFIED | Licence is AGPLv3, not permissive. Slither has an official GitHub Action (slither-action) and pre-commit integration. | https://github.com/crytic/slither |
| Trail of Bits publishes audit reports (with client consent), research posts and testing guides | VERIFIED | The publications repo says: "Companies that have allowed us to speak about our work can be found here. Many more remain confidential." Some reports include fix-review reports. | https://github.com/trailofbits/publications |
| Credibility chip: "Slither creators" | VERIFIED | — | https://github.com/crytic/slither |
| Credibility chip: "Independent review" | VERIFIED (generic) | — | — |
| "Fix findings for Trail of Bits' follow-up review" | VERIFIED that ToB performs fix reviews; RISK as phrased (implies an agreed joint process) | Say "fix reviews are typically scoped with the auditor". | https://github.com/trailofbits/publications (fix-review links) |
| "Established audit firms are often booked weeks ahead" | UNSUPPORTED (no official source), low risk | Soften to "can be booked weeks ahead". | — |
| Alternative firms: OpenZeppelin, Spearbit, ConsenSys Diligence, Cyfrin, Code4rena, Cantina | Not verified this pass (outside scope) | Spearbit is commonly reported as operating under Cantina. Check before publishing, or drop Spearbit/Cantina duplication. OpenZeppelin is now an S&P Global business unit (see OZ). | — |
| Partnership/engagement-coordination wording | RISK | ToB publishes no public partner or referral programme. Do not imply one. | Search found no partner programme on trailofbits.com |

### Verified additions

| Fact | Source | As of |
|---|---|---|
| Trail of Bits also maintains **Medusa**, a go-ethereum-based, parallel, coverage-guided smart contract fuzzer "inspired by Echidna" (Go, AGPL-3.0). | https://github.com/crytic/medusa | 2026-12 |
| ToB says its blockchain reviews use Slither, Echidna and Medusa, cover layers beyond contracts (nodes, bridges, off-chain components), and can deliver custom detectors and invariant/fuzzing harnesses. | https://www.trailofbits.com/services/software-assurance/blockchain/ (ToB service page) | 2026-12 |
| ToB publishes the free "Building Secure Smart Contracts" guide (github.com/crytic/building-secure-contracts, AGPLv3), covering development guidelines and tool tutorials. | https://github.com/crytic/building-secure-contracts ; https://secure-contracts.com | 2026-12 |
| Released Slither-MCP (Nov 2025), which exposes Slither's analysis to LLM tooling. | https://blog.trailofbits.com/categories/slither/ | 2026-12 |
| Open-source vs commercial: Slither, Echidna and Medusa are open source (AGPL-3.0; ToB offers licence exceptions on request). Security reviews are commercial engagements with no public price list. | https://github.com/crytic/slither | 2026-12 |
| Partner programme: none public. ToB announces individual ecosystem partnerships (e.g. TVM Ventures/TON as "preferred security partner", Semgrep 2024). These are not an open programme. | https://blog.trailofbits.com/2024/09/19/announcing-the-trail-of-bits-and-semgrep-partnership/ ; https://resources.trailofbits.com/ton-partnership-blockchain-security | 2026-12 |
| Limitation worth stating: the published review list covers only consenting clients, so the absence of a report says nothing about an audit. | https://github.com/trailofbits/publications | 2026-12 |

---

## 2. Certora (partners-certora)

### Existing claims

| Claim | Status | Correction | Source |
|---|---|---|---|
| The Certora Prover checks whether a contract satisfies rules written in CVL | VERIFIED | — | https://docs.certora.com/en/latest/ |
| Certora open-sourced the Prover in February 2025 | VERIFIED | Exact date 24 Feb 2025. Licence GPL-3.0. Targets EVM, Solana (sBPF) and Stellar (WASM). | https://certora.com/blog/certora-goes-open-source ; https://github.com/Certora/CertoraProver |
| Credibility chip "Open-source prover" | VERIFIED | Add "GPL-3.0". | https://github.com/Certora/CertoraProver |
| Formal verification checks properties "against every possible input and execution path"; table: "All inputs and paths, for the properties specified" | OUTDATED/OVERSTATED | True only within the Prover's modelling. Loops are unrolled to a bound (`--loop_iter`, default 1). `--optimistic_loop` is documented as **unsound** and can hide bugs. Timeouts and summarisation also limit coverage. Suggested: "all inputs and paths within the model's assumptions (e.g. loop bounds)". | https://docs.certora.com/en/latest/docs/prover/approx/loops.html |
| Examples "total supply never exceeds max supply", "sum of balances equals total supply" | VERIFIED (standard CVL invariant examples) | — | https://docs.certora.com/en/latest/ |
| Manual audit vs FV comparison table (time, limitation, best-for) | Opinion, reasonable | — | — |
| Alternatives: Halmos, Kontrol (Runtime Verification), solc SMTChecker; Echidna and Foundry invariant tests | Not verified individually this pass; widely known | Halmos is by a16z. Check before adding attributions. | — |
| "Through our Certora partnership, we scope ... and coordinate the verification work" | RISK | No public partner programme found. Certora sells audits and FV as quoted services. Rephrase: "if Certora's services are engaged, we ..." or "we write and run CVL specs with the open-source Prover". | https://certora.com/pricing |
| "Specifications and results stay in your repository" | VERIFIED in principle (specs are `.spec` files plus a conf) | — | — |

### Verified additions

| Fact | Source | As of |
|---|---|---|
| Prover source is GPL-3.0 on GitHub and builds locally on macOS/Linux. Users can also run it on Certora's cloud. | https://github.com/Certora/CertoraProver | 2026-12 |
| Cloud runs need a Certora API key. Pricing page shows **AutoProver Pro $120/month + usage** and **Enterprise from $3,000/month**; audits and formal-verification services are custom-quoted ("Pricing depends on scope"). | https://certora.com/pricing | 2026-12 (prices change; cite with date) |
| Docs cover the Solana Prover, "Sunbeam" for Soroban (Stellar, Rust) and a Sui Prover for Move, plus **Gambit**, a mutation generator for testing Solidity specs. | https://docs.certora.com/en/latest/ | 2026-12 |
| Loop handling: pessimistic mode (default) is sound; optimistic loop mode is explicitly unsound. A buyer should ask which flags were used. | https://docs.certora.com/en/latest/docs/prover/approx/loops.html | 2026-12 |
| Vendor-stated (attribute as Certora's claim, do not restate as fact): Certora reports 7+ years of development, ">$100B TVL secured", named users incl. Aave, Uniswap, Lido, EigenLayer, Morpho. | https://certora.com/blog/certora-goes-open-source | Feb 2025 |
| Open-source vs commercial: the Prover and CVL are free/open source (permissionless). Certora's audit, FV services and hosted AutoProver plans are commercial. No public partner programme found. | https://certora.com/pricing | 2026-12 |

---

## 3. Cooley LLP (partners-blockchain-legal-counsel)

### Existing claims

| Claim | Status | Correction | Source |
|---|---|---|---|
| Cooley has a blockchain practice (implied by "Blockchain Legal Counsel") | VERIFIED | Official practice name: **"Blockchain Technology and Tokenization"** (Industries). Cooley also has a Fintech industry group and a Financial Services Regulatory practice. | https://www.cooley.com/services/industry/blockchain-technology-tokenization |
| Credibility chips: "Token issuance", "Exchange licensing", "DAO formation", "Regulatory compliance" | PARTLY UNSUPPORTED as Cooley capabilities | Cooley's blockchain page lists securities/broker-dealer/ATS, transactional, privacy, IP, cybersecurity, public policy, disputes/litigation and tax. It does **not** specifically name DAO formation or exchange licensing. Money-transmission work is attributed to Cooley's fintech/payments practice by Chambers, not by Cooley's page. Present the chips as generic topic areas, not Cooley credentials. | https://www.cooley.com/services/industry/blockchain-technology-tokenization ; https://chambers.com/law-firm/cooley-llp-fintech-49:3562 |
| Reg D 506(c) offering leads to transfer restrictions and KYC/accredited-investor checks | VERIFIED in substance (506(c) requires reasonable steps to verify accredited status; Reg D securities are restricted) | Say "accredited-investor verification and transfer restrictions". | SEC Rule 506(c) (17 CFR 230.506(c)) |
| FinCEN MSB registration, state money transmitter licences, NY BitLicense | VERIFIED (general regulatory facts) | BitLicense is issued by NYDFS. | https://www.fincen.gov/enforcement-actions-failure-register-money-services-business |
| Operating an unlicensed or unregistered money transmitting business can be a federal crime under 18 U.S.C. § 1960 | VERIFIED | Up to 5 years' imprisonment. | https://www.law.cornell.edu/uscode/text/18/1960 |
| "We bring in Cooley LLP; legal advice is given under the client's own engagement" | RISK, mitigated | Good disclaimer. "Bring in" still implies a referral arrangement; keep "we can introduce" at most. Never imply Cooley reviews or endorses ClickMasters' technical work. | — |
| "We are engineers, not lawyers" | Keep | Good. | — |
| Law-firm advertising | RISK | Naming a law firm as a "partner" on a marketing page can raise attorney-advertising and endorsement concerns for the firm. Get Cooley's written OK for use of its name, as for all partners. | — |

### Verified additions

| Fact | Source | As of |
|---|---|---|
| Cooley says its lawyers "have been involved in the Blockchain space from its earliest days" and that the team includes former SEC lawyers. | https://www.cooley.com/services/industry/blockchain-technology-tokenization | 2026-12 |
| Chambers FinTech 2027 (announced 3 Dec 2026) recognised Cooley in seven practice areas across the US and UK, including individual rankings in "FinTech Legal: Blockchain & Cryptocurrencies". | https://www.cooley.com/news/coverage/2026/2026-12-03-chambers-fintech-2027-recognizes-cooley-lawyers-practices | 2026-12 |
| Cooley expanded its crypto and fintech litigation capability in Dec 2025 (government investigations and commercial litigation). | https://www.cooley.com/news/coverage/2025/2025-12-15-cooley-enhances-crypto-and-fintech-litigation-capabilities | 2025-12 |
| Cooley's Financial Services Regulatory practice advises on digital currency and blockchain activities. | https://www.cooley.com/services/practice/financial-services-regulatory/in-depth | 2026-12 |
| Commercial: legal services are a direct client–firm engagement (no public pricing). No public referral or partner programme. | — | 2026-12 |

---

## 4. OpenZeppelin (blockchain-partner-openzeppelin)

### Existing claims

| Claim | Status | Correction | Source |
|---|---|---|---|
| OpenZeppelin Contracts is an open-source library of audited Solidity building blocks | VERIFIED | Licence **MIT**. Audit reports are in the repo's `audits/` folder. The README warns "using OpenZeppelin Contracts is not a substitute for a security audit". | https://github.com/OpenZeppelin/openzeppelin-contracts |
| Token standards ERC-20/721/1155/2981 + listed extensions (ERC20Votes, Permit, Burnable, Capped, URIStorage, Enumerable, Royalty) | VERIFIED | — | https://raw.githubusercontent.com/OpenZeppelin/openzeppelin-contracts/master/CHANGELOG.md |
| Ownable, Ownable2Step | VERIFIED | Ownable2Step dates from **v4.8**, not v5. Fine as written. | CHANGELOG (4.8.0) |
| AccessManager "added in v5" | VERIFIED | Added in 5.0.0 (2023-10-05). Changed in 5.1, 5.7 and 5.8-rc (cancel permissions; 5.8.0-rc.0 fixes a `_canCancel` bug introduced in 5.7). | CHANGELOG ; https://github.com/OpenZeppelin/openzeppelin-contracts/releases |
| ReentrancyGuard and ReentrancyGuardTransient | VERIFIED | ReentrancyGuardTransient was added in **5.1.0** (2024-10-17) and needs transient storage (EIP-1153, Cancun). 5.5 added `nonReentrantView`. | CHANGELOG |
| Pausable, SafeERC20 (handles tokens that return no boolean) | VERIFIED | Since v5, Pausable and ReentrancyGuard live in `utils/`. | CHANGELOG 5.0.0 |
| Governor, TimelockController; proxies UUPS, Transparent, Beacon | VERIFIED | 5.6.0 breaking change: `ERC1967Proxy` and `TransparentUpgradeableProxy` **mandate initialization during construction**. | CHANGELOG 5.6.0 |
| "v5 uses ERC-7201 namespaced storage; v4 needed `__gap` arrays" | VERIFIED | Upgradeable contracts use EIP-7201 namespaced storage since 5.0.0. Also: storage layouts across major versions are incompatible (4.9.3 → 5.0.0 upgrade unsafe). | CHANGELOG ; repo README |
| Code block imports `@openzeppelin/contracts-upgradeable/utils/ReentrancyGuardUpgradeable.sol` | **OUTDATED** | Since **5.5.0** (2025-10-31), ReentrancyGuard and ReentrancyGuardTransient are flagged stateless and **no longer transpiled**. Users of the upgradeable variants "must update their imports to use the equivalent version available in `@openzeppelin/contracts`". Use `@openzeppelin/contracts/utils/ReentrancyGuard.sol`. | CHANGELOG 5.5.0 (Breaking changes) |
| Code block imports `@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol` | **OUTDATED (deprecated)** | In 5.5.0, Initializable and UUPSUpgradeable are no longer transpiled. The upgradeable-package paths are deprecated aliases that "will be removed in the next major release". Import from `@openzeppelin/contracts/proxy/utils/UUPSUpgradeable.sol`. | CHANGELOG 5.5.0 (Deprecation) |
| Other imports (ERC20, ERC20Votes, ERC20Permit, ERC20Burnable, Ownable2Step, AccessControlUpgradeable, PausableUpgradeable) | VERIFIED for current 5.x paths | — | CHANGELOG |
| Common mistakes list (`_mint` without cap, Ownable mistyped transfer, storage layout, `_safeMint` callback reentrancy, `supportsInterface` override, mixing v4/v5) | VERIFIED / sound practice | — | repo README ; CHANGELOG |
| Solady/Solmate are gas-optimised with fewer safety checks and some inline assembly | Not verified this pass (outside scope); widely accepted | — | — |
| "OpenZeppelin is our smart contract library partner" | RISK | The library is MIT and free for anyone. No public OpenZeppelin partner programme was found. OZ sells audits and a subscription "Continuous Security Program". | https://www.openzeppelin.com/continuous-security-program |

### Verified additions

| Fact | Source | As of |
|---|---|---|
| Latest stable OpenZeppelin Contracts: **v5.7.0 (29 Jul 2026)**. **v5.8.0-rc.0** pre-release on 7 Dec 2026. Earlier: 5.6.0 (25 Feb 2026), 5.6.1 (27 Feb 2026), 5.5.0 (31 Oct 2025). | https://github.com/OpenZeppelin/openzeppelin-contracts/releases ; CHANGELOG | 2026-12 |
| Minimum Solidity: 0.8.20 at 5.0; 0.8.21 from 5.1; some modules (Governor, SignatureChecker, AccessControlEnumerable...) need 0.8.24 from 5.4/5.5. | CHANGELOG | 2026-12 |
| **S&P Global completed its acquisition of OpenZeppelin on 26 Oct 2026** (announced 17 Sep 2026). OZ keeps its name as a business unit within S&P Global Ratings, led by founder Demian Brener. Terms undisclosed. | https://press.spglobal.com/2026-10-26-S-P-Global-Completes-Acquisition-of-OpenZeppelin | 2026-10 |
| **OpenZeppelin Defender** entered a phased sunset; the hosted service was scheduled to retire **1 July 2026**. OZ moved effort to open-source, self-hostable **Relayer** and **Monitor**. Do not recommend Defender. | https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender ; https://www.openzeppelin.com/news/defender-sunset-faq | 2025-06 announcement |
| Install guidance: npm `latest` tag = audited release, `@dev` = unaudited. Foundry users should pin tagged releases, not `master`. A bug bounty runs on Immunefi. | https://github.com/OpenZeppelin/openzeppelin-contracts | 2026-12 |
| Open-source vs commercial: Contracts, Contracts Wizard, Upgrades plugins, Relayer and Monitor are open source and permissionless. Security audits and the Continuous Security Program are commercial. No public partner programme found. | https://www.openzeppelin.com/security-audits ; https://www.openzeppelin.com/continuous-security-program | 2026-12 |

---

## 5. Chainlink (blockchain-partner-chainlink)

### Existing claims

| Claim | Status | Correction | Source |
|---|---|---|---|
| Mango Markets exploit, October 2022 | VERIFIED | 11 Oct 2022, about $110–117M. | https://blockworks.co/news/mango-markets-mangled-by-oracle-manipulation-for-112m |
| Implied lesson: Mango was an oracle failure that Chainlink-style aggregation prevents ("That is why Chainlink is our default") | **MISLEADING** | The attacker pumped thinly traded MNGO on the CEXs (FTX, AscendEX) the oracles referenced. Mango said the oracles (Pyth, Switchboard) **worked as designed**. An aggregated feed would have reported the same manipulated market price. The real lessons are limits on illiquid collateral, position caps and borrow limits. Reword: "Oracle price manipulation of thinly traded collateral ... no oracle protects an illiquid asset by itself." Note: Eisenberg's fraud convictions were **vacated in May 2025**; say "attacker", do not call it a convicted fraud. | https://blockworks.co/news/mango-markets-mangled-by-oracle-manipulation-for-112m ; https://www.theblock.co/post/355666/u-s-judge-overturns-fraud-convictions-of-mango-markets-exploiter-eisenberg-determining-improper-venue |
| Data Feeds aggregate reports from multiple independent node operators; update on deviation threshold or heartbeat | VERIFIED | Whichever condition is met first triggers the update. Per-feed parameters are on data.chain.link. | https://docs.chain.link/architecture-overview/architecture-decentralized-model ; https://data.chain.link/feeds |
| Single AMM spot price manipulable via flash loan | VERIFIED (well established) | — | — |
| L2 Sequencer Uptime Feeds; reject prices while down or within a grace period | VERIFIED | answer 0 = up, 1 = down. Grace period is measured from `startedAt` (example 3600 s). Supported on Arbitrum, Base, Celo, Mantle, MegaETH, Metis, OP, Scroll, Soneium, X Layer, ZKsync. **Chainlink is no longer expanding these feeds to new networks**, so on other L2s no uptime feed may exist. | https://docs.chain.link/data-feeds/l2-sequencer-feeds |
| `latestAnswer()` deprecated, returns no timestamp | VERIFIED | API reference: "Deprecated - Do not use this function." `answeredInRound` is also deprecated, so do not add an `answeredInRound >= roundId` check. | https://docs.chain.link/data-feeds/api-reference |
| Code: `answer > 0`, `updatedAt != 0`, `block.timestamp - updatedAt < HEARTBEAT_INTERVAL` | VERIFIED (pattern) | Heartbeat must be set per feed (it varies by feed and network and changes, e.g. Arbitrum feeds lowered Apr 2026). | https://dev.chain.link/changelog/lower-heartbeat-and-deviation-thresholds-on-select-arbitrum-data-feeds |
| Data Feeds are push-based | VERIFIED | — | https://chain.link/education-hub/pull-oracles-vs-push-oracles |
| VRF "billed in LINK or the network's native token, depending on how the subscription is set up" | **OUTDATED/IMPRECISE** | In VRF v2.5 a subscription can hold **both** LINK and native balances. The token is chosen **per request** via `extraArgs` (`ExtraArgsV1({nativePayment: bool})`). Cost = gas × (100 + premium%)/100. The native premium is higher than LINK (Ethereum example: 24% vs 20%). Direct funding is also available. | https://docs.chain.link/vrf/v2-5/billing ; https://docs.chain.link/vrf/v2-5/migration-from-v2 |
| Automation cost = gas used plus a service premium | VERIFIED, incomplete | Fee = gas cost + percentage premium (varies by network) + fixed gas overhead. On v2.3 and earlier, a flat 0.01 LINK fee applies in some cases. Registry v2.3 supports LINK, native or approved ERC-20 billing, chosen at registration and not changeable. | https://docs.chain.link/chainlink-automation/overview/automation-economics ; https://docs.chain.link/chainlink-automation/overview/supported-networks |
| Credibility chip "CCIP cross-chain" | VERIFIED as a product; RISK | Page body never says CCIP is integrated. Either add a line or drop the chip. Facts: CCIP plus the Cross-Chain Token (CCT) standard; per-token rate limits; an independent Risk Management Network. | https://docs.chain.link/ccip/ ; https://docs.chain.link/ccip/concepts/cross-chain-token |
| "Where the protocol needs pull-based, low-latency updates, we look at Pyth ..., RedStone or Chronicle" | INCOMPLETE | Chainlink itself offers **Data Streams**, a pull-based low-latency product (perps, options). Mention it before alternatives. Pyth is pull-based (fetch signed update from Hermes, post on-chain, read in one tx). Note: Pyth's Hermes API now requires an API key for Core users (2026 upgrade). | https://docs.chain.link/data-streams ; https://docs.pyth.network/price-feeds/core/why-update-prices |
| FAQ: Uniswap V3 TWAP for long-tail tokens | VERIFIED in principle | Add that TWAPs on low-liquidity pools are still manipulable at low cost, and with multi-block MEV. | — |
| "Chainlink is our oracle partner" | RISK | Data Feeds and VRF are permissionless for anyone. Chainlink's "Build" and "SCALE" programmes exist (for token projects and chains), and Build is being wound down/evolved. Do not imply ClickMasters belongs to any of them. | https://chain.link/blog/build-program-evolution ; https://chain.link/blog/build-to-scale |

### Verified additions

| Fact | Source | As of |
|---|---|---|
| Data Feeds (push) vs Data Streams (pull, low latency): Chainlink positions Feeds for lending and Streams for perps/options/prediction markets, with reports verified on-chain. | https://chain.link/education-hub/pull-oracles-vs-push-oracles ; https://docs.chain.link/data-streams | 2026-12 |
| L2 Sequencer Uptime Feeds network list is frozen (no expansion). Check availability before relying on the pattern. | https://docs.chain.link/data-feeds/l2-sequencer-feeds | 2026-12 |
| VRF v2.5: subscription or direct-funding; LINK or native payment per request; premium is a % of gas, varying by network. | https://docs.chain.link/vrf/v2-5/billing | 2026-12 |
| CCIP: Cross-Chain Token standard lets existing ERC-20s become cross-chain while owners keep token/pool contracts and configure rate limits. Validation includes a separate Risk Management Network. | https://docs.chain.link/ccip/concepts/cross-chain-token | 2026-12 |
| Open-source vs commercial: Data Feeds, VRF, Automation and CCIP are permissionless, pay-per-use services (feeds are free to read). (Data Streams access terms not verified this pass.) Public programmes: **Chainlink Build** (being concluded/evolved) and **Chainlink SCALE** (for L1/L2 chains). Neither applies to service agencies. | https://chain.link/blog/build-program-evolution ; https://chain.link/blog/build-to-scale | 2026-12 |
| Limitation: no oracle feed for many long-tail assets. Feed coverage differs per network (check data.chain.link). | https://data.chain.link/feeds | 2026-12 |
