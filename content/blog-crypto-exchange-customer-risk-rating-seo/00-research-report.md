# Research report: Customer Risk Rating for Crypto Exchanges

Prepared 23 December 2026. This report covers:

- the site audit and cannibalization check;
- keyword evidence;
- the SERP and competitor review;
- the content gap and the angle chosen;
- regulatory sources;
- how the technical content was verified;
- what this research could not establish.

## 1. Site audit and cannibalization

The three target service pages:

- **`/services/crypto-exchange-aml-compliance`** (content page) owns "crypto exchange AML compliance". It already covers:
  - US rules and the 2025–2026 changes;
  - a seven-row "How an Exchange AML Compliance Engine Fits Together" table: event stream, screening, customer risk profile, KYT rules, Travel Rule gateway, case management, evidence store;
  - the screening order for deposits and withdrawals;
  - monitoring rules, the Travel Rule, SAR case management and enforcement.
- **`/services/crypto-exchange-kyc-aml`** (content page) owns "crypto exchange KYC". It covers:
  - the onboarding flow and verification tiers;
  - KYB and deepfakes;
  - a seven-row KYC integration table: orchestrator, provider adapters, webhooks, decision rules, review console, evidence store, customer profile service;
  - an FAQ stating that the CDD rule does not cover MSBs.
- **`/services/crypto-exchange-regulatory-strategy`** (legacy `data/services.ts` entry) covers the licensing roadmap: MSB registration and state money transmitter licenses.

Existing posts close to this topic, and what each one keeps:

| Page | Keeps | Overlap with the brief's working title |
|---|---|---|
| /blogs/crypto-travel-rule-implementation | "How the Travel Rule Fits Into a Crypto Exchange Compliance Architecture" (8-row table), transfer lifecycle, 12-component "Travel Rule System Architecture" (orchestration, policy engine, adapters, audit log), testing | High: it already explains how KYC, risk rating, screening, monitoring and Travel Rule interact |
| /blogs/crypto-aml-red-flags | Red flags mapped to monitoring rules, alert-to-SAR, false-positive tuning | High for "transaction monitoring" and "suspicious transactions" |
| /blogs/crypto-exchange-custody-architecture | Wallet tiers, withdrawal controls, reconciliation | Medium for "exchange security" |
| /blogs/institutional-crypto-exchange-architecture | Matching, pre-trade risk, surveillance | Low |
| /blogs/crypto-payment-processing, /services/crypto-payment-gateway-development | Payment-side compliance | Excluded by the brief |

**Decision:** the brief's working title, "Crypto Exchange Compliance Architecture: Integrating KYC, AML Monitoring, and Travel Rule Workflows", would repeat three existing architecture tables and the Travel Rule post's lifecycle.

Every one of those tables has a row for the customer risk rating, but no page explains how to build one. The post therefore takes the **customer risk rating** angle. That is the integration point where KYC, wallet screening, KYT and Travel Rule results meet and drive limits, monitoring and EDD. It still covers the brief's sections A–G through that lens:

- architecture of the rating service;
- KYC and business-versus-individual factors, CDD and EDD;
- monitoring signals versus determinations;
- Travel Rule failures as an input;
- event-driven integration, failure handling and reconciliation;
- security, access and audit;
- a roadmap.

## 2. Keyword evidence

No volume tool was available and no GSC export was provided. The evidence below is presence-only autocomplete data plus Google Trends relative interest. **No volumes, difficulty or CPC figures are claimed.**

### Autocomplete: Google (US), YouTube and DuckDuckGo, 23 December 2026

36 candidates were tested, including all of the brief's candidates.

| Candidate | Result |
|---|---|
| crypto exchange compliance | Google: 2 suggestions (itself, "cryptocurrency compliance") |
| cryptocurrency exchange compliance requirements | Google: reporting-requirement variants only |
| crypto exchange AML compliance, crypto exchange compliance software, crypto exchange KYC AML integration, crypto exchange regulatory compliance, how to build a compliant crypto exchange | No Google suggestions |
| cryptocurrency compliance architecture, AML monitoring architecture | No suggestions anywhere |
| crypto transaction monitoring, cryptocurrency transaction monitoring | Google: 10 suggestions, including "tools" and "jobs". Already owned by the AML service page |
| crypto compliance software, crypto compliance platform | Google: 3 suggestions each |
| **customer risk rating** | Google: 10 (model, in banking, methodology…); DDG: 8 (model, matrix…) |
| customer risk rating model | Google: 9 (model AML, scoring model, assessment model); DDG: 8 including "when must customer risk rating be done" |
| aml risk scoring | Google: 10 (model, elements, methodology) |
| crypto wallet screening, wallet screening | Google: 9–10 (tools, free) |
| kyt crypto | Google: 6 (meaning, in cryptocurrency) |
| sanctions screening crypto | Google: 4; DDG: 8 |

### Google Trends (US, 5 years, relative interest only)

| Set | Values |
|---|---|
| 1 | crypto exchange compliance 2.0 · crypto transaction monitoring 0.2 · **customer risk rating 5.8** · crypto wallet screening 0.1 · crypto compliance software 6.1 |
| 2 | crypto exchange compliance 0.6 · crypto compliance 14.5 · kyt crypto 0.0 · aml risk scoring 0.0 · crypto travel rule 1.2 |

"Crypto compliance" and "crypto compliance software" are broad, and their SERPs are dominated by vendor lists. "Customer risk rating" has comparable interest, a well-defined intent, and no owner on the site.

### Selection

- **Primary:** customer risk rating, used in the crypto exchange context.
- **Secondary (8):** customer risk rating model, customer risk rating methodology, AML risk scoring, crypto exchange compliance, crypto wallet screening, KYT crypto, enhanced due diligence, customer risk assessment.
- **Long-tail (6, used as the FAQ questions):**
  - what is a customer risk rating;
  - is a customer risk rating required for US crypto exchanges;
  - when must a customer risk rating be done (from DDG autocomplete);
  - the difference between a wallet risk score and a customer risk rating;
  - does a high risk rating mean filing a SAR;
  - can a customer risk rating model use machine learning.
- **Intent:** informational and technical, for exchange CTOs and compliance technology leads. There is a commercial step to the AML, KYC and regulatory strategy services.

## 3. SERP and competitor review

Searches were run on 23 December 2026 for "customer risk rating model crypto exchange", "customer risk rating methodology AML" and "crypto exchange compliance architecture KYC AML travel rule". Pages were fetched where possible. No ranking positions are claimed.

| URL | Status | Observations |
|---|---|---|
| https://www.zyphe.com/resources/blog/conducting-effective-risk-assessments-for-crypto-compliance | Loaded; about 2,000–2,500 words; updated Oct 2026 | Vendor blog. Five factor groups, tiers, EDD defaults and review cadence. No numeric weights. The factor list differs between body and FAQ. Regulatory claims are not sourced to primary documents. No code |
| https://decentro.tech/blog/customer-risk-rating/ | Loaded; about 2,500–3,000 words; Jul 2025 | Vendor blog about India (PMLA, RBI). No US rules, weights, governance or code |
| https://amlwatcher.com/blog/aml-compliance-crypto-exchanges-2026-regulatory-map/ | Title only returned | Not reviewed |
| Elliptic "corpus" pages (gen-3588 CRR, gen-3101 KYC risk scoring, gen-3874 exchange compliance stack) | Appeared in search; returned 404 when fetched | Search snippets describe inputs, weights, thresholds, onboarding plus event-driven re-rating. Not reviewed in full |
| https://www.austrac.gov.au/…/assigning-customer-risk-ratings | 403 to automated fetch | Australian regulator guidance (snippet: include a rating method in policies) |
| https://www.fma.govt.nz/assets/Guidance/AML-CFT-Guideline-Customer-Risk-Rating.pdf | 403 | NZ guidance (snippet: review the rating during ongoing CDD) |
| https://www.mckinsey.com/…/flushing-out-the-money-launderers-with-better-customer-risk-rating-models | Timed out | Snippet: data quality is the biggest problem in CRR models |
| https://www.elliptic.co/compliance-framework-gate.html, https://www.chainup.com/blog/crypto-compliance-gap-why-passed-laws-arent-enough/ | Search results only | Generic compliance frameworks |

**Gap:** none of the loaded or snippet-visible pages covers:

- the actual US position: MSB rule versus bank CDD rule versus the April 2026 proposal versus New York;
- sanctions as a separate control rather than a factor;
- floors, upgrade and downgrade asymmetry, overrides with expiry;
- idempotent event-driven re-rating;
- model-change migration analysis and reconciliation;
- the withdrawal hot path's failure behaviour;
- working, tested code.

## 4. Regulatory sources

All were fetched and quoted on 23 December 2026. Details are in `06-fact-check-and-evidence.md`.

- **eCFR (API, up to date as of 21 Dec 2026):** 31 CFR 1022.210, 1020.210, 1010.230, 1010.605(e)(1), 1022.320, 1010.430.
- **FinCEN proposed rule** 2026-07033 (91 FR 18704, 10 April 2026). Abstract and comment date are from the Federal Register API; the proposed § 1022.210 text is from govinfo.
- **FinCEN CDD proposed rule** 2026-23614 (19 Nov 2026). Checked; not cited, because it concerns covered financial institutions, not MSBs.
- **23 NYCRR 200.15:** Cornell LII.
- **OFAC virtual currency guidance**, October 2021: PDF text extracted.
- **FATF 2021 VASP guidance:** the site returns 403. It is cited by title and date only, with no quotes.

## 5. Verification of technical content

`code/crr.mjs.txt` and `code/crr.test.mjs.txt`: 10 node:test tests, all passing (Node 24, no dependencies). These are the figures quoted in the article:

- **Scoring:**
  - an ordinary customer scores 0 and rates low;
  - a three-signal customer scores 45 and rates medium, with three listed reasons;
  - a PEP scores 25 but the floor makes the rating high;
  - a sanctions match throws instead of producing a rating.
- **Transitions:**
  - upgrades apply at once, and a downgrade stays pending until review;
  - an override is rejected without a second approver and lapses after expiry.
- **Withdrawal path:** a missing rating blocks; a medium rating 18 months old is capped at the high-risk limit.
- **Event log:** "e1 null→low, e2 low→medium, e4 medium→high, e5 high→high". A duplicate and an out-of-order event are skipped.
- **Migration on 10,000 synthetic customers (30/60 → 25/55):** low→low 8,612, low→medium 220, medium→medium 1,050, medium→high 24, high→high 94, no downgrades.
- **Reconciliation:** finds overdue, outdated-model and missing ratings.

Weights, thresholds and limits are illustrative and labelled as such. This is consistent with the KYC page's statement that no federal rule sets tier limits.

## 6. What this research could not establish

- Search volumes, difficulty and CPC. These need Search Console or a paid tool.
- Whether the April 2026 FinCEN proposal will be finalized, and in what form.
- Real-world distributions of customer risk ratings. No public benchmark was found, and the article claims none.
- The full content of the Elliptic, AUSTRAC, FMA and McKinsey pages (404, 403 or timeout).
