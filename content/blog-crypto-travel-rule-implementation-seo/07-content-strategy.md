# 07 — Content strategy

**Angle:** treat the Travel Rule as a software problem for exchanges. Competitors write regulatory primers and vendor pitches. This article covers the transfer lifecycle, state handling, failure routing, reconciliation and testing.

**Structure (brief's 14 sections, mapped):**

1. Intro: KYC answers who the customer is; the Travel Rule asks what travels with their transfer.
2. What Is the Crypto Travel Rule? FATF standard; how countries implement it (FATF/US/EU/protocol table).
3. Compliance architecture fit (systems table): KYC, screening, monitoring, Travel Rule, wallet ops, case management.
4. Transfer lifecycle: 11 steps plus an illustrative internal record. Diagram: off-chain compliance lane and separate on-chain lane, reconciled by ID.
5. Data fields: US / EU / FATF table.
6. Counterparty VASP identification and verification.
7. Messaging protocols and API integration: data model vs transport; idempotency, retries, timeouts, versions, duplicate handling.
8. Unhosted wallets.
9. Missing or inconsistent data (cases table).
10. System architecture components (table plus component diagram).
11. Testing (15 scenarios).
12. Mistakes.
13. Pre-launch checklist (plain bullets; the renderer has no checkbox syntax).
14. FAQ (8) and CTA, then Sources (14).

**Tone:** direct and technical. No legal advice. The scope note says the exchange's compliance officer and counsel decide policy.

**CTA:** at the end only. It offers to build the transfer flows, messaging integration and records around the exchange's chosen policy, and states that software alone does not make an exchange compliant.
