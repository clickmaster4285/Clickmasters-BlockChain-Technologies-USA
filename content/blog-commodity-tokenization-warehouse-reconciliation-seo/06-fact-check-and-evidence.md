# Fact check and evidence

Every factual claim in 11-page-content.md, with its source. Checked 21 December 2026.

| Claim in the article | Source | Status |
|---|---|---|
| Model Law adopted by UNCITRAL on 26 June 2024; approved by UNIDROIT Governing Council in May 2024 (103rd session, 8–10 May) | UNIDROIT announcement, 27 June 2024 | Verified |
| Model Law applies only where enacted; medium- and technology-neutral | UNIDROIT announcement; nature of a model law | Verified |
| Art. 6: reliable method to identify the e-receipt, keep it capable of control and retain integrity; control = exclusive control, identify the person, transfer control | MLWR text (UNIDROIT PDF) | Verified, quoted from text |
| Art. 7 reliability factors include "regularity and extent of audit by an independent body" | MLWR text | Verified (used in research, not quoted in article) |
| Art. 10 required contents include description and quantity, third-party rights notified, place of storage, "a unique identifier for the receipt" | MLWR text | Verified |
| Art. 13: replacement receipt cancels and supersedes the lost one; for e-receipts loss = loss of control | MLWR text | Verified |
| Art. 14: on change of medium, the previous medium becomes inoperative | MLWR text | Verified |
| Art. 19: security right effective against third parties by registration, control (electronic) or possession (paper) | MLWR text | Verified (registration option is bracketed for enacting states) |
| Art. 23: duty of care of "a diligent and competent warehouse operator"; clauses excluding liability for fraud, wilful misconduct, gross negligence or misappropriation are void | MLWR text | Verified |
| Art. 24: goods kept separate; commingling of fungible goods if the receipt permits | MLWR text | Verified |
| Art. 26: cancel receipt on delivery; Art. 27: note partial delivery and return; Art. 28: split cancels the original | MLWR text | Verified |
| US: UCC Article 7; federally licensed warehouses under 7 CFR Part 869; e-receipts via AMS-authorised providers; one holder at a time | eCFR 7 CFR 869.303 and 869.3 (search result text); consistent with /industries/blockchain-development-agriculture | Verified |
| MIT DCI quotes: "no measures in place to prevent false receipt issuance"; warehouse "issuing itself warehouse receipts for goods that don't exist in order to access better financing" | Weber and Yerin, MIT DCI, 24 May 2018, p. 11 | Verified, pdftotext |
| b_verify publishes commitments to issued receipts on Bitcoin; custody honesty "cannot be completely eliminated by technology" | MIT DCI project page and 2018 paper p. 4 | Verified |
| FAO: inspection certificate "established for one point in time…" no guarantee of continuing presence; monitoring is a separate service; professional indemnity insurance against "theft, fraud or negligence by the warehouse operator's staff" | FAO Investment Centre, 2009, pp. 17–18 | Verified, pdftotext |
| GTR: forgeries "more difficult, but not impossible"; register governance quote | GTR, 13 January 2022 (quote attributed in the article to "a trade finance lawyer quoted in the piece"; fetch agent named Geoffrey Wynne, Sullivan) | Verified from readable part |
| CertiK recommends independent verification "quarterly at minimum" | CertiK blog, 22 Feb 2026 | Verified (vendor view, labelled as CertiK's guidance) |
| Chainlink: three reserve source types; not responsible for accuracy of self-reported reserves | docs.chain.link/data-feeds/smartdata | Verified |
| Chainlink: "implement controls that detect stale, delayed, missing, or unexpected values" | docs.chain.link/data-feeds/selecting-data-feeds | Verified |
| Secure Mint reverts a mint if totalSupply + amount exceeds reported reserves | chain.link/blog/secure-mint (14 Oct 2024) | Verified |
| Paxos publishes monthly PAXG reports; KPMG examinations under AICPA attestation standards from the 28 Feb 2025 report | paxos.com/paxg-transparency | Verified |
| US bushel of wheat = 60 lb ≈ 27.2155 kg; 400.125 oz × 0.9995 = 399.925 fine oz | Arithmetic (lb = 0.45359237 kg exact); code/reserve-example.mjs.txt | Verified |
| Worked example figures (101.01%, 126.26%, 10.000 t headroom, 101.15%, 21.900 t, 17.055 / 4.845 t, 862.945 t, 99.19%) | code/reserve-example.mjs.txt (node) | Computed |

## Left out, and why

- Market sizes, token market caps and reserve figures for PAXG/XAUt: not needed for the engineering argument and change monthly.
- Qingdao 2014 fraud details: the MIT paper names it as a "multi-billion dollar warehouse receipt fraud", but the mechanics could not be confirmed from a readable primary source, so the article does not describe it.
- Chainlink PoR heartbeat and deviation values: vary per feed and were not confirmed.
- Arya.ag and NTT DATA deployments: secondary or vendor claims only.
- Any claim that ClickMasters has built a commodity platform: none is made. The worked example is labelled fictional.

## Consistency notes

- The legal facts on electronic warehouse receipts match /industries/blockchain-development-agriculture (7 CFR Part 869, UCC Article 7).
- Aligned on 21 December 2026 (user: "fix all remaining issues"):
  - /services/commodity-tokenization (data/services.ts). The "always matches what is held" wording now says every mint is capped by the latest verified reserve and that reconciliation keeps supply matched. The PAXG paragraph now says Paxos publishes monthly reports, KPMG examinations since February 2025 (Withum before), matching paxos.com. The unsourced "As of 2024, PAXG was backed by $1.2B" was removed.
  - The same page's GoldToken sample now has a fresh-reserve mint cap, a separate reporter key, escrow on redemption, burn on confirmed delivery and cancel-to-refund. It puts only a hash of the delivery details on-chain; the old version emitted the shipping address on-chain. It compiles with solc 0.8.28 and OpenZeppelin 5 (scratchpad check; the page shows the contract without the import lines).
  - /services/asset-tokenization-platform: the redemption bullet now reads "tokens locked in escrow, delivery instruction, burn once delivery is confirmed" (was "burn, delivery instruction").
- UCC Article 7 link (law.cornell.edu/ucc/7) verified: HTTP 200, Article 7 contents page with Part 2 "Warehouse Receipts".
