# 05 — Cannibalization Audit

**Checked:** 8 December 2026 against `data/services.ts`, `data/industries.js`, `data/md-services.js`, `data/content-pages/*.json`, `scripts/content-pages/pages.mjs`, `components/landing/nav-config.ts`, `config/*`, the rendered pages on the local dev server (`next dev -p 3011`; port 3000 was occupied by an unrelated app), and the earlier packages `content/blockchain-development-finance-seo/`, `content/blockchain-development-fintech-seo/`, `content/blockchain-consulting-seo/`, `content/blockchain-development-finance-service-seo/` and `content/blockchain-solutions-hub-seo/`.

## 1. Decision: distinct. Keep the URL, rebuild it as a content page

The question was whether `/services/blockchain-consulting-banks` owns a search intent that `/industries/blockchain-development-finance`, `/industries/blockchain-development-fintech`, `/services/blockchain-consulting` and `/services/enterprise-blockchain-banking` do not. It does.

**Evidence**

1. **Different job to be done.** The finance industry page sells *building* tokenization, settlement and shared-ledger systems for banks, asset managers and market infrastructure (H1 "Blockchain Development for Financial Services and Capital Markets"; primary keyword "blockchain development for financial services"). This page sells *advice before a build*: which activities a bank or credit union should take on, under which charter permissions, which instrument (tokenized deposit, stablecoin subsidiary, partner, wait), which custody model, which vendors, and what evidence the board and examiners need. The finance page's own copy already routes this intent here ("strategy work for banks is described under blockchain consulting for banks").
2. **Different query.** "Blockchain consulting for banks" returns strategy-firm and Big Four advisory practice pages (EY, Bain, BCG, L.E.K.) and trade-press decision guides, not development vendors' industry pages (file 02). The finance page's SERP is vendor/build pages (finance-service 05 §1).
3. **Ownership already assigned.** Three earlier packages assign "blockchain consulting for banks" / "bank digital asset strategy" to this URL: the consulting package (03 ~lines 100, 108, and its anchor rule ~118), the finance industry package (03 ~23: "owned more deeply by `/services/blockchain-consulting-banks`") and the finance-service consolidation package (05 §4 keyword table). Every inbound link uses that anchor.
4. **The general consulting page excludes it.** `/services/blockchain-consulting` targets "blockchain consulting services" (feasibility, platform and vendor decisions for any sector) and explicitly sends banks here in an italic callout in "Who this consulting is for".
5. **The enterprise banking page is a different topic.** `/services/enterprise-blockchain-banking` (legacy, Article schema) is an interbank use-case explainer (intraday liquidity, trade finance LCs, correspondent settlement). It does not cover charter permissions, instrument choice, custody models or vendor diligence. Low overlap.
6. **Fintech page is a different buyer.** `/industries/blockchain-development-fintech` targets payment companies, neobanks and lenders; banks appear only as partners to fintechs.
7. **Inbound equity.** Five hand-written inbound links from registered pages (finance ×2, consulting ×1, solutions hub ×2) plus listing and related cards. A redirect would break the routing those pages rely on.

**Decision:** distinct. Full package, registered as a content page at the same URL. The finance industry page is linked as the hub (Related list first item, workstream table twice, network section, FAQ). The page avoids the finance page's head terms: "blockchain development for financial services", "financial services blockchain", "tokenized deposits" as a build headline, "settlement" as a headline.

**Precedent check (duplicates in `data/services.ts`):** the prior service packages (crypto payment gateway, GameFi) left duplicate legacy records in `data/services.ts` untouched and noted them. The second `blockchain-consulting-banks` entry (~line 3105) is therefore **not retired**; it is recorded for the owner (§5).

## 2. Related pages

| URL | Title / H1 (live, 8 Dec 2026) | Intent | Overlap | Decision |
|---|---|---|---|---|
| `/industries/blockchain-development-finance` (registered; nav "Finance") | "Blockchain Development for Financial Services" / "...and Capital Markets" | Build systems for banks, asset managers, capital markets | **Medium topic overlap** (bank permissions H3, GENIUS H3, platform choice, FAQ "Can a US bank custody digital assets or issue a stablecoin?", FAQ "tokenized deposit vs stablecoin") but different intent | **Keep and differentiate.** It is the hub. This page goes deeper on decisions (charter table, instrument choice, custody models, vendor diligence) and links to it for builds and platform depth. FAQ wording differs: here "Should our bank issue a tokenized deposit or a stablecoin?" (decision) vs there "What is the difference…" (definition) |
| `/industries/blockchain-development-fintech` (registered) | "Blockchain Development for FinTech" | Fintech builds | Low | Keep; linked in Related for banks that partner with fintechs |
| `/services/blockchain-consulting` (registered, `blockchain-consulting-seo/08-…`) | "Blockchain Consulting Services: Feasibility, Platform & Vendor" | Generic consulting | Low–medium (consulting process, vendor evaluation) | Keep; linked twice ("blockchain consulting services") for non-bank questions. This page never uses "blockchain consulting services" as a heading |
| `/services/enterprise-blockchain-banking` (legacy, `data/services.ts` ~8657) | "Enterprise Blockchain for Banking" | Interbank use-case explainer | Low | Keep; linked in Related. Its own copy has unsourced figures (issue §5) |
| `/services/crypto-payment-gateway-development` (registered) | Crypto Payment Gateway Development | Merchant gateway build | Low | Linked in Related |
| `/services/crypto-exchange-aml-compliance` (registered) | Crypto Exchange AML Compliance Systems | AML systems | Low | Linked (workstream table, Related) |
| `/services/asset-tokenization-platform` (registered) | Asset Tokenization Platform Development | Tokenization build | Low | Linked in Related |
| `/cost/enterprise-blockchain-cost` | Enterprise Blockchain Development Cost | Cost | Low | Quoted (three rows) and linked |
| `/news/us-stablecoin-legislation`, `/comparison/cbdc-vs-stablecoin` | News / comparison | Informational | Low | Not linked (primary sources used; known accuracy issues in the payment-gateway package 05) |
| `/services/blockchain-development-finance` (legacy) | Blockchain for Financial Services | Duplicate of the finance hub | Low with this page | Not linked; finance-service package recommends 301 to the hub |

## 3. Inbound links to `/services/blockchain-consulting-banks`

| # | Where | How it is produced | Anchor | Action |
|---|---|---|---|---|
| 1 | `/industries/blockchain-development-finance` "Related Services for Financial Institutions" | `content/blockchain-development-finance-seo/11-page-content.md` (compiled JSON) | "Blockchain consulting for banks: digital asset strategy, use-case selection and board-level business cases" | None; description matches the new page |
| 2 | Same page, FAQ "Do you also build for fintech startups…" | Same source | "blockchain consulting for banks" | None |
| 3 | `/services/blockchain-consulting` "Who this consulting is for" callout | `content/blockchain-consulting-seo/08-new-blockchain-consulting-page-content.md` | "blockchain consulting for banks" ("…digital assets, tokenized deposits or custody…") | None; matches |
| 4 | `/solution` (×2: decision list "Banks:" and industry list) | `content/blockchain-solutions-hub-seo/08-…` | "blockchain consulting for banks" / "Blockchain consulting for banks" | None |
| 5 | `data/industries.js` ~579 (legacy finance copy, superseded by the content page) | Data file | "Blockchain consulting for banks" | None |
| 6 | `/services` listing pages and related-card blocks | Generated from `data/services.ts` (the legacy title "Blockchain Consulting for Banks — Digital Asset Strategy and Implementation") | Legacy title | Optional: shorten the legacy `title` so cards read "Blockchain Consulting for Banks" (owner) |
| 7 | `data/md-services.js` ~326, legacy `md/**` briefs | Old `/blockchain-consulting-banks/` URL, not rendered | — | None |

No nav or footer link. Recommended inbound additions are in file 09 §6.

## 4. Keyword ownership (bank cluster)

| Keyword | Owner |
|---|---|
| blockchain consulting for banks; digital asset strategy for banks; bank digital asset consulting; credit union digital asset strategy; tokenized deposit or stablecoin decision; bank crypto custody strategy; blockchain vendor due diligence for banks; GENIUS Act readiness for banks | **This page** |
| blockchain development for financial services; blockchain for financial services; tokenized deposits / settlement builds; blockchain in capital markets | `/industries/blockchain-development-finance` |
| blockchain consulting services; blockchain feasibility | `/services/blockchain-consulting` |
| enterprise blockchain for banking; interbank settlement use cases | `/services/enterprise-blockchain-banking` |
| fintech blockchain development | `/industries/blockchain-development-fintech` |

## 5. Issues found on other pages (not actioned)

1. **Duplicate legacy record:** `data/services.ts` ~3105 repeats this slug verbatim (not rendered). Same treatment as earlier packages: left in place; owner may delete it. Also `data/md-services.js` ~326.
2. **`/services/enterprise-blockchain-banking`:** unsourced and partly outdated figures — "Banks have spent $10B+", "JPMorgan Onyx processes $1B+ daily" (Onyx rebranded Kinexys in Nov 2024), "20–40% reduction in liquidity buffers", "$875M freed / $39M saving", "4 minutes on Polygon", "T+2 settlement" (US moved to T+1 in May 2024), "Contour, WeTradeGo and Marco Polo are live" (Marco Polo entered insolvency in 2023 and Contour announced closure in 2024 — verify before editing), SWIFT "exploring". Needs its own package; recommend upgrading it next in the banking cluster.
3. **Finance industry page:** the finance-service package (README "Issues found") already flagged NDA and "fixed-scope proposal" wording; still present on 8 Dec 2026 per that package. Not re-checked line by line here.
4. **Finance page bank-permissions H3** (`content/blockchain-development-finance-seo/11-page-content.md` ~138–140) omits IL 1186, IL 1188, the Fed's August 2025 sunset and December 2025 9(13) statement, and the July 2025 safekeeping statement. Optional one-sentence update linking here: "For a charter-by-charter view and the full 2025–2026 timeline, see [blockchain consulting for banks](/services/blockchain-consulting-banks#what-changed-for-banks-in-2025-and-2026)."
5. **Brief correction for the owner:** the task brief described a "Fed withdrawal of novel activities program April 2025". The record is two separate actions: on 24 Apr 2025 the Fed withdrew SR 22-6 and SR 23-8 (and the agencies withdrew the 2023 joint statements); on 15 Aug 2025 it sunset the Novel Activities Supervision Program and rescinded SR 23-7. The page states both correctly.
