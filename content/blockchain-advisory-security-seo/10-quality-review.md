# 10 — Quality Review

**Reviewed:** `08-recommended-page-draft.md`, `11-page-content.md`, `registration.json`, the generated images and a scratch dry-run build of the page JSON, 5 December 2026.

## 1. What was produced (no shared files edited)

| File | Content |
|---|---|
| `content/blockchain-advisory-security-seo/` | Files 01–11, `10-images.md` (written by the generator), README, `registration.json` |
| `scripts/content-images/pages/blockchain-advisory-security.mjs` | 9 images (hero, 7 section diagrams, OG); earlier draft's figures corrected and a ten-checks diagram added |
| `public/images/blockchain-advisory-security/` | 8 diagrams as 3840×2160 lossless WebP + `-1920` copies; OG 1200×630. Folder holds only the 17 files referenced (no stale images from earlier runs) |

Not edited: `scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, `config/*`, `nav-config.ts`, `app/`, the other pillar folders. No build, commit or deploy.

## 2. Verification run (5 Dec 2026)

| Check | Result |
|---|---|
| Dry run of `build.mjs` (scratch copy, `PAGES = [registration.json]`, output to scratch `data/content-pages/`) | **18 sections, 12 FAQs**; Related → `related`, FAQ → `faq`, closing → `cta` |
| Leftover notes | `[CONFIRM]`/`[VERIFY]`/`[PLACEHOLDER]` = 0 in source and JSON; no NUL markers |
| Image placement | All 7 `images[].heading` values matched H2s; hero + 7 inline images |
| Word count (dry-run JSON) | ~230 hero + ~3,810 body incl. tables; ~680 words of FAQ answers |
| Internal links | 28 destinations incl. /contact, **all 200** on port 3000; children: audit process 5, consulting 6, solutions 3, technologies 3, hire 6; sibling pillars 2 each; the page itself 404 until registered |
| External citations | 17; 11 opened today, the rest re-used from the 5 Dec 2026 engineering and web3 fact-checks or confirmed by search (file 06) |
| Prices | Every figure traced to a site page (file 05 §3); 6 conflicts between existing pages flagged |
| Child keyword phrases | 0 uses of "blockchain consulting services", "blockchain advisory services" (alone), "smart contract audit services" |
| Unapproved company claims | None (no NDA, method names, SLA, certifications, clients, audit counts, post-launch price) |
| British spelling | 0 in page copy and the diagram module |
| Images | 9 generated; all 9 opened and checked for layout and text |

## 3. SEO SCORE (editorial rubric, not a tool score)

"Before" = current state: the nav heading links to a 404; nothing can rank.

| Criterion | Max | Before | After | Justification |
|---|---|---|---|---|
| Search intent & coverage | 20 | 0 | 18 | Router for nav visitors, definition, losses, strategy, architecture, audit readiness, keys, IR, compliance, hiring, costs; −2 no verified client proof |
| Keyword & on-page | 15 | 0 | 12 | Primary in title, H1, first sentence, H2 #1, FAQ #1; child phrases avoided; −3 SERP dominated by audit firms and Big-4 hubs, and "advisory" overlaps the consulting child's secondary |
| Depth & originality | 15 | 0 | 13 | Four-way work table, failure-type table, audit-budget table, opsec checklist, compliance table, ten checks, 8 original diagrams |
| E-E-A-T & accuracy | 15 | 0 | 12 | CertiK report + dashboard, TRM, Immunefi, FinCEN, NYDFS, ESMA, EC, OpenZeppelin, SEAL; dated; honest independence statement; −3 no named clients, certifications or team bios |
| Structure & AEO | 10 | 0 | 9 | Definition sentence, at-a-glance, 9 tables, two ordered lists, 12 standalone FAQ answers |
| Internal linking | 10 | 1 | 9 | 28 destinations, each child ≥3; −1 inbound links pending |
| Structured data & technical | 5 | 0 | 4 | Service + BreadcrumbList + FAQPage from template; −1 not render-checked |
| Conversion | 5 | 0 | 5 | Two CTAs, fixed-price review offer, "not the right fit", three-step close |
| Freshness | 5 | 0 | 5 | Figures to 4 Dec 2026; rules current to 5 Dec 2026 |
| **Total** | **100** | **1** | **87** | |

### Scorecard vs competitors (file 02, same rubric)

| Criterion | ScienceSoft | Sigma Prime | Protiviti | Petronella | New page |
|---|---|---|---|---|---|
| Intent | 15 | 11 | 9 | 7 | 18 |
| Keyword/on-page | 12 | 9 | 8 | 7 | 12 |
| Depth | 10 | 9 | 5 | 3 | 13 |
| E-E-A-T | 12 | 8 | 10 | 8 | 12 |
| Structure/AEO | 7 | 7 | 4 | 3 | 9 |
| Internal links | 5 | 5 | 5 | 4 | 9 |
| Technical | 4 | 4 | 3 | 3 | 4 |
| Conversion | 5 | 4 | 1 | 4 | 5 |
| Freshness | 0 | 1 | 2 | 1 | 5 |
| **Total** | **70** | **58** | **47** | **40** | **87** |

ScienceSoft keeps the edge on certifications (ISO 27001), awards and 11 success stories; Sigma Prime on specialist opsec credibility. The new page leads on routing, scoped prices, dated loss data and the operational/compliance scope.

## 4. Fixes applied to the earlier (unverified) draft

1. Removed the hero bullet and CTA line promising a **mutual NDA** (would have published despite `[CONFIRM]`).
2. "We never audit code we wrote" → approved wording "We do not audit our own code for launch"; "1,000+ projects" added.
3. Q3 2026 updated to CertiK's revised **$1.28B / 255**; ForkLog's "$9.2B record" replaced with the dashboard's October adjusted $3.72B / 96.
4. Binance facts re-verified and attribution separated (Binance's statement vs TRM/Chainalysis).
5. Incident table rebuilt by failure type; Bybit row dropped (lead example on the architecture child); Kelp figure aligned to LayerZero (~$290M).
6. Admin-keys FAQ rewritten (was near-verbatim from the architecture child).
7. Invented four-stage model with durations replaced with the consulting page's published four steps.
8. Removed all `[CONFIRM]` sentences (audit partners, opsec pricing, out-of-hours support) and the "$3,000–$15,000 a month on a structured SLA" row.
9. Audit cost table now uses only site cost-guide rows with sources; Sherlock moved to research files.
10. NYDFS, MiCA and DORA sources replaced with primary or official pages; CCSS link to the standard page.
11. Added: four-way "advisory / security engineering / audit / incident response" table, five child H3s, bug bounty H3, ten-checks diagram, "not the right fit" with SEAL 911 first, sibling pillar paragraph.
12. US spelling ("prioritized", "authorization", "organization").

## 5. Suggested company claims (NOT on the page; for the company to confirm)

- Number of projects within the 1,000+ that went through an independent audit, and the audit firms you have prepared code for (named only with their permission).
- A named or anonymized engagement with a verifiable outcome (e.g. findings reduced between pre-audit review and audit) — the largest E-E-A-T gap against ScienceSoft.
- Whether operational security / key-management reviews are offered as a standalone service, and a published price range.
- Whether you offer incident-response support outside business hours, and on what terms (no response-time SLA is implied today).
- Security certifications held by the company or team (e.g. ISO 27001, OSCP, CISSP) and named reviewers' bios.
- Third-party ratings (e.g. Clutch) if they exist.

## 6. Unresolved issues

- Page not registered; the nav heading points to a 404 until it is.
- Audit-price conflicts between three cost guides and the audit-process child's "no reliable price list" stance (file 05 §3).
- Legacy "every contract independently audited" trust lines and the `blockchain-services.ts` "Blockchain Security Audits" card read as guarantees (file 05 §4).
- Bitget cause rests on a secondary report of Bitget's statement (Medium confidence).
- CertiK dashboard figures are live and may be revised again.
- No render check; Core Web Vitals not measured.

## 7. Re-verify dates

| Item | When |
|---|---|
| CertiK dashboard (Q3, October, full-year 2026); Chainalysis 2026 report | January 2027 |
| Binance investigation updates and any official attribution | Monthly |
| GENIUS Act effective date and implementing rules | Before 18 Jan 2027 |
| CCSS version; Defender successor tools | Quarterly |
| Cost-guide prices | Whenever a cost guide or child page changes |
| Search Console review | 8–12 weeks after deploy |
