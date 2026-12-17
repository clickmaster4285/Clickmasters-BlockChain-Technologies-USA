# 01 — Page Audit

**Checked:** 5 December 2026 on http://localhost:3000 and in the repository (`components/landing/nav-config.ts`, `scripts/content-pages/pages.mjs`, `data/content-pages/*.json`).

## 1. Current state of the URL

| Item | Finding |
|---|---|
| URL | `/services/blockchain-advisory-security` returns **404** on the local server |
| How visitors reach it | The "What We Do" mega menu group heading **"Advisory & Security"** links to it (`nav-config.ts`, `href: "/services/blockchain-advisory-security"`) |
| Registration | Not in `scripts/content-pages/pages.mjs`; no `data/content-pages/blockchain-advisory-security.json` |
| Route | `app/service/[...slug]/page.tsx` already serves content-only `/services/*` pages (the sibling pillars use it), so registering the page is enough |
| SEO value today | None. A nav heading pointing at a 404 also wastes crawl budget and sends a "broken" signal on every page that carries the menu |

## 2. The group this page heads

| Nav label | URL | Live H1 (from `data/content-pages`) | Status |
|---|---|---|---|
| Blockchain Security Audits | /process/smart-contract-audit-process | Smart Contract Audit Process: Scope, Review, Findings and Launch Readiness | 200 |
| Blockchain Consulting | /services/blockchain-consulting | Blockchain Consulting Services for Feasibility, Platform and Vendor Decisions | 200 |
| Blockchain Solutions | /solution | Blockchain Solutions by Use Case, Industry and Project Stage | 200 |
| Technologies We Work With | /technologies | Blockchain Platforms: Compare the Options and Choose the Right One | 200 |
| Hire Blockchain Developers | /hire | Hire Blockchain Developers for Your Team or Project | 200 |

Supporting pages used by the pillar (all 200): /process/blockchain-architecture-design, /services/blockchain-qa-testing-strategy, /process/crypto-wallet-key-management, /howto/how-to-set-up-blockchain-monitoring, /services/blockchain-disaster-recovery-planning, /tools/smart-contract-security-checklist, /resources/smart-contract-audit-preparation, /listicles/top-smart-contract-auditors, /hire/hire-smart-contract-auditor, /comparison/* (multisig vs hardware vs MPC; custodial vs non-custodial; upgradeable vs immutable), /process/defi-protocol-security, /tools/blockchain-technical-due-diligence, /services/crypto-exchange-kyc-aml, /news/us-stablecoin-legislation, /services/blockchain-vs-traditional-database, the /cost guides, and the sibling pillars /services/blockchain-engineering and /services/web3-digital-assets.

## 3. Gaps the pillar must fill

1. **No page explains how the five children fit together.** The group mixes a process guide (audits), a service (consulting), two hubs (solutions, technologies) and a hiring page. A visitor clicking the group heading needs a router.
2. **No page owns "blockchain security services" or the operational side of security** (keys, signers, vendors, monitoring, incident response, compliance evidence). The engineering pillar's file 05 routes "blockchain security services" here.
3. **Positioning risk.** The nav label "Blockchain Security Audits" and the legacy `data/blockchain-services.ts` description ("Every contract we deploy … goes through a structured security review before launch") can read as if Clickmasters sells independent audits of its own code. The audit-process child and the sibling pillars say the opposite: "An independent audit should be carried out by a party that did not write the code" and "We do not audit our own code for launch". The pillar must state this plainly.
4. **Price scatter.** Audit budgets appear on four cost guides and three child pages with different ranges; the audit-process child says there is no reliable price list (file 05 §3).

## 4. Review of the earlier partial draft (left by a stopped agent, unverified)

| Item in the draft | Verdict | Action |
|---|---|---|
| Hero bullet "Mutual NDA before the first call [CONFIRM]" and CTA "with a mutual NDA signed before the call" | **Rejected claim.** `build.mjs` strips only the note, so the bullet would have published | Removed |
| "Building blockchain systems since 2022 [CONFIRM]" | Approved claim | Kept without note; "1,000+ projects" added (approved) |
| "We never audit code we wrote" | Wording drifts from the approved site phrasing | Replaced with "We do not audit our own code for launch" |
| Q3 2026 "$1.26 billion across 247 incidents" (Cointelegraph) | Outdated: CertiK dashboard now shows **$1.28B / 255** | Updated |
| "CertiK counted a record $9.2 billion by end of October" (ForkLog) | Secondary source; gross figure before frozen/returned funds; not on the dashboard | Replaced with the dashboard's October adjusted figure ($3.72B, 96 incidents) |
| Binance ~$6.3B on 29 Oct 2026 | Verified (BleepingComputer, 30 Oct 2026) | Kept, with Binance's and TRM/Chainalysis's statements attributed |
| Kelp DAO "$292 million" | TRM figure; LayerZero's own statement says ~$290M | Uses LayerZero's figure and link |
| Incident table (Bybit, Drift, Kelp, Bitget, Binance) | Three rows duplicated the architecture page's incident table | Rebuilt around failure type; Bybit row dropped (covered on the architecture child) |
| Admin-keys FAQ | Near-verbatim copy of the architecture page FAQ | Rewritten as "Who should hold the admin keys…" |
| NYDFS source (industry letter 23 Jun 2025) | Letter not about the 72-hour rule | Replaced with the NYDFS submissions/notifications page |
| MiCA source (CSSF) | Fine, but ESMA's own statement is primary | ESMA statement used |
| DORA source (ESMA page) | Replaced with the European Commission notice (opened in search) | — |
| "Post-launch support: $3,000–$15,000 a month on a structured SLA" | Not traced to a published page in this form; implies an SLA (forbidden) | Removed |
| Invented four-stage engagement model "Discover/Assess/Harden/Operate" with week ranges `[CONFIRM]` | Invented process with durations | Replaced with the four steps already published on /services/blockchain-consulting ("How an engagement works"), no durations |
| `[CONFIRM]` on auditor partners, opsec pricing, out-of-hours incident support | Claims would have published without the notes | Sentences removed; no such offers claimed |
| Audit cost rows mixing site and Sherlock figures | Mixed sources in one cell | Site cost-guide rows only; Sherlock kept in file 06 as market context |
| Only one link to each sibling pillar; children linked unevenly | — | Five child H3s added; each child ≥3 links; each sibling pillar 2 links |
