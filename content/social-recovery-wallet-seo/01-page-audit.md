# 01 — Page Audit (legacy state)

**URL:** https://clickmastersblockchaintechnologies.com/services/social-recovery-wallet
**Audited:** 10 December 2026, from `data/services.ts` and the legacy markdown sources. (The repo's own dev server was not running before registration; the rendered check in file 10 is of the new page.)

## Where the legacy page came from

| Source | What it holds |
|---|---|
| `data/services.ts` (one entry, `slug: "social-recovery-wallet"`, ~line 3741) | Title, five sections (four text, one Solidity code block), one FAQ, three `internalLinks` |
| `md/services/06_to_08_wallet_advanced.md` (line 1 onward) and `md/services/01_metaverse_social_recovery_ibc_generative.md` (~line 146) | Markdown sources of the same page (two versions of the H1) |
| `md/services/03_recovery_consortium_gamefi_sinks.md`, `01_retail_infrastructure_tokenization.md`, `02_erc6551_erc4337_enterprise_governance.md`, `01_to_10_web3_gamefi_tokenization_advanced.md` | Related legacy drafts on recovery and ERC-4337 (not routed at this URL) |
| `data/md-services.js` | Mirror text on ERC-4337 and recovery (not routed at this URL) |
| `config/title-overrides-2026.ts`, `config/description-overrides.ts`, `config/content-redirects.json` | No entry before this change |

**Duplicates:** none. `slug: "social-recovery-wallet"` appears once in `data/services.ts`.

## Legacy page (before)

| Element | Value |
|---|---|
| Title (source) | "Social Recovery Wallet Architecture — Losing Seed Phrases Without Losing Funds" |
| Meta description | None of its own (template fallback) |
| H2s | "How Social Recovery Works", "Recovery Process Flow", "Social Recovery Smart Contract", "The 2-Day Delay Is a Security Feature", "Argent's Production Lessons", then template blocks |
| Body | ~800 words plus a ~120-line Solidity contract and one FAQ |
| Images | None |

## Errors found

| # | Legacy content | Problem | Severity |
|---|---|---|---|
| 1 | `contract SocialRecoveryWallet is ReentrancyGuard` | **Does not compile:** no pragma, no import; solc 0.8.28 reports `DeclarationError: Identifier not found or not unique` | High |
| 2 | Same contract with the import added | Compiles (0 errors) but **cannot work**: no constructor, so `owner` is `address(0)` and `threshold` is 0; `addGuardian` requires `msg.sender == owner`, so no guardian can ever be added and `execute` can never be called | High |
| 3 | `delete pendingRecovery` on a struct containing `mapping hasApproved` | Solidity does not clear mappings on `delete`: old approvals persist, so a guardian who approved once gets "Already approved" on every later request | High |
| 4 | `initiateRecovery` | Any single guardian can wipe the others' approvals by starting a new request (griefing); the delay runs from initiation, not from reaching the threshold | Medium |
| 5 | `executeRecovery` sets `executed = true`; `initiateRecovery` requires `!executed` | After one successful recovery, no later recovery can start unless the new owner calls `cancelRecovery` | High |
| 6 | `removeGuardian` | Does not invalidate approvals already counted from the removed guardian | Medium |
| 7 | FAQ "Can guardians steal my funds… No… guardians never hold the new key" | Misleading: a threshold of guardians can replace the key with one they control and spend after the delay unless the owner cancels | High |
| 8 | "Vitalik Buterin designed it; Argent deployed it at scale" | Inaccurate attribution: Buterin's January 2021 post advocates the model and names Argent and Loopring as wallets that had already implemented it | Medium |
| 9 | "27% of Bitcoin is estimated to be permanently lost" | Unsourced statistic | High |
| 10 | "After a security time delay (typically 24–72 hours)" | Unsourced; published defaults range from 3 days to 28 days (Candide, Safe{Wallet}) | Medium |
| 11 | "Argent's Production Lessons": most users choose Argent users as guardians; "Argent offered Argent as a guardian of last resort" | Unverifiable company statements presented as fact; Argent's site now redirects to ready.co (Ready) | Medium |
| 12 | Recovery flow "User creates Smart Account wallet (ERC-4337)" with "Friend's Metamask address" | Fine as an example, but no mention that a stolen key is not covered, of guardian-change delays, alerts, multi-chain deployment or EIP-7702 | Medium (gaps) |
| 13 | `internalLinks`: `/crypto-wallet-development/`, `/web3-account-abstraction/`, `/bip39-hd-wallet-architecture/` | Legacy root-relative format; the last two match no page anywhere in the repo | Medium |
| 14 | Title > 60 characters with suffix; no meta description | On-page basics | Medium |
| 15 | No cost, process, ownership or CTA content beyond the template | Conversion gaps | Low |

## What is worth keeping

The core idea (guardians can change the key, not spend; a delay with cancellation; alerts on `RecoveryInitiated`) is correct and kept, with corrected code and sources.
