# 07 — Content Strategy and Page Outline

## 1. Page purpose and search intent

- **Purpose:** the site's problem-first "start here" hub. It helps visitors find the right detailed page or consultation by business need (primary), industry (secondary) or project stage (tertiary).
- **Intent:** navigational and commercial for visitors already on the site; mixed commercial and informational for "blockchain solutions" searchers.
- **The hub is not** a service page, a full industry hub or a technical guide. It summarises and routes.

## 2. Keyword targets

| Role | Keyword | Placement |
|---|---|---|
| Primary | **blockchain solutions** (qualified "by use case and industry") | Title, H1, intro, meta |
| Secondary | blockchain solutions by use case; blockchain use cases; blockchain business solutions | H1/intro/H2 |
| Supporting | category terms (smart contract, tokenization, wallet and payment, DeFi, exchange, NFT/Web3, enterprise) | Category sub-labels and anchors to their owners |
| Routing | blockchain solutions by industry → /industries | Industry H2 |

The primary keyword is conditional on the owner retitling `/industries` (file 03 §2). The fallback primary is "blockchain solutions by use case".

## 3. SEO title and meta description

- **Title (≈57 chars):** `Blockchain Solutions by Use Case & Industry | Clickmasters`
- **Meta description (≈158 chars):** `Find the blockchain solution that fits your business need, industry or project stage, from smart contracts to tokenization, and see when blockchain isn't needed.`

## 4. H1 and full outline

**H1:** Blockchain Solutions by Use Case, Industry and Project Stage

Intro (2 short paragraphs, no heading):
- what the page does;
- three ways to browse (jump links);
- honest note that sometimes the answer is a conventional database.

**H2 Find a solution by business need**
- Short lead-in.
- **9 category cards as H3s** in this order: Decide whether blockchain fits → Automate agreements between parties → Share trusted records across organizations → Tokenize real-world assets → Hold, send and accept digital assets → Build decentralized financial products → Operate a digital-asset trading venue → Create digital ownership and Web3 experiences → Test, secure and launch with confidence.
- Each card holds:
  - job label (H3) plus category sub-label;
  - 2-sentence description;
  - **Fits when**;
  - **Consider alternatives when**;
  - 3–5 verified links.
- A regulated-category note sits on tokenization, payments, exchanges and DeFi.

**H2 Find a solution by industry**
- Short lead-in.
- A compact list of 10 industry links (one line each, linking to /industries/*), plus the banks routing line and "See all industry guides".

**H2 Find a solution by project stage**
- 5 stages as H3s (Still deciding · Planning the build · Ready to build · Preparing to launch · Running in production). Each has one sentence and 2–4 links.

**H2 When blockchain isn't the right tool**
- 3–4 bullets (single trusted operator; frequently changing personal data; no partner willing to participate; high-volume private data), plus links to the comparison page and consulting.

**H2 How we approach any blockchain solution**
- A condensed version of the current two guidance sections (system boundary; delivery and operations), kept to about 150 words.
- Marked for client confirmation.

**H2 Not sure which solution fits?**
- CTA block: "Talk to our team" (/contact), secondary "Start with a consulting discussion" (/services/blockchain-consulting).

**Footer link:** browse every service (/services) and the technologies we work with (/technologies).

## 5. Category order rationale

1. **Decision first.** Undecided visitors are the most likely hub visitors, and it reflects the brand's honest positioning.
2. **Cross-sector building blocks** (smart contracts, shared records).
3. **Asset and money flows** (tokenization, wallets/payments, DeFi, exchanges).
4. **Consumer Web3.**
5. **Launch readiness**, which applies to all categories.

## 6. Category descriptions (summary; full copy in file 08)

| Category | One-line purpose |
|---|---|
| Decide whether blockchain fits | Validate the use case before committing budget |
| Automate agreements | Encode rules that execute the same way for every participant |
| Share trusted records | A permissioned ledger when several organisations must rely on the same record and none should own it |
| Tokenize real-world assets | Transfer-restricted tokens plus onboarding, reporting and legal structure |
| Hold, send and accept digital assets | Wallets, smart accounts and payment gateways inside an existing product |
| Build decentralized financial products | Lending, AMMs, staking, with economic and security design |
| Operate a trading venue | Matching, custody and compliance |
| Digital ownership and Web3 | dApps, NFTs and game economies |
| Test, secure and launch | QA, audit readiness, launch checks, monitoring |

## 7. Navigation and filtering

- **Jump links** under the intro: "By business need · By industry · By project stage · Is blockchain right?"
- **No JavaScript-only filters.** All cards and links must be server-rendered `<a href>` elements, avoiding the competitor "hub rot" problems (file 02). If filters are added later, they must progressively enhance a fully rendered list.
- Keep the category sub-labels identical to the `/services` category names so the site's vocabulary stays consistent.

## 8. Internal links (detail in file 10)

About 45 links, all verified HTTP 200:
- 9 category cards × 3–5 links;
- 11 industry links;
- 5 stage groups;
- comparison and consulting links;
- /service, /technologies and /contact.

## 9. CTA placement

| Position | CTA | Purpose |
|---|---|---|
| Intro | "Not sure where to start? Talk to our team" (text link) | Early exit for ready visitors |
| After the decision card | "Request a consulting discussion" (on the consulting page) | Undecided visitors |
| After stage routes | "Talk to our team" | Visitors with a stage in mind |
| Final block | "Talk to our team" (primary) + "Start with a consulting discussion" (secondary) | Main conversion |

No "free consultation", NDA, response-time or pricing promises unless the client confirms them. The homepage says "Free 30-min strategy call. NDA signed before the first meeting.", which needs client confirmation before it is reused here.

## 10. Content to exclude (belongs elsewhere)

| Exclude | Owner |
|---|---|
| Full service descriptions, deliverables, timelines, prices | Service pages / cost guides |
| Industry statistics, compliance badges, industry use-case lists | /industries/* (after verification) |
| Platform TPS, TVL, fee figures | /technologies/* (after refresh) |
| Case-study metrics | /case-studies (status unresolved) |
| Company counts ("1,000+ projects since 2022") | Not used until verified |
| Detailed regulation | Detail pages / counsel |
| Technical explainers (consensus, cryptography) | Glossary / technology pages |

## 11. Length

About 1,600–1,900 words. That is enough to give each of 9 categories a fit line and an alternative line, plus the industry and stage routes, while staying scannable. The current page is about 700 words with 8 cards. Additions are short by design.
