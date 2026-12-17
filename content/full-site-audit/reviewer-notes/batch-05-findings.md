# Batch 05 findings (40 pages: /hire, home, /howto)

Average score 64.9. Range 46 to 91. All 40 files were read in full. Two claims were checked by web search; everything else is reviewer knowledge.

## Section-level observations

### Hire (13 guides plus /hire/page/2)
- The 12 rebuilt role guides are the strongest cluster after the token guide (scores 73 to 79). They are current: Solidity 0.9, Anchor 1.0, Hyperledger under LF Decentralized Trust, Polkadot Hub and Agile Coretime, Reown AppKit, EIP-7702, Code4rena shutdown. They are specific, avoid company claims, and are honest about what ClickMasters does not do.
- Shared weaknesses:
  - None except the Solidity guide gives a screening exercise.
  - None gives a cost or timeline range, a rate, or a sample brief.
  - Each page is a "what to look for" explainer with a thin CTA.
  - The "Where X fits in our services" blocks are mostly one-line cards.
- Template grammar errors: "a Enterprise Blockchain Developer", "a NFT Developer". The pattern is " : FAQs" with a stray space.
- Table row labels (Fabric, Besu) and some card headings are missing in the extracted text. Verify the rendering.
- /hire/hire-hyperledger-fabric-developer is NOT cleanly rebuilt (see critical issues below).
- /hire/page/2 is 96.7% duplicate of /hire.

### Home
- It is well structured and correctly labels its example projects as illustrative.
- The US-positioning copy and the "free" call language are the main trust risks.

### How-to (24 guides plus hub)
Quality is bimodal.
- Strong, modern, nuanced pages:
  - /howto/how-to-launch-a-token (91). I recomputed its vesting and AMM numbers; they are right.
  - /howto/how-to-accept-crypto-payments (85)
  - /howto/how-to-build-crypto-wallet (83)
  - /howto/how-to-create-dao (83)
- A large legacy tier (46 to 58) shares one template: headline cost/timeline numbers, a code sample, and a two-question FAQ.
  - The numbers are unsourced.
  - The code samples are often broken or insecure.
  - Several pages disagree with their siblings.
- Four topic clusters are duplicated across pages, which creates both cannibalisation and contradictory advice:
  - DeFi build/launch
  - Web3 app
  - Smart contract audit
  - Token launch
- Almost every page ends with a CTA "Download the X Guide" that links to /howto (no download exists).
- Every page carries the same four-card "related how-tos" block (DeFi launch, Fabric setup, multi-chain deploy, loyalty program). It is irrelevant on most pages and is site-wide chrome.

## Critical and high-impact issues

| URL | Category | Exact quote | Why it matters | Fix |
|---|---|---|---|---|
| /hire/hire-hyperledger-fabric-developer | unsupported company claim / generic filler / duplicate | "typical ranges for experienced US-based or US-market contractors in 2026, consistent with the figures above on this page" | The rebuilt top section is followed by a legacy block. "figures above" refers to nothing. US-market rates ($150-$250, $250-$400/hr) are unsourced and read as ClickMasters pricing. | Delete the legacy block or rewrite it. Keep the rebuilt top section. |
| same | unsupported company claim | "you get engineers who have run Fabric in production"; "a vetted engineer can often start within one to three weeks"; "that is the screening we apply to our own engineers"; "When clients hire Hyperledger developer capacity from us ... a typical team looks like this" | Staffing speed, vetting and client history are not supplied by the owner. The dedicated-developer / staff-augmentation model is also not corroborated. | Remove. Restate in terms of fixed-scope builds, dedicated teams and advisory retainers. |
| same | keyword stuffing | "hire Hyperledger developer" appears about 25 times | Competes with /hire/hire-hyperledger-developer (cannibalisation). Reads as spam. | Move the shared phrase to the sibling and keep Fabric-specific terms here. |
| same | outdated | "v2.5.16 and v3.1.5 the latest patches as of June 2026" | Stale at Dec 2026. | Remove version numbers or date them. |
| /hire/page/2 | duplicate / unsupported claim | "A blockchain specialist joins your existing team and works within your tools, workflow and roadmap" | 81% overlap with /hire, with intro, FAQ and schema repeated. Advertises a dedicated-developer model not corroborated. | Make page 2 a pure listing (short intro, noindex-follow or a self-referencing canonical). Remove or qualify the dedicated-developer model. |
| / (home) | unsupported company claim | "A Blockchain Development Company in the USA"; "As a blockchain development company in the USA"; "Built for U.S. business needs"; "Free 30-min strategy call"; "Our team is made up of blockchain engineers and architects" | The US is a market focus, not an office. Free consultations, team makeup and a single project lead are not supplied. | Reword to "serving US clients". Drop "free" and the team-composition line. |
| / (home) | internal contradiction | FAQ: "we can also review and audit smart contracts from an existing codebase as a standalone engagement" | /hire/hire-smart-contract-auditor: "Does ClickMasters perform audits? No." The site gives two answers. | Pick one and align the home FAQ, /howto/how-to-conduct-smart-contract-audit* and the audit process page. |
| /howto/how-to-integrate-chainlink-vrf | factual error | "address constant VRF_COORDINATOR = 0x9DdfaCa8... // Mainnet"; heading "VRF V2.5 Direct Funding" | Web search: Chainlink docs use that address as the Sepolia v2.5 coordinator. Anyone copying it to mainnet fails. The code uses the subscription flow under a direct-funding heading. "block.timestamp ... +/-15 seconds" is also pre-merge. | Correct the address and label, fix the heading, update the timestamp note. |
| /howto/how-to-implement-chainlink-automation | factual error | "Cost per performUpkeep call: approximately 0.01-0.05 LINK"; `liquidatable[liquidatable.length] = positions[i];` | Automation is billed as gas plus a premium, not flat LINK. The sample writes past a zero-length memory array and reverts. | Rewrite the pricing section from current Chainlink docs. Fix the sample. |
| /howto/how-to-implement-cross-chain-bridge | factual error / unverifiable | "LayerZero's security is superior to a custom bridge"; `oft.send(..., { refundAddress, lzTokenFee }, { value })` | The send signature is wrong for OFT v2. The security claim ignores DVN configuration and has no CCIP/Wormhole comparison or hack history. "10-20 minutes" and "$15,000-$30,000" are unsourced. | Fix the call signature. Qualify the security claim. Source or remove the figures. |
| /howto/how-to-implement-multichain-nft | outdated | `endpoint.send(destinationChainId, remoteAddress, payload...)`; ONFT721 from solidity-examples | LayerZero V1 patterns. The lock-and-mint sample has no source verification. | Move to V2 (OApp/ONFT) and add message validation. |
| /howto/how-to-build-defi-protocol | factual error | "Chainlink TWAP for collateral price (not spot - flash loan resistant)" | Chainlink does not provide TWAP feeds. This misleads protocol designers. | Say "Chainlink aggregated feed plus staleness checks, or a DEX TWAP with liquidity limits". |
| /howto/how-to-conduct-smart-contract-audit-process | factual error / inconsistency | "Slither, Mythril, Echidna catch 40-60%"; `echidna-test . --contract LendingPool` | /howto/how-to-create-smart-contract says Slither alone catches "70%+". Neither is sourced. The command is the old name. | Remove or source the percentages. Update the command. |
| /howto/how-to-choose-blockchain-development-company | weak trust | "After 1,000+ projects, we know exactly what separates credible blockchain development firms"; "Ask for 5 deployed smart contract addresses"; "call two client references" | The page demands evidence the company cannot publicly show (no client names, illustrative case studies). "Very low prices ... are almost always a quality signal" has the opposite meaning from the one intended. | Present neutral criteria. Say what ClickMasters can show (verified contracts it chooses to disclose). Fix the wording. |
| /howto/how-to-create-smart-contract | outdated | "~500,000-800,000 gas (~$20-$100 on Ethereum mainnet at current gas prices)" | Mainnet gas in 2026 is far lower. Also "$6B+ in exploits is disproportionately from unaudited" is unsourced. | Recompute or express as gas units. Source or remove the exploit statistic. |
| /howto/how-to-deploy-smart-contract-multi-chain | outdated | `url = "https://api.arbiscan.io/api"`; "check `forge gas-price`" | Etherscan V2 unified API replaced per-chain V1 endpoints. `forge gas-price` does not exist (it is `cast gas-price`). | Update the config and command. |
| /howto/how-to-build-crypto-wallet | unverifiable / inconsistent | "$47,000-$165,000" vs "$47,000-$120,000"; "$70,000-$360,000" vs "$120,000-$250,000+" | Two contradictory cost sets on one page. "Most wallet incidents we review" implies a client history. | Reconcile or remove. Reword the incident line. |
| /howto/how-to-add-blockchain-to-existing-app | unverifiable | "$15,000-$40,000, 5-8 weeks" vs "$0 development cost, live in 1-3 days" | A 5-8 week, $15k-$40k payments pattern sits next to a $0, 1-3 day option for the same use case. | Explain the difference (processor vs custom) or remove the figures. |
| /howto/how-to-launch-nft-collection | internal contradiction | "EIP-2981 royalty (set 2.5-7.5%)" + "Set your collection royalty rate on OpenSea immediately after mint" vs "Royalties are not guaranteed" | The legacy half contradicts the 2026 half. "runs this checklist with clients on every launch" is an unsupported client claim. | Rewrite the phases to match the 2026 section. Reword the client line. |
| /howto (hub) | intent mismatch / editorial | stat strip "30 / Practical / 100% / 2026"; title "How to Set Up Blockchain Infrastructure" vs H1 "Learn Blockchain Step by Step" | Placeholder stats, a title that does not match the H1, and 76% duplicate with /howto/page/2. | Fix the stats. Align the title and H1. Move infrastructure to its own page if wanted. |
| /hire/hire-gamefi-developer | editorial | Meta: "...and must work within Steam." | The meta description is truncated mid-thought. | Rewrite the meta. |

## Cannibalisation and merge candidates

All of these need evidence (Search Console) before any redirect or merge.

1. **DeFi build/launch.** Three pages answer the same journey with conflicting numbers:
   - /howto/how-to-build-defi-protocol: 24-32 weeks, TVL cap 90 days, $1M seed.
   - /howto/how-to-build-defi-protocol-step-by-step: 24-30 or 34-44 weeks, $1M cap for 30 days.
   - /howto/how-to-launch-defi-protocol: 27 weeks, $500K cap for 30 days.
   - Suggestion: one authoritative guide plus a distinct launch-operations page, with numbers reconciled.
2. **Web3 app.** /howto/how-to-build-web3-app and /howto/how-to-build-web3-application share the same stack and query, with 20-week vs 12-32-week timelines. The second is a 483-word subset.
3. **Audit.**
   - /howto/how-to-conduct-smart-contract-audit (buyer view) and /howto/how-to-conduct-smart-contract-audit-process (auditor view) are close in intent.
   - Both overlap /process/smart-contract-audit-process and /hire/hire-smart-contract-auditor.
   - The two how-tos give conflicting tool-detection rates.
4. **Token launch.** /howto/how-to-launch-token-checklist (title "How to Launch a Token Step by Step") is a weaker, cost-based subset of /howto/how-to-launch-a-token. It also overlaps /tools/token-launch-checklist-40-steps and /comparison/how-to-launch-a-token.
5. **Integrate blockchain.** /howto/how-to-add-blockchain-to-existing-app and /howto/how-to-integrate-blockchain-existing-business use the same "blockchain is additive" answer and the same phrase.
6. **Hyperledger.** The legacy block in /hire/hire-hyperledger-fabric-developer targets "hire Hyperledger developers", which competes with /hire/hire-hyperledger-developer.
7. **Vendor selection.** /howto/how-to-choose-blockchain-development-company vs /resources/how-to-choose-blockchain-development-company (title Jaccard 1.0) vs /services/why-choose-clickmasters.

## Improve rather than remove
- All 12 rebuilt hire guides. Add a vetting exercise, a sample brief and typical engagement shape.
- /howto/how-to-implement-chainlink-automation, /howto/how-to-integrate-chainlink-vrf, /howto/how-to-implement-cross-chain-bridge, /howto/how-to-implement-multichain-nft and /howto/how-to-deploy-smart-contract-multi-chain. They have real search demand and just need factual repair.
- /howto/how-to-build-blockchain-loyalty-program and /howto/how-to-build-token-launchpad. Make the contracts compilable and add compliance notes.
- /howto/how-to-launch-nft-collection. Remove the 2021-era legacy phases.
- /howto hub and /hire/page/2. Fix the listing pages.

## Strongest pages (keep, light edits)
- /howto/how-to-launch-a-token (91). Reconcile its dates and the "free strategy call" wording.
- /howto/how-to-accept-crypto-payments (85). Fix the dead "Download" CTA.
- /howto/how-to-create-dao (83). Add citations for the cost table.
- /howto/how-to-build-crypto-wallet (83). Reconcile the cost inconsistency.
- /hire/hire-solidity-developer (79). Source the 0.9.0 breaking-change list.

## Verification log
- SEC transfer agent modernisation proposal (Sept 2026), from the security-token hire page. Confirmed via web search (Skadden, Jones Day, Morgan Lewis, WilmerHale summaries, proposal dated 1 Sept 2026).
- Chainlink VRF v2.5 coordinator 0x9DdfaCa8... is the Sepolia coordinator. Confirmed via Chainlink docs in search results.
- Not independently verified:
  - SEC/CFTC 17 Mar 2026 interpretive release
  - SEC "Regulation Crypto Assets" (Aug 2026 proposal)
  - OWASP SC Top 10 (2026)
  - Coinbase Commerce 31 Mar 2026 discontinuation
  - Anchor 1.0 tooling details
  - wagmi v3
  - the Solidity 0.9.0 removals
  - the Polkadot ink! v6 statement
