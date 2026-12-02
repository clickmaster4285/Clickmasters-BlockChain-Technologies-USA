# 02 — Competitor Research

**Research date:** 1 December 2026
**Scope:** 9 software development agencies, 13 named infrastructure providers, platforms and regulated firms, and 6 further industry players. That is 28 providers in total.

## Method and limitations (read first)

- **Competitor pages could not be fetched directly.** From the research environment, WebFetch and curl to competitor domains failed. Causes were DNS errors (antier.com, solulab.com, leewayhertz.com, securitize.io, tokeny.com and others), "unable to verify domain" blocks (suffescom.com, ideausher.com, pixelplex.io, innowise.com) and an HTTP 403 (debutinfotech.com). Only ClickMasters' own domain was reachable.
- **Every competitor finding comes from search-engine results that quote indexed page text**, mostly from domain-restricted searches of each provider's own site. Quotes are as the index reported them.
  - **H1/H2 outlines and word counts of competitor pages could not be verified** and are not reported.
  - Re-check any quote on the live page before reusing it anywhere.
- **SERP lists come from the WebSearch tool's index, not a live Google results page.** No People Also Ask, ads or AI Overview data was visible. No traffic, ranking or volume figures are given anywhere in this file.
- Provider figures (AUM, assets tokenized, project counts) are recorded only as **provider claims**, with dates. They are never presented as fact or reused on the ClickMasters page.

Full working notes with every source URL are summarised here. The key sources are listed per provider.

---

## 1. Provider categories (the distinction that matters)

| Category | Providers | What they sell | Relevance to ClickMasters |
|---|---|---|---|
| **A. Software development agencies** (direct competitors) | Antier, SoluLab, Debut Infotech, Suffescom, Idea Usher, PixelPlex, Innowise, Blockchain App Factory, LeewayHertz | Custom or white-label platform builds, delivered as a project | Compete for the same keyword and the same buyer |
| **B. Tokenization SaaS / white-label vendors** | Tokeny (Apex Group), Brickken, DigiShares, Zoniqx, Blocksquare | Licensed platform software, APIs and standard contracts, usually by subscription | The "buy" option in a buyer's build-vs-buy decision. Also potential integration targets |
| **C. Protocols / chains built for securities** | Polymesh (Polymath), Centrifuge, Canton (Digital Asset), Provenance (Figure) | A chain or protocol with native compliance or asset features | Technology choices a custom build may target |
| **D. Regulated, vertically integrated firms** | Securitize, tZERO, Taurus, Ondo/Oasis Pro, Superstate | Licensed transfer agent, broker-dealer, ATS, custody or fund-admin services, plus technology | Partners a client's platform must connect to. **No software build replaces their licences** |
| **E. Regulated venues / marketplaces** | ADDX (MAS), Archax (FCA), tZERO ATS, Securitize Markets ATS, EU DLT Pilot operators | Primary and secondary markets for digital securities | Secondary-market integration targets |
| **F. Real-estate investment platforms / transaction tools** | RealT, RedSwan, Propy | Investment offerings or property transaction tooling | Compete for real-estate keywords, not for platform-build buyers |

**Rule applied throughout:** none of the capabilities in categories B–F are presented as ClickMasters capabilities. The new page explains how a custom platform *integrates with* these kinds of services.

---

## 2. Software development agencies (direct competitors)

| Agency | Main tokenization URL (from index) | Asset classes | Standards named | Compliance phrasing | Conversion / proof | Notable gaps |
|---|---|---|---|---|---|---|
| **Antier** | antier.com/asset-tokenization/ (title "Asset & RWA Tokenization Development Company") | Property, funds, bonds, gold, treasuries | ERC-20, 1400, 1404, 3643, 4626, 7518, 7943, each mapped to a use. **Broadest standards coverage** | Careful: ERC-3643 "isn't mandated by any specific regulation" but fits MiCA and Reg D/S; in-house General Counsel plus partner law firms | Named case studies (Invuture: Sumsub KYC, ERC-3643, Polygon; Triskel; Libertum); "Tokel" white-label packages (4–6 and 7–8 weeks) | No custody or API detail visible. A blog claims a "7 days" deployment, which conflicts with its packages |
| **SoluLab** | solulab.com/asset-tokenization-development-company/ | Real estate, metals, private credit, commodities, PE, funds | **None visible** | **Risky:** "100% Compliance Alignment"; "Live in 14 days — guaranteed" | "Talk to an Expert"; prices $10k–$250k+ that conflict across pages | No standards; heavy AI buzzwords; large blog cluster likely cannibalizing |
| **Debut Infotech** | debutinfotech.com/real-world-asset-tokenization | Real estate, infrastructure, equity, bonds, commodities | ERC-20, 721, 3643 (1400 in blog) | **Risky:** "adheres to SEC, FINMA, ESMA, and other global financial regulations" (STO page). Contradiction: a blog says it doesn't provide legal services, but a legal-consulting page exists | AlFahim case (7,000+ units, provider claim); FAQ prices: white-label $30k–$120k, audits $5k–$30k, legal $25k–$150k | Page appears stale (index age about 2 years); generic six-step process |
| **Suffescom** | suffescom.com/asset-tokenization-development-company | **Broadest list:** art, PE/VC, commodities, luxury, IP, bonds, infrastructure, metals | ERC-1400, 3643, 20, 721, BEP-20 | Moderate ("jurisdiction-specific regulatory mapping") | "150+ properties tokenized", "13+ years" (claims); prices $15k–$60k+ inconsistent | Mixes NFT/gaming into RWA; short FAQs |
| **Idea Usher** | ideausher.com/asset-tokenization-platform-development/ | Multi-asset RWA, real estate | **Clearest decision guidance:** 3643 for regulated securities, 1400 for tranches, plain ERC-20 only for settlement or non-securities | **Best disclaimer seen:** "a software development partner, not a law firm or broker-dealer, and nothing here is legal advice" | Timeline split (contracts 4–6 weeks; portals 6–8 weeks in parallel); custody named (Fireblocks, BitGo, MPC) | A PPC landing page shows up organically (duplication); little visible proof |
| **PixelPlex** | pixelplex.io/services/tokenization-platform-development/ | Real estate, carbon credits, RWA | None on the main page (the STO page compares 1400 and 3643) | Moderate | **Transparent "from $50,000+" price**; FAQ $25k–$150k+ | Four or more near-duplicate tokenization URLs. **Only agency that sells the integration layer** (core banking, CRM, verification, compliance software) |
| **Innowise** | innowise.com/services/blockchain/asset-tokenization-platform-development/ | Real estate, securities | ERC-1400, 20, 3643, 721 | Moderate | "30+ tokenization platforms delivered" (claim); case study; the page looks recently refreshed | No pricing on the page. Its build-vs-buy line, "from-scratch builds make sense when an existing standard can't capture the asset's structure", is a good angle |
| **Blockchain App Factory** | blockchainappfactory.com/real-world-asset-tokenization | Real estate, art, RWA | ERC-3643, 1400 | FAQ: legal counsel handles the offering structure | "From $25K"; real estate white-label "from $7,500… live in about 10 business days" | Homepage calls it a "Web3 marketing agency". **Only agency that commits to handing over contract ownership and admin roles** |
| **LeewayHertz** | No dedicated RWA page found | Stellar asset-backed tokens (old page) | None | None | Email CTA | Effectively absent for this keyword; repositioned toward AI |

**Agencies seen in the SERPs but not profiled:** ScienceSoft, Hyscaler, Cubix, Aetsoft, Dotsquares, Merehead, Nadcab, Octal, Dev Technosys, 10Clouds, Maticz, Rock'n'Block.

**Not seen in the tool's results for the target queries:** Appinventiv, Hashcash, Technoloader, Rapid Innovation, Inoru. Antier, LeewayHertz and Debut Infotech were found only through domain-restricted searches.

### 2.1 Agency patterns

1. **Standards are the main expertise signal.** The stronger pages map ERC-3643 / ERC-1400 / ERC-20 to use cases. ERC-3643 is the default recommendation for regulated securities.
2. **Every agency sells "white-label vs custom"**, usually with 4–8 weeks for white-label and 12–24 weeks for custom. Prices are published by several, but **figures conflict within the same vendor's pages**.
3. **Compliance language splits into careful and reckless camps.** Reckless claims ("SEC, FINMA, ESMA adherence", "100% compliance", "guaranteed launch") are common. ClickMasters' current "SEC-compliant" falls into the reckless camp.
4. **Proof is mostly self-reported counts** plus one or two named case studies.
5. **Lifecycle coverage is thin after issuance.** Redemption, maturity, corporate actions, cap-table reconciliation and off-chain register sync are rarely explained.
6. **Integrations** (transfer agents, custodians, fund admin, core banking) are explicit only at PixelPlex. Custody vendors are named only at Idea Usher. Handover of admin keys is covered only at Blockchain App Factory.

---

## 3. Infrastructure providers, platforms and regulated firms

Each entry gives the category, the stated regulated entities (quoted as the provider states them) and the points relevant to the ClickMasters page.

### Securitize — Category D
- **Regulated entities (stated in SEC filings and on its site):** "Securitize Markets, LLC, an SEC-registered broker-dealer that operates an SEC-regulated Alternative Trading System"; "Securitize Transfer Agent, LLC, an SEC-registered transfer agent"; Securitize Fund Services (fund administration); an EU investment firm operating a **DLT Pilot Regime Trading & Settlement System**.
- **Corporate:** merged with Cantor Equity Partners II. Its release says NYSE trading as "SECZ" from 2 July 2026. Sources: https://www.theblock.co/news/deals/2026-06-05-securitize-clears-sec-registration-statement-hurdle-sets-path-to-nyse-listing-as-secz-403842 ; https://securitize.io/institutional-tokenization
- **Tech:** DS Protocol "DS Tokens", with eligibility and country checks before transfer (third-party descriptions; no primary architecture doc found). Securitize iD for KYC, with partner APIs (https://sec-connect-api-docs.securitize.io/).
- **Products and partnerships:** BlackRock BUIDL (Ethereum from March 2024, later multi-chain). 2026 partnerships with Continental Stock Transfer and Computershare for issuer-sponsored tokenized shares.
- **Lesson for the page:** a vertically integrated provider owns the transfer-agent record. A custom platform integrates with such a record-keeper; it does not replace it.

### Tokeny (Apex Group) — Category B
- Creator of T-REX / **ERC-3643**. Apex Group took a majority stake in May 2025, moving to 100% over three years (https://www.apexgroup.com/insights/apex-group-acquires-majority-stake-in-tokeny-to-catalyse-widespread-industry-tokenisation-adoption/).
- **Products:** T-REX Platform (no-code white-label), T-REX Engine and Assets API (https://docs.tokeny.com/docs/assets-apis-copy). ONCHAINID-based transfer whitelisting.
- **Chains:** docs list Ethereum, Polygon, Avalanche and Telos.
- **Custody:** Fireblocks integration (2022).
- **Regulatory registrations:** none stated in the results. **CTA:** "Book a demo". No public pricing.

### Brickken — Category B
- Issuer Studio SaaS, white-label and REST API. **ERC-7943 (uRWA)**: its CEO co-authored the standard, which reached Final in May 2026.
- **Public pricing:** €6k / €12k / €30k per year (an older page shows €3k–€22k, which conflicts).
- Claims "ISO 27001 certified" and "aligned with MiCA and DORA". These are alignment claims, not licences. A Q2 2026 post describes plans to become a regulated broker and MiCA custodian.
- Source: https://www.brickken.com/plans

### DigiShares — Category B
- White-label platform focused on real estate. Features: KYC (Sumsub), accreditation (VerifyInvestor), e-signing, cap table, distributions, corporate actions, bulletin-board trading. Uses **ERC-1404**.
- **Explicitly states it does not organise trading of financial instruments.** US secondary trading via RealEstate.Exchange, "powered by Texture Capital's SEC-registered ATS".
- **Pricing:** from €5k setup + €300/month. API access only in the Advanced tier.
- Source: https://digishares.io/pricing

### Polymath / Polymesh — Category C
- **Polymesh:** a purpose-built L1 with native identity (DIDs), a Compliance Manager, an atomic settlement engine, and **native corporate actions** (checkpoints, dividends, withholding tax, ballots).
- **Corporate:** Polymath reacquired the Polymesh Association in May 2025; it became Polymesh Labs.
- Polymath originated the ERC-1400 proposal (2018).
- Sources: https://developers.polymesh.network/ ; https://polymesh.network/blog/polymesh-association-transitions-to-polymesh-labs-following-successful-acquisition-by-polymath

### Taurus — Category D (regulated firm plus enterprise software)
- "Taurus S.A. is authorised by FINMA". Also holds a CySEC MiFID licence; a MiCA licence is pending (provider statements: https://www.taurushq.com/company.html).
- **Products:** Taurus-PROTECT (HSM/MPC custody); Taurus-CAPITAL (tokenization, supporting **CMTAT, ERC-3643 and ERC-1400**, plus chain-native standards); TDX marketplace.
- Docs: https://docs.taurushq.com/protect-capital/

### Zoniqx — Category B
- Formerly Tassets. Sells "Tokenization Platform as a Service".
- **Standard:** **ERC-7518 (DyCIST)**, built on ERC-1155 and still in **Review**, not Final.
- States: "not a registered broker-dealer, investment adviser, or transfer agent… distribution conducted through appropriately licensed intermediaries" (https://www.zoniqx.com/solutions).
- Wallet infrastructure through Dfns.

### ADDX — Category E
- Operator ICHX Tech is a MAS **Recognised Market Operator and Capital Markets Services licensee**. Started in MAS's sandbox as iSTOX.
- Offers tokenized private funds, commercial paper and notes. Launched a white-label platform in Dec 2025.
- Source: https://addx.co/en/how-addx-works/

### RealT — Category F (cautionary example)
- One LLC per property; ERC-20 "RealTokens", mainly on Gnosis Chain; rent paid in stablecoins.
- **2025–2026:**
  - The City of Detroit sued it (July 2025), and a court barred rent collection.
  - By March 2026 investor payouts had almost stopped.
  - In May 2026 an outside fiduciary was agreed to take control of about 700 properties.
- Sources: https://www.michiganpublic.org/economy/2026-05-02/crypto-real-estate-company-cedes-control-of-portfolio-to-third-party ; https://detroitmi.gov/node/96146
- **Lesson:** tokenization does not fix off-chain asset operations, title or property management. The new page makes that point without naming RealT.

### Blocksquare — Category B/C
- Real-estate tokenization protocol on Ethereum (up to 100,000 tokens per property) with a white-label marketplace.
- KYC is performed by each marketplace operator.
- Provider claim (June 2024): $100M tokenized across 118 properties.

### RedSwan — Category F
- Commercial real-estate marketplace. Its affiliate RedSwan Markets LLC is a FINRA-member broker-dealer (CRD 322259). **No ATS found.**
- Offers Reg D and Reg S.
- Tech partners: Zoniqx, Hedera, Stellar.
- Published figures conflict widely; none are cited.

### Propy — Category F
- Real-estate transaction, title and escrow platform. PropyKeys (2024, Base) are NFTs anchoring deeds and addresses. These are **record anchoring, not fractional securities**.
- Competes for "real estate blockchain" terms, not platform builds.

### tZERO — Category D/E
- "tZERO ATS… a broker-dealer registered with the SEC and a member of FINRA and SIPC". Also runs a special-purpose broker-dealer for custody of digital asset securities.
- **Products:** tZERO Connect (Oct 2025); a white-label infrastructure offering (Aug 2026).
- **Corporate:** SPAC process with FG Imperii; completion not verified.
- Source: https://www.nasdaq.com/press-release/tzero-launches-tzero-connect-power-institutional-access-tokenized-markets-2025-10-30

### Other relevant players
- **Ondo / Oasis Pro (D):** Ondo acquired Oasis Pro, which runs an SEC-registered broker-dealer, ATS and transfer agent (completed Oct 2025).
- **Centrifuge (C):** V3 is multichain, uses async vaults (ERC-7540), and runs the Janus Henderson Anemoy fund.
- **Superstate (D):** became an SEC-registered transfer agent in March 2025.
- **Broadridge DLR:** permissioned DLT for intraday repo.
- **Archax (E):** an FCA-regulated digital securities exchange, broker and custodian (provider claim).
- **Figure / Provenance:** uses a blockchain as the loan system of record.

### 3.1 Table-stakes features across serious platforms

1. A permissioned token standard: ERC-3643, DS Protocol, ERC-1404, CMTAT, ERC-7943 or ERC-7518, or native compliance on chains such as Polymesh.
2. Identity-linked eligibility: KYC/AML, accreditation, jurisdiction and lock-ups, through on-chain claims or allow-lists.
3. Issuer and agent controls: mint, burn, freeze, forced transfer, recovery and pause.
4. Register and cap table reconciled with a transfer agent where one is required.
5. Lifecycle servicing: distributions, corporate actions, subscriptions and redemptions.
6. Investor portal: onboarding, e-signature, documents and holdings.
7. Custody integration: Fireblocks, Taurus-PROTECT, Dfns or qualified custodians, built on MPC or HSM.
8. EVM multichain deployment, plus Stellar, Solana, Hedera or Canton for some issuers.
9. Secondary trading **only through licensed venues**.
10. APIs, webhooks, audited contracts.

---

## 4. Content positioning and conversion strategies observed

| Tactic | Who | Takeaway for ClickMasters |
|---|---|---|
| Published "from" prices | PixelPlex, Brickken, DigiShares, Blockchain App Factory | Buyers want cost orientation. ClickMasters already has /cost/asset-tokenization-cost, so link to it prominently and don't publish conflicting numbers |
| Tiered white-label packages | Antier, Suffescom, SoluLab | ClickMasters has no verified white-label product. Present **build vs buy vs hybrid** honestly instead |
| "Book a demo" | Tokeny, SaaS vendors | Product companies only. Agencies use "Talk to an expert" or "Get a quote" |
| Guarantees ("14 days", "100% compliance") | SoluLab, Debut | Avoid. A risk-aware buyer reads them as a red flag |
| Software-vendor disclaimer | Idea Usher, Zoniqx, DigiShares | Builds credibility with legal and compliance reviewers. Adopt it |
| Decision tables for standards | Idea Usher, Antier, Suffescom | Do it better: compare five standards and include chain-native options |
| Named custody and KYC vendors | Idea Usher, Antier (Sumsub) | Name provider *types* and examples as integration options, never as partnerships |
| Handover of contract ownership | Blockchain App Factory | Make admin-key and ownership handover an explicit deliverable |

---

## 5. Gaps the new ClickMasters page will fill

1. **An on-chain vs off-chain responsibility map.** What the token legally represents (SPV shares, fund units, notes), where PII lives, and which system holds the official record. No agency page seen explains this.
2. **The full lifecycle**, from asset onboarding to redemption and wind-down, showing which system and which party owns each step.
3. **A standards decision table with reasoning**, including the facts competitors get wrong: ERC-1400 was never finalized; ERC-3643, ERC-7540 and ERC-7943 are Final; ERC-7518 is in Review.
4. **Asset-class mechanics** (capital calls, coupon schedules, proof of reserve, NAV dealing cycles) instead of a list of asset names.
5. **A responsibility matrix covering software, legal and licensed roles**, plus neutral US/EU/UK/SG/CH notes with no guarantees.
6. **The integration layer:** transfer agents, fund administrators, custodians, KYC, payment rails, venues, ERP/CRM.
7. **Security specific to permissioned tokens:** agent-key compromise, compliance-bypass paths, bridging risk, timelocked administration.
8. **Ownership and handover:** source code, deployment keys, admin roles and runbooks.
9. **Consistent, honest commercial framing.** Cost drivers link to the cost guide, and no guaranteed timelines are given.
