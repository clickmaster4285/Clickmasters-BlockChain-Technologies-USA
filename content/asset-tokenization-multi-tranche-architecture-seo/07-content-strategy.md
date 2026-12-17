# 07 — Content Strategy

**Positioning:** the engineering of tranche structures: payment order, arrears, losses and triggers mapped to contracts and to the people who still run the deal. Every standard is dated; every rule links to eCFR; the one live example is read from the issuer's own code. No return figures anywhere.

**Split with the pillar (kept clean):**

| Topic | This page | `/services/asset-tokenization-platform` |
|---|---|---|
| Tranches | Owns: classes, waterfall, arrears, losses, triggers | One bullet; links here |
| Waterfall location | Off-chain calculation, on-chain check-and-pay, two-key proposal/approval | Same split stated in one line |
| Distributions | Per-class record date, Merkle pull claims, dust, frozen holders | General push/pull options |
| Token standards | Tranche representation (token per class vs partitions vs vault per class) | Full standard comparison |
| ERC-7540 | Tranche subscriptions/redemptions and seniority at fulfilment | Fund dealing in general |
| Onboarding, custody, registers, dashboards | Links only | Owns |
| US offering types | Per-tranche transfer rules (506(b)/(c), 502(d), 144(d), Reg S Cat. 3) | Offering-type table |

**Structure (17 sections, 10 FAQs):**
1. Answer first, CTA, trust bullets, key-points box (hand-off to pillar).
2. What a tranche is (table; priority not return; every tranche interest is a security).
3. How a payment waterfall works (diagram; ordered list; sequential / pro rata / switching table; arrears; reserves).
4. Losses, write-downs and triggers (trigger table).
5. Where the waterfall math runs (diagram; comparison table; two-key pattern).
6. Representing tranches on-chain (diagram; standards table with statuses).
7. Subscriptions and redemptions with ERC-7540.
8. Paying holders: stablecoin distributions and pull claims.
9. Transfer rules per tranche (eCFR table).
10. Who stays off-chain (roles table).
11. A live example: Centrifuge (dated, from repositories).
12. Failure modes (table) and the correction of the legacy copy.
13. Corrected contract sketch (illustrative, not audited; compiled).
14. How we build it; Cost (no figures); Related; FAQ (10); CTA.

**Linking:** up to the pillar (once in body + Related); across to real estate, REIT, legal structure, offering comparison, hire page, glossary; down to smart contract development, audit process, security checklist, due diligence, post-launch support; out to eips.ethereum.org, GitHub (EIPs issue, Centrifuge repos), eCFR and docs.centrifuge.io.

**Tone:** plain English, US terms, no hype. Deal-term statements are framed as "the documents define", legal points end with counsel.
