# Competitor content-gap review, batch 2 (15 Dec 2026)

Method: one standard web search per keyword (US results, run 15 Dec 2026). I opened 2–3 competing pages per keyword with WebFetch and compared them with our extracted page text. The SERP lists below show the order in which results came back from my search tool. That is not a verified Google ranking, and I have no search-volume data. Competitor text is summarised here, not copied.

Cross-cutting finding: **none of the 10 pages reviewed has a named author, reviewer or bio.** The cost page shows only "Reviewed Dec 2026", and the consulting page says "reviewed by a qualified team member". Most strong competitors name a person: PixelPlex (copywriter plus bio), Cleveroad (CTO plus technical writer, quoted delivery manager), Idealogic (CTO), Innowise (named "verified expert"), TechTarget (CISA-certified author), Built In (writer plus named reviewer), Deloitte (four named partners and leaders), Dedaub (PhD-led team). For YMYL-adjacent topics (cost, security, healthcare, securities), this is our most consistent E-E-A-T gap.

---

## 1. "blockchain development cost" → /cost/blockchain-development-cost

### SERP (search-tool order)
| # | URL | Type |
|---|---|---|
| 1 | clutch.co/developers/blockchain/pricing | Marketplace/directory (separate) |
| 2 | alchemy.com/overviews/guide-to-blockchain-app-development-costs | Vendor (infra provider) |
| 3 | clutch.co/resources/blockchain-budget-template | Marketplace (template) |
| 4 | pixelplex.io/blog/blockchain-development-cost/ | Agency blog |
| 5 | scnsoft.com/blockchain/development/calculator | Agency calculator tool |
| 6 | dotsquares.com/…/blockchain-development-cost | Agency |
| 7 | tekrevol.com/blogs/blockchain-app-development-cost/ | Agency blog |
| 8 | reown.com/learn/blockchain-app-development-cost | Vendor (wallet infra) |
| 9 | purrweb.com, cmarix.com, cleveroad.com, solulab.com, appinventiv.com, leewayhertz.com, cubix.co | Agency blogs |
| – | programminginsider.com, londonlovesbusiness.com, ecommercefastlane.com | Sponsored/guest publishers |

Intent: commercial investigation with heavy price-table expectations. Two result types other than articles rank: a calculator (ScienceSoft) and a budget template (Clutch).

### Competitor pages read
- **PixelPlex** (published Jan 2026, updated 29 Sep 2026; named author with bio)
- **Clutch pricing guide** (updated 21 Sep 2026; named SEO manager)
- **Cleveroad** (Jun 2024; CTO byline plus technical writer)

### Comparison
| Dimension | Competitors | Ours |
|---|---|---|
| Topics | Cost by project type, industry, project size (PoC/MVP/platform/enterprise), team model, blockchain type (public/private/hybrid), stage, region; hidden costs | By project type (12 rows), 7 drivers, by phase, build/white-label/buy, budget doublers, quote red flags, ongoing costs |
| Structure | Key takeaways box (PixelPlex), tables, FAQ | Price table first, then drivers, phases, options and FAQ (8 Qs). Well organised |
| Technical depth | PixelPlex: gas deployment cost per contract type, RPC plans, indexing/monitoring per month, audit cost by LoC | Audit by project type, node hosting $500–5k/mo, support SLA, multi-chain +15–25% |
| Practical examples | PixelPlex: named client builds (Coindepo ERC-20: 1 BA + 1 dev, ~3 weeks, ~40% saved via OpenZeppelin); Cleveroad: named NFT marketplace | One composite "illustrative" fintech example, clearly labelled |
| Original data | Clutch: first-party review data (no sample size); PixelPlex: "recent research" on audit pricing | None sourced. Figures say "based on 1,000+ projects" with no method |
| Credibility | Named authors, dates, ISO/AWS badges (Cleveroad), Clutch ratings | No byline. "Reviewed Dec 2026" only |
| Trust signals | Clutch badges, ISO 27001, client logos | 1,000+ projects claim; no rating, logo or certificate on page |
| FAQs | 4–6 | 8, substantive |
| Internal linking | Moderate | Strong: 9 sub-cost guides, estimator calculator, hire pages |
| Intent fit | Good | Good, and the red-flags checklist is better for buyers |

### Missing information (specific)
- **Cost by project size/stage (PoC, MVP, production, enterprise)** as a separate axis. PixelPlex and Cleveroad both have this, and startups search for it.
- **Cost by industry** (finance, supply chain, healthcare, gaming, real estate/government). We link sub-guides by product, not by industry.
- **Cost by blockchain type**: public vs private/permissioned vs hybrid vs building your own chain (Cleveroad). Our FAQ mentions Hyperledger premiums only.
- **Monthly team-cost bands by team model** (lean MVP vs security-focused vs enterprise) and named roles (BA, solution architect, DevOps, QA).
- **Regional hourly rates table.** We give only US $150–350 vs "South Asia" $40–90. Competitors cover North America, W. Europe, CEE, LatAm and Asia. Clutch's directory average of $25–49/hr also conflicts with our US numbers, so explain why.
- **On-chain cost lines**: contract deployment gas (simple token vs complex DeFi) and per-transaction fees on L1 vs L2. We list gas as "variable" only.
- **Audit cost by lines of code** (<1k, 1k–5k, >5k LoC). We give it by project type.
- **Legal/compliance annual cost line** (PixelPlex: ~$10k–50k/yr). We describe compliance scope but give no ongoing number.
- **Monitoring/indexing tooling per month** as its own line, separate from node hosting.
- **Interactive tool above the fold**: we have /calculators/blockchain-development-cost-estimator linked low on the page. ScienceSoft ranks with a calculator, so surface ours in the hero.
- **A real (anonymised but genuine) project cost breakdown** with team, weeks and hours. Ours is explicitly a composite.

### Our strengths
- The "credible quote vs red flags" checklist and the "5 things that double your budget" section are more useful than anything the competitors I read offer.
- Clear phase percentages, plus a build vs white-label vs SaaS comparison with IP and compliance rows.
- Honest labelling of the illustrative example and "not a quote" disclaimers.
- A stronger internal cost-guide cluster than any competitor I read.

### Confidence
High for PixelPlex, Clutch and Cleveroad (read in full). Not opened: Alchemy, Reown, ScienceSoft calculator, Appinventiv, LeewayHertz.

---

## 2. "crypto wallet development" → /services/crypto-wallet-development

### SERP
| # | URL | Type |
|---|---|---|
| 1–2 | pixelplex.io/blog/how-to-build-a-crypto-wallet/ (+ AMP) | Agency guide |
| 3 | shakuro.com/blog/develop-crypto-wallet-software | Agency blog |
| 4 | fiverr.com/cowchainteam/… | Marketplace gig (separate) |
| 5 | medium.com/ideasoft-io/… | Agency on Medium |
| 6 | chain.link/tutorials/how-to-build-a-crypto-wallet | Protocol tutorial |
| 7 | webkul.com/crypto-wallet-development-services/ | Agency service page |
| 8 | scnsoft.com/blockchain/cryptocurrency-wallet | Agency service page |
| 9 | koombea.com, b2broker.com, idealogic.io, appinventiv.com, codewave.com, scand.com, hyscaler.com, topflightapps.com | Agency blogs and service pages |
| – | dev.to, differ.blog, slideshare, bubble forum, g2 | UGC/forums |

Intent: mixed. Guide-style results ("how to build") rank alongside service pages.

### Competitor pages read
- **ScienceSoft** service page (no byline)
- **PixelPlex** guide (updated 1 Oct 2026; senior copywriter byline)
- **Idealogic** guide (published Mar 2026, updated 13 Nov 2026; CTO byline; 31-minute read)

### Comparison
| Dimension | Competitors | Ours |
|---|---|---|
| Topics | Wallet types, architecture, tech stack, security, licensing, cost, timeline, process, case studies | Custody models, MPC/multisig/ERC-4337, multi-chain, mobile/web/embedded, security, stack, features, UX, use cases, compliance, 11-stage process, deliverables, cost drivers, 21 FAQs |
| Technical depth | Idealogic: BIP-39/32/44, Secure Enclave/StrongBox, EIP-7702, passkeys/RIP-7212, drainer-signature breakdown. PixelPlex: lighter | Very high: BIP-39/32, Secure Enclave/StrongBox, EIP-7702, passkeys, Fireblocks/Turnkey. On a par with Idealogic |
| Cost/timeline | Idealogic: 4 tiers with engineer-weeks, cost and calendar weeks, stated $60/hr assumption, CEE vs US rates. PixelPlex: MVP $25–50k, full $70–150k, enterprise $250k+, maintenance 15–25%/yr. ScienceSoft: MVP in 1–4 months | **No figures on the page.** Cost and timeline are qualitative; numbers live in the linked cost guide |
| TCO / build vs buy | Idealogic: 36-month wallet-as-a-service TCO at 150k wallets (Fireblocks vs Turnkey/Dfns vs CDP/Privy vs owned ERC-4337 stack), labelled as modelled | Not covered |
| Regulation | Idealogic: MiCA custody definition and recital on non-custodial software, EU Travel Rule €1,000 self-hosted threshold, FinCEN 2019 guidance (hosted vs unhosted), US Travel Rule $3,000 | Generic: "depends on jurisdiction", Travel Rule mentioned once, no MiCA, no FinCEN guidance |
| Threat data | Idealogic: Chainalysis 2025 theft totals incl. personal-wallet share | Threat list without figures |
| Case studies | ScienceSoft: 3 (CoolBitX SDK in 8 weeks, etc.) plus 3 named testimonials. Idealogic: Swissy with onboarding/guardian metrics | None. "Related work" list only |
| Credibility | CTO byline (Idealogic), ISO 27001 badges, named testimonials | No byline; no certifications or testimonials |
| FAQs | 6–10 | 21 (very thorough) |
| Internal links | Moderate | Excellent (41 contextual links to sub-services, partner page, how-to, cost guide) |

### Missing information (specific)
- **Indicative cost and timeline table on the page itself**: tier (integration/white-label, single-chain non-custodial MVP, multi-chain with swaps, custodial/MPC with compliance), with engineer-weeks and calendar weeks. Every competitor I read gives numbers. Ours defers to a separate guide, which forces a click for the most-asked question.
- **BIP-44 derivation path structure** (we cover BIP-39/32 but never name BIP-44).
- **Jurisdiction-specific licensing pointers**: MiCA (custody definition; non-custodial software carve-out), EU Transfer of Funds Regulation self-hosted address threshold, FinCEN FIN-2019-G001 hosted vs unhosted distinction, US Travel Rule threshold. We can keep the "not legal advice" caveat and still name the rules.
- **Build vs wallet-as-a-service TCO comparison** over 24–36 months at a stated wallet count (or at least the cost structure: per-wallet/per-signature fees vs owned infrastructure).
- **Wallet-drainer / malicious-signature (permit, setApprovalForAll) threat examples** and the UX controls (transaction simulation, approval warnings). We mention phishing twice only.
- **Industry theft statistics** with a source (e.g. Chainalysis annual figures) to justify the security investment.
- **At least one real case study or named testimonial** with a measurable outcome.

### Our strengths
- Our custody-first framing and the "who owns what in each model" section are clearer than any competitor's.
- The deliverables list (ADR, threat model, signing policy, key-ceremony runbooks, derivation test vectors) is more concrete than competitors' deliverables.
- The honest "internal review is not an independent audit" section.
- Breadth (ERC-4337 limits, MPC vs multisig vs smart accounts table) and FAQ coverage exceed all three competitors.
- Caution: at about 8,100 words this is much longer than ScienceSoft's service page. Length is not the gap here; the missing numbers and proof are.

### Confidence
High for the three pages read. Not opened: Shakuro, Chainlink tutorial, Koombea, Appinventiv, Webkul.

---

## 3. "real estate tokenization" → /services/real-estate-tokenization-platform and /industries/blockchain-development-real-estate

### SERP
| # | URL | Type |
|---|---|---|
| 1 | arxiv.org/pdf/2405.01852 | Academic paper |
| 2 | pmc.ncbi.nlm.nih.gov/articles/PMC9849109 | Academic (empirical token liquidity study) |
| 3 | arxiv.org/pdf/2503.01111 | Academic |
| 4 | linkedin.com (Marcus Toy post on Dubai/Maldives) | Social (UGC) |
| 5 | mpra.ub.uni-muenchen.de (paper) | Academic |
| 6 | citi.com/ventures/… | Bank perspective |
| 7 | deloitte.com/…/tokenized-real-estate | Big-4 research |
| 8 | mena.entrepreneur.com | Publisher |
| 9 | aws.amazon.com/blogs/database/…real-estate-tokenization-on-aws | Vendor (cloud) |
| 10 | warrington.ufl.edu, ledger.com, chain.link, innowise.com, kpmg.com (PDF), benzinga.com, ey.com, crypto.news, hackernoon, ropesgray.com, hoganlovells, stellar.org, cointelegraph, hedera.com | Mixed: university, vendors, law firms, publishers |

Intent: informational/research. The SERP is dominated by research, Big-4 and law firms. Only one development agency (Innowise) appeared. Our service page targets a commercial variant, and the industry page is closer to this intent.

### Competitor pages read
- **Deloitte** Center for Financial Services prediction (24 Apr 2025; four named authors)
- **Innowise** blog (updated 8 Oct 2026; named "verified expert" author)
- **Chainlink** education hub (updated Feb 2025; organisation author)

### Comparison
| Dimension | Competitors | Ours (both pages) |
|---|---|---|
| Topics | Definition, how it works, process, market sizing, benefits, risks, use cases, jurisdictions | US SPV structures, exemptions turned into transfer rules, ERC-3643/1400, deed vs register vs token, rent/tax data, secondary/ATS, 2025–26 legal timeline, failure modes, SEC exemption chooser, delivery method |
| Market data | Deloitte: $4T by 2035 from <$0.3T in 2024 (27% CAGR), split into private funds/loans/developments with penetration rates. Innowise: $19.4B by 2033 (third-party report) | **None.** No market sizing anywhere |
| Jurisdictions | Innowise: EU (MiCA, MiFID, DLT Pilot), Switzerland (DLT Act), UAE (VARA, ADGM), Singapore (MAS), Canada land registries | US-only by design, plus Dubai Prypco Mint as an example. No EU/UK/UAE/Singapore regimes |
| Debt/loan tokenization | Deloitte: tokenized loans and securitisations (Figure HELOCs, Redwood/LiquidFi, Centrifuge) as the largest segment | Equity/SPV focus; eNotes covered on the industry page; little on tokenized real estate debt funds |
| Process | Innowise: 12-step issuer process from asset selection to reporting | Step-by-step offering flow exists on the industry page |
| Case history | Innowise: St. Regis Aspen (2018), RedSwan/Polymath, T-RIZE $300M (Dec 2024), Dubai. Chainlink: Blocksquare, LaProp | RealT Detroit litigation, Prypco Mint, Bergen County, Propy, Figure, Cook County, Sweden. More current and more candid |
| Oracles/data | Chainlink: dynamic NFTs, automation for rent, proof of reserve | Oracle mentioned once; NAV once |
| Liquidity analysis | Innowise: illustrative liquidity-premium calculator (unsourced). Academic PMC study: token prices track house price index | We explain why liquidity is limited (ATS, resale rules) |
| Costs | Innowise: MVP 2,400–3,500 engineering hours; manual audits up to $150k | Industry page FAQ: tiered USD ranges from single asset to marketplace. Service page defers to cost guide |
| Credibility | Named senior authors (Deloitte, Innowise) | No byline, but ~39 inline primary-source citations (SEC, FinCEN, City of Detroit, WAM) |
| FAQs | Innowise 8; Chainlink none | 10 plus 12 FAQs |

### Missing information (specific)
- **Market sizing with a credible source**, ideally Deloitte's $4T-by-2035 forecast with its segment split and the caveat that it is a projection. Every research-type result leads with this.
- **Non-US regulatory map**, even as a short table: EU (MiCA excludes most security tokens, which fall under MiFID II plus the DLT Pilot Regime), Switzerland DLT Act, UAE (VARA, ADGM, DLD), Singapore MAS, UK. Alternatively, state explicitly that the pages are US-only and link to a separate international page. The SERP is global.
- **Tokenized real-estate debt** (mortgage/HELOC tokenization, private credit funds, loan-level reporting) as a use case. Deloitte calls it the largest segment by 2035.
- **Historic milestone deals** for context: St. Regis Aspen (2018), RedSwan, T-RIZE Champfleury ($300M, 2024). We have none of the early deals.
- **Oracle/data feeds for NAV, valuation and proof of reserve**, and rent automation patterns.
- **Investor-side explanation** for the informational intent: what an investor actually holds, minimums, how returns are paid, how to exit. This is partly in the FAQs; a short plain-English section would help.
- **Evidence on liquidity outcomes**: the PMC empirical study found token prices tracked house-price indices. Cite it rather than leaving liquidity purely qualitative.

### Our strengths
- Far more current and legally precise than any competitor: the 2025–2026 timeline (SEC 506(c) letter, GENIUS Act, RealT ruling, FinCEN rule vacatur, proposed transfer-agent rules, Sept 2026 exemptive order), each with a primary-source citation.
- Unique "three records: deed, register, token" and failure-mode framing. Competitors gloss over the title vs token distinction.
- Candid project status tables (what stalled and what runs), which competitors lack.
- Concrete platform engineering (transfer rules from exemptions, ERC-3643 vs ERC-1400 status, K-1/tax data).

### Confidence
High for Deloitte, Innowise and Chainlink. Not opened: academic PDFs, AWS blog, KPMG, EY, Ropes & Gray, Citi.

---

## 4. "hyperledger fabric development" → /technologies/hyperledger-development and /services/hyperledger-fabric-network-setup

### SERP
Search A ("hyperledger fabric development") was documentation-dominated:
| # | URL | Type |
|---|---|---|
| 1 | developer.ibm.com/articles/blockchain-basics-hyperledger-fabric/ | Vendor docs (2018) |
| 2 | developer.ibm.com/articles/cl-blockchain-for-cognitive-iot-apps2/ | Vendor docs |
| 3 | blog.logrocket.com/hyperledger-fabric-develop-blockchain-smart-contracts | Dev publisher |
| 4 | hyperledger-fabric.readthedocs.io (build / developing applications) | Official docs |
| 5 | wiki.hyperledger.org | Official wiki |
| 6 | oreilly.com / packtpub.com | Books |
| 7 | github.com, medium.com (Cleverlabs "local to AWS production") | UGC/dev |

Search B ("hyperledger fabric development services company") returned the commercial set: bairesdev.com, innowise.com, leewayhertz.com, damcogroup.com, webisoft.com, firebeetechnoservices.com, flatworldsolutions.com, unicsoft.com, lfdecentralizedtrust.org vendor directory (neutral directory), and techbehemoths.com (directory). Fiverr and SlideShare were the marketplace/UGC results.

Intent: the head term is developer/informational (docs, tutorials). The service variant is commercial.

### Competitor pages read
- **Innowise** Hyperledger development services page
- **Webisoft** Hyperledger Fabric page
- **IBM Developer** "Blockchain basics: Hyperledger Fabric" (2018)
- **Official Fabric docs**: "What's new" and "Create a channel" pages, used to check technical currency
- LeewayHertz Fabric page returned **404**.

### Comparison
| Dimension | Competitors | Ours |
|---|---|---|
| Topics | Innowise: services, wider Hyperledger frameworks (Fabric, Sawtooth, Iroha, Indy, Besu missing), tooling (Caliper, Explorer), process, 8 case studies, FAQ. IBM: architecture, endorsement, ordering, MSP, transaction flow | Tech page: "when to choose Fabric" bullets, generic 4-step process, 2 FAQs. Setup page: infra requirements, crypto-config, CA, K8s deployment, channel/chaincode commands, timeline FAQ |
| Technical depth | Agency pages are thin (Innowise generic, Webisoft no detail). Docs are deep | Setup page has real config and commands, but they are **outdated** (see below). Tech page has almost no technical content |
| Content quality | Generic but complete sentences | **Tech page is visibly templated**: the same four bullet headings repeat 3–4 times; "A practical Hyperledger Fabric implementation area for secure, scalable blockchain products." repeats 5 times; "Hyperledger Fabric is evaluated against this requirement…" repeats 4 times under "Fabric since 2022 / 1,000+ projects". 31% 5-gram duplication with other tech pages |
| Case studies | Innowise: 8 (most not Fabric-specific) | None |
| Cost/timeline | Innowise: none (budget picker only) | Setup page: 4–6 weeks dev network, 10–16 weeks production; cost via link |
| Credibility | ISO, partner badges (Innowise) | "Fabric since 2022" and "1,000+ projects" claims; no byline or certification |
| FAQs | Innowise 5 | 2 (tech page) + 1 (setup page) |
| JSON-LD | n/a | Tech page lacks FAQPage although it has FAQs |

### Technical currency issues on our setup page (verified against official Fabric docs)
- It creates channels with `peer channel create -f mychannel.tx`. That is the **system-channel flow**. Current docs say the system channel is no longer supported: create the genesis block with `configtxgen`, join orderers with `osnadmin channel join` (channel participation API), then `peer channel fetch`/`join`. Users on 2.5 must migrate before upgrading to v3.x.
- It pins `hyperledger/fabric-peer:2.5` and does not mention **Fabric v3.x** (SmartBFT ordering in 3.0, Ed25519 in 3.0, batched chaincode reads/writes in 3.1).
- Its peer config uses `CORE_VM_ENDPOINT` (Docker-socket chaincode builds) in a Kubernetes deployment. On K8s the norm is chaincode-as-a-service / external builders. I am inferring this from general Fabric practice, not from a page I opened in this session.
- It does not mention the **Fabric Gateway** client API (Fabric docs list Gateway under v2.5 LTS), and the tech page's FAQ still lists a Python SDK.

### Missing information (specific)
- Fabric architecture essentials that IBM and the docs cover: **execute-order-validate flow, endorsement policies, ordering service (Raft vs BFT), MSP/identity, chaincode lifecycle (approve/commit), private data collections, CouchDB vs LevelDB state DB**.
- **Current version guidance**: 2.5 LTS vs 3.x, BFT orderer, and the channel-participation migration.
- **Kubernetes deployment options**: Fabric Operator / Bevel / Helm charts, HSM-backed Fabric CA (PKCS#11).
- **Fabric vs Besu vs Corda decision table** on the tech page itself (we only link to comparisons).
- **Wider Hyperledger/LF Decentralized Trust context**: the Hyperledger Foundation now sits under LF Decentralized Trust, which also hosts Besu and Indy/Aries. The LF vendor directory ranks for the commercial query.
- **Fabric-specific case studies or named implementations** (e.g. supply chain, trade finance) and performance expectations (throughput benchmarks via Caliper).
- A proper **cost/timeline section** on the tech page.

### Our strengths
- The setup page shows real configuration and commands; no agency page in the commercial SERP shows any code.
- The clear "when Fabric is the right choice" criteria and the channels vs private data FAQ answer are correct and useful.
- Good internal links to hire, comparison, cost and how-to pages.

### Confidence
Medium-high. LeewayHertz returned 404, and BairesDev, Damco and the LogRocket tutorial were not opened. The chaincode-as-a-service point is from general knowledge; the system-channel point is verified against the docs.

---

## 5. "how to conduct a smart contract audit" → /howto/how-to-conduct-smart-contract-audit

### SERP
| # | URL | Type |
|---|---|---|
| 1 | techtarget.com/searchsecurity/tip/How-to-conduct-a-smart-contract-audit-and-why-its-needed | Publisher (IT security) |
| 2 | blog.chain.link/how-to-audit-smart-contract | Protocol education |
| 3 | medium.com/crypticocean/how-to-do-a-smart-contract-audit | UGC blog |
| 4–5 | techtarget.com/cybersecurity/tip/What-a-smart-contract-audit-is-and-how-to-conduct-one | Publisher |
| 6 | chain.link/education-hub/how-to-audit-smart-contract | Protocol education |
| 7 | dev.to/auditfirst_io/… | UGC |
| 8 | blog.logrocket.com/developers-guide-smart-contract-security-audits/ | Dev publisher |
| 9 | process.st/templates/smart-contract-audit-checklist/ | SaaS template (checklist) |
| 10 | medium.com/coinmonks/… | UGC |
| 11 | diligence.consensys.io (now diligence.security) "How to prepare for an audit" | Audit firm |
| 12 | docs.celo.org "Prepare for auditing" | Protocol docs |
| 13 | dedaub.com/blog/how-are-smart-contracts-audited/ | Audit firm |
| 14 | wallstreetmojo.com, medium.com/ideasoft-io | Publisher/agency |

Intent: mainly **"how an audit is performed"** (methodology from the auditor's perspective), with a secondary "how to prepare" angle (Consensys, Celo). A checklist template also ranks.

### Competitor pages read
- **TechTarget** (13 Jun 2025; author with CISA/FBCI, 35+ years)
- **Chainlink** education hub (updated Feb 2024)
- **Dedaub** methodology (14 Jul 2026; audit firm)
- Consensys Diligence prep guide: **403** after redirect, not read.

### Comparison
| Dimension | Competitors | Ours |
|---|---|---|
| Framing | Auditor's process: scope, team, evidence, automated tools, manual review, classification, report, retest | **Buyer's guide** to managing an audit: preparation, during, findings, re-audit, publication |
| Structure | 6–9 H2s; numbered steps | 5 short sections, 2 FAQs; ~650 body words |
| Technical depth | Chainlink: 8 vulnerability classes, 9 tools (Aderyn, Echidna, Slither, Mythril, Scribble…). Dedaub: two-auditor adversarial method, static analysis at scale, fuzzing, invariants, formal verification for critical properties | Names Slither/Mythril only; no vulnerability classes, fuzzing, invariant testing, formal verification, or economic/oracle attack review |
| Costs/timelines | TechTarget: by LoC (<1k $3–10k; 1–5k $10–50k; >5k $50–100k+). Chainlink: $5–15k+, 48h to weeks | Timeline by LoC (good); **no audit cost** on this page |
| Auditor selection | TechTarget: internal vs external vs hybrid; named firms; tool-selection criteria | Not covered (only links to firm lists) |
| Limitations | TechTarget and Chainlink: an audit is not a guarantee; periodic re-review; AI's role and risks | Not stated |
| Post-audit | Dedaub: re-verify fixes; new review on upgrades | Re-audit of remediated findings; publish report |
| Credibility | Certified author (TechTarget); PhD team (Dedaub) | No byline; Article schema only |
| FAQs | Chainlink 6 | 2 |
| CTA/UX | — | "Download the Audit Management Checklist" CTA links to /howto (the index), with no actual download |

### Missing information (specific)
- **The auditor-side methodology the query asks for**: scoping and threat modelling, manual line-by-line review, automated static analysis, **fuzzing and invariant testing (Echidna, Foundry invariants, Medusa)**, **formal verification** for critical properties, economic/oracle/MEV attack review, and gas review.
- **Common vulnerability classes** to look for, with one-line explanations: reentrancy, access control, oracle manipulation, unchecked external calls, front-running/MEV, upgradeability/initializer bugs, signature replay, integer/precision errors, centralisation/admin-key risk, unpinned compiler.
- **A fuller current tool list**: Slither, Aderyn, Echidna, Foundry fuzz/invariant, Halmos/Certora (formal), Mythril. Re-check that MythX is still offered before naming it.
- **Audit cost by codebase size** on this page (we have it on the cost page; link or summarise).
- **Choosing an auditor**: in-house vs external vs competitive audit (Code4rena/Sherlock/Cantina) vs bug bounty (Immunefi), with criteria (public reports, chain/language expertise, team size, re-audit policy).
- **Limits of an audit**: no guarantee; re-audit on upgrades; post-deploy monitoring and bug bounty.
- **AI-assisted auditing** (TechTarget covers its benefits and risks), which is topical in 2026.
- **A downloadable checklist** that actually exists; Process.st ranks with exactly this format.
- **Cannibalisation risk**: /howto/how-to-conduct-smart-contract-audit-process, /howto/how-to-conduct-smart-contract-security-audit, the audit-preparation checklist and listicles cover the same ground. Consider consolidating so one page holds both the buyer and the auditor angle.

### Our strengths
- Our preparation guidance is concrete and practical: 2-week lead time, 95% coverage target, 4-business-hour response SLA, kickoff call, freeze vs lock definition. It is more actionable than TechTarget or Chainlink.
- Severity actions (what to do with Critical, High, Medium and Low findings) and remediation documentation practice.
- Timeline by LoC (500 / 2,000 / 5,000+).

### Confidence
Medium-high. The Consensys prep guide returned 403, and LogRocket, Celo and the Process.st template were not opened.

---

## 6. "blockchain in healthcare" → /industries/blockchain-development-healthcare

### SERP
| # | URL | Type |
|---|---|---|
| 1–2 | arxiv.org/pdf/1812.02776, ar5iv.arxiv.org/html/1812.02776 | Academic (2018 review) |
| 3 | ncbi.nlm.nih.gov/pmc/articles/PMC7382018/ "Hope or Hype?" | Academic |
| 4 | ncbi.nlm.nih.gov/pmc/articles/PMC11082361/ | Academic (2024 review) |
| 5–6 | oracle.com/…/blockchain-in-healthcare/ | Vendor |
| 7 | link.springer.com/article/10.1186/s12916-019-1296-7 | Academic (BMC Medicine) |
| 8 | torontomu.ca (PDF) | Academic |
Follow-up search ("blockchain in healthcare use cases examples 2026") added builtin.com/blockchain/blockchain-healthcare-applications-companies, pixelplex.io/blog/blockchain-in-healthcare/, cointelegraph, and pmc PMC13005296.

Intent: informational and academic. The head term SERP had **no agency pages at all**, so we are competing with peer-reviewed reviews and publishers.

### Competitor pages read
- **PMC11082361** (Frontiers in Digital Health, 2024 review)
- **Built In**, "15 real-world examples" (updated 12 Dec 2025; writer plus named reviewer)
- **PixelPlex**, 6 use cases (updated 10 Dec 2026)
- Oracle returned **403**; Springer redirected to a login wall.

### Comparison
| Dimension | Competitors | Ours |
|---|---|---|
| Topics | EHR, supply chain, clinical trials, insurance claims, genomics, credentialing, telemedicine, data security; performance issues and mitigations (academic) | Consent registry, access audit, trials, credentialing, claims/prior auth, pharma chargebacks, DSCSA, device quality, right to amend, EHR/FHIR integration, platform choice, HIPAA/Cures/TEFCA/Part 11/state law, delivery method |
| Depth | PMC: performance/storage/throughput, mitigation (off-chain, IPFS, sharding, channels), Ethereum storage cost per 256 bits | Deep regulatory and integration depth; some technical platform discussion |
| Examples | Built In: 15 companies (Akiri, BurstIQ, Medicalchain, Guardtime, Avaneer, ProCredEx, Patientory, Chronicled, Embleema, Tierion, FarmaTrust, Nebula Genomics, EncrypGen…) presented as current. PixelPlex: 12 names, no outcomes | Status table dated Dec 2026: running vs quiet vs pivoted vs **closed** (e.g. Akiri closed, while Built In still lists it as active) |
| Data/stats | Built In: 2024 breaches (735, ~190M people, HIPAA Journal), CMS spend share, market size $193B by 2034 (Precedence). PixelPlex: market $0.76B (2022) to $14.25B (2032) | Breach cost and admin-savings figures cited; **no market-size figure** |
| Geography | PMC: HIPAA, GDPR, PIPEDA, Australia, India DPDP | US-only (no GDPR) |
| Credibility | Named writer plus reviewer (Built In); peer review (PMC) | No byline/reviewer for a YMYL health page |
| FAQs | Built In 4+ | 12, highly specific |

### Missing information (specific)
- **Genomics/genetic data** use case (Nebula, EncrypGen-type marketplaces, consented research data). It appears in every competitor list and is absent from ours.
- **Telemedicine/payments** and **patient-held records/PHR apps** (Patientory, MediBloc, Medicalchain), even as an "examples and their status" extension. Readers searching the head term expect a named-company list.
- **Market-size context** with source and caveat (Precedence Research figures appear on Built In and PixelPlex).
- **Breach statistics** (HHS/HIPAA Journal annual counts) up front as a "why".
- **Performance and storage trade-offs** in plain terms: throughput limits, cost of on-chain storage, off-chain/IPFS plus hash anchoring, permissioned channels. The academic reviews spend most of their length here; ours is regulatory-led.
- **Non-US privacy regimes** (GDPR right to erasure vs immutability, PIPEDA), or an explicit "US-only" scope statement.
- **Named clinical/medical reviewer** (e.g. health-informatics or HIPAA compliance professional). This matters for a YMYL health page competing with peer-reviewed sources.
- Possible defect: the cost FAQ ends "See the ⟨link⟩ for line items" with **no visible anchor text** in the extracted text. Verify the rendered link.

### Our strengths
- The only page in this set with **dated, candid status tracking** (what is running, quiet, pivoted or closed), which makes Built In's list look stale by comparison.
- Regulatory depth no competitor approaches: HIPAA right to amend vs immutability, BAAs for node operators, Part 11, DSCSA (incl. FDA pilot outcome), TEFCA/HTI, information blocking.
- Actionable cost and timeline ranges (assessment, pilot, full, network) plus running costs. No competitor provides these.
- "Three failure modes" and "don't put PHI or revealing fingerprints on-chain" guidance.

### Confidence
Medium. Oracle (403) and Springer (login) were unreadable, and I read only the first half of PMC11082361.

---

## 7. "ethereum vs solana" → /comparison/ethereum-vs-solana

### SERP
| # | URL | Type |
|---|---|---|
| 1 | ledger.com/academy/topics/crypto/solana-vs-ethereum-performance-guide | Wallet vendor education |
| 2 | builtin.com/articles/solana-vs-ethereum | Publisher |
| 3 | moonpay.com/…/solana-vs-ethereum | Exchange/on-ramp |
| 4 | nerdwallet.com/article/investing/solana-vs-ethereum | Personal-finance publisher |
| 5 | bybit.com/…/solana-vs-ethereum-which-to-buy-now | Exchange |
| 6 | coinmarketcap.com/academy/… | Data/publisher |
| 7 | gemini.com/cryptopedia/… | Exchange |
| 8 | cointelegraph.com/learn/… | Publisher |
| 9 | cryptopotato, crypto.com, coinjar, beincrypto, coingecko, kucoin, benzinga, litefinance, okx, aol, dextools | Exchanges/publishers |
| – | helius.dev (Korean dev comparison), academy.moralis.io | Developer-oriented |
| – | chainspect.app/compare/ethereum-vs-solana, coinledger.io/tools, cbinsights.com | Live-data/comparison tools |

Intent: mostly **investor/user** ("which to buy", performance). A minority of developer-oriented results (Helius, Moralis). There were no agency pages, so our builder angle is a niche within this SERP.

### Competitor pages read
- **Ledger Academy** (Nov 2025, updated Feb 2026)
- **Chainspect** live comparison (live metrics at fetch time)
- **Built In** (Aug 2025; writer plus reviewer)
- Helius English URL guessed → **404**.

### Comparison
| Dimension | Competitors | Ours |
|---|---|---|
| Topics | Ledger: architecture, consensus, performance, security/outages, decentralisation, dev tools, tokenomics/staking, interoperability, institutions, gaming/NFT, energy, roadmap | Philosophy, tech table, ecosystems, decision guide, Cardano add-on, token/wallet design, MEV, dev cost, checklist, FAQs |
| Live data | Chainspect: real-time TPS, block time, finality, validators, Nakamoto coefficient, avg fee, developer counts | Static table labelled "2025 figures" |
| Developer angle | Built In and Ledger: languages, tooling, node requirements | Stronger: Token-2022 extensions, wallets, MEV-Boost vs Jito, audit availability, dev cost table, checklist |
| Security/outage history | Built In: Solana outages 2022–23; Ledger: outage cause categories | **Not covered** (only Firedancer client diversity mentioned) |
| Decentralisation metrics | Chainspect: validator counts, Nakamoto coefficient | Qualitative only |
| Economics | Ledger: staking yields, issuance/burn, Solana inflation schedule | Not covered (acceptable for builder intent) |
| Credibility | Writer plus reviewer (Built In) | No byline; "Reviewed December 2026" with 3 cited sources |
| FAQs | Built In 4 | 6 |

### Accuracy/currency issues spotted on our page
- **Ethereum Fusaka (live 3 Dec 2025: PeerDAS, gas limit default 60M, more blob capacity)** is not mentioned. The page names only Pectra (May 2025) as the L2-fee driver.
- **Alpenglow**: Solana's site confirms activation on 21 Oct 2026. Cointelegraph reported **6.6 s measured finality at press time** against the 150 ms target. Our FAQ "since Alpenglow, targets about 150 ms" is fine, but the table cell implies achieved performance; add "target, measured values vary".
- **L1 fee figure "~$5–$20 per swap"** looks high against Chainspect's live 1-day **average transaction fee of ~$0.10** on Ethereum L1. A swap costs more than a simple transfer, but recheck the figure. DeFi TVL figures ($45B+/$7B+) also diverge from Ledger's (~$85B/~$10B). Pick one dated source.
- **Table defects** in the extracted text: "TPS (actual peak)" has only two values for three columns; the Cardano table header lists "Ethereum / L2 | Cardano" without Solana; the Ecosystem section has no Solana heading. Verify the rendered page.
- **Keyword stuffing**: "Ethereum vs Solana comparison 2025" and variants are repeated awkwardly throughout (intro, H2, FAQ), and the page says "updated from our … 2025 figures" while dated Dec 2026.

### Missing information (specific)
- **Live or dated metrics with source per row**: validators, Nakamoto coefficient, average fee, real TPS, developer counts. Link to a live dashboard (Chainspect or similar) for anything volatile.
- **Network reliability history**: Solana's 2022–2023 outages and what has changed since (Firedancer, Alpenglow), and Ethereum's finality incidents, if any. This is a decision factor for builders.
- **Node/validator hardware and RPC cost** specifics (we say "costly to self-host" without numbers).
- **Ethereum roadmap after Fusaka** (twice-yearly fork cadence, Glamsterdam) and **Solana roadmap** (Rotor, Firedancer adoption).
- **Short economics box** (fee burn vs inflation schedule, staking yields) for readers arriving with investor intent, with a "not investment advice" note.
- **Solana rent/account model and compute-unit fee markets (local fee markets/priority fees)**, which developer competitors cover.

### Our strengths
- The only result I read that addresses **builder decisions**: MEV handling per chain, Token-2022 vs ERC contracts, wallet ecosystems, audit availability, dev-cost table and a scoring checklist.
- Honest "figures change, check live sources" framing and a December 2026 Alpenglow update.
- The Cardano add-on captures a related comparison query.

### Confidence
Medium-high. The Helius page 404'd, and NerdWallet, CoinMarketCap and Cointelegraph were not opened. The Fusaka facts come from ethereum.org search snippets.

---

## 8. "blockchain consulting services" → /services/blockchain-consulting

### SERP
| # | URL | Type |
|---|---|---|
| 1 | toptal.com/services/technology-services/blockchain-consulting | Talent marketplace (separate) |
| 2 | ey.com/en_id/services/blockchain/consulting | Big-4 consultancy |
| 3 | docs.google.com (PDF export) | UGC/spam |
| 4 | ey.com/en_ch/…/blockchain-consulting-services | Big-4 consultancy |
| 5–6 | clutch.co/developers/blockchain/consultants (p2, p5) | Directory (separate) |
| 7 | scnsoft.com/blockchain/consulting | Agency service page |
| 8 | g2.com (Blocsys) | Review marketplace |
| 9 | thectoclub.com (service + "10 best" listicle) | Publisher listicle |
| 10 | pixelplex.io/services/blockchain-consulting | Agency service page |
| 11 | innowise.com/services/blockchain/consulting/ | Agency service page |
| 12 | gartner.com/reviews/market/blockchain-consulting-and-proof-of-concept-development-services | Analyst review platform |
| 13 | itransition.com/blockchain/consulting | Agency service page |
| 14 | appinventiv.com, netguru.com, bridgeviewit.com | Agencies |
| – | designrush, hackmd, github.io | Directory/UGC |

Intent: commercial vendor selection. Directories and listicles (Clutch, Gartner Peer Insights, CTO Club) take a large share, which makes third-party profiles a ranking lever.

### Competitor pages read
- **ScienceSoft** consulting page
- **PixelPlex** consulting page
- **Itransition** consulting page

### Comparison
| Dimension | Competitors | Ours |
|---|---|---|
| Topics | Challenges solved, offerings (feasibility, PoC, platform choice, tokenomics, compliance, audit, MVP), use cases by industry, platforms, process, case studies | Decision-led entry ("which decision are you facing"), audiences, coverage areas, deliverables table, sample assessment, engagement steps, independence statement, when you don't need us, scope drivers, 8 FAQs |
| Durations | ScienceSoft: strategy/concept/spec/plan in **3–7 weeks**; case durations 4–6 weeks. PixelPlex: PoC days–2 weeks | **None stated** |
| Fees | None published by any of the three | None (scope drivers only) |
| Case studies | ScienceSoft: 5+ with durations (wallet concept in 4 weeks, "12x" cost reduction claim; NFT concept 6 weeks). PixelPlex: 5 named (LaneAxis, Proleague, Quoth, Flact, Blockverify). Itransition: 2 | **Only a fictional sample assessment** (clearly labelled) |
| Tokenomics / financial modelling | PixelPlex: tokenomics strategy, financial model as deliverable | Not offered or mentioned |
| Compliance consulting | PixelPlex: KYC/AML/KYT design; ScienceSoft: compliance specialists 7–20 yrs | We identify regulatory questions and defer to counsel (honest, but less of an offering) |
| Platforms named | ScienceSoft/PixelPlex: 15+ platforms with partner statuses (Hedera, TON, Hyperledger) | Discussed generically in the platform-selection section |
| Industries | 8 sectors each | Audiences by role, not by industry |
| Named people | ScienceSoft names a consultant; all three have named client testimonials | No consultants, no testimonials |
| Trust signals | ISO 9001/27001, awards, Clutch ratings, partner badges | None on page |
| FAQs | None on the three pages | 8 (advantage) |

### Missing information (specific)
- **Typical engagement durations** (e.g. feasibility brief X–Y weeks, vendor proposal review X weeks, due diligence X weeks). ScienceSoft gives 3–7 weeks, and buyers expect a timeframe.
- **Indicative fee bands or a starting price** per deliverable type. No competitor publishes these, so it would be a differentiator; if not, at least the commercial model (fixed-fee vs time-boxed).
- **Real case studies** (anonymised if needed) with the decision reached and outcome, including a "we recommended no blockchain" story, which would prove the independence claim.
- **Tokenomics/token economic modelling and financial (ROI/TCO) modelling** as consulting offerings. Competitors list them, and they are common buyer needs.
- **Industry use-case list** (supply chain, finance, healthcare, real estate, government, insurance) linking to our industry pages. We segment only by role.
- **Named consultants or leads** with relevant experience, plus any third-party profile links (Clutch/Gartner/G2), since those directories rank on page 1.
- **Platforms we advise on** with selection criteria (a compact matrix or link to comparisons).

### Our strengths
- The decision-led opener, the "when you may not need consulting" section, and the explicit conflict-of-interest/independence statement are rare and credible. None of the three competitors has them.
- The deliverables table (feasibility brief, risk register, platform scoring, proposal review) is more concrete than competitors' lists.
- A worked sample assessment that recommends against blockchain models honest advice.
- 8 FAQs where the competitors have none.

### Confidence
High for the three pages read. Not opened: EY (both), Toptal, Innowise, Netguru, Appinventiv, CTO Club, Gartner.

---

## Priority summary (biggest gaps first)
1. **Hyperledger tech page**: templated filler, no real content; the setup page uses deprecated system-channel commands and ignores Fabric 3.x. This is the weakest page in this batch.
2. **Smart contract audit how-to**: intent mismatch (buyer-management guide vs auditor methodology), thin (~650 words), broken checklist CTA, and cannibalisation across 4+ audit pages.
3. **Bylines and reviewers sitewide**, especially healthcare, cost, audit and real estate (YMYL).
4. **Wallet page and consulting page**: no on-page cost, timeline or duration numbers, and no real case studies or testimonials.
5. **Ethereum vs Solana**: refresh figures (Fusaka, L1 fees, TVL), fix table defects, reduce "2025" keyword stuffing, and add outage/reliability history.
6. **Real estate and healthcare**: already the strongest pages. Add market sizing, non-US scope (or an explicit US-only note), and the missing use cases (tokenized debt; genomics/PHR).
7. **Cost guide**: add PoC/MVP/production tiers, industry and blockchain-type axes, regional rates, on-chain gas lines, and an audit-by-LoC table; surface the calculator higher.
