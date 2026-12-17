# Batch 15 findings (18 /services pages, audited 15 Dec 2026)

Average score 68.4. Strong (85+): 9 pages. Good: 1. Needs improvement: 1. Weak: 7. Nothing is Critical.

## Section-level observations (service)

The batch splits into two very different populations.

1. Rebuilt long-form pages (about 4,000 to 8,000 words each): cosmos-sdk-appchain-development, crypto-exchange-development, crypto-exchange-aml-compliance, crypto-exchange-kyc-aml, crypto-payment-gateway-development, crypto-tax-reporting-integration, crypto-wallet-development, crypto-wallet-push-notifications, defi-development-company, plus dapp-development (4.9k, weaker). They score 80 to 91. What works:
   - They state scope boundaries ("we are an engineering firm, not a law firm", "Who Does What" tables, "When We Will Tell You Not to Build").
   - They cite primary sources for regulation (CFR sections, FinCEN guidance numbers, IRS notices, EIPs).
   - Illustrative examples are labelled ("not a client case study", "Illustrative example (not a client result)").
   - Partners are named only from the confirmed list. Non-partners (BitGo, Jumio, Chainalysis, Koinly) are explicitly marked "not endorsements" or "no relationship".
   - Company facts are consistent ("since 2022", "1,000+ projects").
   - Duplication with the rest of the site is low (1% to 9%).

2. Legacy stub pages (about 120 to 330 unique words each): cross-chain-yield-aggregation, crypto-exchange-cold-storage, crypto-exchange-customer-support, crypto-exchange-institutional-features, crypto-exchange-market-microstructure, crypto-exchange-regulatory-strategy, defi-bridge-security-advanced, defi-impermanent-loss-deep-dive. They score 36 to 52. Shared patterns:
   - Identical template: H1 plus subtitle line repeated three times ("X — Y — X — Y"), a few clipped paragraphs ending in "...", then a one-answer FAQ.
   - Code or tables are truncated, or the headings exist with no body ("Spread and Depth Targets by Exchange Tier", "Priority State Licensing Costs", "Impermanent Loss Table").
   - Confident numbers with no source (ticket-mix percentages, FIX gateway price, depth thresholds, staffing ratios).
   - 20% to 53% of 5-grams are shared with the /services/page/N listing cards and the same related-link grid. That grid is not topic-matched (Austin location, Ethereum Roadmap 2025, "How to Launch a Token", Arbitrum vs Optimism vs Base).
   - None has a service offer, process or CTA beyond the generic template button.
   - They look like the pre-rebuild versions of the pages that were later rebuilt (see the rebuilt exchange pages).

Recurring items across the whole batch:
- "Book a Free Strategy Call", "free 30-minute strategy call" and "free architecture review" appear on 7 of 10 rebuilt pages. Free consultations are not corroborated company facts.
- Several rebuilt pages contain changelog language aimed at the page's own earlier version: "including the earlier version of this page" (crypto-exchange-kyc-aml, crypto-tax-reporting-integration, crypto-wallet-push-notifications) and "The code on the earlier version of this page would not have run" (push-notifications, tax-reporting).
- Dozens of 2026-dated events are asserted as fact. The reviewer could not verify them. They need a maintenance owner and a visible "last checked" date. Several pages already carry one ("checked 9 December 2026", "current to 8 December 2026").

## Critical and high-impact issues

| URL | Category | Quote | Why it matters | Suggested fix |
|---|---|---|---|---|
| /services/defi-bridge-security-advanced | factual error | Title/meta: "Anatomy of $1.5B in Bridge Exploits" vs body "Ronin ($625M), Wormhole ($320M), Nomad ($190M), Harmony ($100M)" | The listed incidents total about $1.235B, so the headline number does not match the page. It also ignores the later bridge losses the DeFi hub page cites (~$703M in 2026). | Re-add the arithmetic from the body, or extend the table to later incidents and cite sources. |
| /services/defi-bridge-security-advanced | unverifiable statistic | "Building a secure bridge is extremely expensive ($200,000-$500,000+)" and "Minimum 9 validators... key rotation every 6 months" | Unsourced price and hard security rules presented as requirements. | Label as design recommendations or source them. |
| /services/crypto-exchange-customer-support | unverifiable statistic | "#1 - Deposit not credited (40% of tickets)... #2 Withdrawal not received (25%)"; "One support agent per $500K-$1M in daily volume" | Precise operational figures with no source or "illustrative" label. | Source or label as illustrative planning heuristics. |
| /services/crypto-exchange-institutional-features | unverifiable statistic | "FIX development cost $40,000-$80,000 for a production FIX gateway"; "institutional traders will not trade >$100,000/day without it" | Unsourced price and threshold. Neither is supported by the site's own cost guide. | Remove, or link to the cost guide with a sourced range. |
| /services/crypto-exchange-regulatory-strategy | unsupported company claim / outdated | "We can provide a template AML program framework ($5,000-$10,000)" | A priced offer the company has not confirmed. The page also lists "States with no MTL requirement (as of 2025): Montana, South Carolina", which is stale given the 31-state MTMA adoption cited on /services/crypto-exchange-aml-compliance. | Remove the price. Refresh state guidance or point to the AML and exchange-development pages. |
| /services/crypto-exchange-regulatory-strategy | intent mismatch / thin | Heading "Priority State Licensing Costs" with no content; promised "multi-year roadmap" ends after Year 2 | Headline promise is not delivered. | Rebuild or merge the useful parts into the licensing section of /services/crypto-exchange-development. |
| /services/cross-chain-yield-aggregation | thin / generic filler | Whole page is a headline, a truncated "illustrative" APY list and clipped code | About 145 unique words, no service content. Its yield examples ("Aave USDC on Arbitrum: 5.8%") are undated. | Rewrite as a real architecture page (bridge/messaging risk, rebalancing cost model) or fold into /services/defi-yield-strategy-optimization. |
| /services/crypto-exchange-cold-storage | factual error (minor) / unverifiable | "FTX failed not because cold storage was technically broken but because customer assets were lent out"; "Minimum 3-of-5 multi-signature required for any cold withdrawal" | FTX misappropriation oversimplified as lending. 3-of-5 stated as a universal rule. | Reword (misuse of customer funds) and present 3-of-5 as one design pattern. |
| /services/defi-impermanent-loss-deep-dive | intent mismatch / factual muddle | "Complete Mathematical Derivation" but no derivation visible; "ETH has historically trended up... long-term ETH/USDC LPs have experienced more IL than if they had just held" | Promise not met. The closing sentence conflates IL with fees and misstates the cause. | Add the derivation (value = 2 sqrt(r)/(1+r) relative to HODL), a real table, and fix the sentence. |
| /services/crypto-exchange-kyc-aml, /services/crypto-tax-reporting-integration, /services/crypto-wallet-push-notifications | weak trust (editorial) | "including the earlier version of this page"; "The code on the earlier version of this page would not have run." | Internal changelog language on a public commercial page. It invites doubt about the vendor's previous work. | Remove references to earlier versions. Keep the "mistakes we correct" lists as general guidance. |
| 7 rebuilt pages | unsupported company claim | "Book a Free Strategy Call", "In a free 30-minute strategy call", "In a free architecture review" | Free consultations are not corroborated. | Reword to "Book a strategy call" / "architecture review" unless the owner confirms. |
| /services/cosmos-sdk-appchain-development | unsupported company claim | "Dedicated team: ClickMasters engineers working alongside your in-house Go or Rust developers." | Dedicated-team model is not corroborated. The same page lists phase-based delivery, which is corroborated. | Reword to fixed-scope / retainer language. |
| /services/crypto-payment-gateway-development | unsupported company claim (mild) | "Audit... for example by Trail of Bits / Certora"; "Cooley LLP is one of our partners if you need an introduction" | Partner names are on the confirmed list, but naming them as audit examples could read as an engagement or endorsement claim. | State only that they are partners, or that an independent audit is arranged by the client. |

## Unverified 2026 claims worth a maintenance check (could not be confirmed; plausible)

- cosmos-sdk-appchain-development: Interchain Security consumer-chain removal in 2026; Leap wallet shutdown 2026; SDK v0.55 consensus-key rotation.
- crypto-exchange-aml-compliance and crypto-payment-gateway-development: FinCEN withdrawal of the $250 Travel Rule proposal on 9 Nov 2026; MEXC Global order effective 10 Dec 2026; OCC GENIUS final rule 21 Oct 2026; Base "Denim" upgrade 5 Nov 2026; Solana Alpenglow live 21 Oct 2026.
- crypto-exchange-kyc-aml: FIN-2026-R001 (13 Feb 2026); CDD proposal 19 Nov 2026.
- crypto-tax-reporting-integration: IRS Notice 2026-20 and the 5 March 2026 electronic-statement proposal.
- crypto-wallet-push-notifications: Firebase InstanceId/device-group decommission 29 Sep 2027; Firebase Admin SDK 14.6.0.
- defi-development-company: TVL $63B on 4 Dec 2026; Drift and Kelp DAO April 2026 incidents; Aave V3 and Uniswap v4 licence change dates; SEC staff 13 Apr 2026; CFTC 29 May 2026.

No web searches were used. Everything above is marked "reviewer knowledge" in the JSONL. Consistent with the brief: Uniswap v4 (Jan 2025), Pectra/EIP-7702 (May 2025), MiCA transition end (1 Jul 2026), Code4rena wind-down (May 2026), Defender hosted retirement (1 Jul 2026), Reown rename, Anchor use, no web3.js/Truffle/Goerli references.

## Cannibalization and merge candidates

- /services/defi-bridge-security-advanced vs /process/cross-chain-bridge-architecture and /process/defi-protocol-security: same bridge-security intent. The service page has about 120 unique words; the process pages are the better home. Merge candidate (needs evidence of the process pages' depth and traffic). Alternatively, rewrite this page as the commercial "bridge security engineering" offer, which /services/cosmos-sdk-appchain-development already links to under that anchor.
- /services/cross-chain-yield-aggregation vs /services/defi-yield-strategy-optimization: both thin or overlapping on yield routing. Merge candidate (needs evidence). The Cosmos page and the DeFi hub both link to the cross-chain page, so keep the URL live while consolidating.
- /services/crypto-exchange-regulatory-strategy vs the licensing section of /services/crypto-exchange-development (far more current) and /services/crypto-exchange-aml-compliance. The stub is a weaker duplicate. Improve in place, or merge candidate (needs evidence).
- /services/crypto-exchange-cold-storage vs /process/crypto-wallet-key-management and the custody section of /services/crypto-exchange-development: partial overlap. Keep as a spoke but deepen it.
- /services/dapp-development vs /services/web3-development-company, /services/web3-mobile-app-development and /services/smart-contract-development: overlapping full-stack Web3 build services. Medium risk. Differentiate by sharpening the DApp-UX angle, which is this page's strongest section.
- /services/crypto-exchange-kyc-aml vs /services/crypto-exchange-aml-compliance: explicitly split (onboarding vs post-onboarding), 6% to 8% overlap. Acceptable. Retitle one so the "KYC/AML" slug does not imply the other page's scope.

## Pages to improve rather than remove

All of the following have a clear search intent and fit the hub-spoke structure. They need rebuilding to the standard of their rebuilt siblings (decision framework, sourced figures, process, "who does what", CTA):
- crypto-exchange-cold-storage, crypto-exchange-customer-support, crypto-exchange-institutional-features, crypto-exchange-market-microstructure, crypto-exchange-regulatory-strategy: stub exchange spokes. Reuse the structure of crypto-exchange-aml-compliance and crypto-exchange-kyc-aml.
- defi-bridge-security-advanced: fix the $1.5B arithmetic, add 2023 to 2026 incidents with sources, turn the secure-bridge spec into reasoned guidance.
- defi-impermanent-loss-deep-dive: complete the derivation and table, correct the ETH-trend sentence, add depeg and concentrated-liquidity caveats, link to the yield calculator.
- cross-chain-yield-aggregation: rewrite, or consolidate with the DeFi yield page.
- dapp-development: keep, but trim the generic service blurbs and add concrete examples.
- Rebuilt pages: remove "earlier version" language and "free" consultation wording; add a visible last-reviewed date where missing.
