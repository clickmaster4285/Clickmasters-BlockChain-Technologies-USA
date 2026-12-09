# 06 — Fact-Check and Evidence

All checks 9 December 2026. "Fetched" = page read directly; "Search" = confirmed from search result text quoting the source named; "Package" = read in the installed `@openzeppelin/contracts@5.4.0`; "Compiled" = verified by compiling.

## Claims used on the page

| Claim | Source | Status |
|---|---|---|
| The DAO attack, 17 June 2016: recursive calls to the split function drained ether into a child DAO | https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability | **Fetched** (EF blog, 17 June 2016: "an attacker called the 'split' function, and then calls the split function recursively") |
| Over 3.6 million ETH drained; hard fork 20 July 2016 at block 1,920,000; the non-forking chain became Ethereum Classic | https://ethereum.org/en/history/ ; https://blog.ethereum.org/2016/07/20/hard-fork-completed | **Fetched** ("drained of over 3.6 million ETH in a hack"; fork 20 July 2016, block 1920000; Ethereum Classic) |
| Parity multi-sig library: incident 6 November 2017; wallets deployed after 20 July 2017; library uninitialised; user called init (initWallet) then kill; 513,774.16 ETH frozen in 587 wallets | GitHub issue https://github.com/openethereum/parity-ethereum/issues/6995 (opened 6 Nov 2017, "I accidentally killed it"; comment: kill "came from registered owner … see initWallet transaction"); Parity post-mortem https://medium.com/paritytech/a-postmortem-on-the-parity-multi-sig-library-self-destruct-63daca3a4cf7 | GitHub issue **fetched**. Post-mortem returned HTTP 403 to the fetcher; the figures ("587 wallets holding a total amount of 513,774.16 Ether", "multi-sig wallets deployed after 20 July") are **Search** quotes of the post-mortem text. Page attributes the figure to "Parity's post-mortem" |
| Harvest Finance, 26 October 2020: vaults priced from the Curve Y pool; flash-loan price manipulation repeated many times; about 13M USDC and 11M USDT moved out | Harvest post-mortem https://medium.com/harvest-finance/harvest-flashloan-economic-attack-post-mortem-3cf900d65217 ; The Block https://www.theblock.co/post/82292/defi-protocol-harvest-finance-exploited ; SlowMist analysis | The Block **fetched** (26 Oct 2020; "manipulated prices on one money lego (curve y pool) to drain another … many times"; $33.8M drained, $2.5M returned). Post-mortem 403 to the fetcher; 13M USDC / 11M USDT is a **Search** quote of it. The page gives the post-mortem token figures, not a dollar total, because press totals differ ($24M vs $33.8M) |
| Solidity docs: never use `tx.origin` for authorization; interaction with other contracts should be the very last step; loops over growing data can exceed the block gas limit; withdrawal (pull) pattern | https://docs.soliditylang.org/en/latest/security-considerations.html | **Fetched** |
| ERC-1167 Minimal Proxy Contract: Final | https://eips.ethereum.org/EIPS/eip-1167 | **Fetched** (Final, created 2018-06-22) |
| ERC-1967 Proxy Storage Slots: Final | https://eips.ethereum.org/EIPS/eip-1967 | **Fetched** (Final) |
| ERC-1822 UUPS: Stagnant (so the page says "ERC-1822 idea, ERC-1967 slots", not "the UUPS standard") | https://eips.ethereum.org/EIPS/eip-1822 | **Fetched** (Stagnant) |
| ERC-7201 Namespaced Storage Layout: Final; formula hashes the id, subtracts 1, hashes, clears the last byte | https://eips.ethereum.org/EIPS/eip-7201 | **Fetched** (Final, created 2023-06-20) |
| ERC-2535 Diamonds: Final | https://eips.ethereum.org/EIPS/eip-2535 | **Fetched** (Final) |
| ERC-4626 Tokenized Vaults: Final; security section says rounding should favour the vault | https://eips.ethereum.org/EIPS/eip-4626 | **Fetched** (Final; "favor the Vault itself during calculations over its users"). The standard does not discuss the inflation attack; that point is attributed to OpenZeppelin |
| ERC-2612 permit: Final; "another party can always front run this transaction and call permit" | https://eips.ethereum.org/EIPS/eip-2612 | **Fetched** |
| EIP-1153 transient storage: Final; in Cancun (Dencun) | https://eips.ethereum.org/EIPS/eip-1153 ; https://ethereum.org/en/history/ | **Fetched** |
| EIP-6780: `SELFDESTRUCT` only deletes code in the creating transaction; Dencun | https://eips.ethereum.org/EIPS/eip-6780 ; ethereum.org history | **Fetched** (Final) |
| Dencun 13 March 2024; Pectra 7 May 2025 | https://ethereum.org/en/history/ | **Fetched** |
| EIP-7702 (Pectra) breaks reentrancy guards of the style `require(tx.origin == msg.sender)` | https://eips.ethereum.org/EIPS/eip-7702 (Security Considerations) | **Fetched** (Final). The page says the EIP "lists that style of check among the things it breaks" — it does not claim EOA detection is broken |
| Permit2: unification of SignatureTransfer and AllowanceTransfer; works with any ERC-20 incl. tokens without EIP-2612; one-time approval to Permit2 | https://developers.uniswap.org/docs/protocols/permit2/overview | **Fetched** |
| Chainlink: check the latest answer's timestamp; pause or switch mode when not updated within the heartbeat; heartbeats differ per feed; L2 sequencer uptime feeds | https://docs.chain.link/data-feeds ; https://docs.chain.link/data-feeds/l2-sequencer-feeds | **Search** (results restricted to docs.chain.link; two direct fetches of older doc URLs returned 404) |
| OpenZeppelin: UUPS cheaper to deploy than transparent; transparent proxy deploys its own `ProxyAdmin`; UUPSUpgradeable blocks upgrades to implementations without the upgrade mechanism; Clones are cheap to deploy and call, `cloneDeterministic` uses CREATE2; library does not stop third-party initialisation | https://docs.openzeppelin.com/contracts/5.x/api/proxy | **Fetched** |
| OZ 5.4.0 API names: `Ownable2Step` (`transferOwnership`/`acceptOwnership`), `AccessControlDefaultAdminRules(uint48, address)`, `TimelockController`, `ReentrancyGuard`, `ReentrancyGuardTransient`, `Pausable` at `utils/`, `UUPSUpgradeable`/`Initializable` (`_disableInitializers`) in `proxy/utils`, `TransparentUpgradeableProxy` creating `new ProxyAdmin(initialOwner)`, `BeaconProxy`/`UpgradeableBeacon`, `Clones.cloneDeterministic`/`predictDeterministicAddress`, `ERC4626._decimalsOffset` (virtual shares, inflation-attack note), `ERC20Permit`, `SafeERC20`; `Initializable` uses an ERC-7201 namespace | `node_modules/@openzeppelin/contracts` 5.4.0 in the scratch folder | **Package** |
| Six sketches compile: RewardPool, VaultV1, PoolFactory, PriceReader, SealedBids, SimpleVault | solc 0.8.28 (npm `solc`), `@openzeppelin/contracts@5.4.0`, scratch folder outside the repo (`compile-dp.js`) | **Compiled: 0 errors, 0 warnings.** (A first version using `ReentrancyGuardTransient` raised the compiler's generic transient-storage warning from the library; switched to `ReentrancyGuard`, transient variant mentioned in prose.) Not tested or audited; labelled on the page |
| Cost starting points: ERC-20 $10,000–$22,000, staking $18,000–$40,000, DAO governance suite $50,000–$110,000, all including audit | `data/costs.ts` (`smart-contract-development-cost`), rendered at `/cost/smart-contract-development-cost` | Copied from our own cost guide |

## Hedged statements (kept general, no single source)

- "Most losses that are not logic bugs are key or permission failures" — framed as a design priority rather than a statistic; no figure given.
- Pausing deposits but leaving withdrawals open is presented as an option, not as what "many protocols" do.
- TWAP risks ("thin pools can still be moved over the window; lags fast markets") are stated as general engineering properties.

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "Here are the five most important" | Unsupported ranking |
| "More gas-efficient than Transparent Proxy" | Unqualified; OpenZeppelin documents a deployment-cost difference only |
| "Storage variable at fixed slot" | Wrong: sequential storage, not namespaced |
| Role sample calling `_pause()` without `Pausable` | Does not compile |
| Pause sample with no role grants and no `AccessControl` import | Does not compile; nobody could pause |
| Reward distributor with no solvency check | Could promise more than it holds |
| `/smart-contract-testing-best-practices/` link | Page does not exist |
