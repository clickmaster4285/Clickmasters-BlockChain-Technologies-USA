# 06 — Fact-Check and Evidence

All checked **10 December 2026**. Status: **VP** verified against the primary source; **VS** verified through a secondary or search summary of the primary source; **AN** analysis that follows directly from a cited spec; **SITE** copied from this site; **CO** approved company claim.

## Claims on the page

| # | Claim | Source | Source date | Status |
|---|---|---|---|---|
| 1 | Buterin's post "Why we need wide adoption of social recovery wallets": single "signing key"; guardians of whom "a majority can cooperate to change the signing key of the account" | https://vitalik.eth.limo/general/2021/01/11/recovery.html | 11 Jan 2021 | VP |
| 2 | Same post names Argent and Loopring as "the two major wallets that have implemented social recovery" | Same | 11 Jan 2021 | VP |
| 3 | Same post: "at least 3 (or a much higher number)" guardians; kinds: own devices or paper mnemonics, friends and family, institutions confirming phone/email; guardians "do not need to know each other's identities"; store "a hash of the list of addresses" | Same | 11 Jan 2021 | VP (the page header does not print the author's name; the blog is Vitalik Buterin's, vitalik.eth.limo) |
| 4 | ERC-4337 is Final; requires EIP-7702; signature usage "not defined by the protocol, but by the Smart Contract Account implementation"; lists "custom recovery" among what validation enables; `0x7702` factory flag | https://eips.ethereum.org/EIPS/eip-4337 | — | VP |
| 5 | EntryPoint v0.9 released 16 Nov (2025); ABI-compatible with v0.8 and v0.7; "Always verify the EntryPoint deployment address and code hash…" | https://github.com/eth-infinitism/account-abstraction/releases (year not printed on the page; November 2025 per Candide's v0.9 support post and other search results) | Nov 2025 | VP (content) / VS (year) |
| 6 | OpenZeppelin Contracts 5.4.0 `Account` defaults to EntryPoint v0.8 (`ERC4337Utils.ENTRYPOINT_V08`) | `node_modules/@openzeppelin/contracts/account/Account.sol` 5.4.0 (scratch compile folder) | 5.4.0 | VP |
| 7 | EIP-7702 Final; "Changing an account's delegation is a security-critical operation…"; delegation cleared by delegating to the null address; spec allows EOAs with a delegation indicator to originate transactions (modified EIP-3607) | https://eips.ethereum.org/EIPS/eip-7702 | — | VP |
| 8 | "The private key of the EOA retains full control over the account after the delegation." | https://ethereum.org/roadmap/pectra/7702/ | updated 2 Dec 2026 | VP |
| 9 | A thief with the old key can still send transactions and re-delegate | EIP-7702 (#7) + ethereum.org (#8) | — | AN |
| 10 | EIP-7851 (Code-Controlled EOA Delegation) is a Draft; would let wallet code permanently disable the original key | https://eips.ethereum.org/EIPS/eip-7851 | created 27 Dec 2024 | VP |
| 11 | Pectra (EIP-7702) is live on mainnet | ethereum.org Pectra pages; activation 7 May 2025 also recorded in `biometric-wallet-authentication-seo/06` #23 | — | VS (page says "live since Pectra", no date) |
| 12 | ERC-7579 is Draft; module types validator 1, executor 2, fallback 3, hook 4 | https://eips.ethereum.org/EIPS/eip-7579 | created 14 Dec 2023 | VP |
| 13 | ERC-7093 "Social Recovery Interface" is a Draft (created 29 May 2023); reference implementation "TBD" | https://eips.ethereum.org/EIPS/eip-7093 | — | VP |
| 14 | Safe{Wallet} recovery: recoverer "can bypass any threshold and propose ownership changes"; Zodiac Delay Modifier; default delay 28 days, options such as 7, 14 or 56 days; expiry default infinite; signers can cancel during the delay and after expiry; after the delay any account can execute | https://help.safe.global/en/articles/110656-account-recovery-with-safe-recoveryhub | "last updated 7 months ago" (≈ May 2026) | VP |
| 15 | Candide Social Recovery Module: delay 3, 7 or 14 days by module address; guidance 7 days synced passkeys, 3 days device-bound; owner can `cancelRecovery`; v0.2.0 guardian/threshold changes cancel recovery; v0.2.0 fixes Certora audit findings; Candide runs an email/SMS guardian and advises using it "as one guardian among several"; v0.1.0 accounts keep their module | https://docs.candide.dev/wallet/plugins/recovery-with-guardians/ | updated 25 Nov 2026 | VP |
| 16 | Candide module audited by Ackee; guardians can start recovery without paying gas; works with ERC-4337 and paymasters | https://safefoundation.org/blog/introducing-candides-social-recovery (safe.global URL 301s there) | 6 Aug 2024 | VP (not linked on page; cited as "per Safe and Candide") |
| 17 | OpenZeppelin community contracts: `ERC7579DelayedExecutor` gives a window to "detect and cancel suspicious recovery attempts"; `ERC7579Multisig` guardians; social recovery examples | https://docs.openzeppelin.com/community-contracts/account-modules | current | VP |
| 18 | ZK Email: email guardians; universal module works with "any ERC7579-compatible account, such as a 7579 Safe account"; also EIP-7702 delegated EOAs; timelock | https://docs.zk.email/account-recovery/setup | updated 9 Sep 2026 | VP |
| 19 | FIDO Alliance: synced passkeys "are synced and available for sign-in on the new device"; device-bound passkeys "never leave a single device" | https://fidoalliance.org/passkeys/ (403 to curl; read via fetcher) | current | VP |
| 20 | Fusaka live on mainnet 3 December 2025, includes EIP-7951 (P-256 precompile at `0x100`, supersedes RIP-7212) | https://ethereum.org/roadmap/fusaka/; https://eips.ethereum.org/EIPS/eip-7951 (Final) | — | VP |
| 21 | "Many rollups did so earlier" (RIP-7212) | `biometric-wallet-authentication-seo/06` #16–#19 (OP Stack Fjord, Base, Arbitrum ArbOS 32, Polygon Napoli) | 2024 | VS |
| 22 | Coinbase smart wallet: optional recovery phrase as backup; must be created while the original passkey works | help.coinbase.com/…/smart-wallet-recovery (403 to fetch; read via search summary of the help page) | current | VS (not linked) |
| 23 | Argent's site now redirects to ready.co (Ready) | `argent.xyz` → 301 → `ready.co` (fetch) | 10 Dec 2026 | VP (file 01 only; not on page) |
| 24 | Every chain recovers separately; undeployed counterfactual accounts deploy with the original setup unless the factory is designed otherwise | ERC-4337 factory/initCode mechanics (#4) | — | AN |
| 25 | A thief with the signing key can drain at once and cancel recovery | Follows from the model (#1) and owner-cancel functions (#14, #15) | — | AN |
| 26 | Legacy sample: missing import → `DeclarationError`; with import: compiles, no constructor, `delete` leaves mapping, single-use recovery | solc 0.8.28 compile in scratch folder; code reading | 10 Dec 2026 | VP |
| 27 | `GuardianRecoveryAccount` sketch compiles: 0 errors, 0 warnings | solc 0.8.28 + @openzeppelin/contracts 5.4.0 (`C:\Users\pc\AppData\Local\Temp\claude\s\121019911556\scratchpad\sol`) | 10 Dec 2026 | VP |
| 28 | Account abstraction add-on $15,000–$40,000 | `data/costs.ts` `web3-development-cost` FAQ "What is account abstraction…" | 10 Dec 2026 | SITE |
| 29 | Non-custodial mobile wallet, single chain $47,000–$92,000 (incl. audit), 10–16 weeks | `data/costs.ts` `crypto-wallet-development-cost` table | 10 Dec 2026 | SITE |
| 30 | Since 2014; 1,000+ projects; one project lead; client owns code/keys/accounts; independent audit of a frozen commit; four ways to work; written scope and estimate | Approved claims list | — | CO |

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "27% of Bitcoin is estimated to be permanently lost" | No source; the page now says only that the earlier page gave an unsourced figure |
| "Vitalik Buterin designed it; Argent deployed it at scale" | Wrong attribution; replaced by #1–#2 |
| "typically 24–72 hours" delay | Unsourced; replaced by dated defaults #14–#15 |
| "Argent's Production Lessons" (users pick Argent users; Argent as guardian of last resort) | Unverifiable; Argent now Ready; not stated |
| "Guardians can only authorize a recovery… cannot directly access funds… never hold the new key" | Misleading; a threshold of guardians can take over after the delay; corrected in FAQ 3 |
| "If primary device key is lost or compromised" (recovery covers compromise) | A stolen key is not covered by recovery alone; corrected in the threat table |
| Non-compiling / non-working Solidity sample | Replaced by the compiled sketch (#27) |

## Facts researched but not used

- Rhinestone social recovery validator for ERC-7579 (only preview-domain docs and a Startale page found; Startale's tutorial page did not mention recovery when fetched). Not stated.
- Argent/Ready's current guardian recovery window (older support pages say 48 hours; support site returned 403; current product unconfirmed). Not stated.
- Safe{RecoveryHub} partners (Sygnum, Coincover, 2023–2024 news). Not stated.
- Safe "over $100 billion" in assets (secondary source). Not stated.
