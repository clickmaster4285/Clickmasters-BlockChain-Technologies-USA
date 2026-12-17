# 08 — Recommended Page Draft

Metadata and body are identical to `11-page-content.md` (the build source). Edit 11, then copy here.

- **SEO title:** Token Burn Mechanisms: Design and Contracts | Clickmasters
- **Meta description:** Token burn mechanisms designed and built: fee burns, buyback-and-burn, redemption burns and ERC-20 burn contracts, with supply models and audits.
- **URL:** /services/token-burn-mechanisms
- **[CONFIRM] items:** none in the page. Owner confirmations are listed in file 10 §3.

---

<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service depth page for token contracts and tokenomics (no nav item; nav "Token Development" points to /howto/how-to-launch-a-token, which links here)
SEO title: Token Burn Mechanisms: Design and Contracts | Clickmasters
Meta description: Token burn mechanisms designed and built: fee burns, buyback-and-burn, redemption burns and ERC-20 burn contracts, with supply models and audits.
URL: /services/token-burn-mechanisms
Breadcrumb: Home › Services › Token Burn Mechanisms
Primary keyword: token burn mechanisms (secondary: token burn mechanism design, buyback and burn smart contract, fee burn, burn function ERC-20 / ERC20Burnable, burn address vs burn, deflationary token design, burn-and-mint equilibrium, supply reporting for burns)
Not targeted (owned elsewhere): "how to launch a token" (/howto/how-to-launch-a-token), "tokenomics designer" / "hire tokenomics designer" (/comparison/hire-tokenomics-designer), "token economics simulator" / "tokenomics calculator" (/calculators/token-economics-simulator), "tokenomics audit" (/templates/tokenomics-audit-template), "DeFi tokenomics model" (/templates/defi-tokenomics-modeling-template), "token economics whitepaper template" (/templates/token-economics-whitepaper-template), "ERC-20 token template" (/templates/erc20-token-template), "ERC-20 vs ERC-721 vs ERC-1155" (/comparison/erc20-vs-erc721-vs-erc1155), "smart contract development" (/services/smart-contract-development), "smart contract development cost" (/cost/smart-contract-development-cost), "veToken" / vote-escrow (/services/vetoken-governance-economics), "token vesting" (/services/defi-vesting-attack-vectors), "concentrated liquidity" (/services/concentrated-liquidity-market-making), "MEV protection" (/services/defi-mev-protection), "token launch checklist" (/tools/token-launch-checklist), ETH / BNB / UNI / HYPE price or "is X deflationary" investment queries (not served: no price views).
No [CONFIRM] items are in this file. Company claims: approved "since 2022", "1,000+ projects", one project lead, client owns code/keys/accounts, independent audit of a frozen commit before launch, four ways to work; OpenZeppelin, Trail of Bits, Certora, Chainlink, Fireblocks and Cooley LLP partnerships (real, /partners). Not used: client names, prices, timelines, SLAs, 24/7, uptime, awards, NDA, fixed price, price or return figures. Not legal, tax, accounting or investment advice. External facts are dated and sourced (file 06).
-->

# Token Burn Mechanisms: Fee Burns, Buyback-and-Burn and Burn Contracts

**A token burn mechanism is the set of rules and smart contract code that permanently removes tokens from supply: a share of every fee, tokens bought back with protocol revenue, tokens redeemed for an underlying asset, or tokens forfeited as a penalty. We design and build these mechanisms for token issuers, DeFi protocols, stablecoin and wrapped-asset issuers, and games in the US, from the supply model to audited contracts and public supply reporting. A burn reduces supply; it does not create demand, and it guarantees nothing about price.**

**[Book a Free Strategy Call](/contact)** · [See what changed in 2025 and 2026](#what-changed-in-2025-and-2026)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, keys and vendor accounts

> - **Who this is for:** teams adding a fee burn or buyback to an existing token, issuers designing supply rules before launch, stablecoin and wrapped-token issuers who burn on redemption, and protocols whose current burn code needs a review.
> - **The short version:** decide what the burn is for, where the money or tokens come from, who can trigger it and what limits it, then make the contract enforce those limits and publish supply figures anyone can check.
> - **What we are not:** we do not run buybacks, trade or make markets for clients, and we give no price views. Nothing on this page is investment, legal, tax or accounting advice.

---

## What a Token Burn Is, and What Only Looks Like One

"Burned" is used for four different things. Only the first lowers the number a token contract reports as its total supply:

| Method | `totalSupply()` falls? | Can it be reversed? | Example |
|---|---|---|---|
| **Contract burn** (`_burn` in an ERC-20, `Burn` in Solana's token program) | Yes | Not by the burn itself. New tokens can still be minted if a mint role exists or a supply cap leaves room | OpenZeppelin `ERC20Burnable`; stablecoin redemptions |
| **Protocol-level burn** (fees the chain never credits to anyone) | The native asset's supply grows more slowly or shrinks | Only by a network upgrade | Ethereum's base fee under EIP-1559 |
| **Send to a dead address** (`0x…dEaD`) | No. The tokens still exist in an account nobody controls | Only if someone holds that key, which for well-known dead addresses is assumed impossible | Uniswap's 100 million UNI treasury burn, December 2025 |
| **"Treated as burned"** (tokens held at an address with no key, by agreement) | Depends on how supply is reported | By a protocol upgrade, which participants have agreed not to make | Hyperliquid's Assistance Fund HYPE, December 2025 |

The difference matters for anyone reading your supply figures. Data aggregators, exchanges and auditors may count circulating, total and maximum supply differently, so a burn design needs a supply definition and a public page or contract call that reports it.

OpenZeppelin's ERC-20 (version 5.x, the current major release) makes the distinction explicit: `_burn` destroys tokens "lowering the total supply" and emits a `Transfer` to the zero address, while an ordinary `transfer` to the zero address reverts ([OpenZeppelin docs](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20)). You cannot burn an OpenZeppelin token by sending it to `address(0)`.

## The Main Burn Mechanisms

| Mechanism | How it works | Funded by | Main risk |
|---|---|---|---|
| **Fee burn** | A fixed share of each fee is destroyed when it is collected, in the protocol or in the app's contracts | Users, per transaction | Burn falls when usage falls; a fee high enough to burn meaningfully can drive users away |
| **Buyback-and-burn** | Revenue in another asset buys the token on the market; the bought tokens are burned | Protocol revenue or treasury | Spends money that could fund the product; trades can be front-run or sandwiched; the legal reading depends on how it is described |
| **Redemption burn** | Tokens are burned when a holder redeems them for the asset behind them | The holder, who receives the underlying asset | Supply and reserves must match at every step; a missed burn creates unbacked tokens |
| **Burn-and-mint equilibrium** | Users burn the token to pay for a service; providers are paid in newly minted tokens | Service users | Supply can rise or fall; the model needs a mint schedule as well as a burn |
| **Scheduled or formula burn** | A set amount is burned on a timetable or by a published formula | Tokens already held by the issuer | Burning tokens that were never circulating changes little for holders |
| **Penalty burn** | Tokens are destroyed for rule-breaking, early exit or failed commitments | The penalised party | Must be fair and predictable; disputes over who was penalised |
| **User-initiated burn** | Users burn tokens for access, an upgrade or an NFT | The user | Usually small; easy to describe as more than it is |
| **Transfer-tax burn** | A percentage of each transfer is burned | Every holder who moves tokens | Breaks or complicates integration with many DEX routers, lending markets and exchanges; behind several of the exploits below |

Redemption burns are the least discussed and the most common. Stablecoins and wrapped tokens are minted when a user deposits and burned when they redeem; the SEC's March 2026 interpretive release describes staking receipt tokens and wrapped tokens as "burned" on redemption, "permanently removed from circulation" ([SEC Release 33-11412](https://www.sec.gov/rules-regulations/2026/03/s7-2026-09)). For bridged tokens, burn on one chain and mint on another is how supply moves between chains; Chainlink's CCIP provides a `BurnMintERC20` contract with separate burner and minter roles ([Chainlink docs](https://docs.chain.link/ccip/api-reference/evm/v1.6.2/burn-mint-erc20)). Total supply across all chains then has to be reconciled, not read from one contract.

## How the Largest Burns Work

### Ethereum: the base fee burn

Since the London upgrade on 5 August 2021 (block 12,965,000), every Ethereum transaction's base fee "is always burned (i.e. it is destroyed by the protocol)" ([EIP-1559](https://eips.ethereum.org/EIPS/eip-1559); [ethereum.org](https://ethereum.org/en/history/)). Since Dencun on 13 March 2024, rollups also pay blob fees, which are "burned" too ([EIP-4844](https://eips.ethereum.org/EIPS/eip-4844)). The burn is not a policy anyone decides each quarter: it scales with demand for blockspace.

The supply data shows what that means. From [ultrasound.money](https://ultrasound.money/) (read 8 December 2026):

| Measure | ETH |
|---|---|
| Burned since EIP-1559 went live (5 August 2021) | about 4.65 million |
| Supply at the Merge (15 September 2022) | 120,521,039 |
| Lowest supply since the Merge (14 April 2024) | 120,063,356 |
| Supply on 8 December 2026 | 122,283,677 |
| Change over the last 12 months | +1.01 million (+0.83%) |
| Burned in the last 30 days | about 5,674 |

Supply fell from early 2023 to April 2024 while mainnet fees were high, then rose as Dencun and Pectra (7 May 2025, which doubled the blob target from 3 to 6 per block) moved activity to cheaper rollup data ([Pectra announcement](https://blog.ethereum.org/2025/04/23/pectra-mainnet)). Fusaka, live on 3 December 2025, added EIP-7918, which ties the blob base fee to execution costs so it cannot fall to almost nothing ([Fusaka announcement](https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement); [EIP-7918](https://eips.ethereum.org/EIPS/eip-7918)). The lesson for any token: a usage-based burn shrinks supply only while usage pays enough fees to outrun issuance.

### BNB: a quarterly formula plus a gas burn

BNB has two burns. BEP-95 burns a fixed ratio of the gas fees in every BNB Smart Chain block, starting at 10% and adjustable by validator vote ([BEP-95](https://github.com/bnb-chain/BEPs/blob/master/BEPs/BEP95.md)). The quarterly Auto-Burn, introduced in December 2021, sets the amount from the number of blocks produced in the quarter and the average BNB price, with a constant initially set at 1,000, and stops when circulation falls below 100 million BNB ([Binance, 21 December 2021](https://www.binance.com/en/blog/ecosystem/introducing-bnb-autoburn-a-new-protocol-for-the-quarterly-bnb-burn-421499824684903205)). The 35th burn on 15 April 2026 destroyed 1,569,307.34 BNB, leaving 134,786,916.53 ([BNB Chain](https://www.bnbchain.org/en/blog/35th-bnb-burn)); the 37th on 19 October 2026 destroyed 1,646,196.44 BNB, leaving 131,512,085 ([BNB Chain](https://www.bnbchain.org/en/blog/37th-bnb-burn)). A published formula makes the burn predictable and checkable; it does not make it a source of value on its own.

### Uniswap: fees that can only be claimed by burning UNI

Uniswap governance executed "UNIfication" on 29 December 2025, with 125,342,017 UNI for and 742 against ([Uniswap vote](https://vote.uniswapfoundation.org/proposals/93)). It burned 100 million UNI from the treasury, an estimate of what would have been burned had fees been on since launch, implemented as a transfer to the `0xdead` address. Ongoing protocol fees collect in a contract called TokenJar, and "Fees can only be withdrawn from TokenJar if UNI is burned in another smart contract called Firepit" ([Uniswap proposal, 10 November 2025](https://blog.uniswap.org/unification)). Uniswap reports 892,876,000 UNI in circulation as of 6 July 2026 ([Uniswap governance FAQ](https://developers.uniswap.org/docs/ecosystem/governance/faqs)). The design turns fees into burns without the protocol trading at all: outside parties pay UNI to claim the fees.

### Hyperliquid: buybacks treated as burned

On Hyperliquid, the Assistance Fund converts trading fees to HYPE "in a fully automated manner as part of the L1 execution". On 17 December 2025 the Hyper Foundation asked validators to treat the roughly 37 million HYPE the fund held as burned; the tokens sit at an address with no private key, and no on-chain transaction was needed ([The Block, 17 December 2025](https://www.theblock.co/news/defi/2025-12-17-hyper-foundation-proposes-removing-1-billion-hype-tokens-from-circulating-supply-by-zeroing-out-hyperliquids-assistance-fund-383091)). Hyperliquid's documentation now states that "HYPE in the assistance fund is burned, removing the tokens permanently from the circulating and total supply" ([Hyperliquid docs](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees)). It shows how much of a "burn" can rest on reporting and social agreement rather than code.

Not every buyback burns. Aave's 2025 program buys AAVE on the market and sends it to the Ecosystem Reserve instead ([Aave governance, 4 March 2025](https://governance.aave.com/t/arfc-aavenomics-implementation-part-one/21248)), which keeps the tokens available for later use.

## What Changed in 2025 and 2026

| Date | Change | What it means for your design |
|---|---|---|
| 7 May 2025 | Ethereum's Pectra upgrade doubled the blob target (EIP-7691) | Cheaper rollup data meant lower ETH burn; usage-based burns depend on fee levels you do not control |
| 3 December 2025 | Fusaka activated, with a reserve price for blob fees (EIP-7918) | Burn rules can be changed by a network upgrade; model them as parameters |
| 17–24 December 2025 | Hyperliquid validators were asked to treat Assistance Fund HYPE as burned; the docs now report it as burned | A burn can be a reporting decision; say which definition your supply figures use |
| 29 December 2025 | Uniswap executed UNIfication: a 100 million UNI burn and fee claims paid in burned UNI | Fee-funded burns can work without the protocol buying tokens itself |
| 14 and 22 February 2026 | SOF and LAXO tokens on BNB Smart Chain lost $248,626 and $190,540 to burns taken from the liquidity pool before the swap was priced ([CertiK](https://www.certik.com/blog/sof-laxo-incident-analysis)) | Never burn from a pool's balance inside a transfer |
| 17 March 2026 | The SEC (with the CFTC) issued Release 33-11412 on crypto assets, withdrawing the 2019 staff framework that listed "buybacks, 'burning'" as signs of price support | The test is now what the issuer promises and does, not the mechanism alone |
| 15 April and 19 October 2026 | BNB's 35th and 37th quarterly burns: 1.57 million and 1.65 million BNB | A formula burn with published inputs can be checked by anyone |
| 8 July 2026 | BFB on BNB Smart Chain lost about 350.6 WBNB when an attacker triggered its "price-defense" burn about 151 times in one transaction ([Verichains](https://blog.verichains.io/p/bfb-token-exploit-analysis)) | Burns triggered by price need rate limits and a price that one transaction cannot move |
| 15 September 2026 | A Senate cloture vote on the CLARITY Act failed ([CNBC](https://www.cnbc.com/2026/09/15/senate-cloture-vote-on-clarity-act-fails-dealing-regulatory-setback-to-crypto-industry.html)) | No US market-structure statute yet |
| 25 and 28 September 2026 | SEC staff published crypto asset FAQs; Question 2.5 covers buyback announcements, revised on 28 September to add "and has no central party" ([SEC Corporation Finance FAQs](https://www.sec.gov/about/divisions-offices/division-corporation-finance/faqs-crypto-assets)) | How a buyback is described, and whether the network is functional, now matters directly |
| 8 December 2026 | ETH supply up 0.83% over 12 months despite the base fee burn ([ultrasound.money](https://ultrasound.money/)) | A burn does not make a token deflationary unless it outpaces issuance |

## Do Burns Raise the Price?

Not by themselves, and we will not tell you they will. A burn changes one input, supply. Price depends on what people will pay for the token, which depends on what the token does, who holds it, and how many tokens are about to be sold.

- **Net supply is what counts.** Burns are offset by emissions, unlocks and staking rewards. Ethereum burned about 4.65 million ETH and its supply still grew. Model net supply (minted plus unlocked minus burned) month by month; our [token economics simulator](/calculators/token-economics-simulator) is a starting point.
- **Burning tokens nobody could sell changes little.** Burning unallocated treasury or locked tokens lowers total supply but not the float.
- **A buyback spends real money.** Revenue used to buy tokens is not used for development, reserves or distributions; Aave chose to hold what it buys. That is a business decision for your board or DAO.
- **Execution can leak value.** A large buyback with loose slippage limits can be sandwiched, so part of the budget goes to traders rather than the burn. The previous version of this page showed buyback code with a minimum output of zero, which allows exactly that.
- **Announcements carry legal weight.** Describing a burn as a return for holders can change how US regulators read the token (see [US legal, tax and accounting points](#us-legal-tax-and-accounting-points)).

## Designing a Burn Mechanism: The Decisions

We work through these with your team before any code is written:

1. **Purpose.** Offset issuance, give fees a use, back a redeemable asset, penalise bad behaviour, or simply honour a commitment made in your whitepaper. Each leads to a different design.
2. **Source.** Fees in the token, revenue in another asset, treasury tokens or the user's own tokens.
3. **Trigger.** Per transaction, on a schedule, by formula, when a threshold is reached, or by governance vote.
4. **Method.** True contract burn, protocol-level burn, dead address or a no-key address. We recommend a true burn wherever the token supports it, so `totalSupply()` tells the truth.
5. **Authority and limits.** Who can call the burn or buyback, how much per call and per period, how often, and under which price conditions. Limits sit in the contract, not only in the keeper bot.
6. **Interaction with minting.** If a minter role or a supply cap remains, burned tokens can be replaced: OpenZeppelin's `ERC20Capped` caps total supply, so a burn frees room under the cap. Decide whether minting ends, and make that visible.
7. **Multi-chain supply.** Bridged tokens need one supply figure across chains and a test that burns on one chain match mints on another.
8. **Reporting.** A public supply page or contract view, events for every burn, and figures that data aggregators can check.
9. **Legal and tax review.** Counsel reviews how the mechanism is described and run; your tax adviser and auditor decide how it is reported.

Our [tokenomics audit template](/templates/tokenomics-audit-template) lists the supply questions to answer first. If you still need the overall token model, see [hiring a tokenomics designer](/comparison/hire-tokenomics-designer); this page is about the burn and the code that runs it.

## Burn Contracts on EVM Chains and Solana

- **ERC-20 with OpenZeppelin.** `ERC20Burnable` adds `burn(value)` for a holder's own tokens and `burnFrom(account, value)`, which spends the caller's allowance ([OpenZeppelin docs](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20)). Custom burn logic belongs in an override of `_update`, the single path for mints, transfers and burns in version 5. We build on these audited libraries through our [OpenZeppelin partnership](/partners/blockchain-partner-openzeppelin).
- **Fee burns.** The fee is burned from the contract that collected it, in the same transaction, and emitted as an event with the new total supply.
- **Buyback-and-burn.** A keeper calls a function the contract bounds: maximum size per run, a cooldown, a minimum output derived from a time-weighted or external price, and a private transaction route. The bought tokens are burned in the same call. A sketch:

```solidity
// Sketch only: the contract enforces the limits, not the keeper bot.
function buybackAndBurn(uint256 amountIn, uint256 minOut) external onlyRole(KEEPER_ROLE) {
    require(block.timestamp >= lastRun + COOLDOWN, "cooldown");
    require(amountIn <= MAX_PER_RUN, "size");
    uint256 fairOut = quoteFromOracle(amountIn); // TWAP or external price, not spot
    require(minOut >= fairOut * (10_000 - MAX_SLIPPAGE_BPS) / 10_000, "minOut");
    lastRun = block.timestamp;
    uint256 bought = swapExactIn(amountIn, minOut); // reverts below minOut
    token.burn(bought); // ERC20Burnable: totalSupply falls
    emit BuybackAndBurn(amountIn, bought, token.totalSupply());
}
```

- **Price inputs.** Where a burn or buyback depends on price, we read it from a source one transaction cannot move, such as a [Chainlink](/partners/blockchain-partner-chainlink) feed or a time-weighted average; see [blockchain oracle integration](/process/blockchain-oracle-integration). Our [MEV protection](/services/defi-mev-protection) page covers private routes.
- **Solana.** The SPL Token program's `Burn` instruction removes tokens from an account and reduces the mint's supply; setting the mint authority to none fixes supply for good. At the network level, half of each transaction's base fee is burned, while priority fees go to the validator ([Solana docs](https://solana.com/docs/core/fees/fee-structure)).
- **Keys and roles.** Burner, keeper and admin roles are separate, with upgrades and parameter changes behind a multisig or an institutional custody platform such as [Fireblocks](/partners/blockchain-partner-fireblocks) and a timelock. See [crypto wallet key management](/process/crypto-wallet-key-management).

A burn function is one of the [token contract decisions](/howto/how-to-launch-a-token) made before launch; if you need a base contract, start from our [ERC-20 token template](/templates/erc20-token-template).

## Lessons From Burn Mechanism Failures

| Incident | What happened | Engineering lesson |
|---|---|---|
| **SafeMoon**, 29 March 2023 | An upgrade left the burn function public and able to burn "tokens from anyone instead of the sender"; the attacker burned SFM held by the liquidity pair, called `sync` and drained about $8.9 million ([Zellic](https://www.zellic.io/blog/safemoon-exploit-explained)) | Burns only from the caller or with an allowance; review every upgrade, not only the first deployment |
| **SOF and LAXO**, 14 and 22 February 2026 | Both tokens burned tokens from the pool and called `sync()` before the swap output was calculated, inflating the price within one transaction ([CertiK](https://www.certik.com/blog/sof-laxo-incident-analysis)) | Never burn from a pool's reserves inside a transfer; exclude pair addresses from fee and burn logic |
| **BFB**, 8 July 2026 | A "price-defense" burn priced itself "straight from the pool's spot reserves" and could be triggered by a zero-value transfer about 151 times in one transaction ([Verichains](https://blog.verichains.io/p/bfb-token-exploit-analysis)) | Rate-limit any automatic burn, check the caller, and never use spot price as the trigger |
| **This page's previous code**, undated | The buyback example set `amountOutMinimum: 0` and `sqrtPriceLimitX96: 0`, and the keeper had no size or frequency limits | Every swap needs a minimum output; every keeper needs limits the contract enforces |

We turn these cases into test scenarios, including [flash loan attack simulation](/services/flash-loan-attack-simulation) for any burn that touches a liquidity pool.

## US Legal, Tax and Accounting Points

As of 8 December 2026. Your counsel, tax adviser and auditor decide how these apply to you.

- **The 2019 staff framework is withdrawn.** It had listed actions "to support a market price of the digital asset, such as by limiting supply or ensuring scarcity, through, for example, buybacks, 'burning,' or other activities" as factors pointing to an investment contract ([SEC, 3 April 2019, withdrawn](https://www.sec.gov/about/divisions-offices/division-corporation-finance/framework-investment-contract-analysis-digital-assets)). Release 33-11412 of 17 March 2026 superseded it and focuses on whether purchasers expect profits from the issuer's "essential managerial efforts".
- **SEC staff on buybacks.** Question 2.5 of the Division of Corporation Finance's FAQs says that "Where a crypto system is functional and has no central party", announcing a buyback of a non-security crypto asset "would not constitute a representation or promise to undertake essential managerial efforts". Where the system is not functional, it could, "if the issuer presents the buyback as creating yield or return for token holders". These are staff views, "not a rule, regulation or statement of the Securities and Exchange Commission" ([SEC FAQs, issued 25 September 2026, updated 2 November 2026](https://www.sec.gov/about/divisions-offices/division-corporation-finance/faqs-crypto-assets)).
- **No market-structure statute.** The CLARITY Act stalled in the Senate on 15 September 2026.
- **Tax.** The IRS treats digital assets as property ([IRS](https://www.irs.gov/filing/digital-assets)). We found no IRS guidance that addresses token burns specifically. The closest is Chief Counsel Advice 202302011 (released 13 January 2023), which concluded that a holder of crypto that has fallen in value but "still has value" has not sustained a deductible loss, having "not abandoned or otherwise disposed of" it; it "should not be used or cited as precedent" ([IRS](https://www.irs.gov/pub/irs-wd/202302011.pdf)). Whether burning tokens is an abandonment for a holder, or a taxable event for an issuer, is a question for your tax adviser.
- **Accounting.** FASB's ASU 2023-08 requires fair value for crypto assets in its scope, for fiscal years beginning after 15 December 2024, but excludes assets "created or issued by the reporting entity or its related parties" ([FASB ASU 2023-08](https://www.fasb.org/Page/ShowPdf?path=ASU%202023-08.pdf)). An issuer's own token, including tokens it buys back to burn, may therefore fall outside it; your auditor decides.

We work with counsel rather than replace it; our [Cooley LLP partnership](/partners/partners-blockchain-legal-counsel) page explains how.

## How We Build It

You talk to one project lead from discovery to launch and after. We work in four ways:

- **Full build:** supply model, burn and buyback contracts, keeper, monitoring and a public supply page.
- **Team extension:** our engineers join your team to add a burn or buyback to an existing token or protocol.
- **Architecture only:** a design your team builds from: mechanism, limits, roles, test plan and reporting.
- **Takeover or rescue:** we review and fix a burn mechanism that is already live, for example a public burn function or a buyback with no slippage limit. Inherited code starts with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery:** what the burn is for, the token's current supply rules, chains, who operates it and what has been promised publicly.
2. **Supply model:** net supply by month under several usage scenarios, with emissions and unlocks included, and no price targets.
3. **Design:** mechanism, trigger, limits, roles and supply definition, reviewed with your counsel.
4. **Build and test:** contracts on audited libraries; unit, fuzz and invariant tests (total supply equals the sum of balances, no path burns another holder's tokens without allowance, no burn touches pool reserves, keeper limits hold, cross-chain supply reconciles).
5. **Audit and launch:** independent audit of a frozen commit, through firms such as [Trail of Bits](/partners/partners-trail-of-bits) or [Certora](/partners/partners-certora); see our [smart contract audit process](/process/smart-contract-audit-process). Then deployment with keys held by you.
6. **After launch:** burn monitoring, supply reporting and parameter changes through governance; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the contracts, the keys and the vendor accounts throughout. For budget ranges, see the [smart contract development cost](/cost/smart-contract-development-cost) guide.

## Related

- [Smart contract development](/services/smart-contract-development) for the full token and protocol contract set.
- [How to launch a token](/howto/how-to-launch-a-token) for the steps from token design to launch.
- [veToken governance economics](/services/vetoken-governance-economics) for vote-escrow models that lock tokens instead of burning them.
- [Token vesting attack vectors](/services/defi-vesting-attack-vectors) for the unlocks that burns have to outpace.
- [DAO governance design](/process/dao-governance-design) if burns or buybacks are set by token holder vote.
- [Hire a smart contract developer](/hire/hire-smart-contract-developer) if you need engineers for an in-house team.
- [Token launch readiness checklist](/tools/token-launch-checklist) to check supply controls before launch.

## FAQ

### What is a token burn mechanism?

A rule, enforced by a smart contract or the network itself, that permanently removes tokens from supply. Common types are fee burns, buyback-and-burn, redemption burns for stablecoins and wrapped tokens, scheduled or formula burns, and penalty burns. The mechanism defines what triggers a burn, where the tokens come from and who can call it.

### Does burning tokens increase the price?

Not necessarily. A burn lowers supply, but price depends on demand, and burns are often outweighed by emissions and unlocks: Ethereum burned about 4.65 million ETH and its supply still rose 0.83% in the 12 months to 8 December 2026. We do not make price predictions, and no burn design guarantees value.

### What is the difference between a fee burn and buyback-and-burn?

A fee burn destroys part of each fee paid in the token as it is collected. A buyback-and-burn uses revenue in another asset, usually a stablecoin or ETH, to buy the token on the market and then burns it. Fee burns follow usage automatically; buybacks spend money and involve trading, so they need slippage limits, front-running protection and careful public descriptions.

### Is sending tokens to a dead address the same as burning them?

No. Tokens sent to an address like `0x…dEaD` still exist and still count in the contract's `totalSupply()`; they are only unreachable because nobody holds the key. A contract burn reduces total supply. Uniswap's December 2025 treasury burn used a dead-address transfer, which is why supply reporting has to state which definition it uses.

### How does Ethereum's burn work, and is ETH deflationary?

Since August 2021 the base fee of every transaction is burned under EIP-1559, and since March 2024 blob fees are burned too. Whether supply shrinks depends on whether burns exceed staking issuance. Supply fell in 2023, reached its low on 14 April 2024 and has risen since; on 8 December 2026 it was about 122.28 million ETH according to ultrasound.money.

### How does the BNB auto-burn work?

Each quarter, BNB Chain burns an amount set by a published formula based on the number of blocks produced and the average BNB price, until circulation falls below 100 million BNB. Separately, BEP-95 burns a share of gas fees in every block, initially 10%. The 37th quarterly burn, on 19 October 2026, destroyed 1,646,196.44 BNB.

### Can a token buyback make my token a security?

It can affect the analysis. SEC staff said in September 2026 that announcing a buyback for a functional network with no central party is not, by itself, a promise of essential managerial efforts, but that presenting a buyback as yield or return on a network that is not yet functional could be. That is a staff view, not a rule. Your counsel should review how the buyback is designed, described and timed.

### How are token burns taxed in the US?

We found no IRS guidance that addresses token burns specifically. The IRS treats digital assets as property, and a 2023 Chief Counsel memo said a holder does not have a deductible loss on crypto that still has value unless it has been disposed of or abandoned. How a burn is treated for holders and issuers is a question for your tax adviser.

### Can a burn mechanism be added to a token that is already deployed?

If the token contract is not upgradeable and has no burn function, you cannot add one to it directly. Options include burning through a separate contract that holds the tokens and sends them to a dead address, a token migration, or, for upgradeable tokens, an upgrade that goes through the same audit as new code. We review the contract and its admin rights before recommending one.

### Can you review or fix an existing burn or buyback contract?

Yes. We start with a technical due diligence review of the token, burn and buyback contracts, keeper, roles and price inputs, then fix issues in order of risk, for example a public burn function, burns taken from a liquidity pool, or a buyback with no minimum output.

## Plan Your Token Burn Mechanism

Tell us what the burn is for, how your token's supply works today and what you have promised holders. A solution architect will map the mechanism, the limits it needs and what to build first.

**[Book a Free Strategy Call](/contact)**
