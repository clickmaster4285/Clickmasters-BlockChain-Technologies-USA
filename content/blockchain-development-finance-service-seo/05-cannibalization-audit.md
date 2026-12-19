# 05 — Cannibalization Audit

**Checked:** 8 December 2026 against the local sitemap (552 paths, every one fetched from http://192.168.88.38:3000 and searched for `href="/services/blockchain-development-finance"`), `data/services.ts`, `data/industries.js`, `data/content-pages/*.json`, `components/landing/nav-config.ts`, `components/landing/Audience.tsx`, `config/*`, `lib/sitemap.ts`, and the earlier packages `content/blockchain-development-finance-seo/`, `content/blockchain-development-fintech-seo/`, `content/crypto-payment-gateway-development-seo/`, `content/crypto-exchange-aml-compliance-seo/`, `content/enterprise-blockchain-solutions-seo/` and `content/blockchain-solutions-hub-seo/`.

## 1. Decision: not distinct. Recommend a 301 to the industry pillar

The question was whether `/services/blockchain-development-finance` can own a search intent that `/industries/blockchain-development-finance`, `/industries/blockchain-development-fintech` and the finance-related service pages do not. It cannot.

**Evidence**

1. **Same slug, same topic, same queries.** Both URLs end in `blockchain-development-finance`. The industry page's primary keyword is "blockchain development for financial services" (title "Blockchain Development for Financial Services", H1, first sentence). The legacy title is "Blockchain for Financial Services" — one word shorter, same head term. The finance industry package already rated this "high overlap (main issue)" and recorded "blockchain for financial services" as contested (its 05 §2 and §3.1, README Key findings 3).
2. **The SERP does not split them.** Search-tool results (8 Dec 2026) for "blockchain development for financial services company" return one page per vendor or consultancy covering services and use cases together (EY "Blockchain services" under `/industries/financial-services/`, IBM `/blockchain/industries/financial-services`, Deloitte blockchain services, PixelPlex fintech blockchain development, ELEKS). No vendor ranks a separate "industry" page and "service" page for the same finance term. "blockchain development finance" returns development-finance literature (World Bank, IDOS, OECD, UNDP, CGD), a Packt book titled *Blockchain Development for Finance Projects*, and vendor articles: mixed or off-target intent, best served (if at all) by the industry page's informational sections. Search-tool results, not verified Google positions.
3. **Content overlap is total.** Every topic on the legacy page (settlement, reconciliation, securities tokenization under Reg D/A+/CF, distributions, trade finance, institutional DeFi, AML from day one, both FAQs) already has a sourced section on the industry page (file 01, coverage table). The only things the legacy page adds are unsourced figures ("10 business days → 4 minutes, $1.2M", "$45 → $0.08", "T+3 → same-session"), "compliant" claims and one passing mention of ATS secondary trading (README merge note).
4. **Every narrower angle is already owned.**
   - Consumer fintech, neobank features, payment apps, crypto-backed lending → `/industries/blockchain-development-fintech` (the finance page's at-a-glance card and FAQ already send them there).
   - Bank strategy and use-case selection → `/services/blockchain-consulting-banks`; permissioned interbank networks → `/services/enterprise-blockchain-banking`.
   - Merchant crypto payments → `/services/crypto-payment-gateway-development`.
   - AML/KYC builds → `/services/crypto-exchange-aml-compliance`, `/services/crypto-exchange-kyc-aml`.
   - DeFi protocols → `/services/defi-development-company` and the DeFi cluster.
   - Tokenization → `/services/asset-tokenization-platform`, `/services/real-estate-tokenization-platform`, `/cost/asset-tokenization-cost`.
   - Private markets → `/services/blockchain-private-equity-venture-capital`; P2P lending → `/services/blockchain-p2p-lending-platform`.
5. **Repositioning was considered and rejected.**
   - "Financial services blockchain development company / services": the same commercial buyer as the industry page; Pillar keywords stay on the pillar (nav pillar rule).
   - "Blockchain for banks": split already between consulting-banks and enterprise-blockchain-banking; a third page would split it further.
   - "Trade finance blockchain": thin and declining demand after we.trade and Marco Polo closed (industry failure mode 1); covered by an industry H3.
   - "Institutional DeFi": covered by the industry H3 and the DeFi cluster; a separate page would compete with `/services/defi-development-company`.
   - "FinCEN-compliant / SEC-compliant blockchain": asserts compliance as a software property, which the owner's rules prohibit.
   - "Development finance blockchain" (aid, multilateral banks): a different audience (World Bank, UNDP); no service offer behind it, and the URL would still read as a duplicate.
6. **Precedent.** The finance industry package recommended this exact 301 (or repositioning, now rejected above). The healthcare, insurance and supply chain packages made the same call for their `/services/blockchain-development-<industry>` twins; `/services/blockchain-development-healthcare` was concluded "not distinct → 301" on 8 Dec 2026.
7. **Inbound equity is small and internal.** No nav item, no footer link, no homepage card, and neither industry page links here. Inbound links are one hand-written paragraph on `/services/enterprise-blockchain-solutions`, the paginated `/services` listing, and auto-generated related cards (§3). The legacy page has no sources or unique content that would earn external links.

**Decision:** 301 `/services/blockchain-development-finance` → `/industries/blockchain-development-finance`. Owner to apply. Nothing registered, no redirect added, `data/services.ts` untouched.

Why the finance page and not the fintech page: the legacy page is institutional (interbank reconciliation, securities tokenization, trade finance, institutional DeFi, "a US financial institution" in the AML FAQ). Only "crypto payment gateways" in the featured answer is a fintech topic.

## 2. Related pages

| Page | Live title (8 Dec 2026) | Overlap with this URL | Resolution |
|---|---|---|---|
| `/industries/blockchain-development-finance` (registered content page; nav "Finance"; homepage audience card) | Blockchain Development for Financial Services \| Clickmasters | Total: same intent, same topics, same two FAQs | **Redirect target.** Does not link here (no action) |
| `/industries/blockchain-development-fintech` (registered) | Blockchain Development for FinTech \| Clickmasters | Low (payment gateway mention only) | Keep; does not link here |
| `/services/blockchain-consulting-banks` (legacy; **defined twice** in `data/services.ts`, ~3234 and ~4642) | Blockchain Consulting for Banks \| Clickmasters | Low (bank strategy) | Keep. Unrendered `internalLinks` list `/blockchain-development-finance/` |
| `/services/enterprise-blockchain-banking` (legacy, ~10362) | Enterprise Blockchain for Banking \| Clickmasters | Low (interbank networks) | Keep. Unrendered `internalLinks` list `/blockchain-development-finance/` |
| `/services/crypto-payment-gateway-development` (registered; **three** `data/services.ts` entries ~1762, ~9714, ~11827) | Crypto Payment Gateway Development \| Clickmasters | Low | Keep |
| `/services/crypto-exchange-aml-compliance` (registered) | Crypto Exchange AML Compliance Systems \| Clickmasters | Low (AML FAQ) | Keep |
| `/services/defi-development-company` (registered) | DeFi Development Company \| Clickmasters | Low (institutional DeFi bullets) | Keep |
| `/services/asset-tokenization-platform` (registered) | Asset Tokenization Platform Development \| Clickmasters | Low-medium (tokenization bullets) | Keep |
| `/services/blockchain-p2p-lending-platform` (legacy) | Blockchain for Peer-to-Peer Lending Platforms \| Clickmasters | None | Keep |
| `/case-studies/case-study-blockchain-settlement-financial-services` (registered) | Blockchain Settlement Case Study: $1.86M Saved a Year, 10 Business Days to 4 Minutes | Low; origin of the "10 business days → 4 minutes" figure | Unchanged here; see §5.3 |

## 3. Inbound links to `/services/blockchain-development-finance`

From a full crawl of the 552 sitemap paths plus a source grep. See README §"Internal links to repoint" for the action on each.

| # | Where | How it is produced | Anchor |
|---|---|---|---|
| 1 | `/services/enterprise-blockchain-solutions` | Hand-written: `content/enterprise-blockchain-solutions-seo/05-new-enterprise-blockchain-content.md` line ~245 (compiled to `data/content-pages/enterprise-blockchain-solutions.json`) | "blockchain for financial services" |
| 2 | `/services`, `/services/page/2` … `/services/page/6` | Service listing generated from `data/services.ts` (card on `/services`; full-index link list on every listing page) | "Blockchain for Financial Services" |
| 3 | Related-card blocks on `/services/blockchain-private-equity-venture-capital`, `/services/blockchain-development-supply-chain`, `/process/asset-tokenization-legal-structure`, `/glossary/regulatory-glossary`, `/listicles/blockchain-partner-law-firms`, `/case-studies/case-study-blockchain-government-procurement`, `/comparison/blockchain-telecom-5g-networks` | `components/RelatedLinks.tsx` via `lib/related-links.ts` topic matching over `data/services.ts` | "Service · Blockchain for Financial Services" |
| 4 | Unrendered `internalLinks` arrays in `data/services.ts` (~3240 and ~4648 consulting-banks ×2, ~3355 and ~4763 insurance-solutions ×2, ~6021 p2p-lending, ~7322 Fort Lauderdale, ~7414 West Palm Beach, ~10367 enterprise-blockchain-banking) | Old-URL format `/blockchain-development-finance/`; not rendered by any component | — |
| 5 | Planning docs only (not rendered): `content/blockchain-solutions-hub-seo/01` ~85, `10` ~58; `content/enterprise-blockchain-solutions-seo/02` ~83, `07` ~30; `md/CLICKMASTERS_CONTENT_STYLE_GUIDE.md` ~422; legacy `md/**` briefs (old `/blockchain-development-finance/` format, ~60 lines) | Markdown | — |

Not linked from: `components/landing/nav-config.ts` (nav "Finance" ~284 already points to the industry page), the footer, `components/landing/Audience.tsx` (~31, already the industry page), `config/topic-clusters.ts`, either industry page, or any registered finance-related service page.

**Sitemap:** listed in `sitemap-services.xml`. Adding the key to `config/content-redirects.json` removes it automatically (`lib/sitemap.ts` ~170 excludes redirected paths). Nothing else reads that file except `middleware.ts`, so the listing and related cards (rows 2–3) keep linking to the redirected URL unless the entry is also removed from `data/services.ts` or those generators are taught to skip redirected paths.

## 4. Keyword ownership (finance cluster)

| Keyword | Owner |
|---|---|
| blockchain development for financial services; blockchain for financial services; financial services blockchain development company / services; blockchain development finance; blockchain in capital markets; tokenized deposits / settlement; blockchain trade finance | `/industries/blockchain-development-finance` |
| fintech blockchain development; stablecoin payments for fintech apps; crypto-backed lending products | `/industries/blockchain-development-fintech` |
| blockchain consulting for banks | `/services/blockchain-consulting-banks` |
| enterprise blockchain for banking; permissioned interbank network | `/services/enterprise-blockchain-banking` |
| crypto payment gateway development | `/services/crypto-payment-gateway-development` |
| crypto exchange AML compliance; KYC/AML builds | `/services/crypto-exchange-aml-compliance`, `/services/crypto-exchange-kyc-aml` |
| asset / fund tokenization platform | `/services/asset-tokenization-platform` (+ `/cost/asset-tokenization-cost`) |
| DeFi development | `/services/defi-development-company` |
| `/services/blockchain-development-finance` | **None — redirect** |

## 5. Issues found on other pages (not actioned)

1. **Finance industry page still renders NDA and fixed-scope claims** (checked live 8 Dec 2026), against the owner's rules — see README "Issues found on the industry pages" for lines and replacements. Same on the fintech page.
2. `data/services.ts` defines `blockchain-consulting-banks` twice (~3234, ~4642), `blockchain-insurance-solutions` twice (~3350, ~4758) and `crypto-payment-gateway-development` three times (~1762, ~9714, ~11827).
3. **Settlement case study framing is inconsistent.** The legacy page's "10 business days → 4 minutes, $1.2M annual saving" matches `/case-studies/case-study-blockchain-settlement-financial-services`, which now says $1.86M (title, H1, image alt: "$2,058,000 to $194,112") — the two figures disagree. The finance industry page links it as an "illustrative cross-border settlement scenario" (`11-page-content.md` ~102), but the compiled case study page (`data/content-pages/case-study-blockchain-settlement-financial-services.json`) contains no "illustrative", "composite" or "hypothetical" label and its title reads as a client result. Either label it illustrative on the page itself or change the industry page's anchor; no figure from it should be presented as a client outcome.
