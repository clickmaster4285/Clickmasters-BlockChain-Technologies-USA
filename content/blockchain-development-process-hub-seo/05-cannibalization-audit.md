# 05 — Cannibalization Audit

**Checked:** 4 December 2026, against the 521-URL sitemap, `data/howtos.js`, `data/services.ts`, the content-page JSON files and local renders.

## 1. Pages that touch "blockchain development process"

| Page | Title / H1 | Overlap | Owner of |
|---|---|---|---|
| **/process** (this page) | Blockchain Development Process | — | **"blockchain development process", "blockchain development lifecycle", "blockchain development phases", choosing a process guide** |
| /services/blockchain-development-services | H2 "How We Build: Our Blockchain Development Process" (six phases) | **High** on the phrase; the section already links to /process "for more detail" | "blockchain development services", "blockchain development company" |
| / (homepage) Process section | Four steps; "See our full development process" → /process | Medium; four steps there vs six phases on the services page | Brand |
| /howto/how-to-build-web3-app | H1 "How to Build a Web3 App — The Production Development Process" | Medium (Web3 app subset) | "how to build a web3 app" |
| /howto/how-to-build-web3-application | "Web3 Application Development: Idea to Launch" | Medium; **duplicate of the line above** | Same intent as the line above |
| /services/blockchain-development-startups | "How a Startup Goes From Idea to Mainnet, Step by Step"; PROVE Delivery Method | Medium (startup subset) | "blockchain development for startups" |
| /cost/blockchain-development-cost | "Blockchain Development Cost — What US Businesses Actually Pay" | Medium on "cost by phase" | "blockchain development cost" |
| /services/blockchain-consulting | Feasibility, platform and vendor decisions | Low (discovery phase only) | "blockchain consulting" |
| /howto/how-to-write-blockchain-technical-specification | Spec writing | Low (architecture phase input) | "blockchain technical specification" |
| /howto/how-to-write-blockchain-business-case | Business case | Low (discovery input) | "blockchain business case" |
| /howto/how-to-choose-blockchain-development-company | Vendor selection | Low | "choose blockchain development company" |
| /process/smart-contract-audit-process | Audit process | Low; a phase of this hub | "smart contract audit process" |
| /process/blockchain-architecture-design | Architecture design (FRAME method) | Low; a phase of this hub | "blockchain architecture design" |
| /services/blockchain-qa-testing-strategy | Testing (PROVE Testing Method) | Low; a phase of this hub | "blockchain testing services" |

## 2. Ownership decision

- **/process owns the end-to-end process query.** It is the only page whose whole purpose is the lifecycle, and the services page and homepage already send users here.
- **The services page keeps a short phase summary** (it needs one to sell the service) and continues to link here with the anchor "blockchain development process". It should not expand that section further.
- **The hub does not publish its own per-project price table** that could compete with `/cost/blockchain-development-cost`. It gives per-phase durations and the phase fees already published on the architecture and QA pages, then links to the cost guide for build budgets.
- **The hub does not re-explain audits, testing or architecture in depth.** Each phase gets a short summary and a link to its owning page.

## 3. Conflicts found

| Conflict | Pages | Recommendation |
|---|---|---|
| Two different methods both named **PROVE** | /services/blockchain-development-startups ("PROVE Delivery Method": Problem fit, Rules and risks, On-chain MVP, Verify, Expand) and /services/blockchain-qa-testing-strategy ("PROVE Testing Method": Profile, Rank, Operate, Verify, Evidence) | Rename one before either is confirmed. Suggest keeping PROVE for testing and renaming the startup method, or dropping named methods on service pages and pointing to this hub's phase model. The hub introduces no new acronym. |
| Phase count differs | Homepage (4 steps), services page (6 phases), startups (5 stages) | The hub uses the services page's six phases, which the homepage's four steps group cleanly (see 07 §4). Update the homepage copy later to say "six phases" or keep four as a summary. |
| Duplicate how-tos | how-to-build-web3-app / how-to-build-web3-application; how-to-conduct-smart-contract-audit / how-to-conduct-smart-contract-audit-process | Merge each pair and 301 the weaker URL. Not done in this task. |
| Stale card copy | Hub cards for the three rewritten guides show old titles and excerpts | Fixed in this task: the library reads the rewritten guides' current H1 and meta description. |
| Pagination duplicate | /process/page/2 | Fixed: all 12 guides on one page; `/process/page/N` redirects to `/process`. |

## 4. Internal anchor plan (to avoid sending mixed signals)

| Anchor | Destination |
|---|---|
| blockchain development process / lifecycle | /process |
| blockchain development services | /services/blockchain-development-services |
| blockchain development cost | /cost/blockchain-development-cost |
| smart contract audit process | /process/smart-contract-audit-process |
| blockchain architecture design | /process/blockchain-architecture-design |
| blockchain testing services | /services/blockchain-qa-testing-strategy |
