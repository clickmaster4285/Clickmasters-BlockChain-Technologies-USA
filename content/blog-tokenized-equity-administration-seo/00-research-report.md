# Research report: Equity Administration on a Tokenized Share Register

Prepared 23 December 2026. This report covers:

- the site audit and cannibalization check;
- keyword evidence;
- the SERP and competitor review;
- the content gap and the angle chosen;
- how the technical content was verified;
- what this research could not establish.

## 1. Site audit and cannibalization

The three target service pages are content pages:

- **`/services/employee-stock-option-tokenization-esop`** owns "ESOP tokenization", with "tokenized employee equity" as a secondary term. It already covers:
  - which "ESOP" is meant;
  - a table of US rules: DGCL §224, the SEC statements on tokenized securities, Rule 701, Rule 144, Form S-8, §409A, §422, §83(b), transfer agents and state law;
  - the on-chain and off-chain split;
  - the exercise flow;
  - token grants with a contract;
  - transfer restrictions;
  - mistakes, roles, the build process, cost and a 10-question FAQ.
- **`/services/asset-tokenization-platform`** owns "asset tokenization platform", with sections on the register, records and transfer-agent integration.
- **`/services/blockchain-private-equity-venture-capital`** owns PE and VC fund tokenization.

Existing posts close to this topic, and what each one keeps:

| Page | Keeps | How this post differs |
|---|---|---|
| /blogs/tokenized-private-equity-architecture | Fund interests versus company equity, investor rights, waterfalls, plus one short section each on cap table sync, ESOPs and reconciliation (principles: "events, not balances", "daily reconciliation") | This post builds those principles for employee equity: OCF event mapping, lifecycle rules, corporate-action maths, three-way reconciliation, with tested code |
| /blogs/tokenized-fund-distribution-waterfall | Carry, catch-up, clawback | No overlap |
| /blogs/tokenized-private-credit-platform-design, /blogs/tokenized-real-estate-liquidity, multi-tranche pages | Other asset classes | No overlap |
| /blogs/how-to-evaluate-rwa-tokenization-platform-provider | Vendor selection | Linked |
| /blogs/enterprise-blockchain-integration | Generic integration patterns | Linked for outbox and retry patterns |

No page targets "equity administration", "stock plan administration" or "cap table reconciliation". No page covers:

- leaves of absence, termination exercise windows or acceleration as register events;
- splits, reverse splits or repricing of employee options;
- the Open Cap Table Format;
- HR-to-register reconciliation.

**Decision:** to avoid duplicating the ESOP service page (rules and exercise flow) and the PE post (layers and investor rights), this post takes the **administration operations** angle: what happens to the register after the grant.

## 2. Keyword evidence

No volume tool was available and no GSC export was provided. The evidence is presence-only autocomplete data plus Google Trends relative interest. **No volumes, difficulty or CPC figures are claimed.**

### Autocomplete: Google (US), YouTube and DuckDuckGo, 23 December 2026

| Candidate | Google | YouTube | DDG |
|---|---|---|---|
| tokenized employee equity, employee stock option tokenization, blockchain esop, on-chain cap table, private company equity tokenization | None | None | None or unrelated |
| tokenized stock options | Yes | — | — |
| tokenized equity | Yes, plus "meaning", "trading", "offering", "market" | Yes | Yes, plus "tokenized private equity", "robinhood tokenized equity" |
| **equity administration** | Yes, plus "platforms", "manager", "equity plan administration" | — | Yes, plus "services", "platforms", "solutions" |
| stock plan administration | Yes, plus "software", "companies" | — | Yes |
| esop administration | Yes (mostly retirement-plan ESOP firms) | — | Yes |
| stock option administration | "stock option management software / platform" | — | "employee stock option administration" |
| cap table management | Yes, plus "software", "platforms", "for startups", "tools" | Yes, plus "carta cap table management" | Yes |
| cap table reconciliation | Yes | — | — |
| open cap table format | Yes | — | — |
| digital stock ledger | Yes, plus "electronic stock ledger" | — | — |
| post termination exercise period | Yes, plus "extension", "ptep", "iso …" | — | Yes |
| option repricing | Yes, plus "tender offer", "rule 701", "409a" | — | Yes, plus "private companies" |
| stock split options | Yes, plus "reverse split options", "stock split option adjustment" | — | "how does stock split affect options" |

### Google Trends (US, 5 years, relative 0–100 within each comparison)

- **Set 1:**
  - equity administration 18.3
  - cap table management 5.9
  - stock plan administration 2.3
  - tokenized equity 1.2
  - esop administration 0.0
- **Set 2:**
  - equity administration 18.3
  - stock option administration 0.3
  - cap table reconciliation 0.0
  - post termination exercise period 0.0
  - option repricing 0.0

A 0 means too little volume to register against the stronger term. It is not proof of zero searches. "Equity administration" may include some non-equity-plan meanings, but its autocomplete variants ("platforms", "equity plan administration", "stock plan administrator") point to equity plans.

### Keyword decision

- **Primary: equity administration.** It has the highest relative interest of all candidates, autocomplete on Google and DuckDuckGo with plan-administration variants, and no page on the site owns it.
- **Rejected:**
  - the brief's candidates "tokenized employee equity", "blockchain ESOP management" and "employee stock option tokenization" show no autocomplete demand, and the ESOP service page already owns "ESOP tokenization";
  - "ESOP administration" mostly means ERISA retirement plans, which the service page explicitly excludes.
- **Secondary (8):**
  - equity plan administration;
  - stock plan administration;
  - cap table management;
  - cap table reconciliation;
  - tokenized equity;
  - digital stock ledger;
  - post-termination exercise period;
  - option repricing.
- **Long-tail (7), used as section and FAQ questions:**
  - what is equity administration;
  - can a company keep its stock ledger on a blockchain;
  - is a tokenized stock option the same as a share;
  - what happens to unvested options when an employee leaves;
  - how does a stock split affect employee stock options (supported by autocomplete);
  - how do you reconcile a cap table with a blockchain ledger;
  - how blockchain can improve ESOP management (from the brief; no autocomplete).
- **Semantic entities:** Open Cap Table Format (OCF), Open Cap Table Coalition, `termination_exercise_windows`, vesting tranches, cliff, plan pool, return to pool, acceleration (single and double trigger), repricing, stock split, cash in lieu, DGCL §224, UCC Article 8, ERC-3643 (identity registry, compliance, agent role), Form 3921, stock-based compensation, HRIS, payroll, idempotency, effective date, reconciliation breaks, EDPB blockchain guidelines.
- **Search intent:** informational and operational, from finance, HR-tech and engineering leads evaluating how equity administration works on a tokenized register. There is a commercial follow-on for a build.

## 3. SERP and competitor review

Searches run 23 December 2026 (US web search):

- "equity administration";
- "blockchain cap table tokenized employee equity administration vesting transfer restrictions";
- "Open Cap Table Format OCF standard cap table data".

**"Equity administration"** is dominated by vendors and advisers selling administration services:

| URL | Status | What it is | Gap |
|---|---|---|---|
| https://www.bpm.com/insights/what-is-equity-administration/ | 200, about 2,800 words | Advisory firm explainer: basics, why it matters, hidden costs | No ledger or data design; nothing on tokenization |
| https://www.insightsoftware.com/certent/blog/equity-plan-administration-key-challenges-and-how-outsourcing-solves-them/ | 200, about 2,450 words | Software vendor: challenges, outsourcing benefits | Promotional; no event model or reconciliation method |
| https://www.startups.com/articles/equity-administration | 429 (rate-limited) | Glossary-style article | Not reviewed in full |
| https://www.equitymethods.com/articles/building-a-high-impact-stock-administration-function/ | 403 | Team and process article | Not reviewed in full |
| Carta (https://www3.carta.com/uk/en/learn/startups/equity-management) | No response to our fetch | Product education | Not reviewed in full |

**Tokenized cap table pages:**

| URL | Status | What it is | Gap |
|---|---|---|---|
| https://www.chainscorelabs.com/guides/security-tokens-and-regulatory-compliance/security-token-lifecycle/how-to-implement-cap-table-management-on-blockchain | 200, about 6,300 words | The closest competitor: token standards (incl. ERC-3643), vesting, access control, corporate events, compliance | No OCF, terminations, leaves, HR or payroll integration, or tested reconciliation; generic code |
| https://chain.link/article/tokenized-equity-shareholder-registry | 200, about 2,400 words | Vendor explainer: what a tokenized registry is, benefits, examples | Conceptual; no administration workflows |
| https://ledgy.com/blog/tokenise-this-is-there-a-role-for-blockchain-in-equity-rewards | 200, about 2,250 words | Equity-management vendor opinion: where tokenization could help, caution | No architecture |
| https://console.settlemint.com/documentation/asset-tokenization-kit-legacy/use-cases/equity-tokenization | 200, about 380 words | Product documentation stub | Thin |
| https://www.taftlaw.com/news-events/law-bulletins/so-you-bought-anthropic-secondary-shares-and-are-now-being-told-you-own-nothing-why-a-blockchain-based-equity-ledger-solves-this-problem/ | 200, about 1,500 words | Law firm bulletin on secondary-share ownership and ledgers | Legal argument; no employee administration |

**Gap:** no reviewed page does any of the following:

- uses the industry's own data standard (OCF) as the event vocabulary for a tokenized register;
- covers the lifecycle events that cause most administration errors: leave rules, effective-dated terminations, per-reason exercise windows, acceleration caps;
- works through split and repricing maths for employee options with explicit rounding;
- shows a tested three-way reconciliation (HR, register, token) with typed breaks;
- validates its examples against a published schema.

**The structure is original.** It follows the administration lifecycle (what administration is → entitlement versus security → event model → lifecycle → corporate actions → token architecture → integrations → reconciliation → privacy → limits → roadmap → tests), not any competitor's outline.

## 4. Verification of the technical content

The reference register has no dependencies; its tests use ajv@8 only for schema validation. The code is in `code/`:

- `register.mjs`: event-sourced register;
- `register.test.mjs`: 13 node:test tests, all passing on Node 24;
- `ocf-validate.mjs`: loads the OCF v1.2.1 schemas.

Every transaction the tests apply, and every record the register generates, validates against the OCF v1.2.1 JSON schemas downloaded from the coalition's GitHub release. A sanity check confirmed that the validator rejects invalid input (bad enum, missing field, extra field).

Schema validation caught two issues during development, both now fixed:

- a non-OCF transfer shortcut;
- missing required stock issuance fields.

The tests also exposed a policy boundary: does a tranche dated on the first day of leave vest? The article reports both findings.

Other sources were read directly:

- **Delaware §224:** read from delcode.delaware.gov.
- **ERC-3643:** status and function names read from the EIP page and the ERCs repository.
- **EDPB 02/2025 v2.0:** wording extracted from the PDF.

## 5. Limitations

- No search volumes. Search Console or a paid tool is needed to confirm demand.
- SERP positions were not recorded, because personalised results are unreliable.
- sec.gov blocks automated requests, so the SEC statements on tokenized securities are referenced through the ESOP service page, which verified them on 9 December 2026, and are not quoted in this post.
- The register is a reference design, not a production system or an audited contract. Non-US equity regimes are not covered.
- Carta, Startups.com and Equity Methods pages could not be fetched (no response, 429 or 403).
