# Research report: Interbank Reconciliation on a Permissioned Blockchain

Prepared 23 December 2026. Covers the site audit, keyword evidence, SERP and competitor review, the content gap and how the design was verified.

## 1. Site audit and cannibalization

The three target service pages are:

- `/services/blockchain-consulting-banks`: a content page that owns "blockchain consulting for banks" (strategy, permissions, GENIUS Act, custody, vendors).
- `/services/enterprise-blockchain-banking`: a legacy `data/services.ts` entry, "Enterprise Blockchain for Banking". It covers liquidity, trade finance LCs and correspondent settlement.
- `/services/hyperledger-fabric-network-setup`: a legacy entry covering production Fabric deployment.

Existing pages close to this topic, and what each one keeps:

| Page | Keeps | Overlap with this post |
|---|---|---|
| /blogs/blockchain-consortium-governance-for-banks | Consortium operating models, accountability, closed consortia | Linked for governance; not repeated |
| /blogs/hyperledger-fabric-endorsement-policy-design | Endorsement policy levels; Scenario B is a short bilateral settlement example | Linked; this post builds the full reconciliation design that Scenario B only sketches |
| /blogs/permissioned-blockchain-governance-hyperledger-fabric | "Hyperledger Fabric governance": MSPs, change control, onboarding | Linked for identity and onboarding |
| /blogs/permissioned-blockchain-disaster-recovery | Fabric and Besu recovery | Linked for availability |
| /blogs/enterprise-blockchain-integration | ERP integration, outbox, sync | Linked for integration patterns |
| /case-studies/case-study-blockchain-settlement-financial-services | Fabric plus USDC settlement (illustrative) | Not linked in the body; that is the settlement side |
| /industries/blockchain-development-finance | "Blockchain development for financial services" | Not targeted |

No page on the site targets "interbank reconciliation", "nostro reconciliation" or "permissioned blockchain architecture". No page explains the reconciliation data model: what each bank posts, how matching works without sharing data, and how the topology scales.

## 2. Keyword evidence

No volume tool was available (Ubersuggest needs the owner's sign-in), and no GSC export was provided. The evidence below is presence-only autocomplete data plus Google Trends relative interest. **No volumes, difficulty or CPC figures are claimed.**

### Autocomplete: Google (US), YouTube and DuckDuckGo, 23 December 2026

| Candidate | Google | YouTube | DDG | Notes |
|---|---|---|---|---|
| blockchain in banking | Yes, plus 9 variants (sector, examples, system, financial services…) | Yes | Yes | Strongest banking phrase |
| blockchain for banking | Yes ("and finance", "system", "platform") | "blockchain banking" | Yes | |
| interbank reconciliation | Yes | — | Yes, plus "interbank reconciliation process" | Chosen primary |
| nostro reconciliation | Yes, plus 9 variants (process, example, meaning, system) | Yes | Yes | Strong ops term |
| interbank settlement | Yes, plus "amount", "date", "date iso 20022", "system" | Yes | Yes | ISO 20022 field-name intent |
| permissioned blockchain | Yes, plus "architecture", "network", "examples", "vs permissionless" | Yes | Yes | |
| distributed ledger technology in banking | Yes | — | Yes | |
| hyperledger fabric use cases | Yes | — | Related Fabric architecture queries | |
| blockchain interbank | Yes | — | "blockchain in banking …" | |
| permissioned blockchain for banks / private blockchain for banks / hyperledger fabric (for) banking / blockchain interbank settlement / blockchain bank reconciliation / dlt reconciliation / nostro vostro reconciliation blockchain / blockchain cross border settlement | None | None | None or generic | Long blockchain+banking phrases show no autocomplete demand |

### Google Trends (US, 5 years, relative 0–100 within each comparison)

- Set 1: hyperledger fabric 7.1 · blockchain in banking 1.8 · permissioned blockchain 1.1 · interbank settlement 0.0 · nostro reconciliation 0.0
- Set 2: blockchain for banking 8.2 · blockchain in banking 8.0 · blockchain reconciliation 0.7 · interbank reconciliation 0.0 · distributed ledger technology in banking 0.0

A 0 means too little volume to register against the stronger terms. It is not proof of zero searches.

### Stack Overflow question totals

permissioned blockchain 86 · fabric private data collection 61 · hyperledger fabric bank 12 · hyperledger fabric reconciliation 2 · interbank reconciliation 0.

### Keyword decision

- **Primary: interbank reconciliation.** It is confirmed by Google and DuckDuckGo autocomplete, matches the topic exactly, and no other page owns it. Measured volume is low, which the report states openly.
- **Secondary:** permissioned blockchain for banks, blockchain in banking (the highest-demand banking phrase; used in body copy, not as the primary, because it is too broad for this angle), Hyperledger Fabric for banking, nostro reconciliation, interbank settlement, permissioned blockchain architecture, distributed ledger technology in banking.
- **Long-tail:** interbank reconciliation process, nostro vostro reconciliation on blockchain, interbank settlement amount / interbank settlement date (ISO 20022), Hyperledger Fabric private data collections for banks, how banks use permissioned blockchain, blockchain cross-border settlement, ISO 20022 reconciliation.
- **Semantic and entity terms:** nostro, vostro, UETR, pacs.008, pacs.009, camt.053, camt.054, camt.029, camt.056, ISO 20022, ISO 4217, BIC, Fedwire, CHIPS, SWIFT, CPMI, implicit private data collection, GetPrivateDataHash, transient data, endorsement policy, MSP, Fabric CA, HSM, Raft, SmartBFT, Fabric Gateway, MVCC, Spunta, Corda, ABI Lab.
- **Intent:** mixed. It is informational and architectural (how does it work, what is it), with commercial investigation from bank architects and CTOs evaluating a build.

## 3. SERP and competitor review

Queries run (WebSearch, US, 23 December 2026): "interbank reconciliation blockchain"; "permissioned blockchain for banks Hyperledger Fabric interbank settlement"; "nostro reconciliation distributed ledger"; "blockchain in banking use cases 2026".

What ranks:

- **"interbank reconciliation blockchain" and "nostro reconciliation distributed ledger":** news and vendor pages about Spunta (Finextra, Ledger Insights, FF News, Euromoney, R3, Regulation Asia), SWIFT's 2018 PoC pages, two USPTO patents, Roland Berger, and an IBM "netting" URL that now serves a generic "What is blockchain?" page. None explains how to build it.
- **"blockchain in banking":** listicles and thought pieces from Chainlink, Roland Berger, Softcat, Codewave, Regions, eMarketer and the WEF.
- **"permissioned blockchain … Fabric … interbank":** academic PDFs (UPM thesis, arXiv Fabric paper), a Fujitsu paper (now a dead redirect), an IBM 2019 network announcement, and an LF Decentralized Trust 2020 post.

Competitor pages read in full (all loaded):

| Page | Date | Depth | Architecture | Gaps |
|---|---|---|---|---|
| Roland Berger, Blockchain for banks | 27 Apr 2026 | ~1,000 words, full study gated | Conceptual only | No platform, privacy, identity, ISO 20022 or reconciliation mechanics; "USD 6.6 trillion" from unnamed estimates |
| IBM, URL "streamlining-financial-netting" | none | ~2,000 words | Generic explainer; PoW/PoS consensus text that doesn't fit Fabric | Doesn't cover netting at all, despite the URL |
| Softcat, Blockchain in banking | 2026 | ~850 words | None | Crypto market stats, not bank data |
| Codewave, 7 use cases | 30 Dec 2025 | ~3,000 words | Light; consortium questions | Aggregator stats ("up to 96%" cost cut); no Fabric or ISO 20022 |
| Chainlink, Bank blockchain integration | 11 Feb 2026 | ~1,800 words | Oracle and interoperability pitch; ISO 20022 via CCIP | No Fabric, privacy or matching design |
| Regions Bank, Blockchain in banking | 9 Jul 2026 | ~900 words | None | No technical content |
| LF Decentralized Trust, Fabric for digital banking | 19 May 2020 | ~700 words | Channels mentioned | Dated; crypto-focused |

**The gap.** No ranking page explains, for a bank architect:

1. what each bank actually posts and how matching works;
2. how to keep amounts and counterparties private from other members and the operator;
3. why pairwise channels don't scale, with numbers;
4. ISO 20022 field mapping and normalization;
5. break states, corrections, ageing and investigations;
6. MVCC hot keys;
7. what the Spunta and SWIFT projects actually showed.

The post covers all seven with tested code.

## 4. Design verification

- Fabric docs read as raw sources (`_sources/*.txt`): private data, the private data tutorial, the secured asset transfer tutorial, read-write set semantics, the gateway, endorsement policies, the ordering service, BFT configuration and "what's new" (3.1 write batching).
- The secured asset transfer tutorial confirms the core mechanism: implicit collections are endorsed by the owning org's peer, hashes are visible to all channel members, a salt prevents dictionary attacks, and chaincode compares hashes.
- Releases (GitHub API, 23 December 2026): v3.1.5 (June 2026) and v2.5.17 (17 December 2026).
- Code: fabric-contract-api and fabric-shim 2.5.8 (npm latest). 11 node:test tests pass against a stub that reproduces implicit collections, SHA-256 value hashes, transient data and events. The Gateway client snippet type-checks against @hyperledger/fabric-gateway 1.13.0 (`endorsingOrganizations` and `transientData` exist in ProposalOptions). **Not run on a live Fabric network.**

## 5. Research limitations

- swift.com returned 403 to every fetcher. SWIFT PoC facts now come from Cointelegraph's full report of SWIFT's 8 March 2018 release, which was read in full: 34 banks, own nodes, Fabric v1.0, 528 channels used versus 10,000 needed, and a real-time liquidity reporting prerequisite. The 10,000 figure is attributed to Cointelegraph in the article.
- The Fujitsu Zengin-Net Fabric paper URL now redirects to a homepage, so it is not cited.
- Spunta figures (100 banks, 204 million transactions, 97.6% auto-match) are from R3's own case study and are labelled vendor-published.
