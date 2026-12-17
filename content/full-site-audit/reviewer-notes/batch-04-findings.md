# Batch 04 findings (cost, example-engagements, faqs, glossary, hire) - 41 pages, all audited

Average score 64.7. Range 38 (/glossary/page/2) to 85 (/hire/hire-defi-developer).

## Section observations

**Cost guides (5 pages + /example-engagements).** Most substantive and best-structured pages in the batch (74-80 scoring for NFT, enterprise, web3; 72 smart contract; 67 GameFi). Strengths: audit-inclusive tables, "Reviewed Dec 2026" stamps, honest "What this example does not show" blocks (enterprise, NFT), accurate and current ERC-2981 royalty treatment, current GoQuorum/Tessera note. Pattern problems: (1) every dollar range is unsourced "indicative" pricing; (2) "1,000+ projects delivered since 2022" is reused as if it were domain-specific (GameFi, smart contract, web3); (3) illustrative case studies still print precise results (+34% token price, 12,000 readers, 78% onboarding, "client reported" savings) which undercut the "illustrative" label; (4) boilerplate "Book a free consultation" and an extraction template ("Best value / Most popular / Enterprise" labels on non-comparison blocks, missing headings such as Fabric) add noise. /example-engagements is the model for how to do this honestly ("typical shapes, not quotes").

**FAQs (18 pages incl. hub and page 2).** Weakest section for intent. Nearly every FAQ promises "20 questions" (or 25, 12) but renders 4-10; bodies are 450-750 words; the "Related FAQ hubs" block and CTA are identical across pages (hub 52.7% shared n-grams, others 25-35%). Technical content is mostly correct but has several errors (below). Exceptions that work: /faqs/blockchain-development-consulting-enterprise (honest, labelled fictional example), /faqs/blockchain-api-comparison (criteria-based, reversible-migration advice) apart from stale numbers.

**Glossary (14 pages).** Hub and /glossary/page/2 are near-total duplicates (94-97%). Term pages are accurate at the one-line level but thin; titles promise 30/40/50/100 terms while 55-75% are rendered (the key-definition paragraph lists terms that have no entry). Best: advanced glossary (EIP-7702, transient storage, PBS, Permit2) and Web3 UX (Reown note). Weakest: regulatory/enterprise-regulatory glossaries, which are US-only, stale on 2025-26 posture, and overlap each other (22.5%).

**Hire (6 pages, rebuilt).** Independently re-audited: these are the strongest pages in the batch (77-85). No team-size, client, country, certification, SLA or "24-72h matching / vetted experts" claims found. Corroborated models only, except the /hire hub's "Dedicated blockchain developer" card. Technical content is specific and current (Aave v4 Mar 2026, Uniswap v4, LF Decentralized Trust, MiCA, Travel Rule, Fabric 2.5/3.x). Gaps: none give rate/time-to-hire guidance; exchange developer vs engineering-team pages overlap in audience; /hire is 95.5% duplicate of /hire/page/2.

## Critical and high-impact issues

| URL | Category | Quote | Why it matters | Fix |
|---|---|---|---|---|
| /cost/smart-contract-development-cost | factual error | "the Ronin Network bridge ... was exploited for $625 million ... In each case, the vulnerability was in the smart contract code. In each case, an audit could have identified it." | Ronin was a validator private-key compromise, Beanstalk a governance flash-loan attack; claim that audits would have caught all is overreach on a page selling audits | Reword per incident, cite post-mortems, drop "in each case" |
| /cost/smart-contract-development-cost | unverifiable / trust | "The client reported elimination of 8-12 days of settlement delay ... $1,200-$2,800" in a block labelled "composite scenario" | Invented results presented as reported | Remove outcome block or relabel as assumption |
| /cost/gamefi-development-cost and /faqs/gamefi-development-faq | unsupported company claim + inconsistency | "We have built blockchain game infrastructure since 2022 across 1,000+ projects"; FAQ "Full mobile GameFi: $310,000-$620,000" vs table mobile $190,000-$430,000 | 1,000+ is company-wide, not games; same service priced two ways | Use company-wide wording; reconcile table, FAQ and timelines |
| /faqs/gamefi-development-faq | outdated | "Immutable X for NFT-heavy games (zero gas ...)" | Web search confirms Immutable X went read-only 11 Feb 2026 and assets moved to zkEVM; cost page already says so | Replace with Immutable zkEVM |
| /faqs/blockchain-api-comparison | outdated | "Free tiers: Alchemy 300M CU/month ... Pricing (Growth) $49/month" and "2025 comparison" | Alchemy docs now give 30M CU free tier and pay-as-you-go; Alchemy is a confirmed partner, so stale partner pricing is a trust risk | Refresh or remove numbers; retitle |
| /faqs/defi-development-faq | factual error | "Chainlink TWAP oracle for all collateral prices" and "Element Finance" as live fixed-rate | Chainlink offers price feeds, not TWAPs; Element wound down 2023 | Correct to Chainlink price feeds / DEX TWAP; drop Element |
| /glossary/enterprise-regulatory-glossary | factual error | "FATF Recommendation 16 ... transfers above $3,000" | FATF threshold is USD/EUR 1,000; $3,000 is US rule | Correct and attribute |
| /glossary/regulatory-glossary | outdated | "Tornado Cash was sanctioned by OFAC in August 2022"; "SEC ... Has brought enforcement actions against crypto exchanges" | OFAC delisted Tornado Cash in 2025; SEC posture changed; no MiCA (transition ended 1 Jul 2026) or GENIUS Act | Update, add EU/MiCA, date-stamp |
| /glossary/advanced-blockchain-glossary | factual error | "EntryPoint contract singleton at 0x5FF1...0C7D" | Canonical v0.6 address ends ...2789; versions differ | Give full address per version |
| /faqs/crypto-payment-gateway-faq | factual error / generic | "USDC ... no volatility risk"; "zero chargeback fraud risk" | Depeg risk (Mar 2023) and refund/sanctions risks omitted; promised tax/compliance content absent | Qualify; add tax, FinCEN, GENIUS Act coverage |
| /faqs/* and /glossary/* | thin / intent mismatch | Titles: "20 Questions", "100 Essential Terms", "50 Enterprise ... Terms" | Rendered counts 4-10 questions / ~55 terms; promise not met | Match titles to content or complete the lists |

Other unverifiable statistics: "60-80% drop-off" and "78% vs 30-40% industry" (web3 cost); "$200,000+ for 10,000 addresses" (NFT FAQ); "$5M+ market maker commitments" and "$200,000-$500,000+ legal fees" (exchange FAQ); "ROI payback 6-24 months" (enterprise FAQ); "Ethereum ecosystem has lost over $6 billion" (smart contract cost).

## Cannibalization / merge candidates (all need evidence of traffic before action)
- /glossary and /glossary/page/2: 94.5-97% shared n-grams, identical body, split of 12 cards across two pages. Show all cards on one page.
- /faqs and /faqs/page/2: 82% duplicate, one card on page 2.
- /hire and /hire/page/2: 95.5% duplicate hub body.
- /faqs/blockchain-glossary-defi-protocol-architecture vs /glossary/defi-protocol-terms-glossary (and /news/blockchain-glossary-protocol-level): same audience and term space; a glossary living under /faqs.
- /glossary/regulatory-glossary vs /glossary/enterprise-regulatory-glossary (22.5% content overlap, both US-regulatory terms) plus /templates/blockchain-legal-glossary.
- /glossary/blockchain-glossary-essential vs /templates/blockchain-glossary ("Top 100 Blockchain Glossary Terms").
- /faqs/blockchain-development-consulting-enterprise vs /services/blockchain-consulting (13.7% shared); acceptable as FAQ but monitor.
- /hire/hire-crypto-exchange-developer vs /hire/hire-crypto-exchange-engineering-team: distinct angles (roles vs phases) - keep, cross-link clearly.
- FAQ topic pages (NFT, crypto exchange, asset tokenization, enterprise) partly duplicate cost and how-to pages on the same topics; differentiate by depth rather than merging.

## Improve, do not remove
All 41 pages should be kept and improved. Priority order: (1) fix the factual errors above; (2) complete or retitle FAQ/glossary pages that promise more entries than they show; (3) replace precise "illustrative" results with assumptions; (4) correct the company-wide "1,000+ projects" wording on topic pages; (5) paginated hubs: consolidate; (6) refresh dated content (API comparison, regulatory glossaries, GameFi chain advice). Hire pages need only minor additions (rate/time guidance, removal of the "dedicated developer" card or evidence for it).

Checked via: 2 web searches (Immutable X sunset - corroborated; Alchemy free tier - 30M CU current); everything else reviewer knowledge and the audit brief.
