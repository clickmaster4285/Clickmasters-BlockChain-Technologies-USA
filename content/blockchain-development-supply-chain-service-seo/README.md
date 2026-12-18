# /services/blockchain-development-supply-chain: Consolidation Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-supply-chain (legacy `slug: "blockchain-development-supply-chain"`, `data/services.ts` id 15, ~line 2077; duplicate entry ~line 11935)
**Prepared:** 8 December 2026
**Status:** decision documented. **Lightweight package** (no content page, no draft): the URL does not own a distinct search intent. Nothing registered, no redirect added; `config/content-redirects.json`, `data/services.ts`, `next.config.mjs` and `middleware.ts` untouched. The owner decides on the redirect.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | Live metadata and render, every claim on the legacy page (both `data/services.ts` entries) with its problem, topic-by-topic coverage on the industry page |
| `05-cannibalization-audit.md` | Evidence and decision, related pages, every inbound link (full crawl of 553 paths), keyword ownership for the supply chain cluster, issues on other pages |

## Decision

**Not distinct. 301 to the supply chain industry pillar.**

- Same slug, topic and commercial intent as `/industries/blockchain-development-supply-chain`, whose package already owns both "blockchain development for supply chain" and "supply chain blockchain development company/services". Vendors rank one page per vendor for the service query (Cleveroad, Webisoft, Unicsoft, LeewayHertz, SoluLab, PixelPlex; search-tool results 8 Dec 2026), often on an `/industries/` URL; the bare term returns informational results (Deloitte, Oracle, arXiv) the industry page already serves.
- Every legacy topic is a sourced section on the industry page. The legacy page's only unique content is unsourced figures ("200ms", "3 days → 45 minutes", "2–4 hours", ROI "80–90%", "75–90%", "11–14 months"; unrendered duplicate: "78%", "$800 and 4 hours") and "compliant" claims.
- Narrower intents are owned: freight by the logistics industry page, FSMA depth by `/services/blockchain-development-food-safety`, DSCSA depth by `/services/blockchain-development-pharmaceutical`, platform by `/services/hyperledger-fabric-network-setup`. Repositioning ("traceability pilot", "EPCIS integration", consulting, anti-counterfeiting) was checked and rejected (file 05 §1.5).
- Target is the supply chain page, not logistics: the legacy page is about product traceability and FSMA/DSCSA, not freight movement.
- Closes the "301 or reposition" question left open by the industry package (README Key findings 3, file 05 §3.1); same outcome as the healthcare twin.

## Redirect spec (for the owner)

| From | To | Type |
|---|---|---|
| `/services/blockchain-development-supply-chain` | `/industries/blockchain-development-supply-chain` | 301 |

```json
"/services/blockchain-development-supply-chain": "/industries/blockchain-development-supply-chain"
```

- **Where:** add that key to `config/content-redirects.json` → `redirects` (applied by `middleware.ts` in one hop; validated by `scripts/seo-validate.cjs`). Lowercase, no trailing slash. The destination is a live registered content page and is not itself a key, so there is no chain.
- **Sitemap:** removed automatically (`lib/sitemap.ts` drops redirected keys).
- **Listing and related cards:** `config/content-redirects.json` is read only by `middleware.ts` and `lib/sitemap.ts`. The `/services` listing and `lib/related-links.ts` keep producing links to the redirected URL while the slug is in `data/services.ts`. Retire **both** entries (id 15 ~2077–2186 and the duplicate ~11935–11972) when the redirect goes live, or make those generators skip redirected paths.

## Internal links to repoint

Found by fetching all 553 sitemap/listing paths on the local server and grepping the repo (file 05 §3).

| # | Page | Source to edit | Current link | Action |
|---|---|---|---|---|
| 1 | `/industries/blockchain-development-logistics` | `content/blockchain-development-logistics-seo/11-page-content.md` ~247 (then `node scripts/content-pages/build.mjs`); same bullet in `data/industries.js` ~7564; draft `08-recommended-page-draft.md` ~271 | "Supply chain blockchain services" → this URL | Do **not** repoint to the supply chain industry page (already linked one line above, ~246). Replace the bullet with `[Hyperledger Fabric network setup](/services/hyperledger-fabric-network-setup) for permissioned networks shared by shippers, brokers and carriers.` (the logistics page names Fabric in its platform table, ~155, without a link) |
| 2 | `/services/enterprise-blockchain-solutions` | `content/enterprise-blockchain-solutions-seo/05-new-enterprise-blockchain-content.md` ~257 (then rebuild) | "See our work on [blockchain for supply chain]" | Repoint to `/industries/blockchain-development-supply-chain`, anchor "blockchain development for supply chain" (the page has no link to the industry page today) |
| 3 | `/process/blockchain-oracle-integration` | `content/blockchain-oracle-integration-seo/05-new-blockchain-oracle-integration-content.md` ~288 (then rebuild) | "See [blockchain for supply chain]" | Repoint to `/industries/blockchain-development-supply-chain`, anchor "supply chain traceability". Reciprocal: the industry page's data-accuracy FAQ already links this process page |
| 4 | `/services`, `/services/page/2`–`/services/page/7` | Generated from `data/services.ts` | "Blockchain for Supply Chain" | Disappears when the `data/services.ts` entries are retired |
| 5 | Related cards on `/case-studies/case-study-supply-chain-blockchain-pharma`, `/case-studies/case-study-supply-chain-transparency-coffee`, `/glossary/regulatory-glossary`, `/listicles/blockchain-partner-law-firms`, `/process/asset-tokenization-legal-structure`, `/services/blockchain-development-finance` | `lib/related-links.ts` over `data/services.ts` | Card "Blockchain for Supply Chain" | Disappears with the entries; the industry page is already in the same pools (it shows on this URL's own cards) |
| 6 | Unrendered `internalLinks` in `data/services.ts`: food-safety ~3829 and ~5237, Laredo ~6862, Corpus Christi ~6955, Greensboro ~7702, Savannah ~7967, Brownsville ~8054, Ontario CA ~8229, Fremont ~8316 | `data/services.ts` | `/blockchain-development-supply-chain/` (old URL format, not rendered) | Optional tidy: change to `/industries/blockchain-development-supply-chain` |
| 7 | Planning docs (not rendered): `content/blockchain-development-logistics-seo/09` ~65, ~80; `content/blockchain-oracle-integration-seo/07` ~25; `content/enterprise-blockchain-solutions-seo/02` ~84–85, `07` ~31, ~77; `content/blockchain-solutions-hub-seo/01` ~86, `04` ~49, `10` ~60; `content/dapp-development-seo/02` ~125; `content/case-study-luxury-goods-authentication-blockchain-seo/05` ~6; `md/CLICKMASTERS_CONTENT_STYLE_GUIDE.md` ~424 | Markdown | This URL as a secondary/link target | Update the tables to the industry page so future work does not reintroduce the link |

Already correct, no change: nav "Supply Chain" (`components/landing/nav-config.ts` ~332), homepage audience card (`components/landing/Audience.tsx` ~43), footer (no supply chain link), the supply chain industry page (does not link here, by design: its file 09 "Not linked on purpose").

## What to merge into the industry page

Almost nothing: every legacy topic is covered better and with sources. The legacy figures and "compliant" claims must **not** be merged (file 01).

One sourced addition is worth making to the industry page's "Supplier certifications and compliance documents" H3 (`content/blockchain-development-supply-chain-seo/11-page-content.md` ~84), which names "organic" and "conflict-minerals declarations" without the US rules behind them (the legacy page alluded to "USDA organic certification audit trail" and "Dodd-Frank conflict minerals"):

> Two US rules already require this kind of chain-of-custody evidence. Since 19 March 2024, every organic shipment imported into the United States must carry an electronic NOP Import Certificate issued by an accredited certifier in USDA's Organic INTEGRITY Database, under the Strengthening Organic Enforcement rule. SEC-reporting companies that use tin, tantalum, tungsten or gold file Form SD each year by 31 May under Rule 13p-1 (Dodd-Frank Section 1502), with a Conflict Minerals Report where due diligence on source and chain of custody is required. A ledger can hold the certificates and supplier declarations behind those filings; it does not replace the certificate system or the filing.

Sources: USDA AMS, Strengthening Organic Enforcement (https://www.ams.usda.gov/rules-regulations/strengthening-organic-enforcement); Federal Register final rule, 19 January 2023 (https://www.federalregister.gov/documents/2023/01/19/2023-00702/national-organic-program-nop-strengthening-organic-enforcement); SEC conflict minerals final rule, Release 34-67716 (https://www.sec.gov/rules-regulations/2012/08/conflict-minerals); SEC small-entity compliance guide (https://www.sec.gov/info/smallbus/secg/conflict-minerals-disclosure-small-entity-compliance-guide.htm). Read via a search tool on 8 Dec 2026; confirm the current SEC rule page (partial stay of 2017 on parts of the rule) and the AMS page before publishing.

Not worth merging: "Consumer-facing QR code verification" (the industry page's anti-counterfeiting H3 and fit section handle it more honestly), the ERP middleware and compliance-query-API descriptions from the duplicate entry (covered by the ERP FAQ and integration section), and every figure.

## Issues found on the industry page(s) (not actioned)

1. **NDA and fixed-scope claims still render on the supply chain page** (checked live 8 Dec 2026), against the owner's rules. `11-page-content.md`: trust bullet "Mutual NDA before the first call [CONFIRM]" (~21; the marker is stripped, the bullet still renders); "We give a fixed-scope proposal after discovery" (~195); comparison row "Published starting ranges and a fixed-scope proposal after discovery" (~239); CTA "with a mutual NDA signed before the call" (~301); CTA step "You receive a fixed-scope proposal" (~305). Legacy `data/industries.js` repeats them (~1069, ~1192, ~1266). Suggested replacements: drop the NDA bullet and clause; "We give a written scope and estimate after discovery"; "Published starting ranges and a written scope and estimate after discovery"; "You receive a written scope and estimate, or a written recommendation not to build". Rebuild after editing.
2. **Logistics page has the same claims**: `content/blockchain-development-logistics-seo/11-page-content.md` ~21 (NDA bullet), ~309 (NDA in CTA), ~313 (fixed-scope). The NDA CTA and "fixed-scope" pricing row also repeat across most `data/industries.js` entries (file 05 §5.2): worth one site-wide pass.
3. **Overlapping pilot rows in the supply chain cost table** (~199–201): "$80,000 focused pilot, 12–18 weeks" vs "$120,000–$200,000 pilot with portal and one ERP, 12–18 weeks after discovery". The $120k–$200k and "from $350,000" rows match `/cost/enterprise-blockchain-cost` (`data/costs.ts` ~968); the $80,000 row has no counterpart there. Prices are labelled "starting points, not quotes", so they are marked; confirm the $80,000 figure.
4. "Since 2022" appears twice on the supply chain page (approved). The logistics page also says "since 2022 across 1,000+ projects" (approved claims, fine).
5. No "compliant"-as-property problem on either industry page: the supply chain page explicitly says a system "does not make a company compliant on its own".

## Research limitations

- No keyword tool authorised (Ubersuggest needs authorisation in the claude.ai connector settings): no volumes, difficulty or rankings. SERP evidence comes from a search tool, not verified Google positions.
- No Search Console data checked for this URL; if it has impressions for queries the industry page lacks, the 301 consolidates them anyway.
