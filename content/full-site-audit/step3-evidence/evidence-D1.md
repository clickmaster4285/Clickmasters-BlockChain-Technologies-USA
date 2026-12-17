# Evidence log D1: company-fact wording (15 Dec 2026)

Evidence for every row: owner-confirmed company facts in RULES.md (founded 2022; 1,000+ projects company-wide, never niche-tied; US = market focus, not an office). Date checked: 15 Dec 2026. Source type: primary (owner-confirmed internal facts). No web research needed.

Method: grep of data/, components/, app/, content/*-seo/11-page-content.md, data/content-pages/*.json, content/gsc-keywords + data/keyword-supplements.json for "1,000+"/"1000+"/"more than 1,000", "US blockchain development company", "US engineering firm", "in the USA", "US-based", "since launch", "since their launches". Exact-string replacements only (small python helper replacing listed literal strings, plus Edit tool); every content page changed in BOTH md and JSON. All edited JSON re-parsed, JS files re-required, TS/TSX transpiled with no diagnostics.

## 1. "1,000+ projects" tied to blockchain / a niche

| URL(s) | Source file(s) | Old (short) | New (short) | Status |
|---|---|---|---|---|
| 16 industry guides /industries/blockchain-development-{finance,healthcare,insurance,gaming,energy,real-estate,retail,agriculture,education,media,logistics,government,hr,proptech,fintech,legal} + /industries/blockchain-for-small-business | data/industries.js; content/<slug>-seo/11-page-content.md; data/content-pages/<slug>.json | "Clickmasters has built blockchain systems since 2022 (and has delivered / across) 1,000+ projects (across industries / across finance, real estate and enterprise)" | "Clickmasters, founded in 2022, has delivered 1,000+ projects." | fixed |
| /industries/blockchain-development-finance | content md | inline "[CONFIRM: both figures appear on site templates…]" note after the sentence (not rendered) | removed; JSON stray space before "." fixed | fixed |
| 6 blogs: /blogs/what-is-blockchain-development, how-to-choose-the-right-blockchain, how-blockchain-is-transforming-industries, blockchain-development-cost-factors, blockchain-vs-traditional-software-development, how-to-build-a-blockchain-application | content/blog-*-seo md + JSON | "Clickmasters has (been building / built) blockchain systems since 2022(,) across 1,000+ projects" | "Clickmasters, founded in 2022, has delivered 1,000+ projects." | fixed |
| /services/blockchain-advisory-security, blockchain-architecture-design, blockchain-engineering, blockchain-expertise, blockchain-project-planning, blockchain-qa-testing-strategy, clickmasters-difference, why-choose-clickmasters, gamefi-development-company, healthcare-data-exchange-blockchain, blockchain-development-startups, blockchain-development-for-businesses | content md + JSON (body, intro chips, FAQ answers incl. "text" fields) | "We have built blockchain systems since 2022(,) across 1,000+ projects" / "Clickmasters has built … since 2022 and (has) delivered (1,000+ / more than 1,000) projects" | "We were founded in 2022 and have delivered 1,000+ projects." / "Clickmasters, founded in 2022, has delivered (1,000+ / more than 1,000) projects." | fixed |
| /services/healthcare-data-exchange-blockchain | md + JSON | "…1,000+ projects. That experience is in blockchain engineering, governance and security reviews generally;" | "…founded in 2022, has delivered 1,000+ projects. Our blockchain experience is in engineering, governance and security reviews generally;" | fixed |
| /services/blockchain-development-for-businesses | md + JSON | "…delivered more than 1,000 projects for startups, enterprises, financial firms, fintechs, DeFi teams and small businesses." | "Clickmasters, founded in 2022, has delivered more than 1,000 projects." (client-type list dropped: unconfirmed) | fixed |
| /services/why-choose-clickmasters FAQ "How long has ClickMasters been building blockchain systems?" | md + JSON (3 places) | "Since 2022, across 1,000+ projects." | "Since our founding in 2022. Across all our work, we have delivered 1,000+ projects." | fixed |
| /howto/how-to-accept-crypto-payments | data/howtos.js | "ClickMasters has been building blockchain systems since 2022 and has delivered 1,000+ projects." | "ClickMasters, founded in 2022, has delivered 1,000+ projects." | fixed |
| /howto/how-to-choose-blockchain-development-company | data/howtos.js | table row "Production projects: 1,000+ delivered since 2022" (page itself defines the criterion as production mainnet projects) | "1,000+ projects delivered company-wide since 2022 (all project types, not only blockchain)" | fixed |
| /tools/nft-launch-checklist (hero, body) | data/tools.js hero.description | "…every failure mode documented across 1,000+ NFT project post-mortems." | "…covers the failure modes that most often derail an NFT launch, from contract and metadata errors to storage and mint-day problems." | fixed (claim removed, unsupported) |
| /tools/nft-launch-checklist META + related-card text on ~9 other /tools pages | data/tools.js `excerpt` (line ~164) | same "1,000+ NFT project post-mortems" | — | **needs meta change — not done** (excerpt is the page's meta description: no entry in config/description-overrides.ts). It also renders as the card text on the other tool pages, so the 9 tool pages in the audit still show it until the excerpt is changed. |
| /listicles/top-smart-contract-auditors | data/listicles.js | credibility tile "1,000+ audit engagements managed" | removed (unsupported; ClickMasters audit work not confirmed) | fixed |
| /listicles/best-blockchain-use-cases-real-estate | data/listicles.js excerpt + hero (meta comes from description override) | "After 1,000+ projects including real estate tokenization, escrow automation, and title management, here is…" | "Here is…" | fixed |
| /listicles/best-blockchain-for-finance | data/listicles.js excerpt + hero | "After 1,000+ projects including settlement networks, tokenization platforms, and permissioned DeFi, here are…" | "Here are…" | fixed |
| /listicles/best-blockchain-development-companies | data/listicles.js | "Founded in 2022. 1,000+ projects delivered across finance, real estate, and enterprise." | "Founded in 2022. 1,000+ projects delivered." | fixed |
| /comparison/nft-vs-traditional-ownership | data/comparisons.js excerpt + hero (meta from override) + tile | "After delivering NFT infrastructure across 1,000+ projects since 2022, we can tell you precisely what NFTs change…"; tile "1,000+ NFT infrastructure projects" | "Here is precisely what NFTs change…"; tile "1,000+ projects delivered since 2022" | fixed |
| /comparison/custodial-vs-non-custodial-wallet | data/comparisons.js tile | "1,000+ wallet infrastructure projects" | "1,000+ projects delivered since 2022" | fixed |
| /comparison/public-vs-private-blockchain | data/comparisons.js tile | "1,000+ projects analyzed" | "1,000+ projects delivered since 2022" | fixed |
| /cost/crypto-exchange-development-cost, /cost/gamefi-development-cost | data/costs.ts (H2 subheading strings) | "We have built crypto exchange / blockchain game infrastructure since 2022 across 1,000+ projects." | "Founded in 2022, we have delivered 1,000+ projects." | fixed |
| /cost/defi-…, /cost/smart-contract-…, /cost/web3-… | data/costs.ts | "Based on 1,000+ projects delivered since 2022, here is what … costs" (ties pricing data to 1,000+ projects) | "Founded in 2022, we have delivered 1,000+ projects. Here is what … costs" | fixed |
| /cost/blockchain-development-cost | data/costs.ts | "…ranges US businesses actually pay, based on our project delivery experience across 1,000+ projects." | "…based on our project delivery experience." | fixed |
| 6 /cost pages trust lists | data/costs.ts | "✦ 1,000+ projects across finance/real estate/enterprise/gaming/NFT/DeFi…" | "✦ 1,000+ projects delivered company-wide" | fixed |
| 11 chain pages /technologies/* (ethereum, hyperledger, solana, polygon, arbitrum, base, bnb-chain, avalanche, cosmos, immutable-x, what-is-blockchain) | data/technology.js credibility arrays | tile "1,000+ projects" — the template (data/technologies.ts) turns each credibility item into "1,000+ projects implementation" and "<Chain> is evaluated against this requirement…", i.e. reads as 1,000+ projects on that chain | tile removed from all 11 arrays | fixed |
| /technologies/ethereum-, hyperledger-, solana-, polygon-, avalanche- | data/technology.js hero.description (meta comes from description overrides) | "…1,000+ projects since 2022." / "…1,000+ projects." inside chain descriptions | sentence fragment removed | fixed |
| /services/* teaser/legacy entries (crypto-exchange, wallet, web3, asset-tokenization, enterprise, payment-gateway, gamefi) | data/services.ts | "…infrastructure since 2022. 1,000+ projects delivered." / "✦ 1,000+ projects across …" | "…1,000+ projects delivered company-wide." / "✦ 1,000+ projects delivered company-wide" | fixed (these slugs render from content pages; services.ts kept consistent) |
| Kept as accurate company-wide wording | locations.js tiles "1,000+ projects delivered"; content-page chips "Founded in 2022", "1,000+ projects delivered"; city pages "ClickMasters has built software since 2022 and delivered 1,000+ projects"; crypto-exchange-development "1,000+ projects across blockchain and software development"; keyword-supplements/resources-blockchain-insights "has delivered 1,000+ projects since 2022"; "After 1,000+ projects (since 2022), here is…" framings in comparisons/howtos/process/listicles/costs; templates.js excerpt-free body | — | — | unchanged (accurate) |
| /templates/about-clickmasters-blockchain hero | data/templates.js hero.description | "…delivered 1,000+ projects across financial services, real estate, enterprise, and consumer Web3. Here is what that experience looks like…" | "…delivered 1,000+ projects. Here is what our blockchain work looks like in practice." | fixed |
| /templates/about-clickmasters-blockchain META | data/templates.js `excerpt` | "…1,000+ projects across financial services, real estate, enterprise, and consumer Web3." | — | **needs meta change — not done** (excerpt is the meta description; no override) |
| not rendered | data/md-services.js, data/schemas.js (no imports in app/lib/components; md-services only listed in middleware sitemap list) | many niche-tied 1,000+ lines, "Eleven years and 1,000+ projects", "since before the term entered the mainstream" | — | not changed (dead data); owner may want them cleaned or deleted |
| do-not-edit file | data/hire.js:1730 | "Full-stack blockchain development with US regulatory expertise. 1,000+ projects since 2022." | — | not changed (company-wide wording, acceptable); config/* has no hits except config/company.ts guidance |

## 2. "US company" wording

| URL | Source | Old | New | Status |
|---|---|---|---|---|
| 17 city pages /services/blockchain-development-company-{augusta,brownsville,chattanooga,columbia-sc,corpus-christi,fort-collins,fort-lauderdale,greensboro,huntington-beach,huntsville,knoxville,laredo,savannah,shreveport,tallahassee,west-palm-beach,winston-salem} | content/<slug>-seo/11-page-content.md + JSON (hero lead) | "ClickMasters is a US blockchain development company that works (remotely) with …" | "ClickMasters is a blockchain development company focused on the US market. We work (remotely) with …" | fixed |
| same 17 pages, hero image alt | content/<slug>-seo/10-images.md + JSON | "…delivered remotely by a US engineering firm with no local office…" | "…delivered remotely by an engineering firm with no local office…" | fixed |
| same 17 pages meta/title/H1 | JSON meta | checked: no "US company" wording | — | already correct |
| / (home) | components/landing/ProductionIntro.tsx (H2) | "A Blockchain Development Company in the USA, Built for Production" | "A Blockchain Development Company Serving the USA, Built for Production" (keeps the keyword terms) | fixed |
| / (home) | components/landing/ProductionIntro.tsx (body) | "As a full-service blockchain solutions company in the USA, we…" | "As a full-service blockchain solutions company serving US organizations, we…" | fixed |
| / (home) | components/landing/WhyChooseAgency.tsx | "As a blockchain development company in the USA, we're familiar…" | "As a blockchain development company focused on the US market, we're familiar…" | fixed |
| / meta | app/page.tsx | no US wording | — | already correct |
| /templates/about-clickmasters-blockchain | data/templates.js credibility | "US-based and regulated" | "US market focus" ("regulated" also unsupported) | fixed |
| /services/blockchain-development-services (legacy entry; page renders from content page) | data/services.ts credibility | "US-based development" | "US market focus" | fixed |
| /listicles/best-blockchain-development-companies | data/listicles.js | red-flag items "Offshore team with no US-based senior architect involvement", "no US-based oversight" | — | not changed: generic vendor criteria, not a claim about ClickMasters. OWNER DECISION: "Do you want these criteria kept, given ClickMasters has no US office? A reader may infer ClickMasters has US-based architects." |
| other "US company"/"US-based" hits | comparisons (AlphaPoint, Circle/USDC), news, costs ("US-based blockchain development teams charge…", illustrative "US-based fintech" case), KYC page, MiCA FAQ | describe third parties/clients | — | unchanged (fine) |

## 3. Tool-page badges

| URL | Source | Old | New | Status |
|---|---|---|---|---|
| all legacy /tools/* pages (template) | components/tools/ToolHero.tsx | side card "Interactive planning, estimation, calculations and enterprise-grade blockchain utilities." + stat tiles "AI / Assisted", "24/7 / Available" | tiles removed; text "Planning guides and checklists for blockchain projects." | fixed |
| same | ToolHero.tsx | "Enterprise Ready / Fast Results / Professional" feature cards, "Launch Tool" button; ToolCTA "Tool Assistance" label | — | not changed (outside brief; reviewer batch-19 also called "Launch Tool" boilerplate) |

## 4. "Since their launches"

| URL | Source | Old | New | Status |
|---|---|---|---|---|
| /comparison/ethereum-vs-solana-dapp | data/comparisons.js excerpt + hero (meta from override) + tile | "After building on both since their respective launches, here is the honest comparison."; tile "Built on both since launch" | "Here is the honest comparison."; tile "Built on both platforms" | fixed |
| /comparison/hyperledger-vs-corda | data/comparisons.js hero + tile | "After building on both since their launches, here is…"; tile "Built on both since launch" | "Here is the honest comparison."; "Built on both platforms" | fixed |
| /comparison/ethereum-vs-solana | data/comparisons.js excerpt + tile | "We have built production applications on both Ethereum and Solana since their respective launches." ; "Built on both since launch" | "We build production applications on both Ethereum and Solana."; "Built on both platforms" | fixed (same issue) |
| /technologies/{solana,polygon,arbitrum,base,bnb-chain,avalanche,cosmos,polkadot} | data/technology.js credibility[0] (rendered as an H2, "Focus" value and "<x> implementation") | "Solana since launch" etc. (Solana 2020, Polygon 2019/20, etc. predate 2022) | "<Chain> mainnet" (Cosmos: "Cosmos SDK chains") | fixed (same contradiction; Base launched 2023 but changed for consistency) |

## 5. /listicles/best-blockchain-development-companies

| Source | Old | New | Status |
|---|---|---|---|
| data/listicles.js | "Tier 1 — Specialized blockchain-native firms (founded in 2022–2018):" | "Tier 1 — Specialized blockchain-native firms:" | fixed |
| data/listicles.js | "Firms that have been building blockchain systems since before the 2017 ICO boom." | "Firms built around blockchain from the start." | fixed |
| data/listicles.js | ClickMasters position "1,000+ projects delivered across finance, real estate, and enterprise" | "1,000+ projects delivered" | fixed (see §1) |
