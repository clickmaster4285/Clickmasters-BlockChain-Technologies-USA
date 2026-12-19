# Fact check and evidence

Every factual claim in 11-page-content.md, its source and status. Checked 18–19 December 2026.

| Claim in the article | Source | Status |
|---|---|---|
| UNICEF Digicus: prototype in Kazakhstan, milestones of a partner agreement in a smart contract, several sign-offs, release through a multi-signature wallet, test network with a token of no value | unicef.org/innovation/blockchain/digicus | Verified (page dated 13 Feb 2020; Ropsten testnet) |
| UNICEF Venture Fund / Karma: March 2026 story; 12-month pilot with seven startups in six countries; startups post milestones; mentors and portfolio managers give an on-chain attestation; tests accountability and reporting effort; no payments tied; no results published | unicef.org/innovation/stories/transparent-efficient-progress-tracking-blockchain | Verified (story dated 10 Mar 2026). Results not found as of 19 Dec 2026 |
| MITRE 2019 study: main potential benefit was reducing redundant reporting to multiple grantmakers and auditors | MITRE publication page and PDF prs-19-1654 | Verified through publication page summary and search snippets; MITRE returns 403 to automated fetchers |
| MITRE blueprint with OMB and HHS: distributed grants ledger, no stored-value transfer, does not replace existing systems; quote "Using blockchain technology alone will not solve the grants management problem" | MITRE Blueprint for the Future of Grants Management (2023) | Verified through search snippets of the PDF; quote used verbatim |
| Karma GAP: reviewers verify milestones, verification recorded on-chain under the reviewer's wallet, AI rating shown but decision is the reviewer's; milestone statuses pending, past due, pending verification, verified, cancelled; no payment release | docs.gap.karmahq.xyz (reviewer guide, milestone docs) | Verified |
| EAS attestation fields; only the attester can revoke; revocable flag; resolver hooks can reject; off-chain attestations with on-chain timestamps | eas-contracts source (IEAS.sol, EAS.sol, SchemaResolver.sol) and docs.attest.org | Verified in source (EAS.sol revoke checks attester) |
| Safe: a threshold of owners must confirm each transaction | docs.safe.global | Verified |
| OWASP Smart Contract Top 10: access control is first | owasp.org/www-project-smart-contract-top-10 (2025 list, SC01 Access Control) | Verified |
| OpenZeppelin: AccessControl roles, Pausable, SafeERC20, EIP-712 and ERC-1271 signature support | docs.openzeppelin.com/contracts/5.x | Verified |
| Example contract compiles and 13 tests pass | Local run: Hardhat 2.22.19, solc 0.8.28 (cancun), OpenZeppelin Contracts 5.4.0, 19 Dec 2026 | Verified. Code and tests in code/ |
| Worked example amounts, reviewers, foundation and literacy program | None: labeled fictional in the article | Fictional by design; mirrors the test scenario |
| 7-day dispute window | Example parameter only; the article says it is not a recommendation | Not a factual claim |

## Not claimed

- No client, deployment or project outcome.
- No search volume or ranking data.
- No claim that blockchain verifies real-world truth; the article says the opposite throughout.
- No audit of the example contract; it is labeled illustrative, not audited.
