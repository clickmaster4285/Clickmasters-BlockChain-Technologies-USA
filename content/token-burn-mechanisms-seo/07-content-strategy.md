# 07 — Content Strategy

**Positioning:** the builder's page for token burn mechanisms. The how-to explains launching a token; the tokenomics pages cover the whole economic model; this page covers the burn itself: which kind of "burn" a design really is, how the largest burns work and what their data shows, what to decide before writing code, how to write burn and buyback contracts that cannot be abused, the 2025–2026 legal changes, and a plain statement that burns guarantee nothing about price.

**Structure (11 content sections + Related, FAQ, CTA):**
1. Answer first (definition, types, audience, "does not create demand or guarantee price"), trust bullets, key-points box with "what we are not".
2. What a Token Burn Is, and What Only Looks Like One: four methods × `totalSupply()` effect + diagram; OZ zero-address rule.
3. The Main Burn Mechanisms: eight mechanisms × how, funding, main risk; redemption and cross-chain burns.
4. How the Largest Burns Work: Ethereum (data table + supply chart), BNB, Uniswap, Hyperliquid; Aave as buy-and-hold contrast.
5. What Changed in 2025 and 2026: 11 dated rows + diagram.
6. Do Burns Raise the Price?: net supply, float, opportunity cost, execution leakage, legal weight of descriptions.
7. Designing a Burn Mechanism: nine decisions.
8. Burn Contracts on EVM Chains and Solana: OZ, fee burns, bounded buyback sketch, price inputs, Solana, roles.
9. Lessons From Burn Mechanism Failures: SafeMoon, SOF/LAXO, BFB, the legacy page's own code.
10. US Legal, Tax and Accounting Points: withdrawn 2019 framework, Release 33-11412, FAQ 2.5, CLARITY, IRS, ASU 2023-08.
11. How We Build It: four ways to work, six steps, ownership, cost link.
12. Related, FAQ (10), CTA.

**Linking:** up to `/services/smart-contract-development`; across to the launch how-to, tokenomics designer comparison, simulator, tokenomics audit and ERC-20 templates, veToken, vesting, MEV, flash-loan simulation; down to audit process, key management, oracle integration, DAO governance, due diligence, post-launch support, cost, hire page, launch checklist; partner pages for OpenZeppelin, Trail of Bits, Certora, Chainlink, Fireblocks, Cooley. External links go to EIPs, ethereum.org and the Ethereum Foundation blog, ultrasound.money, BNB Chain and Binance, Uniswap (vote, blog, FAQ), Hyperliquid docs, Aave governance, OpenZeppelin and Chainlink docs, security firm write-ups (Zellic, CertiK, Verichains), the SEC, IRS and FASB, with The Block and CNBC where no primary page was available.

**Tone:** plain US English, CTO/founder reading level, no hype words, numbers with dates and sources, no price predictions, no investment, legal, tax or accounting advice.
