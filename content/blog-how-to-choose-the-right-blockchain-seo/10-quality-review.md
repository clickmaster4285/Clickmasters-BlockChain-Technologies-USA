# 10 — Quality Review

**Reviewed:** `11-page-content.md`, `08-recommended-page-draft.md`, `registration.json`, the generated images and a scratch dry-run build of the page JSON, 5 December 2026.

## 1. What was produced (no shared files edited)

| File | Content |
|---|---|
| `content/blog-how-to-choose-the-right-blockchain-seo/` | Files 01–11, `10-images.md` (written by `generate.mjs`), README, `registration.json` |
| `scripts/content-images/pages/blog-how-to-choose-the-right-blockchain.mjs` | 8 images (hero, 6 section diagrams, OG); `slug: "blogs/how-to-choose-the-right-blockchain"` |
| `public/images/blogs/how-to-choose-the-right-blockchain/` | 7 images as 3840×2160 lossless WebP + `-1920` copies; OG 1200×630 |

Not edited: `scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, `data/blogs.ts`, `config/*`, `nav-config`, `app/`, `components/`, `lib/`, other content folders. No `next build`, no commit.

## 2. Verification run (5 Dec 2026)

| Check | Result |
|---|---|
| Dry run of `build.mjs` (scratch copy, `PAGES = [registration.json]`, output to scratch dir) | **13 sections, 11 FAQs**; FAQ → `faq`, Related → related list, closing → CTA |
| Leftover notes | `[CONFIRM]`/`[VERIFY]`/editor notes: 0 in source and JSON |
| Image placement | All 6 `images[].heading` values matched (startsWith); hero + OG + 6 inline images in the JSON |
| Word count (markdown, tables included) | Hero ~200 + body ~4,150 (incl. Related, CTA) + FAQ ~620 ≈ **4,950** → 21 min. Running prose excluding tables/Related/CTA ≈ 3,700 |
| Snippet | 54 words, bold, first paragraph |
| Internal links | 60 links, 40 destinations; all 200 on production (local dev server on :3000 not running, curl exit 7) |
| External links | 14; all 200 except DLA Piper (429 to curl; read via WebFetch) |
| Anchors | Six exact anchors once each, first occurrence in hero/H2 1; 2–3 links per target (file 09 §4) |
| Images | All 8 opened at 1920 and checked; use-case diagram redrawn as a dot matrix after overlapping arrows; OG accent made neutral |
| Forbidden words / rejected claims | 0 / 0 (British spelling appears only inside the verbatim EDPB quote) |
| Lengths | meta.title 42 (57 with suffix), description 154, excerpt 153 |

## 3. SEO SCORE (editorial rubric, not a tool score)

"Before" = no page exists; the nearest site page is the /technologies hub's "How to choose a blockchain platform" H2 (file 05 §2).

| Criterion | Max | Before | After | Justification |
|---|---|---|---|---|
| Search intent & coverage | 20 | 0 | 18 | Need-it test, model choice, nine criteria, scoring, dated profiles, use cases, process, mistakes, partner; −2 no head-to-head ranking (by design, owned by comparisons) |
| Keyword & on-page | 15 | 0 | 13 | Primary in title, H1, snippet, URL, alt; commercial phrases out of headings; −2 no volume data, "2026" in title needs yearly refresh |
| Depth & originality | 15 | 0 | 14 | Weighted worksheet with gates and sensitivity check, exit-risk criterion with 2026 shutdowns, dated compliance status, 6 original diagrams |
| E-E-A-T & accuracy | 15 | 0 | 13 | EDPB, ESMA, OCC primary sources; ethereum.org, Besu docs; prices traced; −2 team byline, no verified case study |
| Structure & AEO | 10 | 0 | 9 | Bold answer, 5 tables, ordered lists, 11 standalone FAQs; −1 not render-checked |
| Internal linking | 10 | 0 | 10 | 40 destinations; six targets 2–3× with exact + varied anchors; pillar, hub, 9 chain pages, comparisons, cost, process |
| Structured data & technical | 5 | 0 | 3 | BlogPosting/FAQPage/Breadcrumb recommended; −2 depends on route rendering, not built |
| Conversion | 5 | 0 | 4 | Scoping sprint with price, partner questions → services, CTA; −1 informational by design |
| Freshness | 5 | 0 | 5 | Everything dated to Jun–Dec 2026 |
| **Total** | **100** | **0** | **89** | |

### Scorecard vs ranking articles (file 02, same rubric)

| Criterion | Optimism | PixelPlex | TechTarget | Alchemy | Aurora | Consensys | Comfygen | New post |
|---|---|---|---|---|---|---|---|---|
| Intent | 13 | 15 | 11 | 12 | 10 | 10 | 11 | 18 |
| Keyword/on-page | 11 | 12 | 11 | 11 | 9 | 7 | 11 | 13 |
| Depth | 11 | 11 | 10 | 9 | 6 | 6 | 4 | 14 |
| E-E-A-T | 9 | 8 | 11 | 8 | 6 | 8 | 3 | 13 |
| Structure/AEO | 9 | 7 | 6 | 5 | 5 | 5 | 5 | 9 |
| Internal links | 6 | 7 | 8 | 5 | 4 | 4 | 4 | 10 |
| Technical | 4 | 3 | 4 | 3 | 3 | 3 | 3 | 3 |
| Conversion | 2 | 3 | 1 | 2 | 3 | 2 | 3 | 4 |
| Freshness | 4 | 1 | 3 | 1 | 1 | 0 | 1 | 5 |
| **Total** | **69** | **67** | **65** | **56** | **47** | **45** | **45** | **89** |

Competitors keep advantages in domain authority (TechTarget, Alchemy, Consensys), PixelPlex's longer criteria list (14 items, including tokenomics) and Optimism's use-case fit matrix. The new post leads on method (gates + weights), primary regulatory sources and dated facts. Systango (403) was not scored.

## 4. Issues found and fixed during drafting

1. SEO title with suffix was 69 characters → meta.title shortened to "How to Choose the Right Blockchain in 2026" (57 with suffix).
2. FAQ 9 said "3–11 weeks" → rewritten with /process figures (feasibility + architecture 2–8 weeks; optional PoC 3–6 weeks).
3. Use-case diagram's arrows overlapped → redrawn as a dot matrix (filled = usual model, ring = alternative).
4. OG image singled out "Permissioned" with an accent color → neutral labels so no model looks recommended.
5. Solana Alpenglow finality phrased as a design target, not a measured figure.
6. Added source links for Solana Compass and the Besu documentation in the profiles table.
7. Integration share uses 25–40% (general cost guide) and the conflict is flagged rather than resolved (file 05 §5).

## 5. Suggested company inputs (NOT on the page)

- A named author or reviewer (engineer with role) for the byline.
- One verified, permissioned client example of a platform decision (e.g. "chose Besu over Fabric because…").
- Confirm which PoC length (3–6 or 4–10 weeks) and which integration share (25–40% or 30–50%) is correct, and align /process and the two cost guides.
- Remove or update Quorum as a current option on /cost/enterprise-blockchain-cost.

## 6. Unresolved issues

- **Not registered:** parent must add `registration.json` to `PAGES` in `scripts/content-pages/pages.mjs` (drop `seoTitleWithSuffix` if not used), the import in `data/content-pages/index.ts`, and the `data/blogs.ts` entry (file 09 §6.7); then run `node scripts/content-pages/build.mjs` and render-check.
- Local dev server was not running; links were checked on the production domain.
- Overlap with /technologies on "how to choose a blockchain platform" is moderate until the hub change in file 05 §2 is made.
- Inbound links (first blog, hub, pillar, comparisons, /howto, consulting) not added (shared files; file 09 §6).
- Rejected claims (NDA, $5,000/month support) remain live on other pages (file 05 §5).
- No keyword volume data (Ubersuggest connector needs re-authorization).
- Low-confidence facts kept non-specific: Treasury AML/sanctions rule status (snippet), GENIUS enactment month (search + general), Corda–Solana notary (trade outlet), "no Solana halts found 2025–2026" (absence of evidence).

## 7. Re-verify dates

| Item | When |
|---|---|
| Glamsterdam mainnet date | Monthly |
| GENIUS Act effective 18 Jan 2027 (switch to past tense); Treasury AML rule | January 2027 |
| CLARITY Act reintroduction (120th Congress) | Monthly from January 2027 |
| ETHBEAT stages, Base and Arbitrum status, Alpenglow measured finality | Quarterly |
| EDPB guideline version; MiCA guidance | Quarterly |
| Electric Capital developer counts | On next annual release |
| Prices and phase lengths | Whenever a source page in file 05 §4 changes |
| "2026" in title/H1 | Before 1 January 2027 decide: refresh to 2027 after re-verifying, or keep as dated |
| Search Console overlap with /technologies | 8–12 weeks after launch |
