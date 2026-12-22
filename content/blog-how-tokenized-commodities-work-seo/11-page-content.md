# How Tokenized Commodities Work: Legal Claims, Custody, Issuance, Redemption and Tranches

Two gold tokens can trade at the same price and still give their holders very different things. One may give title to specific, numbered bars that no creditor of the issuer can touch. The other may give a promise from the issuer to deliver an amount of gold, which is only as good as the issuer's balance sheet. A third may be a unit in a fund, and a fourth a note in a financing deal. Every one of them can call itself backed by gold. Tokenized commodities only make sense once you know which kind you are dealing with, because the custody model, mint controls, transfer rules, redemption and regulation all follow from it.

This guide follows a tokenized commodity through its whole life. It starts with the physical asset and the legal claim, then covers issuance, transfers, redemption, and the point at which a product stops being a simple 1:1 token and needs a multi-tranche structure. It covers:

- the four legal claims a commodity-backed token can carry, and what each means if the issuer or custodian fails;
- how commodities are sourced, held and independently verified, and what proof of reserve cannot tell you;
- minting controls, supply reconciliation and fractional units;
- permissioned transfers, investor eligibility and redemption, including the minimums competitors rarely mention;
- where senior and junior tranches belong in commodity finance, and where they do not;
- smart contract roles, data synchronization, reporting and operational risk;
- how regulation changes with the structure, in the US, EU and UK.

A hypothetical example near the end connects the pieces: one vault, two fictional gold programs, real arithmetic. It is written for commodity businesses, asset managers, fintech and RWA founders, institutional investors and the architects who build these platforms.

> This article is educational. It is not legal, tax or investment advice. Whether a token gives ownership, a claim or a financial instrument depends on its documents and the law that governs them. Get advice from qualified counsel in each jurisdiction you operate in.

## What Are Tokenized Commodities?

Tokenized commodities are digital tokens on a blockchain that represent rights connected to a physical commodity: precious metals, base metals, energy products or agricultural goods held in a vault or warehouse. The token is a record that can be transferred quickly and divided into small units. The rights it carries are defined somewhere else: in custody agreements, a trust deed, a prospectus, token terms or a warehouse receipt statute.

That is the part most explanations skip. **A blockchain record alone does not give anyone legal ownership of a physical commodity.** The ledger shows which wallet controls a token. Whether that wallet's owner also owns gold bars, or only has a claim against a company, is a legal question answered by the structure behind the token.

Regulators say the same thing. The Financial Stability Board noted in October 2024 that "claims that token holders have on issuers or underlying assets may lack legal clarity and may not be legally enforceable in some jurisdictions." IOSCO's November 2025 tokenization report adds that where on-chain and off-chain ledgers run side by side, which is the usual case, it is essential to know which one "is the official legal record of ownership" if the two disagree. In its October 2026 response to the UK Financial Conduct Authority's call for input on tokenised gold, the London Bullion Market Association (LBMA) put it plainly: "The legal rights represented by any tokenised arrangement should be clear."

Law is starting to recognise tokens as property in their own right. In England and Wales, the Property (Digital Assets etc) Act 2025 (Royal Assent 2 December 2025) confirms that a digital thing can be the object of personal property rights. That makes the token itself property. It does not link the token to a bar in a vault. The documents still have to do that.

## What a Commodity-Backed Token Actually Represents

The bullion market already has precise words for the different claims, and they map well onto commodity-backed tokens. The LBMA's OTC Guide describes an allocated account as one "backed by a specific bar", where the holder receives a weight list of bar numbers, the account "cannot, by definition, be overdrawn" and the investor "does not have a credit exposure to the institution where the account is maintained". In an unallocated account, by contrast, "the account holder has a contractual claim against the clearer" and so has credit exposure to it. The World Gold Council's glossary adds a third model, pool-allocated gold: holders co-own a pool of allocated bars without being assigned particular ones.

Tokens add a fourth: rights that come through an investment vehicle or financing contract rather than through the metal account itself.

| Claim type | What the holder has | If the issuer fails | Typical redemption | Common examples |
|---|---|---|---|---|
| **Allocated (title to specific goods)** | Ownership, direct or through a trust, of identified bars or lots, listed by serial number | The goods should sit outside the issuer's estate, if segregation and title are properly documented | Physical delivery of whole units, or sale for cash | Allocated gold tokens; tokenized warehouse receipts that are documents of title |
| **Pool-allocated (co-ownership)** | A share of a pool of allocated goods, with no specific bar assigned | Pool assets should be ring-fenced; holders share pro rata | Cash, or delivery once a holding reaches a deliverable unit | Fractional metal programs backed by a bar pool |
| **Unallocated (contractual claim)** | A promise from the issuer or a bank to deliver an amount of the commodity | The holder is a creditor and ranks with other creditors | Depends on the contract; often cash or transfer to a metal account | Tokens over unallocated metal accounts |
| **Indirect financial interest** | A unit in a fund, a note, SPV equity or a derivative whose value is linked to the commodity | Governed by the vehicle's documents and the law on funds, securities or derivatives | Fund dealing or note maturity, usually cash | Tokenized commodity funds, ETP-style notes, commodity-secured financing |

Three practical consequences follow:

1. **The product disclosure matters more than the word "backed".** Ask which row the token sits in, who holds title, and what the documents say happens in an insolvency.
2. **The technology does not move a token from one row to another.** A smart contract cannot turn an unallocated claim into title to specific bars. Only different legal arrangements can.
3. **Each row leads to a different platform design.** Allocated products need bar-level records and delivery workflows. Pooled products need pro-rata accounting. Financial interests need fund or note servicing: dealing cycles, coupons, maturities and, sometimes, tranches.

### Tokenized gold: how to tell which claim you hold

The bullion market's long-standing account types make the four claims easiest to see in gold products. Five things in a tokenized gold product's documents show which row it belongs to:

- **Bar identification.** An allocated product can show the specific bars behind your holding, with serial number, refiner, fineness and fine weight. Paxos, for example, describes PAXG as backed by London Good Delivery gold held in custody by Paxos Trust Company. A product that only quotes total ounces may be pool-allocated or unallocated.
- **Who holds the gold, and for whom.** Look for a named custodian and vault, and wording that the gold is held for token holders, in trust or in segregated custody, rather than as the issuer's own inventory.
- **What happens in insolvency.** The terms should say whether the gold is outside the issuer's estate. If they are silent, assume you are a creditor.
- **Verification.** Who checks the bars, how often, and against which records. Remember the limits of proof of reserve, covered below.
- **Redemption.** Whether you can take delivery, the minimum size, the delivery locations and the fees. These show what the issuer is actually obliged to do.

The same questions apply to tokenized silver, platinum and other metals, and with warehouse receipts in place of bar lists, to bulk commodities.

## The Tokenized Commodity Lifecycle, End to End

Whatever the structure, a tokenized commodity goes through the same stages. What changes is who acts at each stage and which records count.

| Stage | What happens | Main actors | Key record |
|---|---|---|---|
| 1. Sourcing and eligibility | The commodity is bought or deposited, checked against eligibility rules (for gold, usually LBMA Good Delivery bars from accredited refiners) and screened for responsible sourcing | Issuer, supplier, refiner, assayer | Bar list or lot certificate; sourcing records |
| 2. Custody | The goods enter a vault or warehouse under an agreement that sets out title, segregation, insurance and liability | Custodian or warehouse operator | Custody statement; warehouse receipt |
| 3. Verification | An independent party checks the goods and the records | Auditor, inspection company | Attestation or inspection report |
| 4. Issuance | Tokens are minted against verified, eligible holdings, never ahead of them | Issuer (mint authority), smart contract | Mint event linked to the reserve report |
| 5. Distribution | Tokens are sold or allocated to onboarded investors | Issuer, distributors, platforms | Investor register; allocation records |
| 6. Transfer | Tokens move between eligible wallets under the token's rules | Holders, venues, compliance agent | On-chain transfer events |
| 7. Servicing | Fees, reporting, bar replacements, vault moves and other lifecycle events | Issuer, custodian, administrator | Reports; corporate action records |
| 8. Redemption | Holders exchange tokens for goods or cash; tokens are burned | Holder, issuer, custodian, logistics | Redemption request; release instruction; burn event |
| 9. Wind-down | The program closes: final redemptions, sale of remaining goods and distribution | Issuer, trustee, administrator | Final accounts; contract closure |

The rest of this guide goes through these stages in order.

## Sourcing, Custody and Independent Verification

### Sourcing and eligibility

The token can only be as good as the commodity behind it. For gold, the market reference is LBMA Good Delivery: bars from accredited refiners, meeting set fineness and weight standards. Paxos, for example, describes each PAXG token as backed by "one fine troy ounce of London Good Delivery gold". For base metals, energy and agricultural goods, the equivalent is an exchange or industry grade standard plus inspection by a recognised surveyor. Write the eligibility rules into the program documents: which grades, which refiners or origins, which storage locations, and what happens to goods that stop qualifying.

Sourcing also carries financial-crime and responsible-sourcing obligations. The LBMA's 2026 response warns that tokenization "must not weaken the responsible sourcing and financial-crime controls already embedded in the market." Keep those controls at the point where goods enter the program. Putting a token on the goods afterwards does not clean up a bad source.

### Who is responsible for what

Most tokenization failures start with an unclear split of duties. Put it in writing.

| Responsibility | Issuer | Custodian or warehouse | Independent verifier |
|---|---|---|---|
| Holding and safeguarding the goods | Contracts for it | Performs it | Checks it |
| Title and segregation records | Defines the structure | Keeps the bar list or receipt register | Tests it against the goods |
| Insurance | Arranges or confirms cover | Insures its own liability as agreed | Confirms cover exists |
| Minting and burning tokens | Performs, within controls | Confirms deposits and releases | Reconciles supply with holdings |
| Investor onboarding and eligibility | Performs or delegates | None | Not usually |
| Redemption and delivery | Approves and instructs | Releases and ships goods | Not usually |
| Reporting to holders | Publishes | Supplies data | Issues attestation |

Allocated metal is not automatically insured by the custodian. The LBMA's OTC Guide notes that an allocated account holder is "responsible for arranging their own insurance" unless agreed otherwise. Check who holds the policy and whether it names the token holders, the issuer or neither.

### What proof of reserve does and does not prove

Proof of reserve means publishing a regular statement that the custodied assets exist, often with an on-chain feed of the reported figure. It is useful. It is also routinely oversold. The US PCAOB's Office of the Investor Advocate warned in March 2023 that such reports "likely do not address the crypto entity's liabilities", give "no assurance regarding the effectiveness of internal controls or of governance", and, being point-in-time, "do not provide any assurance about whether the assets were used, lent" after the report date.

For tokenized commodities, a reserve report or feed does **not** prove:

- that holders have legal title, rather than a claim;
- that the goods are free of pledges, liens or competing claims;
- that the goods are segregated and would be protected in an insolvency;
- that the issuer is solvent or can meet its other obligations;
- that redemption will be honoured on the terms holders expect;
- anything about the period after the report date.

An on-chain feed only relays what its source says. Tying minting to a verified reserve figure stops one class of error, over-issuance, and that is worth doing. Legal title, encumbrance checks and solvency still have to be settled by documents, registries and audits. Our guide to [tokenized commodity reserve reconciliation](/blogs/commodity-tokenization-warehouse-reconciliation) covers the matching of receipts, inventory and token supply in detail, including pledged goods and shortfalls.

## Token Issuance and Supply Controls

### Minting against eligible holdings

Minting is the moment the platform makes a promise, so it needs the tightest controls:

- **Mint only after the goods are verified and under the program's control.** Minting against goods that are expected but not yet received creates unbacked supply.
- **Separate the request from the approval.** One role proposes a mint with the deposit evidence; another approves it. A multisig or policy engine enforces the split.
- **Cap supply by eligible holdings, not gross holdings.** Exclude goods that are pledged, in transit, disputed, pending delivery or past their inspection date.
- **Link every mint to its evidence.** Store a hash of the bar list, receipt or reserve report with the mint event, so an auditor can trace each token back to a verified record.

### Units, weights and rounding

Define the unit precisely. For gold, a token usually represents one fine troy ounce, meaning pure gold content, not gross bar weight. Bars are not uniform: Tether's own redemption page says its bars "can be as big as 430 fine troy ounces", and each bar's fine weight goes to three decimal places. Supply has to follow the sum of fine weights exactly. That means fixed decimal handling, no floating-point arithmetic in the accounting, and a written rule for rounding remainders.

### Supply reconciliation

On-chain supply, the custodian's records and the investor register have to agree at every cutoff. Reconcile on every mint, burn and custody movement, and verify the goods physically on a schedule set by risk. When the records disagree, minting should stop automatically until someone has explained the difference. The [reconciliation guide](/blogs/commodity-tokenization-warehouse-reconciliation) works through tolerances and break handling with numbers.

## Fractional Ownership and Minimum Investment

Fractional ownership is the most quoted benefit of tokenized commodities, and it is real: a token with 18 decimal places can be divided far below one ounce. Holders should still know where fractions stop.

- **Fractions trade; whole units deliver.** You cannot ship a thousandth of an ounce. Physical redemption needs whole bars or lots, so fractional holders usually redeem for cash, transfer to a metal account, or consolidate first.
- **Primary minimums can be high.** Institutional programs often set subscription minimums or limit direct creation and redemption to approved participants. Retail holders then buy and sell on secondary venues and depend on those participants to keep the token near its reference price.
- **Fractions do not change the claim.** A small fraction of an allocated program is still only what the documents say: a share of a pool, or a claim on the issuer. Fractionalization usually turns title to a specific bar into co-ownership of a pool.

Retail and institutional versions of the same commodity often differ in exactly these terms. The LBMA's 2026 response asks that retail investors get "clear information about the nature of the product, the rights associated with it and the extent to which physical redemption is available."

## Transfers and Investor Eligibility

Commodity token designs fall into two families, and the choice drives most of the platform's compliance architecture.

| | Open-transfer tokens | Permissioned tokens |
|---|---|---|
| Who can hold | Any wallet | Only verified, eligible wallets |
| Typical standard | ERC-20 | ERC-3643 or similar, with an identity registry |
| Where KYC happens | At issuance and redemption | At onboarding, and checked on every transfer |
| Secondary trading | Exchanges and DeFi venues | Approved venues, or peer-to-peer between eligible wallets |
| Suits | Some commodity-claim products, where the law allows | Securities, fund units, notes and restricted offerings |
| Main gap | Holders on secondary markets are anonymous to the issuer until they redeem | Less liquidity; every venue must integrate the eligibility checks |

Open-transfer commodity tokens usually push KYC to the edges: the issuer onboards whoever creates or redeems directly, and everyone else trades on venues with their own checks. The LBMA's 2023 analysis of tokenised precious metals identified this as a blind spot, since ownership on public chains makes KYC hard to control. Permissioned tokens close the gap by checking eligibility on every transfer.

A permissioned design usually includes:

- **an identity registry** mapping wallets to verified investors and their attributes: jurisdiction, investor category, holding limits;
- **transfer rules** evaluated on every transfer, such as jurisdiction allowlists, maximum holders, lock-ups, and professional-only tranches;
- **freeze and forced transfer** powers for court orders, lost keys and sanctions, under documented, audited procedures;
- **an off-chain register** that stays the legal record where the law or the documents say so.

Our [asset tokenization platform](/services/asset-tokenization-platform) service covers identity registries, compliance modules and ownership registers that work across asset classes, not only commodities.

## Redemption and Settlement

Redemption is where the claim becomes real, and the details are often missing from the marketing. The LBMA's 2023 article called it a frequently underestimated blind spot.

### The three redemption routes

| Route | How it works | Who it suits | Watch for |
|---|---|---|---|
| **Physical delivery** | Tokens are locked, the custodian releases whole bars or lots for collection or shipment, tokens are burned when delivery is confirmed | Large holders with a place to receive and store the goods | Minimum size; delivery locations; shipping, insurance and taxes; delivery time |
| **Transfer in kind** | Tokens are exchanged for a credit to the holder's allocated or unallocated metal account | Institutions with existing bullion accounts | Account eligibility; the claim type changes to whatever the account gives |
| **Cash settlement** | The issuer sells the underlying goods, or buys the tokens back, and pays fiat or a stablecoin | Small and fractional holders | Pricing source and time; spreads and fees; how quickly payment arrives |

Real programs show how strict the minimums can be. Paxos says full bar redemption of PAXG is available to customers holding 430 ounces or more; smaller holdings can be converted to US dollars or unallocated gold, or redeemed in fractional amounts through partner gold retailers. Tether says XAUt "can only be redeemed in minimum increments of one full gold bar" and that it delivers "to any address in Switzerland". Neither is unusual. Physical commodities come in deliverable units, and the program has to say what happens to the remainder.

### The redemption workflow

A sound physical redemption runs in this order:

1. **Request and eligibility.** The holder submits a request. The issuer checks identity, sanctions screening and redemption eligibility, which is often only for direct, onboarded customers.
2. **Lock.** Tokens move to a redemption escrow, so they cannot be transferred or redeemed twice while the request is processed.
3. **Bar or lot selection.** The custodian picks deliverable units whose total fine weight fits within the locked tokens. The remainder stays with the holder or is settled in cash.
4. **Release and delivery.** The custodian moves the goods to the holder's account or ships them under the agreed terms. Title passes at the point the documents define.
5. **Burn.** Tokens equal to the delivered quantity are burned only once release or delivery is confirmed. Fees are collected under the published schedule.
6. **Reconcile and report.** Supply, the bar list and the investor register are updated together, and the next reserve report reflects the change.

Burning before delivery is confirmed leaves holders exposed if delivery fails. Delivering before locking the tokens risks paying twice. The order above prevents both.

### When redemption should pause

The token terms should say when redemptions can be restricted: a reserve break, a custodian failure, sanctions, market disruption or a regulatory order. They should also say what happens during the pause, such as pro-rata delivery, cash settlement or a time limit. In the EU, MiCA's Article 39 gives holders of asset-referenced tokens a right of redemption "at all times" and says redemption "shall not be subject to a fee", so pause rules there need legal review against that standard.

## Where Multi-Tranche Architecture Fits Commodity Tokenization

Tranching splits a pool's cash flows and losses between classes of investors. Senior holders are paid first and lose last; junior holders take the first losses in exchange for a higher return. It is powerful, and it is often misapplied.

**A plain 1:1 allocated metal token should not be tranched.** Each holder owns, or has a claim on, the same metal. There are no cash flows to rank and no credit risk to divide, only custody and issuer risk, which tranching does not reduce. Splitting it into senior and junior classes adds complexity and investor-protection questions without changing the underlying risk.

Tranching belongs where the commodity secures **financing** and investors take credit risk:

- **inventory financing**, where a trader or refiner borrows against goods in storage;
- **warehouse receipt finance**, where receipts are pledged to lenders;
- **pre-export and trade finance**, where repayment comes from the sale of future production;
- **commodity receivable pools**, where buyers' payments fund the investors.

In these structures, losses can come from a borrower's default, a fall in the commodity's price, a collateral shortfall or fraud. That is exactly what a senior and junior split is designed to allocate.

| Design element | 1:1 allocated token | Tranched commodity financing |
|---|---|---|
| What investors own | Metal, or a claim on metal | A debt claim secured by the commodity |
| Investor return | Price movement minus fees | Interest or coupon; the commodity is security, not the return |
| Main risks | Custody, issuer, legal structure | Borrower credit, collateral price, enforcement, plus custody |
| Classes | One | Senior, junior, often the borrower's own equity as first loss |
| Redemption | Goods or cash, at the holder's request | Repayment at maturity, or proceeds of an enforcement sale |
| Key controls | Supply cap, bar list, delivery workflow | Borrowing base, loan-to-value (LTV) triggers, margin calls, payment waterfall |

### The components of a commodity-secured tranche structure

- **Borrowing base.** The value that can be lent against: eligible collateral × price × advance rate. Price comes from a named source at a named time, with a fallback if it is unavailable.
- **LTV triggers.** Loan-to-value is checked against thresholds, such as a margin call that requires a top-up or repayment, and an enforcement level that allows sale of the collateral.
- **Payment waterfall.** Collections pay fees first, then senior interest, then junior interest, in strict order. Shortfalls carry forward to the next period as arrears.
- **Loss allocation.** Enforcement proceeds repay senior principal before junior. Losses therefore hit the junior tranche first and the senior tranche only after the junior is used up.
- **Collateral segregation.** Pledged goods sit in their own account and can never also back an unrelated token program. This is the double-pledging problem in another form.
- **Tranche-specific transfer rules.** Junior tranches are often restricted to professional investors; each tranche needs its own eligibility rules.

Our [multi-tranche asset tokenization architecture](/services/asset-tokenization-multi-tranche-architecture) service covers waterfall smart contracts, tranche token design, arrears, triggers and payouts in depth. For the lending side of the same model, see the guide to [designing a tokenized private credit platform](/blogs/tokenized-private-credit-platform-design).

## Smart Contract Controls and Administrative Permissions

The token contract enforces the rules, and its administrative roles are where most of the residual risk sits. Each power should belong to its own role, held by the right party, with the right safeguards.

| Role | Power | Who should hold it | Safeguards |
|---|---|---|---|
| Minter | Create tokens against verified holdings | Issuer operations | Multisig; supply cap tied to the latest reserve report; freshness check on that report |
| Burner and redemption agent | Burn tokens held in redemption escrow | Issuer operations | Burn only after delivery is confirmed; limits per request |
| Compliance agent | Update the identity registry; freeze; forced transfer | Compliance function or transfer agent | Documented procedures; every action logged with its reason |
| Pauser | Stop transfers, minting or redemption | Security or operations | Scoped pauses (for example, mint only); quick to use but reviewed afterwards |
| Oracle or reserve updater | Publish reserve figures or prices | Verifier or data provider | Signed data; stale-data checks; bounds on sudden changes |
| Upgrader or admin | Change contract logic or roles | Governance, multisig | Timelock; independent review before execution; no single key |

Key management matters as much as code. Keep keys in hardware security modules or institutional custody, hold the most sensitive roles with a multisig spread across people and locations, and rehearse key loss and compromise. Our guide to [smart contract admin keys, multisig and timelocks](/blogs/smart-contract-admin-keys-multisig-governance) covers the governance patterns. An independent smart contract audit before launch and after major changes is strongly recommended. It is priced and performed by the audit firm, separately from development.

## On-Chain and Off-Chain Data, Lifecycle Events and Reporting

### Decide which record is authoritative

Most commodity programs are hybrids: the chain records token ownership, while custody statements, receipts and the legal register live off-chain. Following IOSCO's point, write down which record wins for each fact:

| Fact | Usual authoritative record | On-chain role |
|---|---|---|
| Physical existence and location of goods | Custodian or warehouse records, checked by inspection | Hash of the bar list or report |
| Legal title or claim | The documents, plus any statutory register | Reference to the governing terms |
| Token holdings | On-chain ledger, unless the documents name an off-chain register | Authoritative or mirrored |
| Investor identity | KYC records off-chain | Eligibility status only, no personal data |
| Price for cash redemption or LTV | Named price source | Signed feed with timestamps |

Synchronization needs to be event-driven, with a retry and alert path when a message fails, not a nightly batch that nobody checks. Reconcile at cutoffs and treat a mismatch as an incident.

### Lifecycle events

Commodities have their own version of corporate actions. Plan for each before launch:

- **bar replacement or reallocation**, where bars are swapped for equivalents and the bar list and evidence hashes update;
- **vault or custodian change**, which means new agreements, a transfer under supervision, and a fresh verification;
- **storage and management fees**, which may be charged in cash or by reducing token entitlement over time, and must be disclosed;
- **quality events**, such as damage, contamination or a failed assay, which remove goods from the eligible reserve;
- **chain migration or contract upgrade**, which means snapshot, migration, and a clear rule for which token is the valid one;
- **program wind-down**, which means final redemption windows, sale of remaining goods and distribution of proceeds.

### Audit trails and investor reporting

Keep an append-only history: every mint, burn, transfer restriction, freeze, role change and correction, each linked to its evidence. Holders and auditors should be able to see current supply, holdings, the latest verification and its date, open exceptions, fees and redemption terms. Institutional investors will also want custody statements, audit opinions and, for financing structures, collateral and tranche reports each period.

## Operational Risks and How to Control Them

| Risk | What goes wrong | Control |
|---|---|---|
| Over-issuance | Tokens minted ahead of, or beyond, eligible goods | Supply cap tied to verified reserves; maker-checker minting |
| Double pledging | The same goods back two programs or loans | Segregated accounts; receipt and lien registry; reconciliation |
| Custodian failure | Goods lost, inaccessible or caught in insolvency | Allocated, segregated custody; due diligence; insurance; contingency custodian |
| Stale verification | Minting or redemption relies on old data | Freshness checks on reserve data; automatic pause when data is stale |
| Key compromise | An attacker mints, freezes or upgrades | HSMs; multisig; timelocks; separate roles; monitoring |
| Oracle or price error | Wrong price triggers LTV actions or mispriced redemptions | Multiple sources; deviation bounds; manual confirmation for large actions |
| Redemption run | Many holders redeem at once; logistics cannot keep up | Published processing times; queueing; tested liquidity and delivery capacity |
| Legal mismatch | The token's legal effect differs between jurisdictions | Legal opinions per target market; transfer restrictions that follow them |
| Infrastructure outage | The chain, bridge or platform stops working | Off-chain register as fallback; documented recovery; the goods stay reachable |

The LBMA makes the last point directly: "the liquidity of the underlying gold should not become inaccessible because the digital infrastructure fails."

## Regulation Depends on the Structure

There is no single compliance model for tokenized commodities. Treatment depends on the commodity, the jurisdiction, the holder's rights, the issuer and the investors. What follows is orientation, not legal conclusions.

### United States

- **Commodity law.** The Commodity Exchange Act's definition of "commodity" (7 U.S.C. §1a(9)) covers agricultural goods and "all other goods and articles", among other things. A token that conveys a spot claim on metal may be treated differently from one that works as a derivative. Leveraged or financed retail commodity transactions that do not result in actual delivery within 28 days are treated as if they were futures (7 U.S.C. §2(c)(2)(D)). The CFTC has anti-fraud and anti-manipulation authority over commodity markets in either case.
- **Securities law.** If the token is a fund unit, a note or an investment contract, securities law applies. SEC staff issued a Statement on Tokenized Securities on 28 January 2026. It separates securities that an issuer tokenizes itself from third-party tokens, which can be custodial (an entitlement to an underlying security) or synthetic (linked exposure). It expresses staff views, not a rule, and it applies only where the token is a security.
- **Collateral.** The CFTC's Global Markets Advisory Committee advanced a recommendation on tokenized non-cash collateral on 21 November 2024. Staff guidance in December 2025 (Staff Letter 25-39) described CFTC regulations as "technology-neutral" for tokenized collateral. Neither names tokenized gold or physical commodities specifically.

### European Union

MiCA (Regulation (EU) 2023/1114) defines an asset-referenced token as a crypto-asset that "purports to maintain a stable value by referencing another value or right or a combination thereof". A token referencing a commodity such as gold can fall within it. Issuers of asset-referenced tokens need authorisation and must meet reserve, disclosure and redemption rules, including the Article 39 redemption right described above. MiCA does not apply where the token qualifies as a financial instrument (Article 2(4)). ESMA published guidelines on that qualification in December 2024. A tokenized commodity fund unit or note will usually fall under existing financial-services law instead.

### United Kingdom

The Property (Digital Assets etc) Act 2025 confirms that tokens can be property. Regulatory treatment is still being worked out. The FCA's 2026 call for input on tokenised gold drew an LBMA response asking for certainty on whether particular arrangements fall within the collective investment scheme (CIS) or alternative investment fund (AIF) regimes, on prudential treatment, and on "the regulatory classification of different token structures."

### Elsewhere

Singapore, Hong Kong, Switzerland, the UAE and others each have their own regimes for digital assets, commodities and funds. The same token can be a commodity product in one country and a collective investment scheme in another. Plan the investor jurisdictions before the token design, and encode the resulting restrictions in the transfer rules.

**Questions to settle with counsel before you build:**

1. What exactly does the holder own: title, a share of a pool, a claim, or a financial interest?
2. Which law governs the custody arrangement, the token terms and the transfer of title?
3. Where are the goods protected if the issuer or custodian becomes insolvent?
4. Which licences do the issuer, custodian, platform and distributors need in each target market?
5. Who may hold, transfer and redeem, and on what terms?
6. Does any part of the structure create a fund, a security, a derivative or a deposit?

## Hypothetical Example: One Vault, Two Gold Programs

This example is fictional. The issuer, vault, bars, investors, prices and rates are invented to show how the parts connect. The gold price is an assumption for the arithmetic only, not a forecast. The calculations are reproducible from a short script kept with this article's source files.

A fictional issuer, Meridian Metals, runs two programs at the same accredited vault. It keeps them in separate accounts, because the goods in one must never back the other.

### Program A: a 1:1 allocated gold token

- **Structure:** each token represents one fine troy ounce of allocated gold held in segregated account A-01, under a custody agreement that places the bars outside Meridian's estate. Transfers are open to onboarded wallets; physical redemption is for direct customers only.
- **Custody records:** six Good Delivery bars, A-1001 to A-1006, with fine weights of 401.235, 398.770, 404.102, 399.884, 402.517 and 396.009 oz. Total: **2,402.517 fine oz**.
- **Issuance:** after the vault confirms receipt and an independent verifier confirms the bar list, the minter proposes 2,402.517 tokens, a second signer approves, and the contract checks the amount against the published reserve figure. Supply: **2,402.517 tokens**.
- **Allocations:** Fund X holds 1,250.000 tokens, Family Office Y holds 900.000, and a distributor holds 252.517 in an omnibus wallet for 312 end clients, recorded in its own sub-register.

**Redemption.** Fund X asks for physical metal against its 1,250.000 tokens.

1. Meridian confirms Fund X's eligibility and moves its tokens into redemption escrow.
2. The vault can only deliver whole bars. It selects A-1001, A-1002 and A-1003, with a combined fine weight of **1,204.107 oz**. The remaining 45.893 oz of Fund X's request cannot be met with a whole bar.
3. Under Meridian's (hypothetical) fee schedule, physical redemption costs 0.25%, paid in tokens: **3.010 tokens**. Fund X's escrow holds 1,207.117 tokens.
4. The vault transfers the three bars to Fund X's own allocated account. On confirmation, 1,204.107 tokens are burned and 3.010 go to Meridian's fee wallet.
5. Fund X keeps **42.883 tokens**, which it can hold, sell or redeem for cash.

After the burn, supply is **1,198.410 tokens** and the bar list totals **1,198.410 fine oz**. The two match exactly, which is the point. The fee tokens stay in circulation and are still backed, because they were not burned.

### Program B: tranched gold inventory financing

- **Structure:** a fictional refiner borrows against ten bars totalling **4,000.000 fine oz**, pledged in account B-02 at the same vault. Those bars never count toward Program A's supply. Meridian issues two tranche tokens to professional investors only.
- **Assumed gold price:** $4,000 per fine oz, so collateral value is **$16,000,000**.
- **Facility:** at a 75% advance rate, **$12,000,000**, split into a **senior tranche of $9,600,000** (80%) and a **junior tranche of $2,400,000** (20%). The refiner's own cushion, the uncovered value of the collateral, is $4,000,000.
- **Triggers:** LTV starts at 75.0%. At 85% the refiner must top up collateral or repay part of the loan; this happens if the price falls below about **$3,529** (11.8% down). At 90% the lenders may enforce and sell the bars, below about **$3,333** (16.7% down).

**A month's interest waterfall.** Senior interest is 7% a year ($56,000 a month) and junior interest 12% ($24,000). Monthly fees are $6,000. The refiner pays only $72,000 this month. The waterfall pays fees ($6,000), then senior interest in full ($56,000), then the junior tranche gets the remaining **$10,000**. The junior tranche's **$14,000 shortfall** carries forward as arrears.

**A stress case.** The refiner defaults after the gold price gaps down, and the bars are sold at $2,700 per oz with 2% sale costs. Net proceeds are **$10,584,000**:

| | Owed | Recovered | Recovery |
|---|---|---|---|
| Senior tranche | $9,600,000 | $9,600,000 | 100.0% |
| Junior tranche | $2,400,000 | $984,000 | 41.0% |

The junior tranche absorbs a $1,416,000 loss and protects the senior tranche. That is the trade the junior investors accepted for their higher rate.

### What the example shows

- In Program A, the token supply follows bar weights, redemption follows whole bars, and nobody's return depends on anyone else's credit. There is nothing to tranche.
- In Program B, investors take credit and price risk on a loan, so seniority matters. The commodity secures the loan; it is not what the investors receive.
- The separate accounts, A-01 and B-02, stop the pledged bars from also backing Program A tokens. Without that separation, a fall in the gold price could leave Program A holders exposed to the refiner's default.

## Build Decisions Before You Start

| Decision | Options | What drives it |
|---|---|---|
| Claim type | Allocated, pool-allocated, unallocated, financial interest | Legal advice, investor demand, cost of custody |
| Investor base | Institutional only, professional, retail | Licensing, disclosure duties, minimums |
| Token standard | Open ERC-20, permissioned ERC-3643 or similar | Securities status, eligibility rules, venues |
| Custody | Single custodian, multiple vaults, warehouse network | Commodity type, delivery geography, resilience |
| Verification | Frequency, provider, on-chain publication | Commodity risk, investor expectations, cost |
| Redemption | Physical, in kind, cash; minimums and fees | Deliverable units, logistics, regulation |
| Tranching | None, or senior/junior with waterfall | Whether investors take credit risk |
| Chain | Public, permissioned, or both | Liquidity, privacy, institutional requirements |

Get these right in the documents first. The software then enforces them. For a structured way to compare build partners, see [how to evaluate an RWA tokenization platform provider](/blogs/how-to-evaluate-rwa-tokenization-platform-provider).

## Frequently Asked Questions

### What are tokenized commodities?

They are blockchain tokens representing rights connected to physical commodities such as gold, silver, oil or agricultural goods held in a vault or warehouse. The token is a transferable record. The rights it carries come from legal documents, and they can be ownership of specific goods, a share of a pool, a contractual claim against the issuer, or an interest in a fund or note.

### How do tokenized commodities work?

The commodity is sourced and placed with a custodian. An independent party verifies it, and the issuer mints tokens up to the verified, eligible quantity. Tokens are then sold and transferred under the token's rules. Holders can redeem for the goods or cash on the published terms, and redeemed tokens are burned so that supply keeps matching the holdings.

### What is tokenized gold?

Tokenized gold is a blockchain token linked to physical gold, usually one token per fine troy ounce or per gram. Depending on its documents, it gives ownership of specific allocated bars, a share of a pool of bars, a contractual claim against the issuer, or a unit in a fund. It can be moved and divided like any token, but delivering the metal usually requires whole bars.

### Do you own the gold when you buy a gold token?

Only if the token's documents say so. Some gold tokens give ownership of allocated bars held outside the issuer's estate. Others give a contractual claim against the issuer, or a unit in a fund. The blockchain record shows who controls the token, not what it entitles them to. Read the terms and look for the custody and insolvency provisions.

### What is the difference between allocated and unallocated tokenized gold?

Allocated gold means specific bars, identified by serial number, held for the holders, so they have no credit exposure to the account provider. Unallocated gold is a balance owed by the provider: a contractual claim, with credit exposure to that provider. Pool-allocated sits in between: holders co-own a pool of allocated bars without specific bars being assigned.

### Can you redeem tokenized gold for physical gold?

Often, but with conditions. Physical delivery usually requires a whole bar or lot. Paxos offers full bar redemption of PAXG from 430 ounces, and Tether says XAUt redeems in minimum increments of one full bar for delivery in Switzerland. Smaller holders usually redeem for cash or sell on a secondary market. Fees, eligibility checks and delivery locations apply.

### Does proof of reserve prove legal ownership?

No. Proof of reserve shows that a reporting party said certain assets existed at a point in time. It does not prove that holders have title, that the goods are free of pledges, that the issuer is solvent, or that redemption will be honoured. Those depend on the legal documents, custody arrangements, registries and full audits.

### Are tokenized commodities securities?

Some are and some are not. A token that conveys a simple claim on metal may be treated as a commodity product, while a fund unit, note or investment contract is usually a security. In the EU, a commodity-referencing token may be an asset-referenced token under MiCA unless it is a financial instrument. Classification depends on the structure and the jurisdiction, so it needs legal advice.

### Can a commodity token have multiple tranches?

It can, but only where the commodity secures financing, such as inventory or trade finance, and investors take credit risk. Senior holders are paid first and lose last; junior holders take first losses for a higher return. A simple 1:1 metal token should not be tranched, because there are no cash flows or credit losses to divide.

## Where ClickMasters Fits

We design and build the software side of tokenized commodity programs, working alongside your counsel, custodian, verifier and auditors:

- token contracts with supply caps, permissioned transfers, redemption escrow and scoped pauses;
- custodian and warehouse integrations, bar-list and receipt registries, and reserve publication;
- investor onboarding, identity registries and transfer rules per jurisdiction and tranche;
- redemption workflows for physical, in-kind and cash settlement;
- tranche tokens, borrowing-base and LTV monitoring, and payment waterfalls for commodity-secured financing;
- issuer, investor and administrator dashboards and reporting.

You own the code, the keys and the data. Legal structuring, custody and verification stay with the licensed firms who provide them.

Related reading:

- [Commodity tokenization](/services/commodity-tokenization) for gold, metals and environmental assets: custodian-backed tokens, reserve reporting and redemption.
- [Asset tokenization platform development](/services/asset-tokenization-platform) for onboarding, ownership registers, transfer rules and servicing across asset classes.
- [Multi-tranche tokenization](/services/asset-tokenization-multi-tranche-architecture) for senior and junior tranche tokens, waterfalls and triggers.
- [Tokenized commodity reserve reconciliation](/blogs/commodity-tokenization-warehouse-reconciliation) for matching warehouse receipts, inventory and token supply.
- [Blockchain oracle integration](/process/blockchain-oracle-integration) for price and reserve feeds with staleness and deviation checks.

## Plan Your Commodity Token Structure

Tell us what you hold, where it is stored, who your investors are and how they should exit. In a free strategy call, a solution architect will map your claim type, custody and verification flows, redemption rules and, if you are financing against the commodity, your tranche structure, so the platform design matches the legal documents. **[Explore our commodity tokenization services](/services/commodity-tokenization)**

## Sources

- Financial Stability Board: [The Financial Stability Implications of Tokenisation](https://www.fsb.org/2024/10/the-financial-stability-implications-of-tokenisation/) (22 October 2024).
- IOSCO: [Tokenization of Financial Assets, Final Report FR/17/25](https://www.iosco.org/library/pubdocs/pdf/IOSCOPD809.pdf) (November 2025).
- LBMA: [FCA Call for Input: Tokenised Gold, LBMA Response](https://cdn.lbma.org.uk/downloads/Publications/2026/FCA/FCA-Call-for-Input-on-Tokenised-Gold-LBMA-Submission.pdf) (23 October 2026); [The OTC Guide: Precious Metal Accounts](https://www.lbma.org.uk/publications/the-otc-guide/precious-metal-accounts); Silvana Da Luca, [Tokenisation of Precious Metals: Challenges and Blind Spots](https://www.lbma.org.uk/alchemist/alchemist-111/tokenisation-of-precious-metals-challenges-and-blind-spots), Alchemist 111 (October 2023).
- World Gold Council: [Digital Gold glossary](https://www.gold.org/goldhub/research/digital-gold-case-shared-infrastructure/glossary).
- Law Commission of England and Wales: [The Property (Digital Assets etc) Act 2025 has received Royal Assent](https://lawcom.gov.uk/news/the-property-digital-assets-etc-act-2025-has-received-royal-assent/) (December 2025).
- PCAOB Office of the Investor Advocate: [Investor Advisory: Exercise Caution With Third-Party Verification/Proof of Reserve Reports](https://pcaobus.org/resources/information-for-investors/investor-advisories/investor-advisory-exercise-caution-with-third-party-verification-proof-of-reserve-reports) (8 March 2023).
- US Code: [7 U.S.C. §1a, definitions](https://www.law.cornell.edu/uscode/text/7/1a) and [7 U.S.C. §2](https://www.law.cornell.edu/uscode/text/7/2), via Cornell LII.
- US SEC staff: [Statement on Tokenized Securities](https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826) (28 January 2026).
- CFTC: [Global Markets Advisory Committee Advances Recommendation on Tokenized Non-Cash Collateral](https://www.cftc.gov/PressRoom/PressReleases/9009-24) (21 November 2024); [Digital Assets Pilot Program for Tokenized Collateral in Derivatives Markets](https://www.cftc.gov/PressRoom/PressReleases/9146-25) (8 December 2025).
- ESMA Interactive Single Rulebook, MiCA: [Article 2, scope](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-2-scope), [Article 3, definitions](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-3-definitions) and [Article 39, right of redemption](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-39-right-redemption); ESMA, [Guidelines on the qualification of crypto-assets as financial instruments](https://www.esma.europa.eu/sites/default/files/2024-12/ESMA75453128700-1323_Final_Report_Guidelines_on_the_conditions_and_criteria_for_the_qualification_of_CAs_as_FIs.pdf) (December 2024).
- Paxos: [PAX Gold](https://www.paxos.com/pax-gold), [PAXG transparency reports](https://www.paxos.com/transparency/paxg) and [From Vault to Blockchain: How Physical Gold Becomes Tokenized PAXG](https://www.paxos.com/blog/how-gold-becomes-tokenized-paxg) (January 2026).
- Tether: [Tether Gold: digital gold for the modern era](https://tether.io/news/tether-gold-digital-gold-for-the-modern-era/).
- Hogan Lovells Cadwalader: [Structure of Tokenized Commodities and Commodities Regulation](https://www.hlc.com/en/publications/structure-of-tokenized-commodities-and-commodities-regulation).
