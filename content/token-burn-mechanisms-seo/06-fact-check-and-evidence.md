# 06 — Fact-Check and Evidence

**Checked:** 8 December 2026. 30 unique external URLs on the page (35 links). Status codes with a browser user agent: 23 return 200 (binance.com returns 202); 3 sec.gov URLs, theblock.co, fasb.org return 403 to scripted clients (bot protection) and solana.com returned 429 (rate limit). The SEC and The Block pages were read with a web fetch tool; the FASB PDF could not be fetched (see below). "V" = page opened and fact read on it; "D" = read from the primary data API; "S" = search extract or secondary report only. Nothing here is legal, tax, accounting or investment advice.

## Burn methods and contracts

| Claim on page | Source | Status |
|---|---|---|
| OZ `_burn` "lowering the total supply", emits `Transfer` to zero address; `transfer` to zero address reverts; `ERC20Burnable` `burn`/`burnFrom` (allowance); `_update` is the customisation point; `ERC20Capped` caps total supply | [OpenZeppelin Contracts 5.x ERC-20 API](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20) (source links reference v5.6.1) | V |
| A burn under `ERC20Capped` frees room under the cap | Follows from the cap applying to current `totalSupply` | Derived; stated as such |
| Dead-address transfers leave `totalSupply()` unchanged | ERC-20 semantics; OZ forum and search extracts | V (semantics) / S |
| Chainlink CCIP `BurnMintERC20` with burner and minter roles | [Chainlink docs](https://docs.chain.link/ccip/api-reference/evm/v1.6.2/burn-mint-erc20) | V (status 200; roles in search extract) |
| SPL Token `Burn` reduces mint supply; mint authority can be set to none | Solana token program behaviour | S (no link on page; solana.com returned 429) |
| Solana: half of base fee burned, priority fees to validator (SIMD-0096) | [Solana docs: fee structure](https://solana.com/docs/core/fees/fee-structure) | S (search extract of the docs; 429 on fetch) |
| SEC Release 33-11412 describes staking receipt tokens and redeemable wrapped tokens as "burned" on redemption, "permanently removed from circulation" | Release text, Federal Register 23 Mar 2026 (govinfo HTML), linked as [SEC rulemaking page](https://www.sec.gov/rules-regulations/2026/03/s7-2026-09) | V (full text searched) |

## Ethereum

| Claim | Source | Status |
|---|---|---|
| "The base fee is always burned (i.e. it is destroyed by the protocol)" | [EIP-1559](https://eips.ethereum.org/EIPS/eip-1559) (Final) | V |
| London 5 Aug 2021, block 12,965,000, introduced EIP-1559; Dencun 13 Mar 2024 | [ethereum.org history](https://ethereum.org/en/history/) | V |
| Blob fee "deducted from the sender balance before transaction execution and burned" | [EIP-4844](https://eips.ethereum.org/EIPS/eip-4844) | V |
| Pectra 7 May 2025 (epoch 364032); EIP-7691 blob target 3 → 6, max 6 → 9 | [EF Pectra announcement](https://blog.ethereum.org/2025/04/23/pectra-mainnet) | V |
| Fusaka 3 Dec 2025; BPO forks raise blob target/max to 10/15 then 14/21 | [EF Fusaka announcement](https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement); ethereum.org Fusaka page | V |
| EIP-7918 ties blob base fee to execution cost (reserve price) | [EIP-7918](https://eips.ethereum.org/EIPS/eip-7918); ethereum.org Fusaka page | V (200) / S (description) |
| Burned since EIP-1559: 4,649,192 ETH; since Merge 2,025,882 ETH; last 30 days 5,674 ETH | ultrasound.money API `/api/v2/fees/burn-sums`, timestamp 2026-12-08T07:04:59Z | D |
| Supply 120,521,039 (15 Sep 2022) → 122,283,677 (8 Dec 2026); low 120,063,356 on 14 Apr 2024; 121,272,146 on 8 Dec 2025 → +1,011,276 ETH (+0.83%) in 12 months | ultrasound.money API `/api/v2/fees/supply-over-time` (since_merge series), read 8 Dec 2026 07:05 UTC; linked as [ultrasound.money](https://ultrasound.money/) | D. Secondary reports (stakefish, Furlpay) give the same order: ~0.83%, ~122.1–122.2M |
| Chart data: first reading of each month, plus the 14 Apr 2024 low and 8 Dec 2026 | Same API; embedded in `scripts/content-images/pages/token-burn-mechanisms.mjs` | D |

## BNB, Uniswap, Hyperliquid, Aave

| Claim | Source | Status |
|---|---|---|
| BEP-95: "A fixed ratio of the gas fee collected by the validators will be burned in each block"; `burnRatio` starts at 10%, changed by validator proposal-vote | [BEP-95](https://github.com/bnb-chain/BEPs/blob/master/BEPs/BEP95.md) | V (no creation date on page; page does not state Nov 2021, so the page does not either) |
| Auto-Burn (post dated 21 Dec 2021): B from N = blocks in the quarter, P = average BNB price, K = constant "initially set at 1000"; halts below 100M circulation | [Binance blog](https://www.binance.com/en/blog/ecosystem/introducing-bnb-autoburn-a-new-protocol-for-the-quarterly-bnb-burn-421499824684903205) | V (formula itself is an image; page does not print it) |
| 35th burn 15 Apr 2026: 1,569,307.34 BNB; remaining 134,786,916.53 | [BNB Chain blog](https://www.bnbchain.org/en/blog/35th-bnb-burn) | V |
| 37th burn 19 Oct 2026: 1,646,196.44 BNB; remaining 131,512,085 | [BNB Chain blog](https://www.bnbchain.org/en/blog/37th-bnb-burn) | V |
| UNIfication executed 29 Dec 2025 (vote page "4:42 am, December 29, 2025"); 125,342,017 for / 742 against; 100M UNI burn implemented as transfer to `0xdead` | [Uniswap vote 93](https://vote.uniswapfoundation.org/proposals/93) | V. Press reports say 27–28 Dec; the page uses the vote page's execution date |
| Proposal 10 Nov 2025; retroactive 100M burn; TokenJar; "Fees can only be withdrawn from TokenJar if UNI is burned in another smart contract called Firepit" | [Uniswap blog](https://blog.uniswap.org/unification) | V |
| 892,876,000 UNI in circulation as of 6 Jul 2026 | [Uniswap governance FAQ](https://developers.uniswap.org/docs/ecosystem/governance/faqs) | V. v4 fee activation not stated (sources conflict) |
| Assistance Fund converts fees to HYPE "in a fully automated manner as part of the L1 execution"; "HYPE in the assistance fund is burned, removing the tokens permanently from the circulating and total supply" | [Hyperliquid docs: fees](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees) | V |
| 17 Dec 2025 proposal, ~37M HYPE, no-key address, no on-chain transaction, binding social consensus | [The Block, 17 Dec 2025](https://www.theblock.co/news/defi/2025-12-17-hyper-foundation-proposes-removing-1-billion-hype-tokens-from-circulating-supply-by-zeroing-out-hyperliquids-assistance-fund-383091) | V (fetch tool). Vote tally (~85% yes) only in secondary reports; **not stated** |
| Aave Part One ARFC (4 Mar 2025): buy AAVE on secondary market, send to Ecosystem Reserve | [Aave governance](https://governance.aave.com/t/arfc-aavenomics-implementation-part-one/21248) | V (header/summary) / S. Later budgets ($50M/yr, cuts, pauses) conflict across sources; **not stated** |

## Incidents

| Claim | Source | Status |
|---|---|---|
| SafeMoon, 29 Mar 2023: burn changed to burn "tokens from anyone instead of the sender"; burn from pair + `sync`; ~$8.9M | [Zellic](https://www.zellic.io/blog/safemoon-exploit-explained) | V. Some reports say 28 Mar (time zones) |
| SOF 14 Feb 2026 ($248,626), LAXO 22 Feb 2026 ($190,540), BSC; burn then `sync()` before swap output | [CertiK](https://www.certik.com/blog/sof-laxo-incident-analysis) | V |
| BFB 8 Jul 2026, BSC, ~350.6 WBNB (~$198K); priced "straight from the pool's spot reserves"; zero-value `transferFrom` trigger; ~151 repetitions | [Verichains, 13 Jul 2026](https://blog.verichains.io/p/bfb-token-exploit-analysis) | V |
| BCE (22 Mar 2026, ~$679K) and other 2026 burn exploits | dev.to posts only | S; **not stated** |

## US legal, tax and accounting

| Claim | Source | Status |
|---|---|---|
| 2019 Framework sentence on "buybacks, 'burning,' or other activities"; page now marked "(Withdrawn) [Superseded by … (Mar. 17, 2026)]" | [SEC Framework page](https://www.sec.gov/about/divisions-offices/division-corporation-finance/framework-investment-contract-analysis-digital-assets) | V (fetch tool) |
| Release 33-11412, 17 Mar 2026, joint with CFTC, supersedes the 2019 framework; "essential managerial efforts" test | [SEC rulemaking page](https://www.sec.gov/rules-regulations/2026/03/s7-2026-09); Federal Register text; Morrison Foerster summary | V |
| FAQ Question 2.5 text (functional + no central party; non-functional + yield/return); revised 28 Sep 2026 to add "and has no central party"; issued 25 Sep 2026, updated 2 Nov 2026; "not a rule, regulation or statement of the Securities and Exchange Commission" | [SEC Corporation Finance crypto FAQs](https://www.sec.gov/about/divisions-offices/division-corporation-finance/faqs-crypto-assets) | V (fetch tool, quoted) |
| CLARITY Act Senate cloture vote failed 15 Sep 2026 | [CNBC](https://www.cnbc.com/2026/09/15/senate-cloture-vote-on-clarity-act-fails-dealing-regulatory-setback-to-crypto-industry.html) | V (200; same source as the concentrated-liquidity package) |
| IRS treats digital assets as property | [IRS digital assets](https://www.irs.gov/filing/digital-assets) | V (200) |
| CCA 202302011 (released 13 Jan 2023): no §165 loss while crypto "still has value"; "not abandoned or otherwise disposed of"; "should not be used or cited as precedent" | [IRS PDF](https://www.irs.gov/pub/irs-wd/202302011.pdf) | V (text extracted) |
| "We found no IRS guidance that addresses token burns specifically" | Searches on irs.gov topics and practitioner summaries (PwC, EY, Mayer Brown) of the 2023 CCAs | Negative finding, stated as such |
| ASU 2023-08: fair value; fiscal years beginning after 15 Dec 2024; scope excludes assets "created or issued by the reporting entity or its related parties" | [FASB ASU 2023-08 PDF](https://www.fasb.org/Page/ShowPdf?path=ASU%202023-08.pdf) | **S**: fasb.org returns 403 to fetch tools; criteria read in RSM's summary (issue date 12 Dec 2023). Owner/accountant to confirm wording against the PDF |

## Left out (could not verify to primary standard)

- Exact BNB Auto-Burn formula text (image only) and whether lower prices raise the BNB amount burned.
- Hyperliquid vote percentages; Aave budget changes in 2026; Ethena, Jupiter, Pump.fun, Optimism buyback figures; "record $638M buybacks" tallies (GitHub research repo).
- Uniswap v4 protocol-fee activation (conflicting reports); UNI burned via Firepit to date.
- Any SEC complaint language on BNB burns (Binance case dismissed with prejudice 29 May 2025; burn allegation not verified).
- Tax treatment of issuer buybacks/burns; status of the §67(g) suspension after 2025.

## Company claims used

Approved only: "since 2014", "1,000+ projects", client owns code/keys/vendor accounts, independent audit of a frozen commit, one project lead, four ways to work. Partner pages linked: OpenZeppelin, Trail of Bits, Certora, Chainlink, Fireblocks, Cooley LLP (all real, `/partners`). Not used: NDA, fixed price, awards, ratings, client names, team size, address, 24/7, uptime, STRATA, prices, timelines, price or return figures.
