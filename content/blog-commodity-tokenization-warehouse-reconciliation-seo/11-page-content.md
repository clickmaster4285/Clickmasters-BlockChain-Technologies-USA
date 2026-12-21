# Commodity Tokenization Controls: Reconciling Warehouse Receipts, Physical Inventory and On-Chain Supply

A commodity token is only as good as the reconciliation behind it. On launch day, the numbers usually agree: the warehouse holds the goods, the receipt says so, and the token supply matches. The trouble starts afterwards. Grain is delivered out, bars are moved between vaults, a depositor pledges part of the stock to a bank, a surveyor measures less than the stock book shows, and an attestation arrives a week late. Each of those events changes one record before the others catch up. Tokenized commodity reserves stay credible only if the platform notices every gap, decides which records count, and stops minting or redemption when the gap is real.

This guide is about that reconciliation work. It covers:

- the three records that must agree, and why they drift apart even when the smart contract is correct;
- warehouse receipt identity, liens and duplicate claims;
- how to calculate eligible reserves rather than gross inventory;
- the architecture that compares the records and anchors the results;
- what to do, and who acts, when the records disagree;
- the tests that prove the controls work.

It follows one fictional wheat warehouse from deposit to a reserve shortfall, with every number worked through. It is written for founders and architects of commodity and RWA tokenization platforms, custodians and warehouse operators, lenders and the smart-contract engineers who build the controls. Nothing here is legal advice. Whether a receipt can be transferred electronically, and what a token holder actually owns, depends on the law that governs the warehouse and the token's documents.

## What Does Reserve Reconciliation Mean in Commodity Tokenization?

Reserve reconciliation is the repeated, documented comparison of three things: the goods physically in storage, the custody and receipt records that give someone a legal claim to those goods, and the tokens in circulation. The platform matches them at a stated cutoff time, explains every difference, and blocks new supply whenever the tokens would exceed the reserves that are actually available to token holders.

The short answer to the central question is this. A platform proves that its token supply stays consistent with verified inventory by doing four things continuously, not once:

1. **Counting only eligible reserves.** Goods count toward the token reserve only if they are covered by a valid receipt the issuer controls, recently verified, unencumbered, undisputed and of the stated grade. Gross stock in the warehouse is not the reserve.
2. **Reconciling on every event and on a schedule.** Deposits, deliveries, receipt transfers, pledges and mints trigger a reconciliation immediately. Independent physical checks happen on a fixed cycle as well, because some losses produce no event at all.
3. **Gating supply changes on the result.** The token contract refuses to mint above the last approved eligible reserve, and the platform pauses minting automatically when a check fails or goes stale.
4. **Keeping an append-only history.** Corrections are new records that point to the record they correct. Nothing is overwritten, so an auditor can replay how each reserve figure was reached.

Five distinctions run through the rest of this guide:

| Easily confused | The difference |
|---|---|
| A document that has not changed vs a document that is true | A hash or signature proves the receipt is the one that was issued. It says nothing about whether the grain or bars it describes are in the bin |
| A custodian attestation vs an independent physical inspection | An attestation is the custodian reporting on its own holdings, sometimes examined by an accountant. An inspection is a third party measuring the goods. They catch different failures |
| Gross inventory vs eligible reserves | Gross inventory is everything in the warehouse. Eligible reserves exclude goods that are pledged, disputed, damaged, uninspected, belong to someone else or are already earmarked for delivery |
| Token supply vs redemption rights | The supply is a number in a contract. What a holder can claim, from whom and on what terms is set by the receipt, the custody agreement and the token documents |
| An on-chain event vs a verified physical event | A mint or burn transaction proves the contract changed state. Only a weighbridge ticket, a delivery note or a survey shows that goods moved |

## Why Physical Inventory and Token Supply Diverge

Each record is kept by a different party, on a different system, at a different speed:

| Record | Kept by | What it says | How often it changes | Typical source |
|---|---|---|---|---|
| **Physical inventory** | Nobody, directly: it is what is actually in the bin or vault | The real quantity and condition of the goods | Continuously: moisture loss, spoilage, theft, spillage | Independent survey, stock count, bar-by-bar count, weighbridge |
| **Custody and receipt records** | Warehouse operator, custodian, receipt registry | Who holds what claim to which goods, of which grade, under which liens | On deposits, deliveries, transfers, pledges, splits | Warehouse management system, receipt register, custodian statements, lien registry |
| **On-chain supply** | Token contract | How many tokens exist and who holds them | On mint, burn and transfer | Contract state and events |

A correct smart contract can still sit on top of records that disagree. Some common reasons:

- **Timing.** A truck leaves the warehouse at 16:40. The receipt register is updated the next morning. The burn happens when the redemption is confirmed. For a day, each record shows a different balance, and all of them are "right" for their own cutoff.
- **Measurement.** The weighbridge measured the grain going in. The surveyor estimates the bin from its volume and a bulk density. The two numbers will never match exactly, so the platform needs a tolerance, not an equality test.
- **Physical change.** Grain loses moisture and weight in storage. Some of it spoils. Bars do not shrink, but they can be swapped for bars of a different fineness or refiner.
- **Claims that are invisible on-chain.** A depositor pledges a receipt to a bank. The token contract has no idea, but the pledged goods can no longer back anything else.
- **Errors and fraud.** A clerk keys the wrong lot. A receipt is issued twice. A warehouse issues itself receipts for goods that were never delivered. A 2018 MIT Digital Currency Initiative field study of Ukrainian grain warehouses found "no measures in place to prevent false receipt issuance" at the facility it visited, and noted that little stopped a warehouse company that was also a depositor "from issuing itself warehouse receipts for goods that don't exist in order to access better financing" ([Weber and Yerin, MIT DCI](https://dci.mit.edu/s/b_verifyUkrainev1.pdf)).

None of these failures is visible from the token contract alone. That is why commodity tokenization needs a reconciliation layer between the warehouse and the chain, not just an oracle that reports one number.

## Warehouse Receipts, Custody Records and Asset Identity

A warehouse receipt is a document that records the goods a warehouse operator received, and in most legal systems it is a document of title: whoever holds or controls it can claim the goods. The [UNCITRAL-UNIDROIT Model Law on Warehouse Receipts](https://uncitral.un.org/en/mlwr), adopted by UNCITRAL on 26 June 2024 after the UNIDROIT Governing Council approved it in May 2024, is a useful reference for what a receipt system needs. It is a model law. It applies only where a state enacts it, and states may change it when they do. In the United States, receipts are governed by UCC Article 7 under state law and, for federally licensed warehouses, by the US Warehouse Act regulations in 7 CFR Part 869. Under those regulations, electronic receipts are issued through providers authorised by USDA's Agricultural Marketing Service, and only one person can be the holder of an electronic receipt at a time ([7 CFR 869.303](https://www.ecfr.gov/current/title-7/subtitle-B/chapter-VIII/subchapter-B/part-869/subpart-D/section-869.303)).

### The identity fields a reconciliation engine needs

Article 10 of the Model Law lists the information a receipt must contain, including a description and quantity of the goods, the place of storage, any third-party rights the depositor notified, and "a unique identifier for the receipt". A tokenization platform needs more than that to reconcile. The table shows the fields we would hold for each receipt, and why each one matters to the reserve calculation.

| Field | Example | Why reconciliation needs it |
|---|---|---|
| Receipt identifier | WR-0452 | The key every other record joins on. Must be unique across the registry, not just within one warehouse |
| Receipt status | Active, partially delivered, cancelled, replaced, split | Only active receipts can back tokens. A cancelled receipt that still backs tokens is a break |
| Parent and child receipts | WR-0451 split into WR-0452 and WR-0453 | Splits and replacements must cancel the original, or the same goods are counted twice |
| Commodity and grade | Milling wheat, Grade A | A grade downgrade changes what the holder can redeem and may change eligibility |
| Quantity and unit | 1,000.000 t net | Stored as an integer in the smallest unit the platform uses (here kilograms), never as a float |
| Lot or batch, or bar serials | Lot L-114; for metals, refiner, serial, gross weight, fineness | Ties the receipt to physical goods. For segregated goods, the lot must not appear under another receipt |
| Warehouse and location | Warehouse W-07, bin 3 | Reconciliation runs per storage location, because a survey measures a bin, not a receipt |
| Commingling permitted | Yes, fungible goods of the same type and grade | Decides whether shortages are shared across receipts in the same bin |
| Depositor and current controller | Depositor: a farm co-operative; controller: issuer's custody account | Who can instruct delivery. Only receipts the issuer controls count toward the token reserve |
| Liens and encumbrances | Bank pledge registered; warehouse operator's storage lien | Encumbered goods are not freely available to token holders |
| Inspection certificate | Survey ID, date, measured quantity, expiry | Without a current inspection, a receipt may be valid but not eligible |
| Insurance | Policy number, insured value, expiry, covered perils | Lapsed insurance is a reason to stop minting even if the goods are there |
| Issuance and expiry | Issued 3 March; storage period ends 30 September | Receipts past their storage period may need renewal before they can back new tokens |
| Document hash | SHA-256 of the signed receipt | Proves the document has not been altered since issue. Proves nothing about the goods |

### A receipt's authenticity is not proof that the goods exist

A signed, hashed electronic receipt solves one problem: nobody can quietly change the quantity after it was issued. It does not show that the goods were ever delivered, or that they are still there. The Model Law's test for an electronic receipt (Article 6) is about the record itself: a reliable method to identify it, keep its integrity and put it under the exclusive control of one person. The MIT b_verify research made the same split. It published cryptographic commitments to issued receipts on the Bitcoin blockchain to fight forged documents, and treated the honesty of warehouse custody as a separate problem that "cannot be completely eliminated by technology" ([MIT DCI](https://www.dci.mit.edu/projects/bverify-supply-chain-records)).

So the platform needs two kinds of evidence for every receipt that backs tokens: evidence that the record is authentic and controlled, and evidence that the goods are there. The second kind comes from people and instruments outside the warehouse's control.

### The receipt lifecycle

Every lifecycle event changes at least one of the three records, and each one must trigger a reconciliation:

| Event | Physical inventory | Receipt record | Token supply |
|---|---|---|---|
| Deposit and grading | Goods in, weighed and graded | Receipt issued to depositor | No change |
| Transfer of control to the issuer | No change | Controller changes to the issuer's custody account | No change, but minting is now possible |
| Mint | No change | Receipt marked as backing tokens | Increases, capped at eligible reserve |
| Pledge to a lender | No change | Lien recorded | No change, but eligibility may change |
| Split or replacement | No change | Original cancelled, new receipts issued | No change, but the reserve must be re-based on the new receipts |
| Partial delivery | Goods out | Partial delivery noted, balance reduced | Burn on confirmed delivery |
| Full delivery | Goods out | Receipt cancelled | Burn on confirmed delivery |

The Model Law requires the original to be cancelled when a receipt is split (Article 28), when a replacement is issued (Article 13), and on full delivery (Article 26). It also requires a partial delivery to be noted on the receipt (Article 27), and the old medium to become inoperative when a receipt changes from paper to electronic form (Article 14). Each of those rules removes a way for the same goods to back two claims. The reconciliation engine should check that every one of them actually happened.

## How to Prevent Duplicate Claims and Double Pledging

The oldest fraud in warehouse finance is not a forged signature. It is the same goods backing more than one claim. The scenarios a platform has to detect:

| Scenario | How it happens | Control |
|---|---|---|
| Duplicate receipt | The same goods get two receipts, by error or fraud | Unique identifiers across the registry; lot and bar serials can appear on only one active receipt; issuance blocked if the lot is already covered |
| Receipt plus token double count | The depositor pledges a receipt to a bank and the same goods back tokens | Only receipts under the issuer's exclusive control count; control transfer is checked against the lien registry first |
| Multiple financing claims | Two lenders each take a pledge over the same receipt, or over the same stock without a receipt | A single lien registry for the receipts the platform accepts; lenders query it before advancing |
| Existing liens | The warehouse operator has a lien for unpaid storage charges | Operator liens are recorded and reduce the eligible quantity, or the charges are paid before minting |
| Transfer while pledged | A pledged receipt is transferred to a buyer | Transfer of a receipt with an active lien is blocked unless the secured creditor releases or consents |
| Partial release | A lender releases part of the collateral, then the full receipt is treated as free | Releases are recorded against quantity, not just a yes or no flag |
| Collateral substitution | One lot is swapped for another under the same financing | The substitution is a pair of events: the new lot is checked and linked before the old one is released |
| Cancelled receipt still in use | A replaced or split receipt is presented again | Cancelled receipts can never return to active; any action on one raises an alert |
| Conflicting registries | Two lenders or two registries show different holders | Treated as a dispute: the goods become ineligible until it is resolved |

Article 19 of the Model Law lets a security right in a negotiable receipt become effective against third parties by registration, by the secured creditor taking control of an electronic receipt, or by taking possession of a paper one. For a platform designer, that means the lien record and the control record must be checked together. A receipt can look free on one system and be encumbered on the other.

### What a shared ledger adds, and what it does not

A controlled registry or a permissioned ledger shared by the warehouse, the issuer and the lenders helps in three concrete ways:

- **One place to look.** Every party checks the same receipt status and lien state before acting, instead of trusting a copy of a document.
- **Conflict detection.** If a lot, a bar serial or a receipt identifier appears in two active claims, the conflict is visible to every participant at once, not only after a default.
- **An ordered history.** Issuance, transfer, pledge, release, split and cancellation events are recorded in order, so a dispute can be traced.

It cannot stop a dishonest warehouse from issuing a receipt for goods that do not exist, stop an inspector from signing a false survey, or stop insiders from colluding. A ledger records what authorised parties tell it. Global Trade Review's 2022 analysis of digital warehouse receipts made the same point: technology makes forgeries "more difficult, but not impossible". A trade finance lawyer quoted in the piece put the harder questions as governance ones: "Where do you have the register? Who runs the register, and who takes responsibility if it fails?" ([GTR](https://www.gtreview.com/magazine/commodities-issue-2022/digitalisation-solve-commodity-finances-woes-isnt/)). Physical inspection, insurance and the operator's liability remain essential.

## Reconciling Physical Inventory With Tokenized Supply

Physical reconciliation compares what the records say should be in a storage location with what is measured there. The inputs:

| Input | Who produces it | What it proves | Limitation |
|---|---|---|---|
| Weighbridge tickets | Warehouse, sometimes witnessed | Net weight of each truck in or out | Only covers movements, not losses in storage |
| Warehouse stock statement | Warehouse operator | What the operator's system says is in each bin | Self-reported |
| Custodian inventory report or bar list | Custodian or vault | Holdings by lot or bar serial | Self-reported unless examined by an accountant |
| Independent survey or stock count | Inspection company or collateral manager | Measured quantity and grade at one point in time | A snapshot; says nothing about tomorrow |
| Grading and quality certificates | Accredited grader or laboratory | Grade, moisture, contamination | Sample-based |
| Insurance certificate | Insurer or broker | Cover in force, limits, perils | Does not prove the goods exist |
| Inventory adjustments | Warehouse, approved by the issuer | Spoilage, shrinkage, grade change, write-off | Must be evidenced and approved, never silent |

The FAO's study of warehouse receipt finance draws the key distinction between these inputs. An inspection certificate "is established for one point in time, and the inspection company does not provide any guarantee or assume any liability for the continuing presence of the goods". Ongoing monitoring, meaning repeated inspections, is a separate service ([FAO, 2009](https://www.fao.org/4/al181e/al181e.pdf)). The same study says each entity issuing receipts should carry professional indemnity insurance against "theft, fraud or negligence by the warehouse operator's staff".

### Periodic verification and event-driven reconciliation

A platform needs both:

| | Event-driven reconciliation | Periodic verification |
|---|---|---|
| Triggered by | A deposit, delivery, transfer, pledge, release, split, mint, burn or adjustment | A schedule, such as monthly surveys and quarterly accountant reports, plus unannounced checks |
| Compares | Receipt register, custody records and token supply, which are all digital | Physical measurement against the stock book and receipts |
| Catches | Booking errors, missed burns, receipts used twice, supply above eligible reserves | Theft, shrinkage, spoilage, mis-grading, goods that never arrived |
| Speed | Seconds to minutes | Days to weeks between checks |
| Weakness | Blind to anything that does not create a record | Blind between visits |

Set the frequency of physical checks by risk, not by habit. Bulk agricultural goods in field warehouses need more frequent surveys than allocated bars in an accredited vault. A new warehouse needs more than one with a long, clean history. Large movements and any previous break should trigger an extra unannounced check. CertiK's guidance for tokenized gold recommends independent third-party verification "quarterly at minimum" ([CertiK](https://www.certik.com/blog/designing-proof-of-reserves-for-tokenized-gold)). For perishable or field-stored goods, many programmes will want monthly or more.

### Tolerances

Exact equality between a weighbridge total and a survey is unrealistic, so define a tolerance per commodity and measurement method, and document where it came from. The worked example below uses 0.5% of expected stock for a volumetric survey of a grain bin. That figure is illustrative. Your inspection company and the warehouse agreement should set yours. Two rules keep tolerances honest:

- **Counting.** A measured surplus is never added to the reserve, and a measured shortfall beyond tolerance is always deducted.
- **Bounds.** Tolerance applies to each check, and differences within it should not accumulate silently. Track the running difference too.

## Minting, Burning and Redemption Controls

### Converting assets to tokens

Decide the unit before writing any code:

- **Token unit.** One token equals one kilogram, one troy ounce or one gram of a stated commodity and grade. For metals, it is usually fine weight: a bar of 400.125 troy ounces gross at 999.5 fineness holds 399.925 fine ounces.
- **Decimals.** Choose token decimals that match the smallest quantity you can account for. If one token is one kilogram, three decimals give a base unit of one gram. Eighteen decimals would let holders own fractions of a gram that nobody can ever deliver.
- **Storage.** Store all quantities as integers in the base unit. Convert to tonnes, bushels or ounces only for display, using exact factors. A US bushel of wheat is 60 pounds, about 27.2155 kg, so conversion errors show up quickly in testing.
- **Deliverable lots.** Redemption has a minimum and an increment set by what the warehouse can load out. Amounts below that are settled in cash or stay as tokens. They are not rounded silently.

### The eligible reserve calculation

Eligible reserves for one token are calculated per receipt, then summed:

| Line | Rule |
|---|---|
| Receipt quantity under the issuer's exclusive control | Start here, not from the warehouse's gross stock |
| Less: quantity already earmarked for confirmed redemptions not yet delivered | Prevents the same goods backing new tokens and a pending delivery |
| Less: goods under a lien or pledge not released by the secured creditor | Including the warehouse operator's lien for unpaid charges |
| Less: goods in dispute, under court order or with a conflicting claim | Until resolved |
| Less: damaged, spoiled or downgraded goods | Unless the token terms allow that grade |
| Less: allocated share of any survey shortfall beyond tolerance | Provisional, until the investigation closes |
| Exclude entirely: receipts with expired inspection or insurance, or cancelled status | Not reduced: removed |
| **= Eligible reserve** | The only figure the mint cap uses |

Then compare it with supply:

- **Coverage** = eligible reserve ÷ (outstanding supply, including tokens locked for redemption).
- **Mint headroom** = (eligible reserve − quantity earmarked for pending redemptions) − (outstanding supply − tokens locked for those redemptions).
- **Excess reserve** = eligible reserve − outstanding supply, when positive. It is a buffer, not an asset to be minted against later without a fresh check.
- **Shortfall** = outstanding supply − eligible reserve, when positive. Any shortfall stops minting.

Pending deposits do not count until the goods are received, graded, receipted and under the issuer's control. Pending withdrawals count as earmarked from the moment the redemption is accepted. This is what stops double counting in both directions.

### Contract-level controls

The contract enforces what it can check:

- **Supply cap.** Mint only if supply plus the amount stays at or below the last approved eligible reserve. Chainlink's Secure Mint pattern describes the same check: revert the mint "if the combined value of the token's totalSupply and the new amount being minted is above the reserves amount" reported by a [Proof of Reserve feed](https://chain.link/blog/secure-mint/).
- **Freshness.** Refuse to mint if the reserve figure is older than the allowed age. Chainlink's documentation tells feed users to "implement controls that detect stale, delayed, missing, or unexpected values" ([Chainlink docs](https://docs.chain.link/data-feeds/selecting-data-feeds)).
- **Redemption escrow.** Lock tokens when a redemption is accepted, and burn them only when delivery is confirmed. If the delivery fails, unlock them.
- **Separate roles.** Different keys for minting, reserve reporting, pausing and upgrades, held by different parties. Our guide to [smart contract admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance) covers how to split them.
- **Pause scopes.** Minting, redemption and transfers can be paused separately, because each failure calls for a different response.

The contract cannot judge whether a reserve figure is true. A Proof of Reserve feed reports what its source says. Chainlink's documentation lists three source types: a third-party auditor, the custodian, or reserves "self-reported" by the issuer. It warns that Chainlink "is not responsible for the accuracy of self-reported reserves data" ([Chainlink SmartData docs](https://docs.chain.link/data-feeds/smartdata)). The reconciliation behind the figure is what makes it worth checking. This is the reserve-verification and redemption work our [commodity tokenization](/services/commodity-tokenization) team builds around the custodian.

## Designing a Reserve Verification Architecture

The architecture has three layers: the physical and custody sources, a reconciliation layer that turns them into an approved eligible reserve, and the chain that enforces it.

| Component | Responsibility | Writes on-chain? |
|---|---|---|
| Warehouse management system | Intake, weighbridge tickets, bin stock, deliveries, adjustments | No |
| Custodian or vault system | Holdings by lot or bar serial, allocation to the issuer, custody statements | No |
| Independent inspection provider | Surveys, counts, grading, certificates with expiry dates | No, but signs its reports |
| Receipt and lien registry | Receipt status, controller, splits, cancellations, liens and releases | Optionally, as anchored events on a permissioned ledger |
| Reconciliation engine | Matches all sources at a cutoff, applies tolerances and eligibility rules, opens exceptions, produces the reserve report | No |
| Attestation service or oracle | Publishes the approved eligible reserve, report hash and timestamp after sign-off | Yes |
| Token contract | Enforces the supply cap, freshness, redemption escrow and pause scopes | It is the chain |
| Issuer and administrator dashboard | Exception queue, approvals, evidence, holder-facing reserve page | No |

### What stays off-chain and what is anchored on-chain

Keep personal data, commercial terms and full documents off-chain: depositor identities, contracts, prices, survey photos and insurance policies. Record the facts that other parties need to verify, as hashes and figures:

- the hash of each signed receipt and each status change;
- the hash and Merkle root of each reconciliation report, with its cutoff time;
- the approved eligible reserve figure, its timestamp and the signers;
- pause and unpause events, with a reason code;
- correction events that reference the record they correct.

Anchoring proves which report was approved, and when. It does not make the report correct. If you are connecting these sources to a contract, our page on [blockchain oracle integration](/process/blockchain-oracle-integration) covers feed design and failure handling.

### Two sign-offs, not one

The reserve figure that the contract uses should need two independent approvals: the reconciliation engine's automated pass, and a human reviewer on the issuer side who is not the person who booked the movements. For larger programmes, an independent agent or trustee can be the second signer. That separation matters more than the choice of blockchain. Paxos, for example, publishes monthly reserve reports for PAXG, and since February 2025 they have been examinations by KPMG under AICPA attestation standards ([Paxos](https://paxos.com/paxg-transparency)). Whatever your assurance provider, be precise about the engagement type. An examination, an agreed-upon procedures report and a custodian's own statement give different levels of assurance.

How receipts, holders and transfer rules map onto the token itself, including whitelists and forced transfers for regulated offerings, is part of [asset tokenization platform development](/services/asset-tokenization-platform). This guide stays with the reserve side.

## What Happens When Reserve Records Disagree?

Each difference the engine finds becomes an exception with an owner, a cause and a resolution. The table sets out the default responses we design for. The exact triggers belong in the token terms and the custody agreement, agreed with counsel before launch.

| Discrepancy | Immediate platform response | Redemptions | Who investigates |
|---|---|---|---|
| Physical stock below the stock book, beyond tolerance | Pause minting; allocate the shortfall provisionally | Restrict for the affected location until investigated | Inspection company re-measures; issuer reviews movement logs; warehouse explains |
| Missing warehouse receipt, with goods present | Goods ineligible; pause minting if supply depends on them | Continue if coverage holds | Warehouse and registry |
| Duplicate receipt identifier or lot on two active receipts | Both receipts ineligible; pause minting | Restrict if either backs tokens | Registry operator, warehouse, issuer's counsel |
| Conflicting custodian statements | Use the lower figure; pause minting | Continue if coverage holds on the lower figure | Custodian; accountant if unresolved |
| Expired inspection certificate | Receipt ineligible until re-inspected | Continue if coverage holds | Issuer books a new survey |
| Unexpected withdrawal with no redemption | Pause minting; treat as a possible loss | Restrict for the location | Warehouse, issuer, insurer notified |
| Receipt transferred without authorisation | Receipt ineligible; flag the controller change | Restrict if it backs tokens | Registry, counsel |
| Token supply above eligible reserve | Pause minting automatically | Policy decision: see below | Issuer, with the custodian and assurance provider |
| Oracle or attestation update fails or goes stale | Minting stops on freshness check | Continue on last approved figure for a short, defined grace period | Issuer operations |
| Custodian or reporter key compromise | Pause minting and reserve updates; revoke the key | Restrict until the reserve is re-attested with a new key | Issuer security team, custodian |

### When to restrict redemptions

Pausing minting is almost always right when something is wrong. Restricting redemptions is a harder call. If the reserve is short and redemptions continue first come, first served, the first holders out get full delivery and the last bear the whole loss. If redemptions stop entirely, honest holders lose access to goods that are probably there. Common middle paths:

- **Location-scoped restriction.** Suspend redemptions only against the warehouse or bin with the break.
- **Pro-rata redemption.** Deliver each redemption at the provisional coverage ratio until the investigation closes.
- **Time-boxed suspension.** A maximum period, with mandatory holder notices, after which a defined fallback applies.

Whichever you choose, write it into the token terms before launch, and test it.

### Correcting without overwriting

When the investigation closes, the fix is a new record:

1. The original survey, stock statement and reserve report stay as they were.
2. A correction event references them, states the cause, the corrected figures and the evidence, and is approved by the same two-signature rule.
3. The engine recalculates eligibility from the corrected inputs and issues a new reserve report.
4. Only then can minting resume, through an unpause event that references the closing report.

If the loss is confirmed, the recovery path is the warehouse operator's liability, the insurer and the storage contract. The Model Law sets the operator's duty of care at the level of "a diligent and competent warehouse operator" and voids clauses that exclude liability for fraud, gross negligence or misappropriation (Article 23). The ledger's job is to make the evidence for that claim complete.

## Security and Testing Requirements

Reconciliation logic is financial control code, and it needs the same test discipline as the token contract. These are the tests we would expect before launch. Each one should run in a test environment with simulated warehouse, registry and oracle data.

| Test | What it proves | Pass condition |
|---|---|---|
| Reserve-ratio test | The mint cap uses eligible, not gross, reserves | A mint that fits gross stock but not eligible reserves reverts |
| Duplicate receipt test | The same identifier, lot or bar serial cannot back two active receipts | The second issuance is rejected and an exception opens |
| Split and replacement test | Originals are cancelled | The reserve after a split equals the reserve before it |
| Unauthorised minting test | Only the minter role can mint, within the cap | Calls from any other key, or above the cap, revert |
| Partial redemption test | Lock, delivery, partial-delivery note, burn | Supply, receipt balance and earmarks agree at each step; a failed delivery unlocks the tokens |
| Inventory withdrawal test | A delivery without a matching redemption is caught | Exception opens and minting pauses at the next reconciliation |
| Measurement conversion test | Unit and decimal handling | Round trips between kg, t, bushels and ounces never change the integer base amount; fine weight uses fineness |
| Stale attestation test | Freshness rule | A mint after the maximum age reverts |
| Oracle outage test | Behaviour with no feed | Minting stops; redemption follows the documented grace rule |
| Custodian authorisation test | Only registered reporter keys can publish reserves | Reports signed by a revoked or unknown key are rejected |
| Reconciliation mismatch test | Tolerance and allocation logic | A survey just inside tolerance passes; just outside opens a break with the correct provisional allocation |
| Pledge and release test | Liens reduce eligibility by quantity | A partial release frees exactly the released quantity |
| Emergency pause and recovery test | Pause scopes and the correction path | Each scope pauses independently; unpause needs the closing report and both signatures |

Run the same scenarios end to end through the reconciliation engine, not only against the contract. A contract that reverts correctly is no help if the engine publishes a wrong reserve figure. Our [blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) work covers these tests, along with the invariants, fuzzing and failure drills around them.

## Practical Example: Reconciling a Tokenized Wheat Warehouse

The following is a fictional, illustrative example. The warehouse, receipts and figures are invented to show the mechanics, and every number was computed with the script kept alongside this guide. The setup:

- **Warehouse and storage.** Warehouse W-07, bin 3. Milling wheat, Grade A, commingling permitted.
- **Token.** One token is one kilogram of Grade A wheat in W-07. Three decimals.
- **Tolerance.** 0.5% of expected stock for a volumetric survey.
- **Buffer.** The issuer's policy is to keep about 1% of eligible reserves unminted as a measurement buffer.

**1. Deposit.** Trucks deliver wheat across the weighbridge: 1,250.400 t net. Cleaning removes 0.400 t of dockage. The warehouse books 1,250.000 t of Grade A in bin 3.

**2. Receipt issued and split.** The warehouse issues receipt WR-0451 for 1,250.000 t to the depositor. The depositor wants to tokenize part of it, so WR-0451 is split. It is cancelled, and two new receipts are issued: WR-0452 for 1,000.000 t, with control transferred to the issuer's custody account, and WR-0453 for 250.000 t, kept by the depositor. The engine checks that the children add up to the parent and that WR-0451 is cancelled.

**3. Independent inspection.** A surveyor measures bin 3 at 1,251.300 t, Grade A confirmed, certificate valid for 90 days. The difference is +1.300 t (+0.10%), within the 6.250 t tolerance. The eligible reserve for the token is WR-0452's 1,000.000 t. The surplus is not counted.

**4. Tokens minted.** The issuer mints 990,000 tokens (990.000 t). The cap check passes: 0 + 990,000 is at most 1,000,000 kg. The excess reserve is 10.000 t, and coverage is 101.01%.

**5. Part of the inventory is pledged.** The depositor pledges WR-0453 (250.000 t) to a bank, and the lien is registered. The bin still holds 1,250.000 t. A naive engine that compared gross bin stock with supply would report 126.26% coverage, counting the bank's collateral as token backing. The correct engine is unchanged at 101.01%, because WR-0453 was never eligible. An attempt to transfer WR-0453 while the pledge is active is blocked.

**6. Partial redemption.** A holder asks to redeem 120,000 tokens for delivery. Their tokens are locked and 120.000 t of WR-0452 is earmarked. While delivery is pending, supply is still 990.000 t, and mint headroom is (1,000.000 − 120.000) − (990.000 − 120.000) = 10.000 t, so nothing is double counted. The warehouse loads out 120.000 t and notes the partial delivery on WR-0452, leaving a balance of 880.000 t. The locked tokens are burned. Supply is now 870.000 t and coverage is 101.15%. Expected stock in bin 3 is 1,130.000 t.

**7. A discrepancy is found.** The next monthly survey measures bin 3 at 1,108.100 t against 1,130.000 t expected. The shortfall is 21.900 t (1.94%), well beyond the 5.650 t tolerance. Because the bin is commingled, the engine allocates the shortfall provisionally in proportion to the receipts: 17.055 t to WR-0452 and 4.845 t to WR-0453. The token's provisional eligible reserve falls to 862.945 t against 870.000 t outstanding, a shortfall of 7.055 t and coverage of 99.19%. The 1% buffer absorbed part of the loss, but not all of it.

The platform's response, under the terms set before launch:

- Minting pauses automatically, with a reason code that references the survey.
- Redemptions against W-07 switch to pro-rata delivery at 99.19%.
- The bank holding WR-0453 is notified of its provisional share.
- The surveyor is asked to re-measure. The issuer pulls the weighbridge log, gate records and stock adjustments for the period. The insurer is notified.
- When the cause is established, for example a recorded moisture loss plus an unrecorded load-out, the correction is appended, the allocation is finalised, the operator and insurer are pursued for the loss, and a new reserve report is approved before minting resumes.

The reserve report at each stage:

| Stage | Bin stock (measured or booked) | WR-0452 under issuer control | Earmarked | Eligible reserve | Token supply | Coverage | Mint headroom |
|---|---|---|---|---|---|---|---|
| After inspection | 1,251.300 t measured | 1,000.000 t | 0 | 1,000.000 t | 0 | n/a | 1,000.000 t |
| After mint | 1,250.000 t booked | 1,000.000 t | 0 | 1,000.000 t | 990.000 t | 101.01% | 10.000 t |
| After pledge of WR-0453 | 1,250.000 t booked | 1,000.000 t | 0 | 1,000.000 t | 990.000 t | 101.01% | 10.000 t |
| Redemption pending | 1,250.000 t booked | 1,000.000 t | 120.000 t | 1,000.000 t | 990.000 t (120.000 t locked) | 101.01% | 10.000 t |
| After delivery and burn | 1,130.000 t booked | 880.000 t | 0 | 880.000 t | 870.000 t | 101.15% | 10.000 t |
| After survey break | 1,108.100 t measured | 880.000 t | 0 | 862.945 t provisional | 870.000 t | 99.19% | None: minting paused |

## Common Reconciliation Failures and Their Controls

| Failure | What it looks like | Control |
|---|---|---|
| Counting gross stock | Coverage looks high because pledged or third-party goods are included | Eligible reserve calculated from issuer-controlled receipts only |
| Stale evidence | A survey from five months ago supports today's mint | Expiry dates on every certificate; freshness check in the contract |
| Split without cancellation | Parent and child receipts both counted | Children must sum to the parent; parent status must be cancelled |
| Burn before delivery | Supply drops, goods still in the bin, the holder never receives them | Escrow until delivery is confirmed |
| Delivery without burn | Goods leave, tokens remain | Every load-out must match an accepted redemption, or it opens an exception |
| Floating-point quantities | Tiny differences accumulate into a break nobody can explain | Integer base units everywhere; conversion only at display |
| Silent adjustments | Spoilage written off in the warehouse system with no approval | Adjustments are events with evidence and issuer approval |
| Single source of truth that is the custodian | Attestations are the custodian reporting on itself | Independent inspection and an accountant's examination on a schedule |
| One key does everything | A compromised key can mint, report reserves and unpause | Separate roles and multisig, with revocation tested |
| Overwritten history | A corrected report replaces the original | Append-only corrections that reference the original |

## Commodity Tokenization Reconciliation Checklist

Before launch:

- Token unit, grade, decimals, minimum redemption and delivery increment are defined in writing.
- Receipt data model covers identifier, status, parent and child links, lot or bar serials, location, commingling, controller, liens, inspection, insurance and expiry.
- Eligibility rules are documented, and the engine and the contract implement the same rules.
- Tolerances are set per commodity and measurement method, with their source recorded.
- Inspection cadence, including unannounced checks, is contracted with an independent provider.
- Assurance engagement type and frequency are agreed with an accountant.
- Pause scopes, redemption restriction policy and correction procedure are written into the token terms and the custody agreement.
- Roles and keys are separated, held by different parties, with tested revocation.
- The full test suite above passes against the contract and the reconciliation engine together.

In operation:

- Event-driven reconciliation runs on every deposit, delivery, transfer, pledge, release, split, mint and burn.
- Expired certificates and insurance remove receipts from the eligible reserve automatically.
- Every exception has an owner, a cause and a closing record.
- The holder-facing reserve page shows eligible reserve, supply, coverage, cutoff time, last inspection and any open break.
- Correction events are reviewed by someone other than the person who booked the original.

## Frequently Asked Questions

### What is reserve reconciliation in commodity tokenization?

It is the repeated comparison of the physical goods in storage, the receipt and custody records that give someone a claim to them, and the token supply. The platform matches the three at a stated cutoff, explains every difference, and blocks new tokens whenever supply would exceed the reserves actually available to token holders.

### Does proof of reserves prove that the commodity exists?

Not by itself. A proof-of-reserve feed publishes a figure from a source: an auditor, the custodian or the issuer. It proves the figure was published, not that it is true. Physical existence is shown by independent inspection and counts, and the reserve figure is only as reliable as those checks.

### Can a warehouse receipt be tokenized?

Yes, where the governing law recognises electronic receipts and a reliable method gives one person exclusive control of each receipt. The UNCITRAL-UNIDROIT Model Law describes that test, but it applies only where a state has enacted it. In the US, federally licensed warehouses issue electronic receipts through USDA-approved providers. The token should follow the legally recognised receipt, not compete with it.

### Should pledged inventory count toward tokenized commodity reserves?

No. Goods under a pledge or lien are not freely available to token holders. Neither are goods in dispute, damaged, uninspected or earmarked for a pending delivery. Count only eligible reserves under the issuer's control, and reduce them by quantity as liens are added and released.

### How often should tokenized commodity reserves be verified?

Reconcile digital records on every event, and check the goods physically on a risk-based schedule. Allocated bars in an accredited vault may suit quarterly independent verification. Bulk agricultural goods in field storage usually need monthly surveys or more, plus unannounced checks after large movements or any previous break.

### What happens if a tokenized commodity's reserves fall short?

Minting should pause automatically. The redemption response is set by the token terms: commonly a location-scoped restriction, pro-rata delivery or a time-boxed suspension. The shortfall is investigated, recovered from the operator or insurer where possible, and closed with a correction record that leaves the original history intact.

### Can blockchain prevent double pledging of warehouse receipts?

It helps detect it. A shared registry shows every lender and the issuer the same receipt status and liens, so a second pledge or a duplicate receipt is visible at once. It cannot stop a warehouse from issuing a receipt for goods that are not there, or stop collusion. Inspection, insurance and operator liability are still needed.

## Where ClickMasters Fits

We design and build the software that keeps tokenized commodity reserves honest:

- receipt and lien registries;
- custodian and warehouse integrations;
- reconciliation engines with exception queues;
- reserve attestation feeds;
- token contracts with supply caps, freshness checks, redemption escrow and scoped pauses;
- the dashboards that issuers, lenders and holders use.

We work alongside your custodian, inspection company, accountant and counsel. They keep their roles, and you own the code, the keys and the data.

Related reading:

- [Commodity tokenization](/services/commodity-tokenization) for custodian integration, proof-of-reserve reporting and redemption design for gold, metals and environmental assets.
- [Asset tokenization platform development](/services/asset-tokenization-platform) for asset onboarding, ownership records and transfer restrictions across asset classes.
- [Blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) for reserve, redemption and failure-handling test plans.
- [Blockchain development for agriculture](/industries/blockchain-development-agriculture) for warehouse receipts, trade documents and grower payments in farm supply chains.
- [How to evaluate an RWA tokenization platform provider](/blogs/how-to-evaluate-rwa-tokenization-platform-provider) for the questions to ask before you choose a build partner.

## Plan Your Reserve Controls

Tell us what you are tokenizing, where it is stored, who issues the receipts and who inspects the goods. In a free strategy call, a solution architect will help you define eligible reserves, the reconciliation events and tolerances, and the pause and redemption rules your token terms need. **[See how we build commodity tokenization platforms](/services/commodity-tokenization)**

## Sources

- UNCITRAL and UNIDROIT: [UNCITRAL-UNIDROIT Model Law on Warehouse Receipts (2024)](https://uncitral.un.org/en/mlwr), adopted by UNCITRAL on 26 June 2024 ([text, UNIDROIT PDF](https://www.unidroit.org/wp-content/uploads/2025/01/2024-uncitral-unidroit-mlwr.pdf); [UNIDROIT announcement](https://www.unidroit.org/uncitral-unidroit-model-law-on-warehouse-receipts-adopted-by-the-united-nations-commission-on-international-trade-law/)). Articles 6, 10, 13, 14, 19 and 23 to 28 are cited above.
- MIT Digital Currency Initiative: [b_verify supply chain records](https://www.dci.mit.edu/projects/bverify-supply-chain-records), and Mark Weber and Mykola Yerin, [A Stakeholder Analysis of Agricultural Finance in Ukraine: Prospects for Blockchain-based Warehouse Receipts](https://dci.mit.edu/s/b_verifyUkrainev1.pdf) (May 2018).
- FAO Investment Centre: Frank Höllinger, Lamon Rutten and Krassimir Kiriakov, [The use of warehouse receipt finance in agriculture in transition countries](https://www.fao.org/4/al181e/al181e.pdf) (2009).
- Global Trade Review: [How digitalisation could solve commodity finance's woes, but isn't](https://www.gtreview.com/magazine/commodities-issue-2022/digitalisation-solve-commodity-finances-woes-isnt/) (January 2022).
- US law: [UCC Article 7, Documents of Title](https://www.law.cornell.edu/ucc/7) and [7 CFR Part 869, Regulations for the United States Warehouse Act](https://www.ecfr.gov/current/title-7/subtitle-B/chapter-VIII/subchapter-B/part-869).
- Chainlink: [SmartData and Proof of Reserve documentation](https://docs.chain.link/data-feeds/smartdata), [Selecting quality data feeds](https://docs.chain.link/data-feeds/selecting-data-feeds) and [Secure Mint](https://chain.link/blog/secure-mint/) (October 2024).
- Paxos: [PAXG transparency and attestation reports](https://paxos.com/paxg-transparency).
- CertiK: [Designing Proof of Reserves for Tokenized Gold](https://www.certik.com/blog/designing-proof-of-reserves-for-tokenized-gold) (February 2026).
