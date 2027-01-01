# Fact check and evidence: /services/defi-vesting-attack-vectors

Checked 31 December 2026.

## Claims and sources

| Claim on the page | Source | Status |
|---|---|---|
| DAO Maker vesting contracts, Sep 2021, about $4M, unprotected `init()` | Quadriga Initiative case study (init does not authenticate the caller; four token contracts reinitialised; emergencyExit) and DefiLlama record | Two sources agree. Exact day not stated in the case study |
| Poolz Finance, Mar 2023, $390,000 to $665,000, array sum overflow in the batch create function | Numen ($665,000, 15 Mar 2023, Ethereum, BNB Chain, Polygon), Ironblocks, DefiLlama ($390,000) | Verified. Loss figures conflict, so the page gives the range. Compiler version not on the pages read, so left out |
| Hedgey, Apr 2024, $44.7M ($42.6M Arbitrum, $2.1M Ethereum), missing input validation in claim campaign, cancel left assets withdrawable via approvals | Halborn, "Explained: The Hedgey Finance Hack (April 2024)" | Verified |
| Hedgey claim campaign contract was not audited | Hedgey repository README | Verified |
| Hedgey vesting plans have a vesting admin who can revoke; lockup plans are not revocable | Hedgey repository README | Verified |
| Evmos `fundVestingAccount` authorisation, CVE-2024-39696, 10 Jul 2024, fixed in 19.0.0 | GitLab advisory database | Verified. Page says "no loss reported" because the advisory reports none |
| Tapioca DAO, Oct 2024, about $4.4M, compromised key took over the token vesting contract, 30 million TAP taken, social engineering | Halborn, "Explained: The Tapioca DAO Hack (October 2024)" | Verified. DefiLlama's $4.7M not used |
| DxSale legacy locker, May 2026, about $7.3M, more than 1,400 positions, owner rights used to backdate unlock times; cause of the ownership change unconfirmed | security4web3 early analysis (29 May 2026) and DefiLlama record | Verified as reported. No official DxSale post-mortem found. "No timelock or multisig" appears only in DefiLlama, so it was removed |
| Cosmos EVM, Aug 2026, six networks, about $5.7M ($2.87M via DEX plus an estimated $2.85M on exchanges), vesting accounts delegating more than spendable balance | Cosmos post-mortem for GHSA-7g4w-cg88-2cq2 | Verified. The post-mortem says its figures are not independently audited |
| UNCX, 14 Oct 2026, four chains, Blockaid about $1.49M, UNCX about $807,600, no key compromise | Bitcoin.com News, crypto.news, Blockchain Reporter, GNcrypto, Phemex | Verified as reported. The two loss figures conflict, so the page gives both |
| UNCX mechanism: `release()` reduced the global share total but not the position's shares; cancel deducted again | Exvul, as reported by Bitcoin.com News | Reported account. Page says UNCX had not published a full report |
| Immunefi's head of security on the broken invariant | crypto.news | Verified (paraphrased) |
| Ethereum block timestamp must equal the slot start time | consensus-specs, Bellatrix `process_execution_payload`: `assert payload.timestamp == compute_time_at_slot(...)` | Verified |
| Solidity warns against `block.timestamp` for randomness; `years` removed in 0.5.0 | Solidity docs | Verified |
| VestingWallet: beneficiary is the owner; ownership transfer makes selling unvested tokens possible; late top-ups partly releasable at once; rebasing warning; duration 0 acts as a timelock; VestingWalletCliff since 5.1 | OpenZeppelin Contracts 5.x finance API page | Verified |
| Rounding table (56.512 tokens at 6 decimals, whole grant stuck at 2 decimals, 16 units left after 48 periods) | `code/vesting-math.cjs` | Computed for this page |
| Sample compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.6.1 and passes ten tests | `code/VestingSketch.sol`, `code/vesting-sketch.test.cjs` | Run on 31 Dec 2026: 10 of 10 passed |

| Sablier does not support fee-on-transfer, rebasing or callback (ERC-777) tokens | Sablier Lockup SECURITY.md | Verified |
| Audit findings: Dedaub on Bondex (no critical or high; initialiser zero-address check, start time in the past); Halborn on Smithii (medium denial of service in distribution, precision loss leaving residual funds, zero amount and past end date accepted) | The two audit reports | Verified. Halborn descriptions read from finding titles only |
| VestingWallet multiplies before dividing | VestingWallet.sol source, `_vestingSchedule` | Verified |

## Left out because they could not be verified

- DefiLlama lists Nesa (about $50M), KiiChain (about $9.7M) and BounceBit (about $3M) for August 2026. The Cosmos post-mortem names MANTRA, TAC and KiiChain, gives a far lower total, and does not name Nesa or BounceBit. The page uses the post-mortem's figures only.
- The August 2021 DAO Maker incident (about $7M) involved the Strong Holder Offering contract, not vesting, so it is not in the table.
- Sablier's cancel rules (docs returned 429 and the repository pages read do not cover them). Only its unsupported token types are stated.
- The Consensys Diligence findings for Hedgey's 2023 audit (403).
- Whether the UNCX contract had been audited (no source says).

## Corrections made to the old page

- Timestamp manipulation as "Attack Vector 1" and the advice to use block numbers: removed and corrected.
- `block.timestamp` in schedule IDs "for unpredictability": corrected.
- Unchecked `token.transfer` in the revoke sample: replaced with SafeERC20.

## Fault found in our own first draft

After a revoke, the first version of the sample recalculated the vested amount from the reduced total and would have paid the beneficiary too little. It was fixed before testing, and the test "bob keeps exactly the vested part after revoke" covers it. The page says so.

## Re-check dates

- UNCX: replace the "researchers' account" wording when UNCX publishes its technical report.
- OpenZeppelin Contracts 5.8 (release candidate in December 2026) adds clock support to VestingWallet. Re-check the "Build or use" table after it ships.
