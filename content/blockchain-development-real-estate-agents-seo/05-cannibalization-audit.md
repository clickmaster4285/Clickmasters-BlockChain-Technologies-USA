# 05 — Cannibalization Audit

**Checked:** 8 December 2026 against `data/services.ts`, `data/industries.js`, `data/content-pages/*.json`, `scripts/content-pages/pages.mjs`, `components/landing/nav-config.ts`, `config/*`, `md/**`, a repo-wide grep for this URL, and the earlier packages `content/blockchain-development-real-estate-seo/`, `content/blockchain-development-proptech-seo/`, `content/real-estate-tokenization-platform-seo/`, `content/case-study-smart-contract-escrow-real-estate-seo/`. A rendered-page crawl was not possible (the shared dev server returned 500 on `/services/*` and `/industries/*`; file 01), so inbound links come from source.

## 1. Decision: distinct. Keep the URL, rebuild it as a content page

The question was whether `/services/blockchain-development-real-estate-agents` owns a buyer and query set that `/industries/blockchain-development-real-estate`, `/industries/blockchain-development-proptech`, `/services/real-estate-tokenization-platform`, `/services/blockchain-real-estate-crowdfunding` and `/services/blockchain-reit-tokenization` do not. It does, provided the page is about brokerage operations and not a second "blockchain in real estate" page.

**Evidence**

1. **Different buyer.** The real estate hub is written for "sponsors and fund managers…, title and escrow companies…, lenders and servicers…, county recorders… and the software companies that serve all of them" (its hero and first H2). It never addresses brokers of record, brokerage operations, teams or agent-software companies. The proptech page is for landlords, property managers and building owners. The tokenization pages are for issuers. Agents and brokerages are a separate buyer with separate rules: state license law (trust funds, broker-only compensation), RESPA Section 8, MLS policy and the 2024 NAR settlement.
2. **Different jobs to be done.** Earnest money handling against state deadlines, cross-firm deal records, buyer-agreement version proof after August 2024, commission and referral disbursement records, and listing provenance. None is a section on any other page. The one shared topic, wire fraud, is an H3 on the hub framed for title and escrow holders; here it is framed for agents (who are usually the email target) and links to the hub's H3 for the title-side design.
3. **Different queries.** "Blockchain for real estate agents" and "blockchain real estate brokerage" return agent-focused explainers (NAR, TAMU Real Estate Center) and Propy's agent page; "smart contract earnest money" returns no blockchain page at all; "blockchain transaction management real estate" returns only academic papers and patents (file 02). The hub's SERP ("blockchain development for real estate") is vendor and tokenization pages. The overlap at head-term level (the same NAR/IBM explainers appear for generic queries) is the reason this page keeps the hub's head terms off its title, H1 and H2s.
4. **Ownership already assigned.** The real estate hub package assigns "blockchain for real estate agents" to this URL (its 03 ~73) and lists the URL as "Service: brokerages" (its 05 ~15). The proptech package rates its overlap "Low" (its 05 ~14). The existing title override already targets "Blockchain for Real Estate Agents".
5. **The legacy copy was the problem, not the intent.** Three of its five ideas belong to other pages (title verification → hub; fractional investment → tokenization pages; NFT packages → removed). Its remaining idea, earnest money escrow, is the core of the new page, corrected for state law.
6. **Repositioning alternatives considered.** "Smart contract escrow for real estate" as the headline would collide with the hub's "Smart contract settlement and escrow" H3 and the escrow case study; "real estate wire fraud prevention" alone is a thin, vendor-led SERP and also partly the hub's. "For agents and brokerages" holds all brokerage workflows together and has the clearest buyer.

**Decision:** distinct. Full package, registered as a content page at the same URL. The real estate industry page is linked as the hub (workflow table, the closing sentence of the first H2, wire-fraud H2 anchor, Related first item). The page avoids the hub's head terms: "blockchain development for real estate" appears only as link anchor text to the hub; no title, H1 or H2 uses "real estate blockchain", "deed", "title records" or "tokenization platform".

**Precedent check (duplicates in `data/services.ts`):** prior service packages (crypto payment gateway, GameFi, consulting for banks) left duplicate legacy records untouched and noted them. The second `blockchain-development-real-estate-agents` entry (~line 3106) is therefore **not retired**; recorded for the owner (§5).

## 2. Related pages

| URL | Title / H1 (8 Dec 2026, from source) | Intent | Overlap | Decision |
|---|---|---|---|---|
| `/industries/blockchain-development-real-estate` (registered; nav "Real Estate") | "Blockchain Development for Real Estate" / "…: Title, Tokenization, Closings" | Build tokenized offerings, deed and title records, closing settlement for sponsors, title/escrow, lenders, recorders | **Medium topic overlap** on escrow (H3 "Smart contract settlement and escrow", FAQ "Can smart contracts replace closing attorneys or escrow agents?") and wire fraud (H3, FAQ); different buyer | **Keep and differentiate.** Hub. This page covers the brokerage side (earnest money deposit deadlines, agent-facing instruction verification) and links to the hub for title, escrow-holder and tokenization design. FAQ wording differs: here "Can earnest money be held in a smart contract?" (brokerage trust-fund rules) vs there "replace closing attorneys or escrow agents" |
| `/industries/blockchain-development-proptech` (registered) | "Blockchain Development for PropTech: Leases, Tenants, Building Data" | Landlords, property managers, building data | Low (security deposits are rental deposits, not earnest money) | Keep; linked in hero note and Related |
| `/services/real-estate-tokenization-platform` (registered) | "Real Estate Tokenization Platform Development: SPVs, Investors and Rent Payouts" | Issuer platform build | Low; its hero lists "brokerages that want to offer tokenized property interests" among the audience | Keep; linked from the tokenized-property H2 and Related. See §5.4 |
| `/services/blockchain-real-estate-crowdfunding` (legacy, `data/services.ts` ~5871) | "Blockchain for Real Estate Crowdfunding — Regulation CF and Regulation A+ Compliance" | Offering structures | None with brokerage operations | Keep; linked in Related. Its title uses "Compliance" (§5.3) |
| `/services/blockchain-reit-tokenization` (legacy, ~4342) | "Blockchain for Real Estate Investment Trusts — REIT Tokenization and Liquidity" | REIT structures | None | Keep; linked in Related. Contains an off-topic heading (§5.3) |
| `/case-studies/case-study-smart-contract-escrow-real-estate` (registered) | "Smart Contract Escrow for Commercial Real Estate: Closings Cut From 23 Days to 47 Hours" | Case study | Low–medium (escrow; "commercial brokers" in its audience) | **Not linked** from this page: it reads as a client result with specific figures ($92,000, $4,200 → $380, 47 hours) while the hub calls it "illustrative" (§5.2) |
| `/howto/how-to-tokenize-real-estate`, `/process/smart-contract-audit-process`, `/process/crypto-wallet-key-management`, `/comparison/blockchain-vs-traditional-database` | — | Depth | Low | Linked |
| `/cost/enterprise-blockchain-cost`, `/cost/smart-contract-development-cost` | — | Cost | Low | Rows quoted and linked |

## 3. Inbound links to `/services/blockchain-development-real-estate-agents`

| # | Where | How it is produced | Anchor | Action |
|---|---|---|---|---|
| 1 | `/services` listing pages and related-card blocks on other pages | Generated from `data/services.ts` (legacy title "Blockchain Development for Real Estate Agents and Brokerages") through the listing and `lib/related-links.ts` | Legacy title | None needed; the legacy title still describes the page |
| 2 | `md/services/02_banking_realestate_insurance_smb_hire.md` ~41, `md/services/02_hire_consulting_technical_guides.md` ~617 | Old briefs, not rendered (`/blockchain-development-real-estate-agents/`, `/blockchain-real-estate-agents/`) | — | None |
| 3 | `md/BLOCKCHAIN_SEO_FIX_REPORT.md` ~746 | Report, not rendered | — | None |

**No hand-written link from any registered page.** Recommended inbound additions are in file 09 §6 (the hub first).

## 4. Keyword ownership (real estate cluster)

| Keyword | Owner |
|---|---|
| blockchain for real estate agents; blockchain for real estate brokerages; smart contract earnest money; brokerage wire-instruction verification; blockchain transaction records for brokerages; buyer agreement records after the NAR settlement; commission split / referral records; MLS listing provenance | **This page** |
| blockchain development for real estate; real estate blockchain; deed and title on blockchain; closing settlement for title and escrow companies; real estate wire fraud (title/escrow side) | `/industries/blockchain-development-real-estate` |
| proptech blockchain; leases, rent, security deposits, building data | `/industries/blockchain-development-proptech` |
| real estate tokenization platform; fractional property tokens | `/services/real-estate-tokenization-platform` |
| REIT tokenization | `/services/blockchain-reit-tokenization` |
| real estate crowdfunding | `/services/blockchain-real-estate-crowdfunding` |

## 5. Issues found on other pages (not actioned)

1. **Duplicate legacy record:** `data/services.ts` ~3106 repeats this slug verbatim (not rendered). Left in place, consistent with earlier packages; owner may delete it.
2. **Escrow case study framing:** `/case-studies/case-study-smart-contract-escrow-real-estate` reads as a real client result ("A commercial real estate technology company asked us…", "14 transactions… 47 hours", "$92,000 development cost") while the hub links it as an "illustrative escrow case study". Either label the case study illustrative on its own page or confirm it is a real, publishable engagement. Its design (buyer's USDC held in the contract until title, lender, inspector and appraiser confirm) should also say who the licensed escrow holder was.
3. **Legacy cluster pages:** `/services/blockchain-real-estate-crowdfunding` title "…Regulation CF and Regulation A+ Compliance" (compliance claim); `/services/blockchain-reit-tokenization` contains a heading "Unity Integration With Marketplace Royalties" (off-topic template residue). Both need their own packages.
4. **Tokenization platform audience:** `content/real-estate-tokenization-platform-seo/11-page-content.md` hero lists "brokerages that want to offer tokenized property interests". Suggest adding "through a registered broker-dealer" or linking this page's "Tokenized Property and NFT Listings: Where Agents Fit" so brokerages are not invited to sell securities themselves.
5. **Real estate hub, two factual updates** (`content/blockchain-development-real-estate-seo/11-page-content.md`):
   - ~46 and the rules diagram alt (`pages.mjs` ~1510) say "ALTA Best Practices 5.0 took effect on 8 October 2026". ALTA opened public comment on proposed 5.0 on 14 July 2026, marked "Not Published | Not Final"; version 4.2 (19 Aug 2025) is the published version ([ALTA](https://alta.org/news-and-publications/news/20260714-ALTA-Opens-Public-Comment-Period-for-Proposed-Best-Practices-50-Revisions)). We found no evidence 5.0 was finalized. Re-check, then correct.
   - ~109 and FAQ ~315 present IC3's "real estate" category (12,368 complaints, $275.1M) as closing-wire fraud. IC3 defines that category as loss from real estate investment or rental/timeshare fraud; closing wire diversion is usually counted under business email compromise (24,768 complaints, ~$3.05B). Suggest rewording to "IC3 counted 24,768 business email compromise complaints… across industries; its separate real estate category (investment, rental and timeshare fraud) had 12,368…".
6. **Optional hub link:** add one sentence to the hub's "Use Cases" intro or the wire-fraud H3: "Brokerage-side records (earnest money deadlines, buyer agreement versions, commission disbursements) are covered under [blockchain for real estate agents](/services/blockchain-development-real-estate-agents)."
