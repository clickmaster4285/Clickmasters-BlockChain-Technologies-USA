# 06 — Fact-Check and Evidence

**Checked:** 28 December 2026. Statuses: **V** = verified in the primary source; **T** = shown by our own tests (code/); **S** = secondary or inferred, worded with care; **Out** = left out.
All external links on the rendered page (22 after the Sky additions) returned 200 with a browser user agent (local server, 28 Dec 2026). All 67 internal links and 8 image URLs returned 200.

## OpenZeppelin and ERC-20 behaviour

| Claim | Source | Status |
|---|---|---|
| `_burn` "destroys a value amount of tokens from account, lowering the total supply"; reverts `ERC20InvalidSender` for the zero account | [ERC20.sol v5.4.0](https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v5.4.0/contracts/token/ERC20/ERC20.sol) | V |
| `transfer` to `address(0)` reverts `ERC20InvalidReceiver` | Same source (`_transfer`); test "transfer to address(0) reverts" | V + T |
| `_update` lowers `_totalSupply` when `to == address(0)`, emits `Transfer`; customisations go in `_update` | Same source (NatSpec) | V |
| `ERC20Burnable.burn` burns the caller's tokens; `burnFrom` calls `_spendAllowance` then `_burn` | [OZ ERC-20 docs](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20); ERC20Burnable.sol | V + T |
| Max allowance (`type(uint256).max`) is not reduced | OZ `_spendAllowance` (summary of source; behaviour long-standing since v4.5) | S |
| Insufficient balance reverts `ERC20InsufficientBalance` | ERC20.sol v5.4.0 | V |
| A burn under a remaining mint role / `ERC20Capped` frees room | Follows from the cap applying to current supply; same statement on the service page (its 06) | S (derived, stated as such) |
| Chainlink CCIP `BurnMintERC20` with burner and minter roles | [Chainlink docs](https://docs.chain.link/ccip/api-reference/evm/v1.6.2/burn-mint-erc20) | V |

## Supply reporting

| Claim | Source | Status |
|---|---|---|
| Etherscan labels `0x…dEaD` "Null: 0x00…dEaD" with a "Burn" tag | [Etherscan address page](https://etherscan.io/address/0x000000000000000000000000000000000000dEaD) | V |
| Etherscan token page shows total supply from the contract and offers "Submit Burn Details" | [Etherscan: understanding the token page](https://info.etherscan.com/understanding-token-page) ("The total supply of the token (pulled from the source code)") | V. The article does not claim the figure is literally `totalSupply()` beyond "from the token contract". |
| CoinGecko: total supply = minted "minus any coins that have been permanently removed"; tokens "sent to a burner address" count as burned; projects can supply a burn wallet | [CoinGecko supply methodology](https://support.coingecko.com/hc/en-us/articles/32294647667865); supply update form guide (article 32227012396441) | V |
| CoinMarketCap: total supply excludes coins "verifiably burned" | [CoinMarketCap FAQ](https://coinmarketcap.com/faq/) | V. CMC's longer support article returned 403; not used. |
| No standard function returns circulating supply; it is an off-chain definition | ERC-20 (EIP-20) defines `totalSupply` only; aggregator pages define circulating supply by exclusions | V (standard) |

## Uniswap and Sky

| Claim | Source | Status |
|---|---|---|
| Fees go to an immutable `TokenJar`; withdrawn only if UNI is burned in `Firepit`; governance sets `threshold`; release is permissionless | [Uniswap UNIfication blog](https://blog.uniswap.org/unification); [protocol fee docs](https://developers.uniswap.org/contracts/protocol-fee/overview) | V |
| Firepit source: "an ExchangeReleaser with recipient set to the burn address address(0xdead)" | [Uniswap/protocol-fees](https://github.com/Uniswap/protocol-fees) `src/releasers/Firepit.sol` | V |
| UNI token has a capped `mint` and no burn function | [Uni.sol](https://github.com/Uniswap/governance/blob/master/contracts/Uni.sol) | V (read of source) |
| 100M UNI treasury burn (Dec 2025) was a transfer to `0xdead` | Uniswap vote 93, recorded in /services/token-burn-mechanisms 06 (checked 8 Dec 2026) | V (reused) |
| Sky Splitter `hop`; FlapperUniV2SwapOnly minimum output from oracle price; comment "low `want` values increase the susceptibility to oracle manipulation attacks" | [sky-ecosystem/dss-flappers](https://github.com/sky-ecosystem/dss-flappers) | V |
| SBE-BEAM: a multisig may adjust `kbump` and `hop` within governance-set bounds; code enforces `maxKbump`, `minHop`, `maxRate` and a cooldown between `set()` calls | [Sky poll](https://vote.makerdao.com/sky-polling/QmcVdr3p) (3 Aug 2026); `SBEBeam.sol` | V (code and poll text). Poll tally not shown; the article does not claim the poll passed or that the module is live. |
| Sky's flapper (`MCD_FLAP` 0x374D…7407, FlapperUniV2SwapOnly) sends bought SKY to an immutable `receiver` = `MCD_PAUSE_PROXY` 0xBE8E…98FB; the swap burns nothing, so purchases do not lower SKY `totalSupply()` | [Chainlog](https://chainlog.skyeco.com/api/mainnet/active.json) (both addresses); [Etherscan](https://etherscan.io/address/0x374D9c3d5134052Bc558F432Afa1df6575f07407#code) (constructor `receiver`); [FlapperUniV2SwapOnly.sol](https://github.com/sky-ecosystem/dss-flappers/blob/master/src/FlapperUniV2SwapOnly.sol) (`immutable receiver`; `pair.swap(..., receiver, ...)`) | V (checked 28 Dec 2026, by agent and re-checked directly) |
| SKY token has `burn(address from, uint256 value)` lowering `totalSupply` | [Sky.sol](https://github.com/sky-ecosystem/sky/blob/master/src/Sky.sol) | V |
| Whether governance later burns SKY held by the Pause Proxy; Sep 2025 / Nov 2026 "burn" amounts | Secondary news only (KuCoin, Coinranking) | **Out**: the article says only that the swap itself burns nothing |

## Incidents

| Claim | Source | Status |
|---|---|---|
| SafeMoon, March 2023: public burn from any address after an upgrade; burn from pair + `sync`; ~$8.9M | [Zellic](https://www.zellic.io/blog/safemoon-exploit-explained) | V (reused from service 06) |
| SOF and LAXO, February 2026: burn from pool + `sync()` before swap output | [CertiK](https://www.certik.com/blog/sof-laxo-incident-analysis) | V (reused) |
| BFB, July 2026: priced from spot reserves; zero-value transfer trigger ~151 times | [Verichains](https://blog.verichains.io/p/bfb-token-exploit-analysis) | V (reused) |
| A published tutorial's auto-burn swap sets `amountOutMinimum` to zero | ChainScore Labs guide, read 28 Dec 2026 (competitor 2 in file 00) | V (not named on the page) |

## Our own code (code/)

Compiled with solc 0.8.28 and OpenZeppelin Contracts 5.4.0 (optimizer on, 200 runs; no warnings in our files). `test-burn.mjs` runs on an in-process Hardhat 2 network: **25 of 25 pass** (28 Dec 2026). Figures in the article (1,000,000 supply, 999,900 after burn, circulating 800, 5% bad fill rejected, 1% fill accepted, slippage ceiling 5%) come from these tests. Testing found one bug in our first draft (underflow when the cap is lowered mid-epoch); it was fixed and a test added. The code is labelled as examples, not audited.

## Claims deliberately not made

- No price predictions; no statement that burns raise, support or stabilise prices. The article states it makes no claim either way.
- No search volumes, keyword difficulty or traffic estimates.
- No legal, tax or accounting conclusions (referred to the service page and counsel).
- Company claims: only the approved ones (since 2022, 1,000+ projects, client owns code and keys, independent audit recommended, free strategy call).

## Review, 28 December 2026 (second pass)

- "Most failures come from automated burns" had no source. Reworded to describe only the incidents cited.
