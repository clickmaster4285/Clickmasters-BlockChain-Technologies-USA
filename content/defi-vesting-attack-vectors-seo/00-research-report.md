# Research report: /services/defi-vesting-attack-vectors

Date: 31 December 2026. Audit row: score 56 (keyword not in title, description, H1, H2 or first 100 words; meta description 81 chars; 986 unique words; no source links; Service schema incomplete; no FAQ; no images).

## 1. Limitations found in the old page (beyond the audit row)

| # | Limitation | Fix |
|---|---|---|
| 1 | It was an article with `Article` schema on a /services/ URL, and offered no service | Rebuilt as a service page: review scope, build option, process, "who audits what" |
| 2 | "Attack Vector 1" was timestamp manipulation with a ±12 second claim. On Ethereum the timestamp has been fixed to the slot time since the Merge, and no incident we found used it | Replaced by a correction section with the consensus spec as the source |
| 3 | It advised block numbers over timestamps. Block times differ by chain and can change | Reversed: use `block.timestamp`, durations in seconds or days |
| 4 | Schedule IDs added `block.timestamp` "for unpredictability". That is not entropy | Stated plainly; use a counter |
| 5 | The revoke sample used an unchecked `token.transfer` and a single owner | New sample uses SafeERC20, Ownable2Step, and tracks what is owed |
| 6 | No real incidents, no sources | Table of eight incidents with sources; UNCX October 2026 case in detail |
| 7 | Missing vectors: open initialisers, owner key compromise, shared-pool share accounting, fee and rebasing tokens, top-ups after start, griefing, transfer of the grant | All added (twelve vectors) |
| 8 | No mention of audited options (OpenZeppelin VestingWallet, vesting protocols) | "Build or use" table |
| 9 | Three of four internal links were dead (/smart-contract-audit-process/, /gamefi-token-vesting/, /defi-protocol-security/) | Removed; 13 working internal links |
| 10 | One FAQ, no images, code never compiled | 7 FAQs, 3 diagrams, sample compiled and tested (10 checks) |
| 11 | Title 80 characters with an em dash | "Token Vesting Contract Security Review" (38 + brand) |

## 2. SERP and competitor review

Queries: "token vesting contract security vulnerabilities", "token vesting smart contract audit common issues", "token vesting smart contract development company".

| Page | Type | Words (est.) | Strengths | Gaps we fill |
|---|---|---|---|---|
| QuillAudits, "Token Vesting and Lockup Contract Audit" (Aug 2026, updated Dec 2026) | Audit firm blog | 1,600–1,800 | Seven check areas, one table, five FAQs | No real incident named, no code, no numbers |
| Zokyo, Tutorial 50: Vesting (+ sub-page on unauthorised withdrawals) | Tutorial | 330 + 370 | Names release-on-behalf griefing | Very thin, no sources, no code |
| 0xCommit, "Token Vesting Contracts" (Sep 2024) | Substack | ~1,000 | Five Solidity snippets | Recommends block numbers over timestamps; snippets have faults (first claim measured from 0); no incidents |
| Rock'n'Block, "Token Vesting Development Services" | Sales page | 1,700–2,000 | Clear service list, schedule types, process | No security content at all; unsourced claims |
| Audit reports (Hacken, Consensys, Dedaub, Runtime Verification) | Reports | — | Primary findings | Not written for buyers |

Conclusion: nobody in the results ties a vector list to real incidents with sources, corrects the timestamp advice, or shows tested code. That is the angle.

## 3. Keywords

Ubersuggest was not available in this session (the connector needs sign-in), so no volumes are quoted. Google autocomplete was checked on 31 December 2026 (Bing returned nothing):

- "token vesting contract" → token vesting smart contract
- "token vesting" → token vesting schedule, meaning, platform, solana, smart contract, streamflow, unlock
- "vesting contract" → vesting contract solidity (the other suggestions are electricity-market and legal terms)
- "openzeppelin vesting" → openzeppelin vesting contract, openzeppelin vesting wallet
- "vesting contract audit" and "token vesting contract security" → no suggestions (low demand; kept only as supporting phrases)

Chosen:

- Primary: **token vesting contract**
- Secondary: token vesting smart contract, vesting contract Solidity, OpenZeppelin vesting wallet (autocomplete-confirmed, each now in an H2 or the first section), token vesting contract security, vesting contract audit, token vesting attack vectors (keeps the URL's intent), vesting contract vulnerabilities, token vesting smart contract, OpenZeppelin VestingWallet

## 4. Cannibalization check

| Page | Owns | This page |
|---|---|---|
| /services/employee-stock-option-tokenization-esop | ESOP and option tokenization | Linked; no ESOP terms targeted |
| /howto/how-to-launch-a-token | Token launch steps, allocations | Linked; no launch keywords |
| /services/defi-staking-distribution-architecture | Staking rewards and lockups | Linked |
| /services/token-burn-mechanisms | Burn design | Linked |
| /blogs/smart-contract-admin-keys-multisig-governance | Admin keys and multisig | Linked from vector 2; not re-explained |
| /blogs/solidity-access-control | Access control patterns | Linked |
| /services/smart-contract-upgrade-patterns | Proxies and initialisers | Linked |

Five pages already link here with anchors such as "token vesting attack vectors". Those anchors still describe the page, so they were left alone.

## 5. Sources read

Loaded and read: DefiLlama hacks API (31 Dec 2026); Halborn on Hedgey (Apr 2024); GitLab advisory CVE-2024-39696; Cosmos EVM advisory GHSA-7g4w-cg88-2cq2 and post-mortem (28 Aug 2026); five news reports on UNCX (Bitcoin.com News, crypto.news, Blockchain Reporter, GNcrypto, Phemex); OpenZeppelin Contracts 5.x finance API page; Hedgey repository README; consensus-specs Bellatrix and Phase 0; Solidity docs (units and global variables); EIP-3675; the five competitor pages above.

Failed to load: rekt.news (500), Halborn posts on DAO Maker and Poolz (empty body), CertiK and ImmuneBytes Poolz posts (404), CoinDesk, Decrypt and The Block on DAO Maker (404), Consensys Diligence Hedgey audit (403), Sablier docs (429), Hedgey GitBook (empty render).

## 6. Second research pass (same day, after the owner questioned the depth)

Read in addition: Quadriga Initiative case study on DAO Maker; Numen and Ironblocks on Poolz; Halborn on Tapioca DAO; security4web3 early analysis of DxSale; Sablier Lockup README and SECURITY.md; OpenZeppelin VestingWallet.sol source (master); Hedgey README (raw) and audits folder; Dedaub audit of Bondex vesting; Halborn audit of the Smithii vesting program; Runtime Verification TokenOps summary.

Changes that followed: Poolz loss changed from about $390,000 to a $390,000–$665,000 range; Tapioca changed from $4.7M to $4.4M and from "device compromised" to "compromised key took over the vesting contract"; DxSale cause marked as unconfirmed and the "no timelock or multisig" claim removed; four DefiLlama-only rows now have a second source; a section on what audits find was added; Sablier's unsupported token types were added.

Still not loaded: UNCX's own site, docs and Medium (403), Hacken TokenOps audit (403), Consensys Diligence Hedgey audit (403), CoinDesk, Decrypt, The Block and Cointelegraph pages on DAO Maker and Tapioca (404), Cryptopotato and Invezz on DxSale (403).
