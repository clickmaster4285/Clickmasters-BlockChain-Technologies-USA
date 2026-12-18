# 05 — Cannibalization Audit

**Checked:** 8 December 2026 against the sitemap (552 paths), `data/services.ts`, `data/industries.js`, `content/`, `data/content-pages/*.json`, `components/landing/nav-config.ts`, earlier packages (`asset-tokenization-platform-seo`, `blockchain-development-real-estate-seo`, `blockchain-development-proptech-seo`, `blockchain-solutions-hub-seo`) and the local render of each page below (all HTTP 200).

**This is the highest-overlap page in the tokenization cluster.** Thirteen live pages mention real estate tokenization. The question was whether this URL can own a distinct query, or whether it should be redirected to the pillar or the industry page.

## 1. Decision: keep and differentiate (no redirect)

- Two earlier packages already assigned "real estate tokenization platform (development)" to this URL: the asset tokenization pillar (file 03: "real estate tokenization platform → /services/real-estate-tokenization-platform; avoid the exact phrase in this page's headings") and the real estate industry page (file 05: "Owns the platform build"). Both pages already link here with that anchor.
- The intent is distinct: a buyer choosing a builder for a **property-specific platform**, not a multi-asset platform (pillar), not legality and title background (industry page), and not a sponsor's step list (how-to).
- The new page is differentiated by content that no other page on the site carries: property structure → platform requirements (LLC/series/DST/REIT), holder caps (7704 vs 12(g)), deed/register/token reconciliation, distribution waterfall with a hold state, exit flow, and property-platform takeover. Shared topics (exemptions, standards, Detroit) are kept short and link out to the owner.
- A redirect would remove the only page targeting the exact commercial phrase, which the pillar was told not to use in headings. **Recommendation: keep.**

## 2. Related pages

| Page | Live title | Overlap | Resolution |
|---|---|---|---|
| `/services/asset-tokenization-platform` (pillar, nav "Asset Tokenization") | Asset Tokenization Platform Development | **High** in architecture, standards table, offering table and "who does what" | Pillar keeps the multi-asset head term. This page uses "asset tokenization platform" only as an up-link anchor; its standards and exemption tables are shorter and property-specific. Pillar already links here ("real estate tokenization platform") |
| `/industries/blockchain-development-real-estate` (nav "Real Estate") | Blockchain Development for Real Estate | **High** in exemption choice, RealT/Detroit, title and county records | Industry page keeps "real estate tokenization" (what/legal), title, closings, eNotes, FinCEN. This page links there twice (three records, lessons) and does not repeat the pilot history or the RealT FAQ. Industry page already links here ×2 |
| `/howto/how-to-tokenize-real-estate` (legacy) | How to Tokenize Real Estate | Medium | How-to keeps the sponsor's step list. Linked in Related. Has legacy errors (§4) |
| `/cost/asset-tokenization-cost` (legacy) | Asset Tokenization Cost | Medium: real estate cost model | No figures repeated; linked twice ("asset tokenization cost") |
| `/comparison/regulation-d-vs-regulation-a-plus-vs-cf` (legacy) | Regulation D vs A+ vs CF Compared | Medium: exemption table | Comparison keeps "which exemption"; this page shows what each exemption does to the software and links there |
| `/process/asset-tokenization-legal-structure` (legacy) | Asset Tokenization Legal Structure | Medium: structures | Process page keeps structuring decisions; this page shows platform consequences; linked |
| `/services/blockchain-reit-tokenization` (legacy) | Blockchain for Real Estate Investment Trusts | Low–medium | REIT keyword left to it; one table row + link |
| `/services/blockchain-real-estate-crowdfunding` (legacy) | Blockchain for Real Estate Crowdfunding | Low–medium (Reg CF) | Crowdfunding keyword left to it; linked in Related |
| `/services/asset-tokenization-multi-tranche-architecture` (legacy) | Multi-Tranche Tokenization Contracts | Low | Linked from the REIT/fund row |
| `/hire/hire-security-token-developer` | Hire Security Token Developer | Low | Hiring intent; linked in Related |
| `/services/blockchain-development-real-estate` (legacy services entry) | Blockchain for Real Estate | Medium: "fractional ownership tokenization" | Not linked (duplicate of the industry page; see §4) |
| `/listicles/best-blockchain-use-cases-real-estate` | Blockchain Real Estate Use Cases That Work | Low | Listicle already links here; not linked back (not needed) |
| `/industries/blockchain-development-proptech` | Blockchain Development for PropTech | Low | Not linked; proptech page itself says tokenization is out of scope |
| `/case-studies/case-study-real-estate-tokenization`, `/case-studies/case-study-tokenized-real-estate-fund` | Illustrative cases | Low | First one linked as "Illustrative real estate tokenization case" |

## 3. Keyword ownership

| Keyword | Owner | This page |
|---|---|---|
| real estate tokenization platform; real estate tokenization platform development; property tokenization platform; tokenized rent distribution | **This page** | Own (title, H1, first sentence) |
| asset tokenization platform | Pillar | Up-link anchor only |
| real estate tokenization (what is / legal); blockchain for real estate | Industry page | Not in title/H1/headings |
| how to tokenize real estate | How-to | Link only |
| Reg D vs Reg A+ vs Reg CF | Comparison | Link only |
| REIT tokenization; real estate crowdfunding | Their service pages | Link only |
| asset tokenization cost | Cost page | Link only, no figures |

## 4. Nav and pillar

- **No nav change.** "Asset Tokenization" (What We Do › Blockchain Engineering) points to the pillar and "Real Estate" (Who We Serve › By Industry) to the industry page. Adding this depth page to either group would split the head terms. No change to `nav-config.ts`.
- The "Blockchain Engineering" group has a pillar href, but this page is not one of its links, so PillarLinks renders nothing. The up-link is in the opening section and Related; the pillar already links down.
- `kicker` set to "Asset Tokenization" to show the parent.

## 5. Issues found on other pages (not actioned)

1. **`/services` listing card** still shows the legacy title and excerpt ("Real Estate Tokenization Platform — Fractional Ownership and REIT Structure … from $1,000+") because the listing reads `data/services.ts`. Update the entry's `title`/`excerpt` there, or make the listing read content-page metadata.
2. **`/services/blockchain-development-real-estate`** (legacy `data/services.ts`): duplicates the industry page's topic and keeps the unsourced "21-day closing → 48 hours" claim the industry package removed. Recommend a 301 to `/industries/blockchain-development-real-estate`.
3. **`/howto/how-to-tokenize-real-estate`**: "SEC-compliant structure" CTA; "Minimum investment can be as low as $1"; "Tokens restricted for 12 months" stated for 506(b) without the Rule 144 reporting/non-reporting distinction; unsourced "Legal setup 4–6 weeks, technical build 12–18 weeks".
4. **`/comparison/regulation-d-vs-regulation-a-plus-vs-cf`**: "filed with FINRA-registered funding portal". Funding portals register with the SEC and are FINRA members.
5. **`/cost/asset-tokenization-cost`**: "SEC-compliant trade reporting"; an unlabelled case study ("$12M in Assets Funded, 470 Investors, 20 Weeks") that is not marked illustrative; template badges "Best in class", "Premium support", "Most Popular".
6. **`/services/blockchain-real-estate-crowdfunding`**: names Fundrise, RealtyMogul and CrowdStreet as models; check that the comparison is accurate and not implying a relationship.
7. **Style guide conflict (carried over):** `md/CLICKMASTERS_CONTENT_STYLE_GUIDE.md` still requires "NDA signed before the first call" and named methodologies; the current rules forbid the NDA line. The industry page package listed an NDA line among its claims to confirm; its rendered copy (8 Dec 2026) shows no NDA line but does use a named "DEED Delivery Method", which this page does not repeat.
