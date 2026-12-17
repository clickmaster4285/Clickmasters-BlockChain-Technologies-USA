# 01 — Page Audit

**Audited:** 8 December 2026, from source: the two `data/services.ts` entries plus the generic service template `app/service/[...slug]/page.tsx`. The live page was not fetched for this package (the local dev server was not used; see README).

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "hire-web3-full-stack-developer"` in `data/services.ts`, rendered by the generic service template. Not a registered content page |
| Duplicate entries | **Two identical entries**: lines 1968–2027 (renders, first match) and 3059–3118 (dead copy). A `diff` of the two blocks shows no difference |
| Title | No entry in `config/title-overrides-2026.ts`; derived from the entry title "Hire Web3 Full-Stack Developer — Frontend to Smart Contract Integration Specialists" |
| Meta description | No entry in `config/description-overrides.ts`; excerpt-derived from the first section |
| Canonical / robots | Self-canonical `/services/hire-web3-full-stack-developer`; indexable; in the services sitemap (no redirect in `config/content-redirects.json`) |
| H1 | Same as the entry title |
| Body | Seven short text sections (about 230 words): skill requirements intro, frontend, backend, smart contracts, "the full-stack distinction", a hiring tip (The Graph), salary range. Plus the template's generic deliverables / timeline / estimate blocks |
| FAQs | None. `schema` lists `FAQPage`, but there is no FAQ section, so no FAQPage markup is emitted (`lib/schema-primitives.ts` ~75) |
| Sources | None |
| `internalLinks` (not rendered) | `/hire-blockchain-developers/`, `/web3-development-company/`, `/web3-dapp-architecture/` (old URL format) |
| Nav | No nav item. The `/hire` hub lists "Web3 full-stack developers" → `/hire/hire-web3-developer` |
| Page type | A hiring guide (what skills to look for, how to screen, what it costs) living under `/services/`. It has no ClickMasters offer, engagement model or process: it is a `/hire/*` guide in the wrong folder |

## Claims in the legacy copy

| Legacy item | Problem | Position on `/hire/hire-web3-developer` / `/hire` |
|---|---|---|
| "Salary range: $140,000–$200,000 depending on Solidity depth and experience level" | **Unsourced salary figure, no date, no location.** Breaks the claims rules; cannot be kept without a cited survey | Not moved. (The target page has its own unsourced hourly rates and team costs; see README owner notes) |
| "They are the rarest and most in-demand engineers in the blockchain ecosystem" | Unsourced superlative | Not moved. Target says the specific combined skills (subgraphs + GraphQL, production wagmi, ERC-4337) are scarce, which is a softer, defensible framing |
| Frontend stack: React/Next.js, TypeScript, viem + wagmi, RainbowKit or ConnectKit, The Graph | Accurate and current (viem/wagmi framing is what the owner prefers) | Covered: target "Web3 front-end developer" (React/Next.js, wagmi + viem, WalletConnect, The Graph, account abstraction) |
| Backend: Node.js/Python, PostgreSQL, Redis cache, event listeners (ethers.js or viem `watchContractEvent`), Docker | Accurate; `watchContractEvent` is a real viem action | Covered: target "Web3 back-end" role and "The Graph / indexing developer" |
| Smart contracts "working knowledge" (call functions, handle reverts in the UI, tell frontend bugs from contract behaviour) | Accurate, useful framing | Partly covered (target FAQ on Web2 → Web3 mental models: irreversibility, gas, contract interaction patterns). Optional gap, see file 05 §5 |
| Transaction lifecycle "pending → confirmed → failed", off-chain indexing, real-time price feeds | Accurate | Covered on target ("Transaction UX design", indexing) and in depth on `/services/dapp-development` (transaction feedback, error recovery, fast on-chain data) |
| Hiring tip: ask candidates to write a subgraph schema and mapping handler | Accurate, useful | Covered: target "The Graph subgraph development" under "The Hardest Web3 Skills to Find" |
| Template "Build N weeks" style blocks | Generic, contradict the hire hub's engagement models | Hub owns engagement models (dedicated developer, dedicated team, scoped project) |

No NDA, fixed-price, award, client-name, team-size or 24/7 claims on the legacy page.

## Topic coverage compared with existing pages

| Legacy topic | Where it is already covered |
|---|---|
| Head term "hire Web3 full-stack developer" | `/hire/hire-web3-developer` (title "Hire Web3 Developer — Full-Stack dApp Development Skills and Market Rates"; hub anchor "Web3 full-stack developers"; description override "…combine full-stack engineering with blockchain skills…") |
| Frontend / backend / indexing skill map | `/hire/hire-web3-developer` "Web3 Developer Skill Map" |
| How to screen candidates | `/hire/hire-web3-developer` "The Hardest Web3 Skills to Find"; `/hire` hub "how to verify" guidance |
| Building a full-stack dApp as a project | `/services/dapp-development`, `/services/web3-development-company` ("What is full-stack Web3 development?" FAQ) |

Every topic is covered elsewhere. Legacy-only content is one unsourced salary range and one unsourced superlative.

## Decision

Not distinct (file 05). 301 to `/hire/hire-web3-developer`, same pattern as `/services/hire-gamefi-developer` → `/hire/hire-gamefi-developer`. Remove both `data/services.ts` entries. Owner applies; nothing outside this folder edited.
