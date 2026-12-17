# 01 — Page Audit

**Audited:** 8 December 2026, from source (`data/services.ts` + the generic service template `app/service/[...slug]/page.tsx`). The live page was not fetched; render details below are what that source produces.

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "blockchain-for-small-business"` in `data/services.ts` (~line 2956–3017; no `id`, old `url: "/blockchain-for-small-business/"`). Not a registered content page |
| Second source entry | `data/services.ts` defines the slug **twice**. The second entry (~line 4271–4332) is **byte-identical** to the first (diffed 8 Dec 2026). `dedupeBySlug` (~line 11444) keeps the first and drops the second, so it never renders. Both must be retired |
| Title | Override in `config/title-overrides-2026.ts` ~473: "Small Business Blockchain Use Cases \| Clickmasters". Source title: "Blockchain for Small Business — Affordable Options and Use Cases Under $25,000" |
| Meta description | The entry has no `description`/`excerpt`, so `normalizeService` falls back to the title: the meta description is the title string "Blockchain for Small Business — Affordable Options and Use Cases Under $25,000" |
| Canonical / robots | Self-canonical `/services/blockchain-for-small-business`; indexable; in `sitemap-services.xml` |
| H1 / hero | Hero title = source title (no `hero` block) |
| Body (rendered) | Six `text` sections (all six render; `normalizeSections` keeps up to 6, truncated to 320 chars): "SMB-Appropriate Blockchain Applications"; "1. Loyalty program NFTs ($12,000–$18,000)"; "2. Digital invoice with payment milestone release ($8,000–$15,000)"; "3. Product authenticity NFT ($8,000–$20,000)"; "4. Agricultural produce traceability ($10,000–$25,000)"; "What SMBs Should NOT Build". Roughly 330 words of page-specific text |
| FAQs | One: "Can a small business use a white-label blockchain solution rather than building custom?" |
| Template blocks | Generic timeline / sidebar / related cards from the service template |
| CTA | "Book a Free Strategy Call →" |
| Sources | None |
| Nav / footer | No nav item. Nav "Small Business" (`scripts/content-pages/pages.mjs` ~2074 `navLabel`) points to the industry page |

## Claims in the legacy copy

| Legacy claim | Where | Problem | Position on the industry page |
|---|---|---|---|
| Prices in section headings: "$12,000–$18,000", "$8,000–$15,000", "$8,000–$20,000", "$10,000–$25,000"; title "Under $25,000" | All four use-case H2s, title, meta description | Unlabelled prices (no "starting from", no "not a quote"). They also conflict with the industry page's labelled ranges (e.g. token rewards added to an app "from $15,000; $30,000–$60,000 mid-range" vs legacy loyalty "$12,000–$18,000") | Cost table labelled "starting points in USD ... not quotes" |
| "Replace paper punch cards with NFT loyalty tokens" | Loyalty section | Presents NFT loyalty as the default; no evidence it retains customers better than points, and the best-known programs closed (Starbucks Odyssey 31 Mar 2024, Nike RTFKT Jan 2025) | Failure mode "Rewards marketed as assets"; loyalty use case defaults to POS points; program-status table |
| "Best for: restaurants, cafes, retail shops with 50–500 regular customers" | Loyalty section | Unsourced sizing | Not used |
| Invoice escrow "Eliminates 'the check is in the mail' disputes" | Invoice section | Overclaim: a contract can only release money the client has already pre-funded | Milestone use case and FAQ "Can smart contracts fix late-paying clients?" state the pre-funding condition and the FedNow/RTP alternative |
| "Builds brand trust and discourages counterfeiting" (NFC + NFT) | Authenticity section | Outcome claim without evidence | "Product and document records" use case, mechanism only |
| "Premium positioning for farmers' market or specialty grocery distribution" | Traceability section | Marketing outcome; no mention of FSMA 204 timing or the small-farm exemption | Small-farm use case + "Food traceability" regulatory H3 (enforcement not before 20 Jul 2028; ≤$25,000 produce-sales farms exempt), sourced to FDA |
| FAQ: "platforms like Commise, Uptop, and Hang provide NFT loyalty infrastructure at SaaS pricing ($200–$2,000/month)" | Rendered FAQ | Unsourced vendor pricing; vendor names and current status unverified (at least one appears misspelled); unlabelled price | Generic "Hosted loyalty or token tool" row in the approach table, no vendor names |
| "Do not launch a token — the legal cost alone exceeds most SMB budgets" | "What SMBs Should NOT Build" | Directionally right, but the reason given is cost, not the securities question | "When Blockchain Is Not the Right Fit": "a token ... is a securities question" |
| "Do not build a crypto payment system unless ... a compliance plan" | Same | Accurate but thin; omits that processors now offer this with no build | Buy/Configure/Build table, failure mode 1, processor-status table |

No NDA, fixed-price, award, client-name or "compliant"-as-property claims on this page.

## Topic coverage compared with the industry page

| Legacy topic | Industry page section (`content/blockchain-for-small-business-seo/11-page-content.md`) |
|---|---|
| Loyalty tokens, email-wallet onboarding | "Loyalty rewards" use case (email/phone sign-in, wallets behind the scenes), loyalty FAQ, loyalty regulatory H3 |
| Milestone invoice escrow | "Milestone payments and B2B invoices" use case, late-payment FAQ, QuickBooks late-payment data |
| Product authenticity (NFC tag) | "Product and document records" use case, Buy/Configure/Build row |
| Farm/produce traceability | "Small-farm and specialty food traceability" use case, regulatory H3, FAQ |
| What not to build | "When Blockchain Is Not the Right Fit", three failure modes |
| White-label vs custom | Buy/Configure/Build table, approach table, FAQ "Do I need a custom build, or can I use Shopify, Stripe or PayPal?" |
| Pricing | Labelled cost table and cost FAQ |

Every legacy topic is covered on the industry page, in more depth and with sources. The industry page also covers payments, payouts, tax, FinCEN and GENIUS Act, which the legacy page lacks.

## Decision

Not distinct (file 05). 301 `/services/blockchain-for-small-business` → `/industries/blockchain-for-small-business`; retire both `data/services.ts` entries. Owner to apply.
