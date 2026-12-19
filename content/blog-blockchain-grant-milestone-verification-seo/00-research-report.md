# Research report: Blockchain Grant Milestone Verification

Researched 18–19 December 2026, before writing.

## 1. Site inventory and overlap

| Existing page | What it covers | Overlap with this article |
|---|---|---|
| /services/blockchain-nonprofit-grant-management | Grant management service. "Tranches Released Against Evidence" section with a single-reviewer `GrantTranches` contract (award, evidence hash, program officer approval, finance release, return). Meta title "Blockchain Grant Management for Nonprofits" | Same domain, different depth. The service page has one reviewer, no rejection or resubmission, no disputes, no partial release. The article covers only that verification and approval layer and links back to the service page as the commercial page |
| /services/blockchain-nonprofit-donor-engagement | Donor-facing transparency, including "Impact Updates Donors Can Check" | Light; the article links to it for donor-facing display of verified milestones |
| /services/blockchain-qa-testing-strategy | Test strategy service | The article's testing checklist is a worked example; it links back |
| /blogs/nonprofit-grant-cost-allocation | Shared-cost allocation across grants | None on milestones; linked as related reading |
| /resources/blockchain-grant-funding | Seeking Web3 grants for your own project | Different intent (grant seekers, not grant makers); not linked from the article |
| /comparison/blockchain-nonprofit-solutions | Overview of nonprofit use cases | Overview level only |

No existing page targets milestone verification, reviewer quorums or disputes. No new service page was created.

## 2. Keyword strategy

Keyword tool: Ubersuggest is not authorized in this session, so **search volumes and difficulty are not available**. No numbers are invented here.

| Role | Keyword | Notes |
|---|---|---|
| Primary | blockchain grant milestone verification | Exact topic; H1, meta title, slug, first paragraph of the direct answer |
| Secondary | grant milestone verification | Short form; FAQ and headings |
| Secondary | milestone-based grant payments / milestone-based funding | Dispute and worked-example sections |
| Secondary | conditional grant payments / conditional fund release | H1 and release sections |
| Secondary | smart contract grant disbursement | Contract architecture section |
| Secondary | on-chain evidence verification / evidence attestation | Evidence and attestation sections |
| Supporting | grant fund transparency | Used lightly |
| Not targeted | blockchain grant management | Owned by /services/blockchain-nonprofit-grant-management (its meta title). The brief proposed it as primary; using it here would compete with the service page, so the article links to the service page with that anchor instead |

## 3. SERP and competitor review

Queries reviewed: "blockchain grant milestone verification", "milestone based grant disbursement smart contract", "grant milestone verification on-chain attestation", "conditional grant payments blockchain".

| Result | Type | Gaps |
|---|---|---|
| gitcoin.co/mechanisms/milestone-based-funding | Mechanism explainer | No evidence design, no disputes, no contract, no testing |
| Chainscore Labs guides (two milestone payment guides) | Vendor tutorials | Signature approval without chain ID, nonce or EIP-712 (replayable); disputes not wired into release; `.transfer`; a non-compiling oracle snippet; comparing a caller-supplied hash "verifies" nothing; unsourced dispute window lengths; no rejection, resubmission, quorum sizing or reviewer rotation |
| EIP-7794 (draft, 22 Oct 2024) | Standard draft | Registry only; disbursement flag without verification; empty security considerations |
| Karma GAP docs | Product docs | Verification only; no payment, no disputes |
| UNICEF Innovation (Digicus, Venture Fund / Karma) | Case material | Prototype and pilot descriptions; no design guidance |
| MITRE grants-management publications | Research | Policy-level findings; no contract design |
| fundsforngos and similar | Generic articles | No technical depth |
| World Bank FundsChain, Giveth | Product pages | Not milestone verification design |

Angle chosen: the verification and approval layer (evidence, reviewers, disputes, partial release, separation of duties) with tested code, which none of the top results provide together.

## 4. Internal links

Outbound from the article: grant management, donor engagement, QA testing strategy and smart contract development services; nonprofit grant cost allocation and admin keys/multisig blogs; wallet key management, smart contract audit process and oracle integration process pages. All returned 200 on the local build.

Inbound (one line each in the Related lists): grant management, donor engagement and QA testing strategy service pages.
