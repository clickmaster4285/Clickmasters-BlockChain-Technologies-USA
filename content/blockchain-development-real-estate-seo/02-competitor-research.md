# 02 — Competitor Research

**Date:** 3 December 2026. **Method:** US-only queries in a web search tool, then each page fetched (WebFetch; curl where blocked). SERP orders below are **what the search tool returned, not verified Google positions**. The tool showed no People Also Ask or related-search modules; question themes are inferred from result pages. No search volume or difficulty data was available.

## 1. SERP make-up

| Query | What ranks | Intent |
|---|---|---|
| blockchain development for real estate | IBM Think (URL now redirects to IBM's generic "What is blockchain?" page), Texas A&M TRERC article and PDF, CB Insights, Deloitte commercial real estate PDF, BDO, Toptal/YouTeam startup list, a Politecnico di Milano thesis, NAR "Early birds of blockchain", RICS, Wipro; also Consensys /solutions/real-estate, DevTeam.Space, New America | Informational, dominated by institutional and academic pieces from 2017–2022. Few vendor service pages |
| real estate blockchain development company | Clutch directory (6 paginated URLs), Built In "17 companies", Innowise case study, Toptal list, DBB Software listicle; RI, Dev Technosys, GoodFirms, Bacancy | Commercial, directory-led |
| real estate tokenization development | LinkedIn post, Citi Ventures, Entrepreneur ME, Innowise blog and case study, AVIXA Xchange, Pillsbury (New Jersey / Dubai), HackerNoon, GoodFirms, DesignRush | Mixed informational/commercial |
| blockchain in real estate | TRERC, IBM (redirect), Deloitte, CB Insights, NAR, NYU Stern paper | Informational |
| blockchain title transfer | MIT and SJSU theses, Holland & Knight (2018), patents, Inman (2016), Pillsbury PDFs, California DMV car-title news, Bisnow ("title companies aren't going anywhere"), HousingWire, Nasdaq on Cook County 2016, CRETech on Vermont/Propy | Legal and news; **no vendor ranks** |
| smart contract real estate escrow | USPTO patent, PYMNTS, academic paper, GitHub repo, CryptoSlate (about 8 years old), Above the Law, definitions | Thin and dated; no authoritative US page |
| real estate tokenization platform development | dev.to posts, Innowise, GoodFirms, AVIXA, Limeup, DesignRush, Merehead, Synodus, Debut Infotech, PixelPlex, Idea Usher | Vendor "how to build / cost" blogs |

**Takeaway:** the head term is informational and dated; the strongest brand (IBM) no longer has a dedicated page. "Blockchain title transfer" and "smart contract real estate escrow" have no vendor pages. A sourced, current, US-specific page can compete on both and act as the cluster hub.

## 2. Pages analysed (10 fetched, 2 blocked or removed)

| # | Company / page | Type | Title / H1 | Depth | Use cases | Trust signals | FAQs | Problems and gaps |
|---|---|---|---|---|---|---|---|---|
| 1 | SoluLab, real estate tokenization development company (solulab.com/real-estate-tokenization-development-company/) | Vendor service | "Real Estate Tokenization Development \| Property & RWA Platforms" / "Real Estate Tokenization Development Company" | ~2,500–3,000 words | Residential, commercial, hospitality, land, funds, marketplace, cross-border | Self-reported "40+ platforms", "$100M+ tokenized"; Dubai ERC-3643 and Mogul case studies; Clutch 4.9; client logos with no stated link; pricing from $15k | 12 (legal, cost, SPV, token standard, secondary sales, risks) | Unsourced "35% faster settlement / 40% lower costs"; SEC barely named; no Reg A/CF, ATS or broker-dealer; nothing on recording, title, escrow, FinCEN, failures; "updated Aug 2026" but links Nov 2026 posts |
| 2 | "RI" (rapid-i… vendor; full name contains a style-guide word), blockchain real estate solutions | Vendor service (fixed-price) | "Blockchain Real Estate Solutions" | ~4,000 words | Tokenization, title registries, escrow, tokenized debt, DeFi lending, rent engines, KYC, ERP | ALTA and Deloitte citations; Lantmäteriet and Georgia named; DeFi (not real estate) case studies; logos with unclear relationship | 8 | Unsourced "$100,000 per wire fraud incident"; conflicting 2030 forecasts; no author or date; no FinCEN, Reg A/CF |
| 3 | Innowise, real estate tokenization (innowise.com/services/blockchain/real-estate-tokenization/) | Vendor service | "Real estate tokenization development company" | ~2,500–3,000 words | Single-asset, NAV funds, marketplaces, development financing | Named author; ISO badges; featured case studies are not real estate | 7 | Unsourced "$1B tokenized", "$3.2T by 2030"; timeline inconsistency; no title, escrow, FinCEN, ATS |
| 4 | Blocktech Brew, real estate (blocktechbrew.com/real-estate/) | Vendor service | "#1 Blockchain Solution For Real Estate Market" / "Real Estate Solution Development Services" | ~1,200 words | Generic proptech app features | Unsourced "200+ RE projects" | 2 | Claims tokens can be issued "without any risk or compliance"; no regulation at all |
| 5 | PixelPlex, real estate industry page (pixelplex.io/industries/real-estate/) | Vendor industry hub | Real estate software development | ~1,500 words | Broad proptech (AI, IoT, AR) | STO case studies with vague outcomes; "17" vs "19+" years | 0 | No SEC, title, recording, FinCEN; hidden "AI summary" block for crawlers |
| 6 | Appinventiv blog (appinventiv.com/blog/blockchain-taking-real-estate-next-level/) | Vendor blog | "How Adoption of Blockchain in Real Estate is Changing the Scenario" | ~3,000–3,500 words | Search, due diligence, deeds, investing, property management | Named author, date (19 Nov 2026), Clutch | 3 | Unsourced corporate examples (CBRE, JLL…), "Ethereum 3.0"; no securities law |
| 7 | Antier blog (antier.com/blogs/use-cases-of-blockchain-for-real-estate-development/) | Vendor blog | Use cases of blockchain for real estate development | ~1,200 words | Transfers, due diligence, fundraising, ESG | Bylines | 0 | No regulation |
| 8 | Rejolut blog (rejolut.com/blog/blockchain-in-real-estate/) | Vendor blog (2022–23) | "BLOCKCHAIN IN REAL ESTATE" | ~1,400 words | Asset and property management, payments | Logos | 0 | Stale; unsourced MSCI figure; "no third party" claim |
| 9 | Hyperlink InfoSystem case study, smart contract real estate transaction automation | Vendor case study | "Transforming Real Estate Transactions with Smart Contract Automation" | ~1,000 words | Transaction automation | Anonymous client; 60/50/40/35% gains with no baseline | 0 | Nothing on recording, title insurance, escrow licensing or wire fraud |
| 10 | Holland & Knight, "Real Property on the Blockchain: Transfers of Twig and Turf" (June 2018) | Law-firm insight | — | ~900 words | Deed-based vs registry systems | Named lawyers | 0 | Best treatment of title transfer law (recording still needed, title insurance still needed), but eight years old and no implementation guidance |
| — | Debut Infotech (/real-estate-tokenization) | Vendor | — | — | — | — | — | 403 (Cloudflare) to both tools; not analysed |
| — | LeewayHertz (/blockchain-in-real-estate/, /blockchain-real-estate-process/) | Vendor | — | — | — | — | — | Both 404; pages pruned |
| — | IBM Think, blockchain for real estate | Vendor explainer | — | — | — | — | — | Redirects to generic "What is blockchain?" page |

## 3. Patterns

- Vendor pages lead with market forecasts that are unsourced or mutually inconsistent.
- Case studies are anonymous or from other industries; percentages have no baseline.
- Compliance is described as a platform feature.
- Pricing, where given, excludes legal, audit, KYC and transfer agent costs (SoluLab says so explicitly).

## 4. Gaps no competitor covers well

1. **County recording reality:** in deed-recording states the recorded deed, not a token, protects the owner. Only Holland & Knight (2018) says so.
2. **Title insurance and title clearance:** no vendor explains why title insurance survives a ledger (off-chain liens, payoffs, forgery at source).
3. **Failed and stalled pilots:** no vendor names Cook County, Lantmäteriet, RealT or the Aspen offering on hold.
4. **Choice of SEC exemption:** at most "Reg D and Reg S"; no comparison of 506(b), 506(c), Reg A Tier 2, Reg CF; no Rule 144.
5. **Transfer agent, broker-dealer and ATS roles** for secondary trading.
6. **FinCEN Residential Real Estate Rule** (postponed, then vacated in March 2026): not mentioned by any competitor.
7. **Wire fraud** with IC3 data and what a ledger does and does not fix.
8. **Escrow licensing, RESPA/TRID and stablecoin settlement** after the GENIUS Act.
9. **On-chain vs off-chain data map** for property transactions.
10. **Cost ranges including legal and compliance work.**
11. **E-E-A-T basics:** dates, authors, primary-source links.

## 5. Scorecard of the best competitors (editorial estimate on the shared rubric, not measured)

| Criterion (max) | SoluLab | RI |
|---|---|---|
| Intent match (20) | 15 | 16 |
| On-page (15) | 13 | 11 |
| Depth (15) | 11 | 12 |
| E-E-A-T (15) | 9 | 7 |
| Structure / AEO (10) | 8 | 8 |
| Internal linking (10) | 7 | 6 |
| Technical (5) | 3 | 3 |
| Conversion (5) | 5 | 5 |
| Freshness (5) | 4 | 3 |
| **Total** | **75** | **71** |

Other fetched pages score roughly 30–62 (Innowise ~62, Appinventiv ~55, PixelPlex ~45, Blocktech Brew ~35, Antier ~35, Hyperlink ~35, Rejolut ~30). Internal linking and technical scores are estimates from one page fetch.

## 6. Opportunities for Clickmasters

- Own the "what still happens at the county and title company" answer, with named pilots and dates.
- Compare SEC routes in a table and explain liquidity honestly.
- Cover FinCEN, RESPA/TRID, wire fraud and stablecoin settlement, which no competitor does.
- Cite primary sources and label the site's case studies as illustrative.
- Give cost ranges that include legal and audit work, from the site's own cost page.
