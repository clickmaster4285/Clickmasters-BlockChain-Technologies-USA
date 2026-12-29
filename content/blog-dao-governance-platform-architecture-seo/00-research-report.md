# Research report (29 December 2026)

## Live site audit
- Sitemap index: 20 child sitemaps, 594 URLs, 82 under /blogs, 113 under /services. All 197 /blogs and /services URLs returned 200.
- No blog had DAO governance as its topic. The highest DAO count in any blog was 3 mentions.

## Keyword evidence
Volumes, difficulty and CPC: **unavailable** (Ubersuggest refused the sign-in). Signals below show presence or relative interest only.

| Keyword | Intent | Google autocomplete (US) | Other signal | Decision |
|---|---|---|---|---|
| dao governance platform | Mixed | Suggested under "dao governance" | Trends 0 (too low to measure) | **Primary** |
| dao governance | Informational | Yes | Trends 5-year average 7, last 12 months 28.5 (relative) | Theme; the process page is closer |
| dao governance platform development | Commercial | No suggestions | none | Natural variation |
| dao development services / company | Commercial | Only "dao blockchain development company" | Trends "dao development" 3, last 12 months 11.8; SERP is agency service pages | Not targeted: service-page intent |
| dao governance architecture | Informational | No suggestions | none | Secondary |
| dao voting system | Informational | Yes | Ethereum Stack Exchange "dao voting" 58 questions | Secondary |
| dao smart contract | Mixed | Yes | none | Secondary |
| on-chain voting | Informational | Yes ("on chain voting") | none | Secondary |
| vote delegation | Informational | Yes, "in defi governance" | none | Secondary |
| openzeppelin governor | Informational | Yes, several | 11 questions on Ethereum SE | Secondary |
| timelock controller | Informational | Yes, with "openzeppelin" | 14 questions on Ethereum SE | Secondary |
| decentralized voting platform | Informational | Yes, but student projects and elections | none | Rejected: wrong intent |
| on chain vs off chain governance | Informational | Yes | none | One H2 |

Long-tail covered: how to connect voting with treasury execution, proposal lifecycle, delegated voting, on-chain vs off-chain voting, cost and architecture.

SERPs were read with a US web search tool, not a logged-in Google page, so exact positions are not recorded.

## Competitors reviewed
| Page | Type | Strength | Gap we fill |
|---|---|---|---|
| solulab.com/web3-dao-platform-development | Agency guide, ~3,900 words | Broad: features, steps, use cases | No code. Never mentions snapshots, flash loans or proposal states |
| cryptocoder.team DAO governance platform | Agency solution page, ~460 words | Names Governor, timelock, guardian, indexer | One line each; still offers oSnap, deprecated Dec 2025 |
| ancilar.com what-is-dao | Definition and FAQ, ~970 words | Correct, short | No architecture; nothing on indexing or roles |
| rocknblock.io DAO development | Service page | Clear offer and process | No timelock, one mention each of quorum and delegation |
| pixelplex.io DAO development | Service page | Portfolio | No quorum, timelock, delegation or snapshot |
| maticz.com DAO development | Service page | FAQ, services list | No quorum, timelock or delegation |
| dev.to (Aave Labs) hidden technical problems | Engineering article, ~1,050 words | Best risk list found | Fragments only; no proposal trace, states or indexing |
| chainscorelabs.com DAO treasury | Agency guide, ~6,000 words | Custody and budgeting | Treasury only |
| docs.openzeppelin.com governance guide and API | Documentation | Authoritative | Contract level only; still names Tally in the guide |
| docs.compound (Governor Bravo), Uniswap process, Aave v3 docs | Protocol documentation | Exact rules for one protocol | Not general guidance |

Could not be read: debutinfotech.com and markaicode.com (403), nadcab.com and quicknode.com (404).

## Content gaps used
1. A proposal traced end to end with states and events.
2. State changes that emit no event, and how a dashboard should read status.
3. Undelegated treasury tokens raising quorum.
4. What happens after a vote passes: atomic batches, no expiry, exact description needed.
5. Leftover admin role, proved by test.
6. Current tooling: oSnap deprecated, Tally now Cactus.

## Keyword ownership
| Page | Owns |
|---|---|
| /process/dao-governance-design | DAO governance design, parameter values |
| /howto/how-to-create-dao | How to create or form a DAO, legal wrappers |
| /listicles/how-daos-work | How DAOs work |
| /case-studies/case-study-token-launch-dao-governance | Token launch scenario |
| /services/enterprise-blockchain-governance | Blockchain consortium governance |
| /services/smart-contract-development | Smart contract development services, incl. DAO contracts |
| /blogs/smart-contract-admin-keys-multisig-governance | Admin keys, multisig thresholds |
| **This post** | DAO governance platform, its architecture and execution |

No service page owns "DAO development services". That is an owner decision for later.

## Service selection
- smart-contract-development: has a DAO Governance Contracts section; best commercial fit.
- dapp-development: has a DAO and Governance Applications section; owns the interface work.
- enterprise-blockchain-governance: used for the consortium comparison only.
- Not used: blockchain-consulting (no DAO content), smart-contract-design-patterns (relevant, but weaker than the three chosen).
