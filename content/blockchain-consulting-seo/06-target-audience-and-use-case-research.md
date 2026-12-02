# 06 — Target Audience and Use-Case Research

**Basis:** synthesis of the current page's stated scope, competitor deliverables (file 02), consulting/PoC offerings observed in search (BCG, Avasant, STL Partners, Microsoft partner offer, LimeChain, Consensys platform-factor articles; accessed 2 Dec 2026), academic feasibility and platform-selection research (Frontiers in Blockchain 2023 feasibility framework; Western Sydney University platform-selection methodology; TU Delft thesis on PoC failure modes), and NIST IR 8202 guidance. **No interviews or surveys were conducted.** Nothing here should be presented as survey data. **Whether ClickMasters serves each audience must be confirmed by the client** (see §5).

---

## 1. Audiences

| Audience | Situation | What they need from the page | Decision criteria | Key concerns |
|---|---|---|---|---|
| **Founders and product leaders** | Have a product idea involving tokens, shared records or on-chain logic; need to choose chain/approach before raising or building | Whether blockchain is necessary; which network type; rough architecture; what to brief developers on | Speed to a clear decision; independence from a sales pitch; deliverables investors/developers can use | Being sold a build; over-engineering; choosing a chain they can't leave |
| **CTOs and engineering teams** | Must choose platform/architecture or validate a design; may lack in-house blockchain depth | Platform criteria, architecture trade-offs, integration, security and key management, operations | Technical depth; specific trade-offs; documented assumptions | Vendor lock-in; immature tooling; operational burden; security gaps |
| **Enterprise innovation / technology leaders** | Exploring a multi-party process (consortium, data sharing, provenance) and must justify spend | Feasibility, governance model, business case inputs, risk register, roadmap for steering committees | Defensible recommendation; risk visibility; alignment with enterprise architecture and procurement | Pilot that never scales ("PoC purgatory"); governance across organisations; regulatory exposure |
| **Operations and supply-chain teams** | Traceability, provenance, multi-party reconciliation problems | Whether shared ledger beats a shared database/portal; partner onboarding realities | Practicality for suppliers; data quality; integration with existing systems | Partner adoption; data entered incorrectly at source ("garbage in"); cost per participant |
| **Procurement / organisations evaluating vendors or proposals** | Have one or more proposals and need an independent read | Proposal/vendor review scope, red flags, comparable criteria | Neutral assessment; clear comparison; scope gaps identified | Hidden costs; unrealistic timelines; missing security/audit plans; conflicts of interest |
| **Investors / acquirers** (if technical due diligence is offered) | Assessing a blockchain company or protocol | Architecture, code, security, operational readiness review | Evidence-based findings | Undisclosed risks; key-person dependency |
| **Banks and regulated financial institutions** | Digital asset strategy, tokenized deposits, custody | — (route to banks page) | — | — |

## 2. Decision-stage questions

| Stage | Questions buyers ask | Page section that answers |
|---|---|---|
| **Problem framing** | Is our problem actually a trust/coordination problem? Who are the participants? | Feasibility |
| **Feasibility** | Do we need a blockchain, a database, or a hybrid? What would we lose by not using one? | Feasibility + sample assessment |
| **Network type** | Public, permissioned, or consortium? Who governs it? Who runs nodes? | Platform selection |
| **Platform** | Which platform fits our privacy, finality, throughput, integration and skills needs? What are exit options? | Platform selection |
| **Architecture** | What goes on-chain vs off-chain? How do we integrate ERP/identity/keys? How do we handle personal data? | Architecture planning |
| **Build vs buy** | Can an existing product/network do this? Should we build in-house or hire a vendor? | Decision cards; roadmap |
| **Vendor choice** | Are these proposals complete and realistic? How do we compare vendors? | Vendor evaluation |
| **Risk and compliance** | What regulatory, privacy and security questions must we answer, and who should answer them? | Risk & regulatory boundary |
| **Planning** | Should we run a PoC? What does success look like? What happens next? | PoC / roadmap |
| **Engagement** | What do we provide? Who owns outputs? How are fees set? Is development included? | Engagement + FAQ |

## 3. Use cases suited to a consulting engagement

| Use case | Typical consulting questions | Common outcome (illustrative, not a ClickMasters result) |
|---|---|---|
| Multi-party traceability / provenance | Do partners need to write to a shared record without a trusted operator? | Often a shared database or hybrid with anchored hashes; sometimes a permissioned network |
| Inter-company reconciliation / settlement | Is reconciliation cost caused by lack of shared state, or by process/data issues? | Shared ledger may help when no party can be the operator; otherwise an API/central service |
| Document/credential verification | Is tamper evidence and third-party verification needed without the issuer online? | Hashes/signatures, verifiable credentials; full ledger often unnecessary |
| Tokenization of assets | Legal structure, custody, transfer restrictions, chain choice | Strong regulatory dependency → counsel required; link to tokenization page |
| Customer-facing dApp / Web3 product | Chain choice, L1 vs L2, wallet UX, key management, fees | Public chain/L2 shortlist with trade-offs |
| Consortium network | Governance, membership, node hosting, cost sharing, legal entity | Governance model + platform shortlist; feasibility of participant onboarding |
| Vendor proposal review | Scope completeness, assumptions, security/audit plan, delivery risk | Gaps list and questions for vendors |
| Technical due diligence (if offered) | Architecture, code quality, security, operations | Findings report with risk ratings |
| Re-platforming / migration | Moving chains, consolidating networks, leaving a discontinued managed service | Migration options and risks |

## 4. Pain points the page should acknowledge

- Pressure to "do blockchain" without a clear trust problem.
- Proofs of concept that demonstrate technology but not business value; the TU Delft thesis identifies using blockchain where it isn't needed and unclear strategic impact as common failure modes.
- Vendor proposals that are hard to compare and may be biased towards the vendor's preferred platform.
- Underestimated operational effort: node operation, key management, upgrades, monitoring, partner onboarding.
- Uncertainty about privacy (personal data on immutable ledgers) and regulation.
- Lack of internal expertise to challenge technical claims (throughput, finality, security).

## 5. Audience fit — requires client confirmation

| Audience / use case | Confirmation needed |
|---|---|
| Founders/startups as well as enterprise | Does ClickMasters take non-enterprise consulting engagements? (Title says "for Enterprise".) |
| Technical due diligence for investors/acquirers | Offered? Scope? |
| Consortium governance design | Offered? |
| Regulated-sector clients (healthcare, finance outside banking) | Offered? With external counsel? |
| Non-US clients | `areaServed` currently "United States". |
| Non-EVM platforms (Fabric, Corda, Solana, etc.) | Which platforms can the team credibly assess? |

## 6. Implications for the page

- Lead with the decision, not the technology.
- Name audiences explicitly with one-line "you might need this if…" statements.
- Present the possibility of a "no blockchain" outcome as a normal, valuable result.
- Show the deliverables as usable artefacts (for internal approval, investor briefing, or a vendor brief).
- Disclose that ClickMasters also offers development and explain how independence is handled (client to confirm wording).
