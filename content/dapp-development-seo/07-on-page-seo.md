# 07 — On-Page SEO Specification

> These are recommendations only. No live URL, file or setting on clickmastersblockchaintechnologies.com has been changed.

## 1. Core elements

| Element | Recommendation | Notes |
|---|---|---|
| **SEO title** | `DApp Development Services \| Production-Grade UX \| ClickMasters` | 62 characters. Primary keyword + "services" variant at the start; positioning; brand. The site's existing pattern uses "\| Clickmasters"; align the brand casing with the site standard **[CONFIRM ClickMasters vs Clickmasters]** |
| Alternative title (A/B option) | `DApp Development Company \| Decentralized Apps \| ClickMasters` | 59 characters. Use if Search Console later shows "company" queries dominate |
| **Meta description** | `DApp development from smart contracts to wallet onboarding. ClickMasters builds decentralized apps with clear transactions, fast data and production-grade UX.` | 158 characters. Primary keyword first; the differentiator; no unverifiable claims |
| **H1** | `DApp Development Services: Decentralized Apps with Production-Grade UX` | One H1 only. Contains the primary keyword and positioning |
| **URL slug** | `/services/dapp-development` | Matches the site's `/services/...` pattern. Confirmed to return 404 today, so it doesn't conflict with an existing page. Lowercase and hyphenated, no stop words |
| Canonical | `https://clickmastersblockchaintechnologies.com/services/dapp-development` | Self-referencing. Avoid the canonical mismatch seen on a competitor page |
| Breadcrumb | Home › Services › DApp Development | `/` › `/services` › `/services/dapp-development` |
| Indexing | `index, follow` | Add to `sitemap-services.xml` when published |
| Open Graph / Twitter | og:title = SEO title; og:description = meta description; og:image = hero architecture graphic (1200×630) | **[CONFIRM]** image asset |

## 2. Heading structure (as written in file 06)

```
H1 DApp Development Services: Decentralized Apps with Production-Grade UX
  H2 What Is DApp Development?
    H3 How a DApp works
    H3 DApp vs traditional application
    H3 Why businesses build DApps
  H2 Our DApp Development Services
    H3 Custom and Full-Stack DApp Development
    H3 Smart Contract Development and Integration
    H3 Web3 Frontend Development
    H3 Web3 Backend Development and Indexing
    H3 Wallet Integration and Account Abstraction
    H3 DeFi DApp Development
    H3 NFT DApp Development
    H3 DAO and Governance Applications
    H3 Enterprise DApp Development
    H3 Multi-Chain DApp Development
    H3 Mobile DApp Development
    H3 DApp Review, Takeover and Maintenance
  H2 Production-Grade DApp UX: What It Means in Practice
    H3 1. Wallet Onboarding That Doesn't Lose Users
    H3 2. Transactions Users Can Follow
    H3 3. Errors Users Can Recover From
    H3 4. Performance That Doesn't Wait on the Chain
    H3 5. Responsive, Mobile-Ready and Accessible
    H3 6. Safety Without Friction
  H2 DApp Architecture and Technology Stack
    H3 What belongs on-chain, and what doesn't
  H2 Choosing a Blockchain Network for Your DApp
  H2 Smart Contract Integration
  H2 DApp Security and Quality Assurance
    H3 Smart contract security
    H3 Testing layers
    H3 Application and wallet security
    H3 Reviews and audits
    H3 Monitoring after launch
  H2 DApp Use Cases and Industry Solutions
  H2 Our DApp Development Process
  H2 DApp Development Cost and Timelines
  H2 Why Choose ClickMasters for DApp Development?
  H2 DApp Development FAQs
    H3 × 15 questions
  H2 Let's Build a DApp People Actually Use
```

## 3. Keyword placement map

| Keyword | Placement |
|---|---|
| DApp development (primary) | Title, meta, H1, first sentence of the "What is" body, H2 "What Is DApp Development?", H2 Cost, H2 Why Choose, H2 FAQs, first FAQ question and answer. Natural frequency ~0.5% |
| DApp development services | Title, H1, H2 "Our DApp Development Services" |
| DApp development company | H2 "Why Choose ClickMasters for DApp Development?" (implicit), FAQ "What services does a DApp development company provide?" |
| Decentralized application development | "What is" section (as "decentralized application"), meta description ("decentralized apps") |
| Custom / full-stack DApp development | Services H3 |
| Web3 frontend / backend development | Services H3s |
| Smart contract integration | H2 + Services H3 |
| Wallet integration / WalletConnect / MetaMask | Services H3, UX pillar 1, architecture table, FAQ |
| Multi-chain DApp | Services H3, FAQ |
| DApp security / smart contract testing | H2 Security + H3s, FAQ |
| DeFi / NFT / DAO / enterprise DApp | Services H3s + use-case table |
| Gas fees / transaction states / network switching | UX pillars 2–3 |
| Blockchain indexing / RPC / IPFS / The Graph | Architecture table, UX pillar 4 |

**Avoid:** repeating "DApp development company" in body paragraphs, keyword-stuffed alt text, and any keyword list blocks.

## 4. Image recommendations

| # | Placement | Image concept | File name | Alt text |
|---|---|---|---|---|
| 1 | Hero | Clean illustration of a DApp interface showing a transaction moving from "Confirm in wallet" to "Confirmed" | `dapp-development-hero.webp` | DApp interface showing a transaction moving from wallet confirmation to confirmed |
| 2 | "How a DApp works" | Five-step flow diagram: wallet → interface → transaction → network → indexer → UI update | `how-a-dapp-works.svg` | Diagram of how a decentralized application processes a user transaction |
| 3 | UX section, transaction states | State diagram matching the table (preview → signature → pending → confirmed/failed) | `dapp-transaction-states.svg` | Transaction state flow in a production DApp, from preview to confirmation or failure |
| 4 | UX section, onboarding | Side-by-side: external wallet connect vs email/social embedded wallet | `dapp-wallet-onboarding-options.webp` | Two DApp wallet onboarding options: browser or mobile wallet and email sign-up |
| 5 | Architecture | Layered architecture diagram (frontend, wallet, contracts, network, RPC, indexer, backend, storage, monitoring) | `dapp-architecture-stack.svg` | Layered architecture of a production decentralized application |
| 6 | Process | Nine-stage horizontal timeline | `dapp-development-process.svg` | Nine-stage DApp development process from discovery to maintenance |

**Image guidance:**
- Use SVG for diagrams and WebP for illustrations; lazy-load everything below the fold.
- Set explicit width and height to prevent layout shift.
- Don't use stock "blockchain cube" imagery, and don't show network or brand logos that imply partnerships.
- Diagrams must be readable on mobile. Provide a text equivalent; the tables on the page already serve as one.

## 5. Internal links

See `08-internal-linking-strategy.md`. The page already includes 19 contextual internal links to verified URLs, plus CTAs to `/contact`.

## 6. External authoritative references (optional, `rel` default, open in same tab)

Use sparingly (2–4 links) where they help a technical reader verify a claim:

| Anchor | URL | Placement |
|---|---|---|
| ethereum.org's introduction to dapps | https://ethereum.org/developers/docs/dapps/ | "What is DApp development" (optional) |
| EIP-6963 | https://eips.ethereum.org/EIPS/eip-6963 | UX pillar 1 |
| Sign-In with Ethereum (ERC-4361) | https://eips.ethereum.org/EIPS/eip-4361 | UX pillar 1 |
| WCAG 2.2 | https://www.w3.org/WAI/standards-guidelines/wcag/ | UX pillar 5 |

## 7. Technical on-page checklist

- [ ] One H1; no skipped heading levels.
- [ ] Tables use semantic `<table>` markup with `<th>` headers (good for scannability and accessibility).
- [ ] FAQ rendered as visible text; an accordion is fine if the content is in the HTML on load.
- [ ] Anchor `#our-dapp-development-process` exists for the hero's secondary CTA.
- [ ] CTA buttons link to `/contact`; consider a `?service=dapp` parameter to pre-select Project type **[CONFIRM form support]**.
- [ ] Core Web Vitals: hero image under ~100 KB; no render-blocking wallet scripts on a marketing page.
- [ ] Add the page to the footer "Services" menu and the homepage "DApp Development" card, replacing that card's current `/contact` link **[CONFIRM]**.
- [ ] Remove all `[CONFIRM]` markers and HTML comments before publishing.
