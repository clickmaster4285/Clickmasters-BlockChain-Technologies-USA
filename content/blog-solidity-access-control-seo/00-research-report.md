# 00 — Research Report: Solidity Access Control

**Date:** 28 December 2026. **URL:** /blogs/solidity-access-control

## 1. Cannibalization

| Page | Owns | Decision |
|---|---|---|
| /blogs/smart-contract-admin-keys-multisig-governance | "smart contract admin keys"; lists "smart contract access control" as a secondary; who holds keys, multisig thresholds, timelocks, signers, handover | Closest page. New post covers permission design in code and links here for key holding. "Smart contract access control" was therefore not taken as the primary |
| /services/smart-contract-design-patterns | "smart contract design patterns"; one section on Ownable2Step, roles and a delayed admin | Overview of many patterns; new post goes deeper on one. Incidents on that page not repeated |
| /services/smart-contract-development | "smart contract development services" | Commercial; linked |
| /services/blockchain-advisory-security | "blockchain advisory and security services" | Commercial; linked |
| /blogs/smart-contract-testing-before-deployment | "smart contract testing" | New post covers permission tests only |
| /services/smart-contract-upgrade-patterns, /blogs/defi-protocol-upgrades | Upgrades | One short paragraph, linked |

No content package had "Solidity access control" as its primary keyword.

## 2. Keyword evidence

Volume, CPC and difficulty: **not available**. Google Trends returned HTTP 429. Autocomplete (en-US, 28 December 2026) shows that a phrase is searched, not how often. YouTube returned no suggestions for any of the 25 phrases.

| Phrase | Google autocomplete | Use |
|---|---|---|
| **solidity access control** / access control solidity | exact phrase, both orders | Primary |
| smart contract access control | yes, plus "vulnerability" and an IoT research phrase | Not primary: secondary on the admin keys post, mixed academic intent |
| smart contract access control vulnerability | yes | Secondary |
| openzeppelin access control | yes, plus "github" and "role based access control" | Secondary |
| smart contract permissions | yes | Secondary (H1) |
| ownable2step | yes, 4 suggestions | Secondary |
| openzeppelin access manager | yes | Secondary |
| solidity onlyowner, solidity roles, smart contract ownership | yes | Covered |
| ownable vs accesscontrol; solidity access control patterns; how to implement access control in solidity; smart contract privileged functions; best practices phrase | none | Covered as topics, not targeted |

Ethereum Stack Exchange question matches (counts, not volumes): Ownable 3,079; onlyOwner 1,400; access control 171; AccessControl 56; DEFAULT_ADMIN_ROLE 41; grantRole 15; AccessManager 1.

**Intent:** informational and technical. **Audience:** Solidity engineers, protocol teams, technical founders, enterprise architects.

## 3. Competitors

Search used a US web search tool, not Google itself, so no ranking positions are claimed. For "smart contract access control" it returned mostly academic papers and patents.

| Page | Type | Covers | Missing |
|---|---|---|---|
| [OpenZeppelin access control guide](https://docs.openzeppelin.com/contracts/5.x/access-control) | Library docs, ~5,200 words | All three models, role admins, timelock, AccessManager | Permission tests, escalation analysis, per-role limits |
| [OWASP SC01:2026](https://scs.owasp.org/sctop10/SC01-AccessControlVulnerabilities/) | Standard | Definition, one fix, 2025 cases, mitigations | How to design or test a role system |
| [DEV: OWASP 2026 access control analysis](https://dev.to/mericcintosun/owasp-2026-smart-contract-vulnerabilities-access-control-sc012026-analysis-2jen) | Engineering blog, ~2,600 words | Roles, proxies, timelocks, testing, checklist | No role-by-function matrix, escalation or expiry |
| [DEV: Beyond onlyOwner](https://dev.to/xvishere/access-control-in-solidity-beyond-onlyowner-2nlh) | Short post, ~700 words | Moving from owner to roles | No tests or failure analysis |
| [DeepWiki: OpenZeppelin access control](https://deepwiki.com/OpenZeppelin/openzeppelin-contracts/3-access-control) | Generated reference | Pattern comparison table | No worked example or tests |
| [OpenZeppelin Role Manager](https://www.openzeppelin.com/news/introducing-role-manager) | Product post | Viewing and managing roles | Tool announcement, not design |
| [Olivieri et al., CEUR Vol-4355](https://ceur-ws.org/Vol-4355/paper6.pdf) | Academic paper | How deployed contracts check callers | Not implementation guidance |

Not opened: Medium guide (403), Kite Metric and Cyfrin (404).

**Gaps filled:** a function that finds self-grant escalation; revoke-only security role; limits that bound a stolen role; expiring roles and the missing-event trap; confused deputy test; tested AccessManager surprises; an ABI-driven permission matrix; vacuous tests and deliberate bugs.

## 4. Links

Service pages (exactly three): smart-contract-development, smart-contract-design-patterns, blockchain-advisory-security, with one back-link line on each. Blogs: admin keys, testing, DeFi protocol upgrades. Also the audit process page and the security checklist.
