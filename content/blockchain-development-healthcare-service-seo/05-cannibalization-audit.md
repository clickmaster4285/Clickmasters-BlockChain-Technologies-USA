# 05 — Cannibalization Audit

**Checked:** 8 December 2026 against the local sitemap (552 paths, every one fetched from http://192.168.88.38:3000 and searched for links to this URL), `data/services.ts`, `data/industries.js`, `data/content-pages/*.json`, `components/landing/nav-config.ts`, `components/landing/Audience.tsx`, `config/*`, `lib/related-links.ts` and the earlier packages `content/blockchain-development-healthcare-seo/` and `content/healthcare-data-exchange-blockchain-seo/`.

## 1. Decision: not distinct. Recommend a 301 to the industry pillar

The question was whether `/services/blockchain-development-healthcare` can own a search intent that neither `/industries/blockchain-development-healthcare` nor `/services/healthcare-data-exchange-blockchain` owns. It cannot.

**Evidence**

1. **Same slug, same topic, same queries.** Both URLs end in `blockchain-development-healthcare`. The industry page's primary keyword is "blockchain development for healthcare" (title, H1, first sentence). The only head terms left for a service-labelled variant ("healthcare blockchain development company", "healthcare blockchain development services", "blockchain for healthcare services") are the same commercial intent: a buyer looking for a vendor to build a healthcare ledger.
2. **The SERP does not split them.** Searches run 8 December 2026 for "healthcare blockchain development company services" returned one page per vendor covering services and use cases together (Abto Software `/blockchain-development-healthcare`, QArea `/industries/healthcare/blockchain`, Mobisoft `/services/healthcare-blockchain-services`, SoluLab `/blockchain-in-healthcare/`), plus Clutch directory pages. No vendor ranks separate "industry" and "service" pages for the same healthcare term. "blockchain development healthcare" and "blockchain for healthcare services" returned research literature (arXiv, PMC, BMC Medicine, BCG, EY), i.e. informational intent the industry page already serves with its deployment-status and failure-mode sections. Search-tool results, not verified Google positions.
3. **Content overlap is total.** Every topic on the legacy page (consent, trials, DSCSA, credentialing, devices, PHI off-chain, both FAQs) already has a sourced section on the industry page (file 01, coverage table). The legacy page adds nothing except unsourced figures.
4. **The one narrower intent is already taken.** Exchange-layer queries (TEFCA, FHIR, consent registry, record locator, audit anchoring) belong to `/services/healthcare-data-exchange-blockchain` (its file 05 §1 and §3). Manufacturing-side queries belong to `/services/blockchain-development-pharmaceutical` and `/services/blockchain-medical-device-manufacturer`.
5. **Repositioning was considered and rejected.** Possible angles and why each fails:
   - "Healthcare blockchain app development" (patient-facing apps, wallets): weak demand signal, and patient-held wallets for PHI conflict with the industry page's positioning (PHI never on-chain, organizations as members).
   - "HIPAA-compliant blockchain": the term asserts compliance as a software property, which the owner's rules prohibit; the industry page already answers "Is blockchain HIPAA compliant?".
   - "Healthcare blockchain consulting": owned by `/services/blockchain-consulting` plus the industry page's assessment stage.
   - "Clinical trial blockchain": owned by the industry page H3 and the (illustrative) case study; a third page would split it further.
6. **Precedent.** The finance, insurance and supply chain industry packages made the same recommendation for their `/services/blockchain-development-<industry>` twins (each README, "Cannibalization"). The data-exchange package (§1, §5.1) and the industry package (README, Key findings 4) both already recommended this exact 301.
7. **Inbound equity is small and internal.** No nav item, no footer link, no homepage card. Inbound links are the industry page itself, one content-page paragraph, the paginated `/services` listing and auto-generated related cards (§3). The legacy page has no sources or unique content that would earn external links.

**Decision:** 301 `/services/blockchain-development-healthcare` → `/industries/blockchain-development-healthcare`. Owner to apply. Nothing registered, no redirect added, `data/services.ts` untouched.

## 2. Related pages

| Page | Live title (8 Dec 2026) | Overlap with this URL | Resolution |
|---|---|---|---|
| `/industries/blockchain-development-healthcare` (registered content page; nav "Healthcare") | Blockchain Development for Healthcare \| Clickmasters | Total: same intent, same topics, same FAQs | **Redirect target.** Remove its own link to this URL |
| `/services/healthcare-data-exchange-blockchain` (registered) | Healthcare Data Exchange Blockchain Systems \| Clickmasters | Low (consent/exchange line only) | Keep; it does not link here |
| `/services/blockchain-development-pharmaceutical` (legacy; **defined twice** in `data/services.ts`, ~3572 and ~4980) | Blockchain for Pharmaceutical Manufacturers \| Clickmasters | Low: DSCSA | Keep; its auto related cards link here (§3) |
| `/services/blockchain-medical-device-manufacturer` (legacy) | Blockchain for Medical Device Manufacturers \| Clickmasters | Low: UDI | Keep. Its unrendered `internalLinks` field lists `/blockchain-development-healthcare/` |
| `/services/healthcare-token-burn-mechanisms` (legacy) | Concentrated Liquidity Healthcare Tokenomics \| Clickmasters | None (DeFi topic with a healthcare label) | Separate 301 to `/services/token-burn-mechanisms` already recommended in that package |
| `/case-studies/case-study-clinical-trial-blockchain` | Clinical Trial Ledger: Illustrative Case | Low | Unchanged |
| `/case-studies/case-study-supply-chain-blockchain-pharma` | Pharma supply chain case | Low | Unchanged |
| `/services/blockchain-for-healthcare`, `/blockchain-development-healthcare` | 404 | — | Not live, not linked. No action |
| `/hire/top-blockchain-use-cases-healthcare` | 404 (entry exists in `data/hire.js`) | — | Already reported in the data-exchange package |

## 3. Inbound links to `/services/blockchain-development-healthcare`

From a full crawl of the 552 sitemap paths plus a source grep. See README §"Internal links to repoint" for the action on each.

| # | Where | How it is produced | Anchor |
|---|---|---|---|
| 1 | `/industries/blockchain-development-healthcare` | Hand-written: `content/blockchain-development-healthcare-seo/11-page-content.md` line ~246 (compiled to `data/content-pages/blockchain-development-healthcare.json`); same line in `data/industries.js` ~1853 (legacy entry, feeds cards) | "Blockchain for healthcare services" |
| 2 | `/services/enterprise-blockchain-solutions` | Hand-written: `content/enterprise-blockchain-solutions-seo/05-new-enterprise-blockchain-content.md` ~269 (compiled to `data/content-pages/enterprise-blockchain-solutions.json`) | "blockchain for healthcare" |
| 3 | `/services`, `/services/page/2` … `/services/page/6` | Service listing generated from `data/services.ts` (the full-index link list appears on every listing page) | "Blockchain for Healthcare" |
| 4 | Related-card blocks on `/services/blockchain-development-pharmaceutical`, `/services/blockchain-data-marketplace-platform`, `/locations/blockchain-development-detroit`, `/comparison/on-chain-vs-off-chain`, `/comparison/on-chain-vs-off-chain-storage`, `/templates/blockchain-analytics-templates` | `components/RelatedLinks.tsx` via `lib/related-links.ts` topic matching over `data/services.ts` | "Blockchain for Healthcare — Patient Data, Clinical Trials, and Pharma Supply Chain" |
| 5 | Unrendered `internalLinks` arrays in `data/services.ts` (~4390, ~4607, ~6771, ~7415, ~7789) | Old-URL format `/blockchain-development-healthcare/`; not rendered by any component | — |
| 6 | Planning docs only (not rendered): `content/blockchain-solutions-hub-seo/01, 04, 10`, `content/enterprise-blockchain-solutions-seo/02, 07`, `md/CLICKMASTERS_CONTENT_STYLE_GUIDE.md` ~425 | Markdown | — |

Not linked from: `components/landing/nav-config.ts` (nav "Healthcare" already points to the industry page), the footer, `components/landing/Audience.tsx` (already the industry page), `config/topic-clusters.ts`, the healthcare data exchange page.

**Sitemap:** listed in `sitemap-services.xml`. Adding the key to `config/content-redirects.json` removes it automatically (`lib/sitemap.ts` excludes redirected paths). Nothing else in the code reads that file except `middleware.ts`, so the listing and related cards (rows 3–4) keep linking to the redirected URL unless the entry is also removed from `data/services.ts` or those generators are taught to skip redirected paths.

## 4. Keyword ownership (healthcare cluster)

| Keyword | Owner |
|---|---|
| blockchain development for healthcare; healthcare blockchain development company / services; blockchain for healthcare; healthcare blockchain use cases; healthcare blockchain cost | `/industries/blockchain-development-healthcare` |
| healthcare data exchange blockchain; TEFCA and blockchain; consent registry; record locator; healthcare audit trail blockchain | `/services/healthcare-data-exchange-blockchain` |
| pharmaceutical manufacturer blockchain; DSCSA manufacturing records | `/services/blockchain-development-pharmaceutical` (supply-chain side: `/industries/blockchain-development-supply-chain`) |
| medical device blockchain; UDI records | `/services/blockchain-medical-device-manufacturer` |
| clinical trial blockchain (illustrative proof) | industry page H3 + `/case-studies/case-study-clinical-trial-blockchain` |
| `/services/blockchain-development-healthcare` | **None — redirect** |

## 5. Issues found on other pages (not actioned)

1. **Industry page links to its own duplicate.** `/industries/blockchain-development-healthcare` "Related Services for Healthcare Teams" opens with "Blockchain for healthcare services" → this URL, sending pillar equity to the near-duplicate. Replace with `/services/healthcare-data-exchange-blockchain` (anchor "Healthcare data exchange on blockchain") — the pillar currently links to the data-exchange page only once, from the consent H3.
2. **Industry page still renders NDA and fixed-scope claims** (checked live 8 Dec 2026): trust bullet "Mutual NDA before the first call"; closing CTA "with a mutual NDA signed before the call"; "We give a fixed-scope proposal after discovery" (cost section); comparison row "Published starting ranges and a fixed-scope proposal after discovery"; CTA step "You receive a fixed-scope proposal". All five break the owner's rules and were already flagged by the data-exchange package (its §5.4); still unfixed.
3. **Industry page cost table** shows Clickmasters price ranges ($15,000–$30,000 assessment through $430,000 network, plus running costs) and points to `/cost/enterprise-blockchain-cost` for line items; confirm the figures match that page.
4. `data/services.ts` defines `blockchain-development-pharmaceutical` twice (~3572, ~4980).
5. `/services/healthcare-token-burn-mechanisms` is an unrelated tokenomics page with a healthcare title (301 already recommended elsewhere).
