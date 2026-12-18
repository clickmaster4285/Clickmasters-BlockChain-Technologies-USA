# 05 — Cannibalization Audit

**Checked:** 8 December 2026 against the sitemap (552 paths), `data/services.ts`, `data/industries.js`, `data/case-studies.js`, `data/content-pages/*.json`, `components/landing/nav-config.ts` and the local render of each page below (all HTTP 200 unless noted). Healthcare-related slugs in `data/services.ts`: `healthcare-data-exchange-blockchain` (id 6), `blockchain-development-healthcare` (~line 1854), `blockchain-development-pharmaceutical` (**twice**, ~lines 3572 and 4980), `blockchain-medical-device-manufacturer` (~4386), `healthcare-token-burn-mechanisms` (~4603). `/hire/top-blockchain-use-cases-healthcare` is defined in `data/hire.js` but returns 404.

## 1. Decision: keep and differentiate this URL; recommend one 301 elsewhere

- This is the only page whose slug, title and H1 target "healthcare data exchange blockchain". The registered healthcare industry page already links here with that exact anchor from its consent use case and describes it as the page that covers "how a consent layer sits beside TEFCA exchange"; `/services/enterprise-blockchain-solutions` links here with "healthcare data exchange on blockchain". The industry package's own audit (its file 05 §2) decided to keep this page separate.
- **Split of ownership with `/industries/blockchain-development-healthcare`:** the industry page owns the broad term, all use cases (trials, credentialing, claims, pharma, devices), platform comparison, the full regulatory map and cost/timeline figures. This page owns the exchange layer only: how a ledger sits beside TEFCA, FHIR and CMS payer APIs, the consent registry / record locator / audit anchoring patterns at engineering depth, what never goes on-chain, information blocking exposure for a consortium, and a dated 2025–2026 exchange change log. It carries no prices, no PULSE method, and no use cases outside exchange. It up-links to the industry page in "Related" with anchor "Blockchain development for healthcare".
- **Overlap that remains:** the industry page's H3s "Patient consent registry and record locator" and "Cross-organization access audit trails" and its HIPAA/TEFCA summaries. Acceptable as summaries; recommended change (not actioned): add a link here from the audit-trail H3 as well (anchor "healthcare audit trail on blockchain").
- **`/services/blockchain-development-healthcare` (legacy, "Blockchain for Healthcare") cannot be differentiated** from the industry page: same intent ("blockchain for healthcare" services), same FAQs, and unsourced figures ("200ms query response, 90% audit cost reduction", "FDA 21 CFR Part 11 compliant", "TEFCA-compliant consent architecture"). It is not a competitor to this page's term. **Recommendation: 301 `/services/blockchain-development-healthcare` → `/industries/blockchain-development-healthcare`** (as the industry package also recommended), remove it from the sitemap and related-card pools. This page does not link to it.
- **`/services/healthcare-token-burn-mechanisms`:** unrelated topic with a healthcare label; 301 to `/services/token-burn-mechanisms` already recommended in that package. Not linked.

## 2. Related pages

| Page | Live title | Overlap | Resolution |
|---|---|---|---|
| `/industries/blockchain-development-healthcare` (registered; nav "Healthcare") | Blockchain Development for Healthcare | Medium: consent registry and audit trail H3s, HIPAA/TEFCA summary | Industry page = broad pillar; this page = exchange depth. Up-link from Related; inbound exact anchor exists |
| `/services/blockchain-development-healthcare` (legacy) | Blockchain for Healthcare | Medium (generic) | **301 to industry page** (§1). Not linked |
| `/services/enterprise-blockchain-solutions` (registered) | Enterprise Blockchain Solutions & Development | Low: one healthcare paragraph that links here | Linked in Related |
| `/case-studies/case-study-clinical-trial-blockchain` | Clinical Trial Ledger: Illustrative Case | Low (trials, not exchange) | Linked in Related as illustrative |
| `/case-studies/case-study-supply-chain-blockchain-pharma` | Pharma supply chain case | None on exchange | Not linked |
| `/services/blockchain-development-pharmaceutical` | Blockchain for Pharmaceutical Manufacturers | None on exchange | Not linked |
| `/services/blockchain-medical-device-manufacturer` | Blockchain for Medical Device Manufacturers | None | Not linked |
| `/industries/blockchain-development-supply-chain` | Supply chain industry page | Low: DSCSA | Linked for DSCSA only |
| `/industries/blockchain-development-insurance` | Insurance industry page | Low: payer claims | Not linked |
| `/services/hyperledger-fabric-network-setup` | Hyperledger Fabric Network Setup | Low: platform | Linked in Related; no Fabric setup terms in headings |
| `/comparison/hyperledger-fabric-vs-ethereum` | Fabric vs Ethereum | Low: platform | Linked in decision 3 |
| `/comparison/on-chain-vs-off-chain-storage` | On-chain vs Off-chain Storage | Low–medium: the data split | Linked in Related; this page's "never on-chain" table is healthcare-specific |
| `/process/enterprise-blockchain-governance` | Consortium governance | Low: rulebook | Linked in decision 2 |
| `/cost/enterprise-blockchain-cost` | Enterprise Blockchain Cost | None | Linked, no figures repeated |

## 3. Keyword ownership

| Keyword | Owner | This page |
|---|---|---|
| healthcare data exchange blockchain; blockchain HIE; blockchain consent registry; healthcare audit trail blockchain; record locator blockchain; TEFCA and blockchain; PHI on-chain; information blocking for ledger networks | **This page** | Own (title, H1, first sentence) |
| blockchain development for healthcare; healthcare blockchain use cases; healthcare blockchain cost | Industry page | Up-link only |
| clinical trials, DSCSA, pharma, devices | Case study / supply chain / service pages | Link or not linked; not in headings |
| Fabric setup, platform comparison, governance, storage split, enterprise cost | Their pages | Link only |

## 4. Nav and pillar

- **No nav change.** Nav "Healthcare" (By Industry) points to `/industries/blockchain-development-healthcare`, which links here with the exact anchor. A data exchange depth page is too narrow for the nav, and pointing a nav item here would compete with the industry pillar.
- `kicker` "Healthcare"; breadcrumb Home › Services (same as other depth pages).

## 5. Issues found on other pages (not actioned)

1. **`/services/blockchain-development-healthcare`:** duplicate of the industry page with unsourced performance figures ("200ms query response, 90% audit cost reduction"), "FDA 21 CFR Part 11 compliant" and "TEFCA-compliant consent architecture" claims. Recommend the 301 in §1.
2. **`data/services.ts` defines `blockchain-development-pharmaceutical` twice** (~lines 3572 and 4980); the `/services` listing may show it twice.
3. **`/hire/top-blockchain-use-cases-healthcare`** exists in `data/hire.js` but returns 404; remove the entry or fix the route.
4. **Industry page (`/industries/blockchain-development-healthcare`) renders NDA and fixed-scope claims** (checked 8 Dec 2026): the trust bullet "Mutual NDA before the first call", the CTA "with a mutual NDA signed before the call", and "fixed-scope proposal" three times. The owner rejected NDA claims and fixed-price scoping, so these should be removed from `content/blockchain-development-healthcare-seo/11-page-content.md` and rebuilt. Its source also contains Clickmasters price ranges (assessment, pilot, implementation, network, running costs) that are not marked as coming from a `/cost` page; confirm them against the owner's pricing rule. Not actioned (out of scope).
5. **Related-card pools** on this URL (legacy template) included unrelated guides (crypto exchange how-to, supply chain ROI calculator, government procurement case study); the content-page template replaces them here, but the same pools may appear on other legacy healthcare pages.
6. **Style guide conflict (carried over):** `md/CLICKMASTERS_CONTENT_STYLE_GUIDE.md` still requires an NDA line; the owner rejected it. This page has none.

---

## v2 update (12 December 2026)

### Keyword split with the healthcare pillar (re-checked)

| Intent | Owner | This page |
|---|---|---|
| blockchain development for healthcare; healthcare blockchain development company / services / solutions (broad); healthcare blockchain cost | `/industries/blockchain-development-healthcare` | Uses "healthcare blockchain" only inside exchange-scoped phrases (title "Healthcare Data Exchange Blockchain Solutions", H2 "Healthcare Blockchain Solutions We Develop" listing exchange components only) |
| Is blockchain HIPAA compliant? Can PHI be stored on a blockchain? Do node operators need BAAs? | Pillar FAQs | Removed from this page's FAQ in v2 to stop duplicate FAQ answers; body still covers the design facts |
| healthcare data exchange blockchain; consent registry; record locator; audit anchoring; FHIR/TEFCA/CMS API interplay | This page | Primary |

The brief's suggested title ("Healthcare Blockchain Development for Data Exchange") was not used: it leads with the pillar's head term and is 624px wide.

### Status of the 8 December issues

| # | Issue | Status 12 Dec |
|---|---|---|
| 1 | 301 `/services/blockchain-development-healthcare` → pillar | **Done** (config/content-redirects.json) |
| 2 | `blockchain-development-pharmaceutical` defined twice in services.ts | **Done** (one entry remains) |
| 3 | `/hire/top-blockchain-use-cases-healthcare` 404 | **Open**: entry still in `data/hire.js` (line ~1203). Not linked from this page |
| 4 | Pillar renders NDA / fixed-scope claims | **Done** (no NDA or fixed-scope text in its source) |
| 5 | Related-card pools | Automatic (lib/related-links.ts topic scoring); not changed |
| 6 | Style guide NDA line | Done (style guide now forbids NDA) |
| new | `/services` listing card for this URL showed "…aligns with TEFCA's trust model" from `data/services.ts` | **Fixed in v2**: card title and excerpt updated |
| new | `/comparison/on-chain-vs-off-chain-storage` (legacy `data/comparisons.js`) lists "PHI in healthcare applications (encrypted off-chain, hash on-chain for integrity)" | **Open**: a plain hash of PHI can be guessable; should say "keyed hash". Legacy template renders plain text only, so no contextual link to this page could be added there either |

### Future blog cluster

See file 12. None of the proposed articles exists yet; `data/blogs.ts` and `md/BlogUrls.md` have no healthcare posts, so there is no current overlap. Each article's primary keyword was chosen so it does not collide with this page or the pillar.
