# 04 — Hiring Offering and Deliverables

**Basis:**
- `app/hire/page.tsx`, `lib/hire.ts` and `data/hire.js` (read 2 Dec 2026).
- The `/contact` form.
- The engagement statement on `/services/complete-blockchain-services-overview` (`data/services.ts`).
- The fixed-scope statement on a service page (`data/md-services.js`).

**Nothing is added without evidence.** Each item is labelled:
- **Evidence on page** — stated on /hire only;
- **Corroborated** — also stated elsewhere on the site;
- **Needs client confirmation** — not verified.

---

## 1. Roles and expertise

The page names these roles generically in "Specialized Web3 Talent": "blockchain developers, architects, auditors, backend engineers, and product specialists". The hero names "blockchain, Solidity, smart contract, Web3, DeFi, exchange, and enterprise developers".

The 18 guides cover these role areas:

| Role area | Guide(s) | Status |
|---|---|---|
| Blockchain developer (general) | hire-blockchain-developer; hire-blockchain-developer-startup | Evidence on page. **Availability needs client confirmation** |
| Solidity / smart contract developer | hire-solidity-developer; hire-smart-contract-developer | Same |
| Web3 full-stack developer | hire-web3-developer | Same |
| DeFi developer / protocol team | hire-defi-developer; hire-defi-protocol-developer | Same |
| Solana (Rust) developer | hire-solana-developer | Same |
| NFT developer | hire-nft-developer | Same |
| Polkadot / Substrate developer | hire-polkadot-developer | Same |
| Hyperledger Fabric / enterprise developer | hire-hyperledger-developer; hire-hyperledger-fabric-developer; hire-enterprise-blockchain-developer | Same |
| Crypto exchange engineers | hire-crypto-exchange-developer; hire-crypto-exchange-engineering-team | Same |
| GameFi developer | hire-gamefi-developer | Same |
| Security token (ERC-3643) developer | hire-security-token-developer | Same |
| Smart contract auditor | hire-smart-contract-auditor | **Caution:** the guide teaches how to vet independent auditors. An audit of code ClickMasters wrote would not be independent. Present it as a guide, not as "hire our auditors", unless the client confirms an independent audit service |

**Important:**
- The guides are **articles about hiring each role**, with market rates and skills.
- They don't state that ClickMasters has these people available.
- The hub copy should say "roles we can staff or deliver with" **only for confirmed roles** (CONFIRM-1).

## 2. Engagement models

| Model (page wording) | What the page says | Corroboration | Status |
|---|---|---|---|
| **Dedicated Developer** | "Hire a focused developer who works with your existing team, workflow, tools, and product roadmap." "Full-time project involvement · Direct team communication · Flexible monthly engagement" | **None found elsewhere** | **Needs client confirmation** (CONFIRM-2): full-time? monthly billing? minimum term? the client directs the work? |
| **Dedicated Team** | "Get developers, architecture support, quality assurance, and project coordination under one engagement." "Cross-functional blockchain team · Managed project delivery · Scalable team composition" | ✅ "Projects run as fixed-price builds, **dedicated teams** or advisory retainers" (complete-blockchain-services-overview) | Model corroborated. **Composition, management and scaling terms need confirmation** (CONFIRM-3) |
| **Project-Based** | "Ideal for MVPs, smart contracts, token platforms, exchanges, integrations, and enterprise blockchain solutions." "Defined scope and milestones · Transparent delivery roadmap · Launch and post-launch support" | ✅ "fixed-price builds"; "We work on fixed-scope proposals. If new requirements emerge… change request with a fixed price…"; "Work starts under a mutual NDA, and a technical specification is agreed before code is written." | Model corroborated. **Post-launch support terms need confirmation** (CONFIRM-4) |
| Advisory retainer | Not on /hire | ✅ (overview page) | Belongs to consulting, not the hire page |

## 3. What the client receives

| Item | Status |
|---|---|
| Access to matched developers or a team for the agreed model | Evidence on page. Specifics need confirmation |
| A recommendation on expertise, team structure, timeline and engagement model after the requirements discussion ("receive a practical recommendation…") | Evidence on page |
| The chance to review the proposed expertise, engagement model, scope and delivery plan before work starts ("Review Expertise") | Evidence on page. **Whether clients see CVs or can interview people needs confirmation** (CONFIRM-5) |
| Mutual NDA before work; technical specification before code (project work) | Corroborated (overview page) |
| Internal testing and review, with an independent audit by a separate firm for contracts | Corroborated as a stated practice (overview page). The audit is by a third party |
| Fixed-price change requests on fixed-scope work | Corroborated (service page) |
| Maintenance, upgrades and scaling after release | Evidence on page ("Long-Term Technical Support"). Terms need confirmation |
| Code and IP ownership | **Not stated.** Needs client confirmation (CONFIRM-6) |
| Replacement if a developer isn't a fit; trial period | **Not stated.** Don't add unless confirmed |
| Rates or pricing | **Not stated for ClickMasters.** Guide rates are market estimates, not ClickMasters prices |

## 4. Process (page wording)

1. **Share your requirements:** product, stack, timeline, budget, current challenges.
2. **Get matched:** "We identify developers and specialists whose experience closely matches your technical requirements."
3. **Review expertise:** evaluate the proposed expertise, model, scope and delivery plan.
4. **Start development:** the selected developer or team joins and works to an agreed delivery workflow.

**Unverified timing:**
- "Expert matching — Within 24–72 hours" → **Needs client confirmation** (CONFIRM-7).
- "Experts available" live badge → **Needs client confirmation** (CONFIRM-8).

## 5. What a prospect should prepare before contacting

From the page's step 1, plus what's needed to scope each model:
- product or project summary and current stage;
- the roles or skills needed (if known), and whether you want individuals, a team or a delivered project;
- blockchain platforms and tech stack;
- start date, expected duration, and hours or time-zone overlap needs;
- budget range (optional);
- how the work will be managed: your process or ours;
- security, compliance or confidentiality constraints. Don't send private keys, seed phrases or confidential documents in a first enquiry.

**Form gap:** the current `/contact` form captures only name, email, phone, project type (no hiring option) and message. File 11 has recommendations.

## 6. Items requiring client confirmation

| ID | Item |
|---|---|
| CONFIRM-1 | Which roles can actually be staffed now (vs. covered only as guides) |
| CONFIRM-2 | Dedicated Developer model: offered? full-time? billing basis? minimum term? who directs the work? |
| CONFIRM-3 | Dedicated Team: typical roles, who manages delivery, how scaling works |
| CONFIRM-4 | Project-based post-launch support terms |
| CONFIRM-5 | Whether clients can review profiles or interview proposed developers |
| CONFIRM-6 | Code and IP ownership terms |
| CONFIRM-7 | Matching time ("24–72 hours") |
| CONFIRM-8 | Availability indicator ("Experts available") |
| CONFIRM-9 | "Vetted expertise": what vetting process exists |
| CONFIRM-10 | "Free" consultation |
| CONFIRM-11 | Team location and time zones (guide title says "US-Focused") |
| CONFIRM-12 | Whether the "auditors" offered are independent of the development team |
