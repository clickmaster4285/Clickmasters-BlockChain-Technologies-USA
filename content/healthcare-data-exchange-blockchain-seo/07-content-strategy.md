# 07 — Content Strategy (v2, 12 December 2026)

## Positioning

A service page for building the **shared consent, record-location and audit layer** that sits beside existing US health data exchange. Not a "blockchain in healthcare" overview (the pillar does that), not a patient-wallet or data-marketplace product, and not an interoperability platform. The page sells engineering judgment: what to put on a ledger, what never to put there, and when not to build.

## Why this beats the ranking pages (file 02)

| Gap in the market | How the page fills it |
|---|---|
| No agency page explains FHIR, TEFCA, HIEs or CMS APIs | Layer table plus TEFCA, FHIR and CMS H3s with dated, official sources |
| Consent never defined | Consent model (key, scope, purpose, status/expiry/version, form fingerprint), state vs document, governance questions, compiled contract |
| Locator and anchoring overclaimed or absent | "A locator never grants access"; "proves / does not prove" list |
| On-chain/off-chain muddled; blanket compliance claims | Two tables; node visibility; HIPAA split into law vs recommendation; no compliance claims |
| Deployments presented without status | Stage column; Guardtime and Avaneer caveats |
| Nobody says when not to build | Prominent "When Blockchain Is Not the Right Solution" + fit check in the method |
| Interoperability vendors explain the request path clearly; we did not | Nine-step flow + new reference-architecture diagram |

## Final structure (rationale for deviations from the brief's outline)

| Brief outline | Final | Why |
|---|---|---|
| H1 Healthcare Data Exchange Blockchain Development | Same | Validated |
| H2 Challenges We Help Solve | "Healthcare Data Exchange Problems We Help Solve" (+ H3 three failure modes) | Style guide requires named failure modes |
| H2 What Is Blockchain-Based Healthcare Data Exchange? | Folded into the opening and FAQ 1 | A separate definition section repeated the intro |
| H2 How Blockchain Works Alongside FHIR, HIEs and TEFCA | Same, with layer table + 3 H3s | Kept v1 sourced content |
| H2 Healthcare Blockchain Solutions We Develop + 5 H3s | Same | |
| H2 How a Healthcare Data Exchange Blockchain Works | Same, 9 steps + H3 three illustrative architectures | Brief's 10-point use-case spec as a table |
| H2 What Belongs On-Chain… | Same, + H3 contract sketch | Code sits where its privacy limits are explained |
| H2 Healthcare Data Exchange Architecture | Merged into "Blockchain Platforms for Healthcare Data Exchange" (platform table + decisions) and the request-flow diagram | Avoid a third architecture section |
| H2 Standards, Privacy and Regulatory | "Healthcare Privacy, Standards and Regulatory Considerations" + change log H3 | |
| H2 Blockchain Platforms | Same | |
| — | H2 "What Healthcare Blockchain Deployments Show" | Brief item I; buyers ask "is anyone doing this?" |
| H2 When Blockchain Is Not the Right Solution | Same | |
| H2 Development Process | "Our Healthcare Blockchain Development Process" (LEDGER) | Style guide named method |
| H2 Why Choose Clickmasters? | "Why Choose Clickmasters for Healthcare Data Exchange" + comparison table | Style guide comparison table |
| H2 FAQ / CTA | Same; + "Related Services and Guides" | |

## Word count

v1 ≈ 5,200 words; v2 ≈ 8,000 words in file 11 (raw count including the Solidity sketch and tables; about 7,400 words of prose). The increase comes from the consent/locator/anchoring definitions, the request flow, the illustrative architectures table, the LEDGER table and the comparison table, each of which answers a brief requirement or a competitor gap. Three FAQs were removed to avoid duplicating the pillar.

## Linking strategy

- **Up:** pillar `/industries/blockchain-development-healthcare` (related list), enterprise blockchain solutions.
- **Sideways:** Fabric setup, Hyperledger development, Fabric vs Ethereum, governance process, smart contract development, audit process, post-launch support, key management, due diligence tool, cost guide, on-chain vs off-chain comparison, clinical trial case study, pharma and medical device pages, vendor evaluation, consulting, partner pages.
- **In:** four new contextual links from content pages (file 09 §5).
- **Future:** each article in file 12 links back with a descriptive anchor; this page links out to them only once they exist.
