# 05 — Cannibalization Audit

**Checked:** 8 December 2026 against the local sitemap (553 paths incl. `/services/page/2`–`7`, every one fetched from http://192.168.88.38:3000 and searched for `href="/services/blockchain-development-supply-chain"`), a repo grep, `data/services.ts`, `data/industries.js`, `data/content-pages/*.json`, `components/landing/nav-config.ts`, `components/landing/Audience.tsx`, `config/*`, `lib/related-links.ts`, and the earlier packages `content/blockchain-development-supply-chain-seo/` and `content/blockchain-development-logistics-seo/`.

## 1. Decision: not distinct. Recommend a 301 to the supply chain industry pillar

The question was whether `/services/blockchain-development-supply-chain` can own a search intent that `/industries/blockchain-development-supply-chain`, `/industries/blockchain-development-logistics` and the narrower supply-chain service pages do not. It cannot.

**Evidence**

1. **Same slug, same topic, same queries.** Both URLs end in `blockchain-development-supply-chain`. The industry page's file 05 §2 already assigns "blockchain development for supply chain" **and** "supply chain blockchain development company/services" to the industry page. A service-labelled twin has no head term left.
2. **The SERP does not split them.** Searches run 8 December 2026 (search tool, not verified Google positions):
   - "supply chain blockchain development company services" returned one page per vendor covering services, use cases and stack together: Cleveroad `/industries/logistics/blockchain/`, Webisoft `/blockchain/blockchain-supply-chain-development-services`, Hyperlink InfoSystem `/supply-chain-blockchain`, Unicsoft `/blockchain-development/supply-chain/`, LeewayHertz `/blockchain-supply-chain`, SoluLab `/blockchain-in-supply-chain/`, Nadcab, Suffescom, PixelPlex `/industries/supply-chain-and-logistics-software-development/`, Semidot. No vendor ranks a separate "industry" page and "service" page for the same supply-chain term; several use an `/industries/` URL for the commercial query.
   - "blockchain development supply chain" returned informational results (Deloitte, Oracle "Blockchain for Supply Chain: Uses and Benefits", SCMR, arXiv, Cardiff University white paper). The industry page already serves that intent with its deployment-status table, failure modes and fit section.
3. **Content overlap is total.** Every legacy topic (provenance, certifications, FSMA 204, DSCSA, organic, conflict minerals, supplier portal, ERP middleware, IoT/cold chain, Fabric) already has a section on the industry page (file 01, coverage table). The legacy page adds only unsourced figures ("200ms", "3 days → 45 minutes", "2–4 hours", "80–90%", "75–90%", "11–14 months", second entry "78%", "$800 and 4 hours") and "compliant" claims.
4. **The narrower intents are already owned.**
   - Food / FSMA 204 depth: `/services/blockchain-development-food-safety` ("Blockchain for Food and Beverage Companies").
   - Pharma / DSCSA depth: `/services/blockchain-development-pharmaceutical` ("Blockchain for Pharmaceutical Manufacturers").
   - Farm level: `/services/blockchain-development-agriculture`, `/services/blockchain-regenerative-agriculture`, `/industries/blockchain-development-agriculture`.
   - Freight, eBL, carriers, cold chain in transit: `/industries/blockchain-development-logistics` (its file 05 §2).
   - Platform build: `/services/hyperledger-fabric-network-setup`, `/technologies/hyperledger-development`.
   - Informational list: `/listicles/best-blockchain-use-cases-supply-chain`. ROI tool: `/calculators/supply-chain-blockchain-roi-calculator`. Cost: `/cost/enterprise-blockchain-cost`.
   - There is no supply-chain page under `/process`, `/comparison` or `/locations` (sitemap checked), so nothing there to protect or conflict with.
5. **Repositioning was considered and rejected.** The industry package (file 05 §3.1) offered "reposition to a narrow service (e.g. supply chain traceability pilot / EPCIS integration service)". Checked:
   - "Supply chain traceability pilot": the pilot is a row in the industry page's cost table and stage C of its TRACE method; a page for it would compete for the same commercial query with a thinner answer.
   - "EPCIS integration / EPCIS blockchain": low demand signal (results are GS1 standards pages and technical papers, not buyers), and EPCIS is already the industry page's "Data Standards and System Integration" H2. A page would also need to be written from scratch; nothing on the legacy URL supports it.
   - "Supply chain blockchain consulting": owned by `/services/blockchain-consulting` plus the industry page's assessment stage.
   - "Product authentication / anti-counterfeiting": split between the industry page H3 and the retail industry page; a third page would fragment it further.
6. **Precedent.** Same recommendation as the industry package (README Key findings 3, file 05 §3.1, file 09 "Not linked on purpose") and the just-completed healthcare twin (`content/blockchain-development-healthcare-service-seo/`). The industry package left "301 or reposition" open; this audit closes it as 301.
7. **Inbound equity is small and internal.** No nav item, no footer link, no homepage card. Inbound links are three hand-written body links on registered content pages, the paginated `/services` listing and auto-generated related cards (§3). The legacy page has no sources or unique content that would earn external links.

**Decision:** 301 `/services/blockchain-development-supply-chain` → `/industries/blockchain-development-supply-chain`. Not to the logistics page: the legacy page is about product traceability, provenance and FSMA/DSCSA, which the supply chain page owns; logistics owns freight movement. Owner to apply. Nothing registered, no redirect added, `data/services.ts` untouched.

## 2. Related pages

| Page | Live title (8 Dec 2026) | Overlap with this URL | Resolution |
|---|---|---|---|
| `/industries/blockchain-development-supply-chain` (registered content page; nav "Supply Chain") | Blockchain Development for Supply Chain \| Clickmasters | Total: same intent, same topics, same supplier FAQ | **Redirect target.** Does not link to this URL (correct) |
| `/industries/blockchain-development-logistics` (registered) | Blockchain Development for Logistics | Low–medium: traceability vs freight | Keep. **Links to this URL** from "Related Services for Logistics Teams" (§3 row 1) |
| `/services/blockchain-development-food-safety` (legacy) | Blockchain for Food and Beverage Companies \| Clickmasters | Low–medium: FSMA 204 depth | Keep; deeper page. Its unrendered `internalLinks` (~3829, ~5237) list `/blockchain-development-supply-chain/` |
| `/services/blockchain-development-pharmaceutical` (legacy, defined twice) | Blockchain for Pharmaceutical Manufacturers \| Clickmasters | Low–medium: DSCSA | Keep |
| `/services/blockchain-development-agriculture`, `/services/blockchain-regenerative-agriculture` (legacy) | Blockchain for Agriculture \| Clickmasters; … | Low: farm-to-table traceability | Keep. Note: `/services/blockchain-development-agriculture` is itself a candidate twin of `/industries/blockchain-development-agriculture` — check in its own turn |
| `/services/hyperledger-fabric-network-setup` | Hyperledger Fabric Network Setup \| Clickmasters | Low: platform intent | Keep |
| `/services/blockchain-development-finance` | (being handled concurrently by another task) | None | Its related cards link here (§3) |
| `/listicles/best-blockchain-use-cases-supply-chain` | Best Blockchain Use Cases for Supply Chain \| Clickmasters | Low: informational list | Keep |
| `/calculators/supply-chain-blockchain-roi-calculator` | Supply Chain Blockchain ROI Calculator \| Clickmasters | Low: tool intent | Keep. Meta "12 documented supply chain deployments" still unverified (industry package) |
| Case studies: pharma, coffee, manufacturing | Illustrative | Low | Unchanged |

## 3. Inbound links to `/services/blockchain-development-supply-chain`

Full crawl hits (15 sitemap pages, plus `/services` page 1 confirmed separately) and source grep. See README §"Internal links to repoint" for the action on each.

| # | Where (rendered) | How it is produced | Anchor |
|---|---|---|---|
| 1 | `/industries/blockchain-development-logistics` | Hand-written: `content/blockchain-development-logistics-seo/11-page-content.md` ~247 (compiled to `data/content-pages/blockchain-development-logistics.json`); same bullet in `data/industries.js` ~7564 (legacy entry, feeds cards); draft copy in `08-recommended-page-draft.md` ~271 | "Supply chain blockchain services" |
| 2 | `/services/enterprise-blockchain-solutions` | Hand-written: `content/enterprise-blockchain-solutions-seo/05-new-enterprise-blockchain-content.md` ~257 (compiled to `data/content-pages/enterprise-blockchain-solutions.json`) | "blockchain for supply chain" |
| 3 | `/process/blockchain-oracle-integration` | Hand-written: `content/blockchain-oracle-integration-seo/05-new-blockchain-oracle-integration-content.md` ~288 (compiled to `data/content-pages/blockchain-oracle-integration.json`) | "blockchain for supply chain" |
| 4 | `/services`, `/services/page/2` … `/services/page/7` | Service listing generated from `data/services.ts` | "Blockchain for Supply Chain" |
| 5 | Related-card blocks on `/case-studies/case-study-supply-chain-blockchain-pharma`, `/case-studies/case-study-supply-chain-transparency-coffee`, `/glossary/regulatory-glossary`, `/listicles/blockchain-partner-law-firms`, `/process/asset-tokenization-legal-structure`, `/services/blockchain-development-finance` | `components/RelatedLinks.tsx` via `lib/related-links.ts` over `data/services.ts` | "Blockchain for Supply Chain" |
| 6 | Unrendered `internalLinks` arrays in `data/services.ts`: food-safety ~3829 and ~5237; Laredo ~6862; Corpus Christi ~6955; Greensboro ~7702; Savannah ~7967; Brownsville ~8054; Ontario CA ~8229; Fremont ~8316; plus the duplicate entry's own `url` ~11939 | Old-URL format `/blockchain-development-supply-chain/`; not rendered | — |
| 7 | Planning docs only (not rendered): `content/blockchain-development-logistics-seo/09` ~65, ~80; `content/blockchain-oracle-integration-seo/07` ~25; `content/enterprise-blockchain-solutions-seo/02` ~84–85, `07` ~31, ~77; `content/blockchain-solutions-hub-seo/01` ~86, `04` ~49, `10` ~60; `content/dapp-development-seo/02` ~125; `content/case-study-luxury-goods-authentication-blockchain-seo/05` ~6; `md/CLICKMASTERS_CONTENT_STYLE_GUIDE.md` ~424 (old format) | Markdown | — |

Not linked from: `components/landing/nav-config.ts` (nav "Supply Chain" already points to the industry page), the footer, `components/landing/Audience.tsx` (already the industry page), `config/topic-clusters.ts`, `config/title-overrides-2026.ts`, `config/description-overrides.ts`, and the supply chain industry page itself.

**Sitemap:** listed in `sitemap-services.xml`. Adding the key to `config/content-redirects.json` removes it automatically (`lib/sitemap.ts` excludes redirected paths). Only `middleware.ts` and `lib/sitemap.ts` read that file, so rows 4–5 keep linking to the redirected URL unless the `data/services.ts` entries are retired or those generators skip redirected paths.

## 4. Keyword ownership (supply chain cluster)

| Keyword | Owner |
|---|---|
| blockchain development for supply chain; supply chain blockchain development company / services; blockchain for supply chain; supply chain traceability / provenance blockchain; supply chain blockchain cost | `/industries/blockchain-development-supply-chain` |
| blockchain for logistics; eBL; freight / carrier blockchain; shipment visibility | `/industries/blockchain-development-logistics` |
| FSMA 204 blockchain; food traceability blockchain (food-company depth) | `/services/blockchain-development-food-safety` |
| DSCSA blockchain (manufacturer depth) | `/services/blockchain-development-pharmaceutical` |
| farm-to-table, crop, commodity | agriculture industry and service pages |
| Hyperledger Fabric network setup | `/services/hyperledger-fabric-network-setup` |
| supply chain blockchain use cases (list) | `/listicles/best-blockchain-use-cases-supply-chain` |
| `/services/blockchain-development-supply-chain` | **None — redirect** |

## 5. Issues found on other pages (not actioned)

1. **Supply chain industry page still renders NDA and fixed-scope claims** (checked live 8 Dec 2026), against the owner's rules. Source `content/blockchain-development-supply-chain-seo/11-page-content.md`: trust bullet "Mutual NDA before the first call [CONFIRM]" (~21; the `[CONFIRM]` marker is stripped but the bullet still renders); "We give a fixed-scope proposal after discovery" (~195); comparison row "Published starting ranges and a fixed-scope proposal after discovery" (~239); closing CTA "with a mutual NDA signed before the call" (~301); CTA step "You receive a fixed-scope proposal, or a written recommendation not to build" (~305). Same strings in the legacy `data/industries.js` entry (~1069, ~1192, ~1266).
2. **Logistics industry page has the same problem**: `content/blockchain-development-logistics-seo/11-page-content.md` ~21 (NDA bullet), ~309 (NDA in CTA), ~313 ("fixed-scope proposal"). The NDA CTA and "fixed-scope" row repeat across most `data/industries.js` entries (e.g. ~557, ~562, ~637, ~1836, ~1912, ~2506, ~2585, ~3286, ~3366, ~4011, ~4095, ~4844, ~5491, ~6181, ~6657, ~7143, ~7626, ~8119): a site-wide fix, not page-by-page.
3. **Supply chain industry cost table** has two overlapping pilot rows: "Focused pilot ... $80,000, 12–18 weeks" and "Supply chain traceability pilot with supplier portal and one ERP ... $120,000–$200,000, 12–18 weeks after discovery". The $120k–$200k and "from $350,000" rows match `/cost/enterprise-blockchain-cost` (`data/costs.ts` ~968: pilot $120,000–$200,000, full $350,000–$600,000); the $80,000 row has no counterpart there. Consider merging or labelling the difference. All figures are Clickmasters starting prices and are labelled "starting points, not quotes" (acceptable as marked).
4. `data/services.ts` defines `blockchain-development-supply-chain` twice (~2077 and ~11935). The second never renders but carries the worst unsourced claims.
5. `/calculators/supply-chain-blockchain-roi-calculator` meta "Based on actual results from our 12 documented supply chain deployments" is still unverified (flagged by the industry package; unchanged).
