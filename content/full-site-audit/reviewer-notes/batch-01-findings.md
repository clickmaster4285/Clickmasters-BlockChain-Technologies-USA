# Batch 01 findings (28 pages: 5 blogs, 12 calculators incl. hub, 11 case studies incl. hub)

Method: all 28 review files read in full. One web search used (SEC Release 34-106402 confirmed real: 17 Sept 2026, five-year exemptive order, tokenized NMS stock on permissioned AMM venues). All other judgements from reviewer knowledge plus arithmetic recomputation.

## Section-level observations

### Blogs (5 pages, scores 76-91, mean about 87)
The strongest content on the site. Four of five (patient consent, admin keys/multisig, tokenized real-estate liquidity, Uniswap v3 range) are specific, primary-sourced, dated, intent-matched, and show their working (Uniswap page: formulas recomputed correctly; real-estate page: worked buyback example reconciles; consent page cites CFR sections and a gateway code example). They say when NOT to use a blockchain and carry honest disclaimers. Weakness: `/blogs/what-is-blockchain-development` is a head-term page that duplicates service/cost/process pages (18.8% shared 5-grams), has a broken table (rows turn into H3s, repeated heading), an unsourced price table, and a stale OpenZeppelin Defender sentence.
Minor site-wide: "Keep reading" cards show inconsistent reading times (22 vs 17/16 min for the same post); "Book a Free ..." CTAs use "free", which is not corroborated.

### Calculators (12 pages, scores 30-60, mean about 48)
The weakest section. Pattern: a single template ("Practical / Fast / Decision Ready", "Free initial consultation, no-obligation") wrapped around thin reference tables, with 33-52% shared 5-grams. Most pages are labelled "Interactive web tool" but the extracted text shows no inputs, only static tables or blank fill-in lists ("_______ tokens/month"). Cards are dated June 23, 2025; DeFi yields are a self-declared mid-2025 snapshot. Several pages assert internal data that is not supported ("12 documented supply chain deployments", "200+ actual project quotes", "50+ DeFi engagements"). Four pages have arithmetic or factual errors (see below). Hub `/calculators` repeats every card twice and mis-categorises tools.

### Case studies (11 pages, scores 74-83, mean about 77)
Good writing and good regulatory scaffolding (21 CFR Part 11, GENIUS Act dates, Verra/Gold Standard history, Harvest Finance, Morpho Blue immutability are correct). The hub is exemplary on honesty (illustrative labelling, failures section, vendor-verification checklist). The child pages undermine it: bodies say "We built", "The client reports...", "Figures as reported by the client/CRO/brand", "The protocol is live, so we keep its name confidential" (Arbitrum vault page spec sheet: "confidential - active protocol"), while the only disclaimer is one line at the very bottom. Meta descriptions say "Illustrative scenario", the hub says "modeled, not reported by clients". Mixed signals are a trust risk (and an advertising-substantiation risk the hub itself warns about). Related-link blocks are padded with irrelevant pages (nonprofits, medical device, Charlotte, Crypto M&A).

## Critical and high-impact issues

1. /calculators/supply-chain-blockchain-roi-calculator - UNSUPPORTED COMPANY CLAIM + FACTUAL ERROR. Quote: "Based on actual results from our 12 documented supply chain deployments"; "Real deployment data"; "Payback period: $320,000 / $310,500 = 10.3 months" and "5-year NPV (at 8% discount rate): $1.08M". Payback is about 12.4 months; NPV is about $0.92M. Benchmarks (97-99% query-time reduction, "average 11.2 months") invented. Fix: remove deployment claims, label benchmarks as assumptions, correct maths.
2. /calculators/blockchain-development-cost-estimator - INTENT MISMATCH + UNSUPPORTED. Quote: "get a realistic cost range. Based on 200+ actual project quotes". Page shows no ranges, only Q1/Q2/Q5/Q8 options. Fix: publish the ranges or retitle; drop the 200+ claim.
3. /calculators/nft-rarity-calculator - FACTUAL ERROR. "0.30 x 0.02 x 0.05 x 0.25 = 0.0000075 (0.00075%)": correct is 0.000075 (0.0075%). Fix the number.
4. /calculators/crypto-exchange-volume-calculator - FACTUAL ERROR / UNVERIFIABLE. Revenue examples imply 0.20%, 0.15% and 0.135% fee rates, none matching the code's 0.13% blended default; compliance model sums to about $424k not "~$310,000"; "$550K vs ~$650K" does not reconcile; salaries/licence costs unsourced.
5. /calculators/blockchain-gas-calculator and /calculators/ethereum-gas-calculator - OUTDATED + DUPLICATE. "Typical Gas: 15-50 Gwei", "30 Gwei" basis, FAQ "normal activity: 5-15 Gwei", title "Real-Time" over a static table, "MATIC transfer" (now POL), Solana "$0.00025" unsourced. The two pages use different gwei bases (20 vs 30) for the same operations and share 41.6% of 5-grams.
6. /calculators/defi-yield-calculator - OUTDATED + minor error. Entire table is "Mid-2025 snapshot"; Aave v3 only (v4 live Mar 2026); "Low (MakerDAO)" (now Sky); "$10,000 ... 6% APY compounded daily = $11,275" actually computes a 6% nominal rate (6% APY gives $11,236).
7. /calculators/defi-launch-checklist - INTENT MISMATCH + UNSUPPORTED. Title promises 35 steps "to $10M TVL"; page has about 32 items, jumps from Phase 3 to Phase 5, "Download the Full Checklist" links to /service; "Used across 50+ DeFi engagements". Also advises "Deploy contracts to mainnet via multisig".
8. /calculators/smart-contract-audit-preparation - UNVERIFIABLE STATISTIC. "An unprepared audit wastes $30,000-$100,000"; "20-30% less time ... Our experience". Thin: four items.
9. /calculators/token-economics-simulator - THIN / GENERIC. Blank-parameter list, no model or output; "Year 1 <15% inflation" rules asserted without source; "same modeling framework we use for every token project".
10. Case-study child pages (all 10) - WEAK TRUST. Quote examples: "Figures as reported by the client over the 24 months after launch" (procurement), "The client reports that FinCEN was consulted" (settlement), "The protocol is live, so we keep its name confidential" (Arbitrum vault). Suggested fix: move a visible "Illustrative scenario - figures modeled" notice to the top, replace "reported by the client" with "modeled", and remove the "active protocol" wording.
11. /case-studies/case-study-blockchain-settlement-financial-services - FACTUAL INCONSISTENCY. Float cost "Average $8.2M in transit at 4.8%" ($394,000) does not fit 26,400 payments x $4,500 (about $118.8M/year; 10 days in transit is about $3.3M). Headline says 10 business days, body 7-10.
12. /case-studies/case-study-defi-protocol-launch-arbitrum - INTERNAL CONTRADICTION. "Emergency pause with a 1-hour timelock" vs /blogs/smart-contract-admin-keys-multisig-governance: "A pause role ... should not sit behind a timelock."
13. /case-studies/case-study-cross-border-payment-blockchain - MISSING INFO. 94% saving excludes the cost of buying/funding USDC; the $0.0001 fee is unsourced.
14. /blogs/what-is-blockchain-development - UNVERIFIABLE + OUTDATED. Price table "Typical blockchain development costs ... in December 2026" sourced only to "our published service pages"; "planned to shut it down on 1 July 2026" (retired already).
15. /case-studies/case-study-carbon-credit-tokenization - OUTDATED. Standards timeline ends at 2024; nothing for 2025-26.

Positive confirmations worth keeping: Part 2 compliance date (16 Feb 2026), Bybit/WazirX figures, Rule 144/Reg CF/12(g) rules, SEC Release 34-106402, Uniswap v3 maths, 21 CFR Part 11 citations, TradeLens/ASX/Marco Polo failure facts.

## Cannibalization / merge candidates (evidence needed before acting)

- /calculators/blockchain-gas-calculator + /calculators/ethereum-gas-calculator (+ /listicles/how-to-calculate-blockchain-gas-costs): same intent, same reference tables, 38-42% shared 5-grams, conflicting numbers. Consolidate into one gas page (Ethereum + L2 sections) after updating figures.
- /calculators/smart-contract-audit-preparation + /resources/smart-contract-audit-preparation (title similarity 0.71) + /tools/smart-contract-security-checklist: same checklist intent.
- /calculators/blockchain-development-cost-estimator vs /cost/blockchain-development-cost and /news/blockchain-development-pricing-faq: the cost pages give actual numbers; the estimator does not.
- /blogs/what-is-blockchain-development vs /services/blockchain-development-services, /technologies/what-is-blockchain, /blogs/how-to-choose-the-right-blockchain: overlapping head-term intent and repeated cost/process text.
- /case-studies/case-study-defi-protocol-launch-arbitrum vs /case-studies/case-study-defi-yield-aggregator: both Arbitrum yield products; differentiate or cross-position clearly.
- /case-studies/case-study-cross-border-payment-blockchain vs /case-studies/case-study-stablecoin-payroll-protocol vs settlement case: three USDC payment-rail studies.

## Improve, not remove

All calculator pages (rewrite or merge, do not delete without checking traffic/links), the cost estimator (either add real output or retitle as a guide), the case-study children (labelling and metric fixes), the case-studies hub (re-word card summaries from "How we built" to scenario language), and /blogs/what-is-blockchain-development (fix table, source prices, update Defender sentence). The four deep blogs (consent, admin keys, real-estate liquidity, Uniswap range) should be kept as is and used as the quality benchmark.
