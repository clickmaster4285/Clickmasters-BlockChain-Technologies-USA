# 04 — Production-Grade UX Strategy for DApps

**Purpose:** define what "production-grade UX" means in a concrete, technically accurate way. This framework supports the positioning, feeds the page's main differentiating section, and gives ClickMasters' delivery team a reusable checklist.

**Core idea:** in a DApp, UX is not only visual design. The blockchain introduces:
- irreversible actions
- probabilistic timing
- fees
- signatures the user may not understand
- several failure points outside the app's control (wallet, RPC, network)

Production-grade UX means the app behaves predictably and honestly at every one of those points.

---

## 1. The six pillars

| Pillar | User question it answers | Failure if ignored |
|---|---|---|
| 1. Onboarding | "How do I get in, and do I need a wallet?" | Users bounce at the connect screen |
| 2. Transaction clarity | "What am I signing, what will it cost, and did it work?" | Duplicate submissions, support tickets, lost trust |
| 3. Resilience | "What happens when something goes wrong?" | Stuck states, blank screens, funds sent on the wrong chain |
| 4. Performance | "Why is this slow?" | Spinners on every page; RPC rate-limit errors under load |
| 5. Accessibility & responsiveness | "Can I use this on my phone, with a screen reader, or with a keyboard?" | Excludes users; wallet handoff breaks on mobile |
| 6. Safety without friction | "Is this safe to approve?" | Phishing exposure, unlimited approvals, blind signing |

---

## 2. Pillar 1 — Wallet onboarding

| Practice | Implementation detail | Source |
|---|---|---|
| Let users explore before connecting | Read-only browsing; ask for connection only when the user takes an action that needs it | Tezos dApp best practices; general Web3 UX guidance |
| Detect every installed wallet | EIP-6963 discovery instead of relying on `window.ethereum` | EIP-6963 (Final) |
| Support mobile wallets | WalletConnect via Reown AppKit (QR on desktop, deep link on mobile) | docs.reown.com |
| Offer a no-extension path | Embedded wallets (email, social login, passkey), e.g., Privy, Dynamic, Turnkey, MetaMask Embedded Wallets | ClickMasters mobile page |
| Gasless first actions where the business model allows | ERC-4337 paymasters sponsor gas; EIP-7702 brings batching and sponsorship to existing EOAs | ERC-4337, EIP-7702 |
| Sign in without a transaction | Sign-In with Ethereum (ERC-4361) creates a server session from a signed message; no gas | ERC-4361 |
| Explain in plain language | First-time tooltip: "A wallet is your account. We never see your keys." | — |
| Remember the user | Reconnect silently on return visits when the wallet allows; show the connected address and network clearly | wagmi reconnect behaviour |

**Decision rule — external vs embedded wallets:**
- Crypto-native audience (DeFi traders): external wallets first.
- Mainstream audience (loyalty, gaming, consumer): embedded wallet first, with an upgrade path to self-custody.
- Mixed audience: offer both.

---

## 3. Pillar 2 — Transaction clarity

### 3.1 Before signing
- **Simulate first.** Run `eth_call` and gas estimation before opening the wallet. If the call would revert, explain why in plain language, for example "Your balance is lower than the amount" or "This sale has ended". Don't let the wallet show a generic failure.
- **Preview the outcome.** Show what the user gives, what they get, the fee estimate in native token and fiat, slippage tolerance, and the recipient contract.
- **Make fees understandable.** Show EIP-1559 fees as a range (a likely cost and a maximum cost). On Solana, explain that a priority fee may speed up inclusion. Note that fees are charged even if a transaction fails.
- **Approvals.** Request exact-amount token approvals by default, and offer an "unlimited" option only when the user chooses it. Where supported, use EIP-2612 permits to remove one transaction.

### 3.2 Transaction state model

Every write action follows this state machine, and the UI must represent each state:

| State | Trigger | What the UI shows | User controls |
|---|---|---|---|
| Idle | — | Action button with preview | — |
| Awaiting signature | Wallet prompt opened | "Confirm in your wallet". On mobile: an "Open wallet" button for the deep link | Cancel |
| Rejected | User declined in wallet | Neutral message, not an error colour: "You cancelled — nothing was sent" | Try again |
| Submitted / pending | Hash received | Hash with explorer link, elapsed time, "You can leave this page" | View on explorer |
| Slow / stuck | Not included within the expected window | "Taking longer than usual". Explain that network fees may have risen; offer speed-up guidance (replace-by-fee in wallet) | Speed up (wallet), keep waiting |
| Replaced | Same nonce mined with different hash | Follow the replacement hash automatically | — |
| Confirmed | Included in a block, status success | Success with outcome ("You received 120 USDC") and next action | Next step |
| Finalized (when it matters) | Finality reached | For high-value flows, show "Finalized" separately from "Confirmed" | — |
| Reverted | Included, status failed | Decoded revert reason, the gas that was spent, how to fix it | Retry with adjustments |
| Dropped | Disappeared from mempool | "This transaction was not processed. No funds moved." | Resubmit |

These states follow the Ethereum transaction lifecycle in ethereum.org's transactions documentation (submitted, mempool, included, finalized).

### 3.3 After signing
- **Persist pending transactions** in local storage, so a refresh or a closed tab does not lose them.
- **Show history** from the indexer, with clear labels ("Deposited 2 ETH to Vault"), not raw method names.
- **Notify on completion** with an in-app toast. On mobile, use push notifications through a backend (ClickMasters' mobile page covers APNs and FCM).
- **Make optimistic updates reversible.** If the UI updates before confirmation, mark the item "pending" and roll it back if the transaction fails.

---

## 4. Pillar 3 — Resilience and error handling

| Situation | Production behaviour |
|---|---|
| Wrong network | Detect the chain ID, explain which network is needed and why, then offer a one-click switch via `wallet_switchEthereumChain`. On error 4902, offer `wallet_addEthereumChain` |
| Wallet disconnected or locked | Keep the page readable and show a reconnect prompt; never a blank screen |
| Account changed in the wallet | Refresh balances and permissions immediately; clear user-specific caches |
| RPC failure or rate limit | Fall back to a second provider automatically; show stale-data indicators instead of errors |
| Indexer lag | Show "Last updated N blocks ago"; read critical values directly from the chain |
| Insufficient gas token | Detect it before signing; explain how to get the native token, or use sponsorship |
| Unknown revert | Fall back to a plain-language message plus a support reference |
| Contract paused (incident) | Show a banner with the status and a link to updates; disable affected actions |

**Error message rules**
1. Say what happened.
2. Say whether funds moved.
3. Say what to do next.
4. Never show raw RPC error JSON.

---

## 5. Pillar 4 — Performance

- **Index, don't scan.** Lists, histories and dashboards come from subgraphs or a custom indexer plus a database, not from repeated RPC log queries.
- **Batch reads.** Multicall for many contract reads. Avoid waterfall requests.
- **Cache with intent.** Cache indexed and public data (Redis, CDN). Always fetch live state for values used at signing time (balances, allowances, nonces).
- **RPC redundancy.** Use at least two providers with health checks. Use WebSockets or polling with backoff for real-time updates.
- **Frontend budget.** Code-split heavy wallet SDKs, use server-side rendering for public pages, and optimize media with IPFS gateway caching or a CDN.
- **Fewer wallet prompts.** Batch approve-and-act with ERC-4337, EIP-7702 or permits where supported. Use SIWE sessions so users don't sign on every visit.
- **Measure.** Track Core Web Vitals and time-to-first-interaction. Also track transaction success rate, median confirmation time, RPC error rate, and abandonment at the wallet prompt.

---

## 6. Pillar 5 — Accessibility and responsiveness

- **Target WCAG 2.2 Level AA** (current W3C Recommendation, ISO/IEC 40500:2025).
- **Keyboard:** every action reachable by keyboard, with visible focus states. Wallet modals must trap and return focus correctly.
- **Screen readers:** label transaction states with ARIA live regions, so a status change is announced.
- **Contrast and colour:** never rely on colour alone for success or failure. Add icons and text.
- **Addresses and hashes:** shorten them for display, but provide copy buttons and full values for assistive technology.
- **Mobile-first:** design layouts for small screens first. Test the WalletConnect deep link and return flow on iOS and Android. Note Solana Mobile Wallet Adapter's Android-only limitation (per ClickMasters' mobile page).
- **Touch targets** and readable number formatting (decimals, thousands separators, token symbols).

---

## 7. Pillar 6 — Safety without friction

| Risk | UX safeguard |
|---|---|
| Blind signing | Use EIP-712 typed data so wallets show readable fields; explain each signature in-app before the prompt |
| Phishing / fake domains | SIWE domain binding (ERC-4361); show the official domain; never ask for seed phrases (state this in the UI) |
| Unlimited approvals | Exact-amount approvals by default; an in-app "Manage approvals" view where relevant |
| Malicious delegation | Never request EIP-7702 authorizations to unaudited contracts (per the EIP's own warning) |
| Session hijack | Short-lived SIWE sessions, nonces, HttpOnly cookies, re-authentication for sensitive actions |
| Frontend supply chain | Locked dependencies, Content Security Policy, subresource integrity where possible |
| Hardware wallet users | Allow longer confirmation timeouts; show "Confirm on your device" (ClickMasters hardware-wallet page) |

---

## 8. UX quality gates (ClickMasters delivery checklist)

Use this checklist before a DApp leaves testnet:

- [ ] Every write action has all ten states from §3.2 designed and implemented.
- [ ] Every contract revert reason maps to a plain-language message.
- [ ] Wrong-network, disconnected, account-switch and RPC-failure paths tested.
- [ ] Tested on desktop extension wallets, at least two mobile wallets via WalletConnect, and an embedded wallet (if offered).
- [ ] Hardware wallet path tested (if offered).
- [ ] Fee preview shown for every transaction; insufficient-gas detection works.
- [ ] Approvals default to exact amounts.
- [ ] Keyboard-only and screen-reader pass on critical flows; WCAG 2.2 AA contrast.
- [ ] Pending transactions survive refresh and tab close.
- [ ] Indexer lag and stale data surfaced honestly.
- [ ] Analytics in place for the connect-to-first-transaction funnel.

---

## 9. How this appears on the service page

- **Main H2:** "Production-Grade DApp UX: What It Means in Practice". It introduces the idea that UX is behaviour, not only visuals.
- **Six H3s,** one per pillar, each with 2–4 concrete practices (not slogans).
- **A compact transaction-state table,** the visual differentiator. No competitor shows one.
- **A short "UX quality gates" bullet list** as proof of process.
- The UX framing also appears in the hero, the process (UX planning stage), the FAQ ("How do you make a DApp user-friendly?") and the final CTA.

**Claim discipline:** the page describes these as ClickMasters' *approach and standards*. It does not claim metrics (conversion uplift, abandonment reduction) that ClickMasters has not measured and supplied.
