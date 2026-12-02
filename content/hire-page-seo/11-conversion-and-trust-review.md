# 11 — Conversion and Trust Review

**Basis:** the inspected local page (`app/hire/page.tsx` as rendered on `localhost:3000`) and `/contact` (`app/contact/page.tsx`), 2 Dec 2026. Recommendations are grounded in what exists. No proof or claims are invented.

---

## 1. Clarity of the hiring offer

| Question a visitor asks | Current page | Assessment | Fix |
|---|---|---|---|
| What can I hire? | "blockchain, Solidity, smart contract, Web3, DeFi, exchange, and enterprise developers"; 18 role guides | Broad. The guides are articles, not available-people profiles | Roles section grouped by area, with links to guides; only confirmed roles (CONFIRM-1) |
| How do I engage? | Three model cards with three bullets each | Labels are clear. **Who manages the work, how scope is set and the contract basis are missing** | Comparison table (file 07) |
| What happens next? | Four process steps | Reasonable, but step 2 promises matching without defining what the client receives | "Receive a recommendation" step, with an explicit deliverable |
| What's included or protected? | Not stated (NDA, IP, security, change control absent) | **Major gap for B2B hiring** | "What's included" section using corroborated items (NDA, spec, independent audit, change requests) plus IP (CONFIRM-6) |
| How much? | Not stated, and the linked guides show high unsourced market rates | Risk: visitors may read guide rates as ClickMasters prices | FAQ on cost drivers. Fix guide rates |
| Is this a marketplace? | "More Than a Developer Marketplace" | Good differentiation, but buried | Say it in the intro |

## 2. Form fields and friction

The `/contact` form has:
- Name (required)
- Email (required)
- Phone (optional)
- **Project type** (required): Blockchain Consulting, DeFi, NFT, DAO, Wallet, Smart Contracts, Tokenization, Enterprise Blockchain, Other
- Message (required)

The form intro reads "Share the product, timeline, and chain so we can reply with a scoped plan."

| Issue | Impact | Recommendation (developer change) |
|---|---|---|
| No hiring or team option in "Project type" | Hiring enquiries get filed as "Other" or a product category, losing the intent signal | Add **"Hire developers / dedicated team"**. Preselect it via `/contact?type=hire` from /hire CTAs |
| No fields for role, model, start date, duration, time zone | The team needs a follow-up email to qualify the lead | Conditional optional fields when the hire option is chosen: engagement model, roles/skills, start date, duration, time-zone overlap |
| The `service` payload maps everything except "Blockchain Consulting" to "Blockchain" (`app/contact/page.tsx` line ~72) | Hire leads aren't distinguishable in the CRM | Map the hire option to a distinct `service` value, e.g. "Blockchain Hiring" |
| Intro copy is project-oriented | Slight mismatch for team-extension leads | Make the copy dynamic when `type=hire`: "Tell us the roles, stack and timeline…" |
| Success message: "Our team will contact you shortly." | Vague but honest | Add a response time only if confirmed |
| No reminder about sensitive data | Risk of keys or confidential documents being sent | Add the "don't send private keys, seed phrases or confidential documents" note (used on the consulting page) |

The UTM, landing-page and referrer capture already in the payload are good. Keep it.

## 3. Trust signals and evidence

| Current signal | Verified? | Recommendation |
|---|---|---|
| "Vetted expertise" | No (CONFIRM-9) | Remove, or describe the actual vetting steps |
| "Expert matching — Within 24–72 hours" | No (CONFIRM-7) | Remove unless it's a commitment the company tracks |
| Animated "Experts available" | No (CONFIRM-8) | Remove; it implies live availability |
| Stat tiles "Flexible / Project-based / Web3" | Not claims, but low information | Replace with the engagement comparison |
| "Security-first delivery" | Partly (internal review plus independent audit firm is stated on another page) | Replace with the specific, corroborated practice |
| "Book a Free Consultation" | No (CONFIRM-10) | "Discuss your hiring needs" |
| Role guides with rate tables | Unsourced; conflict with public data (Upwork "$30–$59/hr"; Clutch agency average "$25–$49 per hour"; web3.career contract "$75–$200/hour", accessed 2 Dec 2026) | Source the guides or remove the figures. Make clear they're market context, not ClickMasters pricing |

**Evidence the client could add (if real):**
- role-based team description (seniority mix, disciplines, time zones);
- the actual vetting or assessment steps;
- anonymised but verifiable delivery examples;
- the public audit reports of contracts the team built (third-party audited);
- contract terms summary (NDA, IP, notice period).

**Do not use** the case-study metrics until their status is resolved. The homepage calls its examples "illustrative examples, not verified client case studies".

## 4. CTA wording and placement

| Current | Issue | Recommended |
|---|---|---|
| "Explore Developer Roles" (hero) | Good | "See the roles we cover" (#roles) |
| "Discuss Your Project" (hero) | Project-framed | "Discuss your hiring needs" |
| "Start the Hiring Process" (process) | Good | Keep, linking to `/contact?type=hire` |
| "Book a Free Consultation" (final) | Unverified "free" | "Tell us who you need" |
| Guide pages: "Book a Free Strategy Call" | Unverified "free" | "Discuss your hiring needs" (data-level change) |
| — | No route for undecided visitors | Secondary CTA to consulting in the FAQ and final block |

## 5. Missing details that block a qualified enquiry

1. Whether individual developers (staff augmentation) are actually offered (CONFIRM-2).
2. Who manages day-to-day work in each model.
3. Ownership of code and IP (CONFIRM-6).
4. Whether the client can see or interview the proposed people (CONFIRM-5).
5. Location and time-zone overlap (CONFIRM-11).
6. Minimum engagement or notice period (not stated; client to supply if relevant).
7. What to send. Addressed by the enquiry checklist.

## 6. Priority actions

| Priority | Action |
|---|---|
| P1 | Remove the unverified claims (vetted, 24–72 h, experts available, free) or get them confirmed |
| P1 | Add the engagement comparison, the "What's included" section and the enquiry checklist |
| P1 | Add a hire option to the contact form and route the CTAs with `?type=hire` |
| P2 | Fix the heading levels; remove the duplicated featured block |
| P2 | Source or remove the guide rate tables; refresh the June 2025 dates |
| P3 | Add real evidence (team description, vetting steps, audit reports) when available |
