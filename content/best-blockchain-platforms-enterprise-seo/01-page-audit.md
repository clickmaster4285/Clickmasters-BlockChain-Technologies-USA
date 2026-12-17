# 01 · Page Audit: /listicles/best-blockchain-platforms-enterprise

Audited 11 December 2026 against the live production page and the repo.

## Implementation before this package

| Part | Source |
|---|---|
| Route | `app/listicles/[slug]/page.tsx` (static, `revalidate = 300`) |
| Body | `data/listicles.js` id 11, rendered by `components/listicles/ListicleContent.tsx` |
| Second body | GSC keyword supplement: `content/gsc-keywords/listicles-best-blockchain-platforms-enterprise.md` → `data/keyword-supplements.json`, rendered by `KeywordSupplement` under the listicle |
| Title / description | `config/title-overrides-2026.ts`, `config/description-overrides.ts` |
| Schema | Article + FAQPage (listicle FAQs + supplement FAQs) from the route file |
| Sitemap | Included in `sitemap-listicles.xml` (weekly, 0.6) |
| Live status | 200, `index, follow`, canonical self-referencing, one `<main>`, server-rendered, no `id="S:0"` |

GSC (from the brief): 271 impressions, 0 clicks. No per-query export is in the repo; the GSC keyword file lists queries without figures.

## Live page facts (11 Dec 2026)

- Title: "Top Enterprise Blockchain Platforms 2026 | Clickmasters"; H1: "Best Enterprise Blockchain Platforms Compared" (title and H1 disagree on "Top" vs "Best").
- 48 H2s: every FAQ question and every step title renders as H2; two CTA blocks render as H2.
- FAQPage schema: 18 questions, several near-duplicates ("best platform for an enterprise", "how do I select", "how do I compare", "which is best for a consortium").
- OG image: generic `/media/hero.webp`.
- No table of contents; no links inside body copy (the listicle renderer has no inline links, no H3, no section images).

## Content problems

| # | Problem | Severity |
|---|---|---|
| 1 | Two articles on one page: the listicle compares Fabric, "Private Ethereum", Quorum, Corda; the supplement compares Fabric, Besu, Corda, Canton, Ethereum L2s. Overlapping sections repeat each other. | High |
| 2 | Besu appears twice ("Private Ethereum (Besu / Geth…)" and "Quorum and Hyperledger Besu"); Quorum presented as a current choice; Geth suggested for permissioned networks. | High |
| 3 | "Fabric 2.x provides improved chaincode lifecycle" — Fabric 3.x is current (file 06). | Medium |
| 4 | Decision matrix with unsupported ✅/⚠️ ratings ("Developer pool: Largest / Smallest"). | Medium |
| 5 | Unsourced cost and time figures in body ("$80,000 … $150,000–$200,000 … above $300,000", "12–20 week pilot"). | High |
| 6 | Forbidden claims: "24/7 support" (x2), "fixed pilot scope", "fixed-scope engagement"; experience claims "platforms we evaluate on client projects", "in our projects". | High |
| 7 | Keyword stuffing: "enterprise blockchain service" ~15 times, a phrase owned by /services/enterprise-blockchain-solutions. | Medium |
| 8 | Amazon Managed Blockchain date and other managed-service claims need verification (file 06). | Medium |
| 9 | Only one inbound contextual link (the "how to choose a blockchain" blog). | Medium |

## Decision

Keep the URL. Rebuild as a registered content page (the site's standard for rebuilt pages; `/tools` and `/howto` use the same hook), merge the useful parts of both bodies, retire the supplement for this path, and emit Article (not Service) schema.
