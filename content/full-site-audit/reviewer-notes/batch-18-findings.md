# Batch 18 findings

Scope: 43 pages (2 service, 1 solution hub, 1 technologies hub, 14 technology guides, 25 templates pages). All read in full. Average score 51.1. Web searches used: 2 (Solana Alpenglow activation; Base leaving OP Stack). Both confirmed claims made on /technologies.

## Section-level observations

### Service (2 pages)
- /services/web3-mobile-app-development (83) is the strongest page in the batch. It is specific and current (Reown AppKit, EIP-7702, Fusaka P-256, Apple organisation-account rule, Secure Enclave P-256 limits). Weak points: unsourced price table, "free" calls, web3.js still in the stack, empty "``" artefacts.
- /services/why-choose-clickmasters (65) is honest in tone (includes "when we are not the right fit") but every "check" points back to ClickMasters-owned material. 28% 5-gram overlap with /about.

### Solution and technologies hubs
- /solution (81) and /technologies (83) are good hubs. /technologies is far more current than the guides it links to (Avalanche L1s, Polygon zkEVM shutdown, Immutable X retirement, Base leaving OP Stack, Alpenglow, Fabric 3 SmartBFT). Its 2026 claims carry no inline citations, though two (Alpenglow on mainnet 21 Oct 2026; Base off OP Stack, announced 18 Feb 2026) checked out by search.

### Technology guides (14 pages, scores 29-68)
Two tiers.
1. Template tier (Arbitrum, Avalanche, Base, BNB Chain, Cosmos, Ethereum, Hyperledger, Polkadot, Polygon, what-is-blockchain): about 300-500 unique words, 28-46% shared 5-grams. Every page repeats the same blocks ("How we implement", "Security at every implementation layer", "X is evaluated against this requirement before architecture, implementation, security testing, and production deployment" x4, "A practical X implementation area for secure, scalable blockchain products" per heading). "Key Strengths" tiles say "1,000+ projects" on every chain page, which reads as 1,000+ projects on that specific chain.
2. Substantive tier (Solana 67, Immutable 68): real technical content under the same boilerplate shell.
- The guides contradict the hub. Arbitrum: "7-day challenge period" vs hub "about 6.4 days". Avalanche: "subnets" vs hub "Avalanche L1s", plus "with Avalanche security" vs hub "does not inherit the main network's security". Polygon: recommends Polygon zkEVM (shut down 2026). Base: no mention of the OP Stack exit.
- /technologies/what-is-blockchain: the "Four Mechanics" and "Public, Private, Consortium" sections are headings with boilerplate only.

### Templates (25 pages, scores 32-65)
- The 5 listing pages (/templates, /templates/page/2, three /templates/category/*) share a copied ~900-word RFP/email block: 94-97% shared 5-grams, 39-77 unique words each. Category pages have no tokenomics/development guidance of their own.
- Most template pages show the body twice (scrape or markup duplication), with stray "Section 2", "Section 5", "Field 1-4" scaffolding, and "Download the X Template" CTAs that link to /templates (no file exists anywhere).
- Many templates are partial: SOW shows 3 of 7 promised sections; contract template shows Articles 1-3; whitepaper template shows 3 sections; RFP response shows 2; "Top 100 Glossary" shows 5 terms; legal glossary 9 terms.
- Strong ones: project launch checklist, project brief, scope document, engagement-letter provisions, FAQ for executives (apart from unsourced prices).
- Company-claim problems cluster in /templates/about-clickmasters-blockchain and /templates/blockchain-technology-partner-program.

## Critical and high-impact issues

| URL | Category | Quote | Why it matters | Suggested fix |
|---|---|---|---|---|
| /templates/about-clickmasters-blockchain | unsupported company claim | "US-based and regulated"; "US regulatory fluency. FinCEN, SEC, CFTC, OCC, state MTL - we understand..." | "US-based" is UNSUPPORTED (US is a market focus); regulatory competence is an unevidenced credential | Remove tags; reword to "serving US clients"; drop "regulated" |
| /templates/about-clickmasters-blockchain | unsupported claim / weak trust | "Fractional ownership tokenization platforms under SEC Regulation D ... institutional crypto custody infrastructure ... Hyperledger Fabric supply chain networks (pharma, food, luxury goods, automotive)" | Reads as real client work; case studies are illustrative only | Label as illustrative capabilities or remove; point to /about |
| /templates/blockchain-technology-partner-program | unsupported company claim | "Referral fee or revenue share ... priority scheduling (partner projects prioritized over direct inbound) ... Quarterly technical briefings ... preferred pricing"; "(Accenture, Deloitte, KPMG level and boutique firms)" | Programme benefits and peer positioning are not owner-confirmed | Confirm with owner that a programme exists; remove big-four references; move out of /templates |
| /templates/blockchain-audit-partners | outdated + unconfirmed partners | "Code4rena - ... We recommend Code4rena for post-structured-audit additional coverage" | Code4rena announced shutdown May 2026; CertiK/Halborn/Immunefi presented as recommended partners though only Trail of Bits, Certora, OpenZeppelin are confirmed | Replace Code4rena (Sherlock, Cantina, Spearbit alternatives to verify); add Certora; disclose commercial relationships |
| /technologies/polygon-blockchain-development | factual error / outdated | "Polygon processes 65,000 TPS at $0.001-$0.10 per transaction"; "consider ... Polygon zkEVM" | 65,000 TPS is a theoretical figure; Polygon zkEVM sunset in 2026 (the hub says so) | Remove TPS claim; delete zkEVM recommendation; date fee figures |
| /technologies/avalanche-blockchain-development | outdated | "Custom subnet design, deployment..."; "Avalanche Architecture: Three Chains" (no text) | "Subnets" now "Avalanche L1s"; contradicts hub; empty section | Rewrite on L1s/ICM/validator manager |
| /technologies/polkadot-development | outdated | "Polkadot's parachain auction model ... XCM v3" | Slot auctions ended (Agile Coretime); Polkadot Hub not mentioned | Rewrite on coretime, Polkadot Hub, PolkaVM |
| /technologies/arbitrum-development | unverifiable statistic + outdated | "largest Ethereum L2 by TVL ($20B+)"; "gas costs by 90-99%"; "Radiant Capital"; "7-day challenge period" | Undated snapshots; Radiant hacked in 2024; inconsistent with hub (6.4 days) | Source and date or remove; align with hub |
| /technologies/* (Arbitrum, Avalanche, Base, BNB, Cosmos, Ethereum, Hyperledger, Immutable, Polygon, Solana, Polkadot) | weak trust / generic filler | "Arbitrum since launch" and "1,000+ projects" as chain-specific strengths; "X is evaluated against this requirement before architecture, implementation, security testing, and production deployment." | Implies 1,000+ projects per chain; boilerplate repeated 4x per page | Delete boilerplate tiles; state only evidenced chain-specific work |
| /technologies/hyperledger-development | unsupported claim | "We have been delivering Hyperledger Fabric implementations since 2022. 1,000+ projects."; "the enterprise blockchain standard" | Conflates company total with Fabric work; overclaim | Reword to company facts; remove "standard" |
| /technologies/what-is-blockchain | thin / intent mismatch | "How Does Blockchain Work? The Four Mechanics..." followed only by "A practical Blockchain implementation area for secure, scalable blockchain products." | Core explainer content missing for a "Complete Guide" | Write the four mechanics and network-type sections |
| /templates/blockchain-glossary | intent mismatch / thin | H1 "Top 100 Blockchain Glossary Terms", only 5 terms | Page fails its promise; "20 min read" false | Complete or retitle; consolidate with /glossary pages |
| /templates/erc20-token-template | factual / code quality | "using OpenZeppelin 0.8.24"; raw token.transferFrom/transfer in VestingVault; keccak(beneficiary, block.timestamp, amount) id | Version mislabel; unsafe patterns on a "Production-Ready" template; contradicts library page "not copy-paste ready" | Use SafeERC20, counter-based ids, add revoke, drop "production-ready" |
| /templates/blockchain-analytics-templates | factual error | `COUNT(DISTINCT "from") OVER (...)`; `CAST(data AS DOUBLE)`; USDC price aliased as eth_price | Queries will not run or give wrong numbers | Test on Dune and fix |
| /templates (+ page/2 + 3 category pages) | duplicate | "Which template to use at each stage of a vendor selection ... blockchain email template" (same ~900 words) | 94-97% shared 5-grams; tokenomics/development categories show vendor-RFP text | Keep the RFP guide on one URL; give each category its own intro |
| /templates/blockchain-faq-executives, /technologies/cosmos..., /services/web3-mobile-app-development, /templates/blockchain-scope... | unverifiable statistic / process claims | "$80,000-$150,000 ... $300,000-$700,000"; "$200,000-$500,000+"; "$17,000-$40,000"; "used in every Clickmasters engagement"; "free strategy call" | Unsourced prices; free consultation and universal-process claims uncorroborated | Source from /cost pages consistently; drop "free" |
| /services/why-choose-clickmasters | unsupported claim | "You own the repositories, deployer wallets and multisig from day one"; "One project lead..."; "an independent firm audits it" | Contract/process promises, no evidence | Reword as typical practice, link to sample terms |

## Cannibalization and merge candidates (all "needs evidence", check query data first)
1. /templates vs /templates/smart-contract-rfp-template vs /templates/blockchain-rfp-response-template: same "blockchain RFP template" intent; /templates (and four more listing pages) carry the RFP guidance, while the actual template page is thin and cross-overlaps 26-32%.
2. /templates/blockchain-sow-template vs /templates/blockchain-development-contract-template vs /templates/blockchain-consulting-engagement-template: H1s nearly identical ("Blockchain Development Contract Template" vs "... - Statement of Work"); contract overlap 36%, engagement letter and SOW share meta text ("protects both parties and prevents the disputes that consume post-project energy"). Candidate: one "blockchain development agreement" page with SOW and letter as sections.
3. /templates/blockchain-scope-document-template vs /templates/technical-scope-document-template (listed on page/2 as #23 and #24): same title and purpose.
4. /templates/blockchain-glossary and /templates/blockchain-legal-glossary vs /glossary/* and /faqs/blockchain-glossary-defi-protocol-architecture, /news/blockchain-glossary-protocol-level.
5. /templates/about-clickmasters-blockchain vs /about; /services/why-choose-clickmasters vs /about, /services/clickmasters-difference, /howto|/resources/how-to-choose-blockchain-development-company.
6. /technologies/cosmos-blockchain-development vs /services/cosmos-sdk-appchain-development; /technologies/hyperledger-development vs /services/hyperledger-fabric-network-setup and /hire/hire-hyperledger-*; /technologies/polkadot-development vs /news/polkadot-ecosystem-2025 (7.6% overlap).
7. /templates/blockchain-audit-partners vs /listicles/top-smart-contract-auditors and /howto/how-to-conduct-smart-contract-audit.
8. Category pages /templates/category/development and /tokenomics (89% identical).

## Improve, do not remove
- Rewrite on shared template: Arbitrum, Avalanche, Base, BNB, Ethereum, Polkadot, Polygon, what-is-blockchain (all hold valid search intent; fix facts and add chain-specific depth).
- Improve: Cosmos, Hyperledger, Solana (add Anchor 1.0, Alpenglow), Immutable (remove boilerplate; it is the best-sourced technology page).
- Keep with edits: web3-mobile-app-development, /solution, /technologies, project checklist, project brief, scope template, launch announcement.
- Templates needing completion rather than removal: SOW, contract, whitepaper, RFP response, case study, tokenomics model (actual downloadable files or complete text; remove dead "Download" CTAs).
- Pages with unconfirmed claims to fix before anything else: about-clickmasters-blockchain, blockchain-technology-partner-program, blockchain-audit-partners.
