# 08 — Recommended Page Draft

## Metadata

- **Title:** Blockchain Settlement Case Study: $1.86M Saved | Clickmasters (61 chars)
- **Meta description:** How a US financial services firm moved 2,200 monthly vendor payments to USDC settlement on Hyperledger Fabric: 10 days to 4 minutes and $1.86M saved a year. (156 chars)
- **URL:** /case-studies/case-study-blockchain-settlement-financial-services (unchanged)
- **H1:** Blockchain Settlement Case Study: $1.86M Saved a Year, 10 Business Days to 4 Minutes

## Items for the company to confirm

1. Headline figures: the page uses the table ($2,058,000 → $194,112, saving $1,863,888). Correct the data-file excerpt ($1,988,000 / $194,000) and title ("$1.2M annual saving").
2. How the $8.2M average in transit was measured (2,200 × $4,500 over 10 business days suggests about $4.5M).
3. Reconciliation cost per FTE ($105,800 before vs $120,000 after).
4. The 5-year NPV of $8.4M at 8% (not used on the page; our check gives about $7.2M).
5. Oracle role (writes the confirmed USDC transfer hash to Fabric) and "4 minutes" as end-to-end time.
6. Chaincode checks (approved vendor, limits, screening), node roles and development cost scope.
7. "FinCEN was consulted" and the counsel conclusion on MSB registration.

## Page body

# Blockchain Settlement Case Study: $1.86M Saved a Year, 10 Business Days to 4 Minutes

**A US financial services company was paying 2,200 overseas vendors a month by correspondent-bank wire. Each payment took 7–10 business days, cost $45 in fees and needed manual tracking.** We built a private Hyperledger Fabric network for payment instructions and records, with USDC on Polygon as the settlement asset. After 18 weeks of delivery, payments settled in about 4 minutes and the annual cost of running vendor payments fell from $2,058,000 to $194,112.

**[Book a Free Strategy Call](/contact)** · [See the results](#results-at-12-months)

- 2,200 vendor payments a month to 47 countries, average $4,500 each
- $284,000 build cost, 18 weeks to live payments, 1.8-month payback
- Reconciliation staff cut from 4.5 FTE to 0.5 FTE

> - **What it is:** a case study of a B2B cross-border settlement network for a US financial services company, from cost baseline and architecture to compliance and 12 months of results.
> - **Who it is for:** finance, treasury and payments leaders who pay overseas suppliers at volume and want to know what a blockchain settlement layer changes in cost and speed.
> - **Key lesson:** most of the saving came from fees and staff time, but a fifth came from money no longer sitting in transit. Count the float before you build the business case.

---

## The Client and the Problem

The client is a US financial services company that pays suppliers in 47 countries. In the year before the project it sent about 2,200 vendor payments a month, 26,400 a year, with an average value of $4,500.

Every payment went by correspondent-bank wire. The client's own cost baseline had three parts:

| Cost category | How it was measured | Annual cost |
|---|---|---|
| Wire fees | $45 average per payment × 26,400 payments | $1,188,000 |
| Reconciliation staff | 4.5 FTE tracking payments and resolving exceptions | $476,000 |
| Working capital float | Average $8.2M in transit at a 4.8% cost of capital | $394,000 |
| **Total** | | **$2,058,000** |

Fees were the largest line, but staff time and float added another $870,000 a year. Those two costs exist only because a payment takes days to arrive and nobody can see where it is.

### Why the wires took 7–10 business days

Cross-border wires are not slow everywhere. Swift reported in October 2024 that about 90% of cross-border payments on its network reach the beneficiary's bank within an hour ([Swift](https://www.swift.com/news-events/press-releases/swift-cross-border-payment-processing-speed-stretches-further-ahead-g20-target)), and notes that local processing in the receiving country can stretch the full journey to hours or days. This client's vendors were spread across many smaller corridors, where a payment often passed through two or three intermediary banks, each adding cut-off times, compliance checks and occasional requests for more information. The G20 has set a target of 75% of wholesale cross-border payments credited within one hour by the end of 2027 ([FSB targets](https://www.fsb.org/work-of-the-fsb/financial-innovation-and-structural-change/cross-border-payments/g20-targets-for-enhancing-cross-border-payments-2/)). The client was far from that.

## The Solution: A Fabric Network with USDC Settlement

The client wanted two things that one ledger could not give it. Invoice details, vendor data and payment instructions had to stay private between known parties. The money itself had to move on a rail that settles in minutes, around the clock, in a dollar asset that receiving banks would accept. We split the work between two ledgers.

### Network design

| Node | Role |
|---|---|
| Client | Submits payment instructions; runs the endorsing peer |
| 6 anchor receiving banks | Confirm receipt and credit vendors in their markets |
| 3 correspondent banks | Handle corridors without a direct receiving bank |
| 1 auditor node | Read-only access to every record for audit and compliance review |

The private network runs on [Hyperledger Fabric](https://www.lfdecentralizedtrust.org/projects/fabric), where only named members join and each transaction is endorsed under a policy the members agree. Settlement uses USDC on Polygon. A trusted oracle service links the two: it watches Polygon for the confirmed USDC transfer and writes its transaction hash back to the Fabric record.

### Payment flow

1. The accounts payable system generates a payment instruction.
2. An integration layer submits it to the Fabric network as a transaction.
3. A Fabric smart contract (chaincode) validates it: approved vendor, amount within limits, sanctions screening passed.
4. USDC is transferred on Polygon to the receiving bank's address.
5. The oracle confirms the transfer and Fabric records the settlement.
6. A webhook notifies the client's ERP, which reconciles the payment automatically.

From instruction to reconciled entry, a payment takes about 4 minutes. The Polygon transfer itself is the fast part: since the Heimdall v2 upgrade in July 2025, Polygon PoS reaches deterministic finality in a few seconds ([Polygon docs](https://docs.polygon.technology/pos/concepts/finality/finality)). Most of the 4 minutes is screening, endorsement and the ERP update.

## Compliance: BSA/AML Controls and the MSB Question

The client built a full BSA/AML program around the USDC flows before the first live payment:

- **Address screening:** every destination address is screened with Chainalysis before a transfer is approved.
- **Transaction monitoring** on all USDC flows, with alerts reviewed by the compliance team.
- **Quarterly compliance review** of the program and its exceptions.

The client reports that FinCEN was consulted during design, and its counsel concluded that money services business (MSB) registration was not required. The structure pays the client's own business obligations to known counterparties. It does not transmit money for others or serve consumers. FinCEN's 2019 guidance on convertible virtual currency explains how its money transmission rules apply to different business models ([FIN-2019-G001](https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-certain-business-models)), and the definitions are in [31 CFR 1010.100](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1010/subpart-A/section-1010.100). Any business copying this design needs its own legal review.

Stablecoin rules have also changed since the project began. The GENIUS Act, signed on 18 July 2025, sets federal rules for payment stablecoin issuers and takes effect on the earlier of 18 months after enactment (18 January 2027) or 120 days after final regulations ([12 U.S.C. 5901, effective date note](https://www.law.cornell.edu/uscode/text/12/5901)). Treasury teams that settle in USDC should track how their stablecoin's issuer is treated under it.

## Results at 12 Months

| Cost category | Before | After | Annual saving |
|---|---|---|---|
| Total annual cost | $2,058,000 | $194,112 | $1,863,888 |
| Wire fees ($45 → $0.08 per payment) | $1,188,000 | $2,112 | $1,185,888 |
| Reconciliation staff (4.5 → 0.5 FTE) | $476,000 | $60,000 | $416,000 |
| Working capital float (10 days → 4 minutes) | $394,000 | $0 | $394,000 |
| AML and compliance tooling | $0 | $48,000 | −$48,000 |
| Network infrastructure | $0 | $84,000 | −$84,000 |

Figures as reported by the client 12 months after go-live.

**Development cost:** $284,000 for architecture, the Fabric network, chaincode, the oracle service, ERP integration and compliance tooling setup. **Timeline:** 18 weeks. **Payback:** 1.8 months.

The new costs are real and recurring: $132,000 a year for compliance tooling and network infrastructure. They are small next to the saving, but they belong in any business case.

## What Other Finance Teams Can Take From This

1. **Count the float.** At $394,000 a year, money in transit was 19% of the old cost. A faster rail removes it entirely.
2. **Keep private data private.** Invoices and vendor details stayed on a permissioned ledger; only the value transfer used a public chain.
3. **Automate reconciliation end to end.** The staff saving came from the ERP webhook, not from the blockchain alone.
4. **Build compliance in before go-live.** Screening, monitoring and review were part of the design, not an add-on.
5. **Budget for running costs.** Infrastructure and compliance tooling cost $132,000 a year.

## Related Pages

- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions): how we build permissioned networks for finance teams.
- [Hyperledger development](/technologies/hyperledger-development): Fabric networks, chaincode and integration.
- [Blockchain for finance](/industries/blockchain-development-finance): use cases across banking and financial services.
- [Stablecoin contractor payroll case study](/case-studies/case-study-stablecoin-payroll-protocol): 340 contractors paid in USDC in one transaction.
- [US–Philippines payment rail case study](/case-studies/case-study-cross-border-payment-blockchain): a smaller USDC rail for one corridor.
- [All case studies](/case-studies)

## Frequently Asked Questions

### How does blockchain settlement reduce cross-border payment costs?

It removes the per-payment wire fee and the intermediary banks behind it. In this project, a $45 wire fee became about $0.08 in network fees, and payments arrived in minutes, which also removed the cost of money in transit and most of the manual tracking.

### Why use Hyperledger Fabric and USDC together?

Fabric keeps payment instructions, invoices and vendor data private among known network members. USDC on Polygon gives a dollar settlement asset that moves in minutes at any hour. An oracle service links the two, so each Fabric record carries proof of the USDC transfer.

### Is this approach compliant with FinCEN requirements?

The client ran a full BSA/AML program for the USDC flows, including Chainalysis address screening, transaction monitoring and quarterly reviews. It reports that FinCEN was consulted and that MSB registration was not required, because the structure pays the client's own business obligations to known counterparties. Other businesses need their own legal review.

### Does the GENIUS Act affect a business that pays vendors in USDC?

The GENIUS Act mainly regulates who may issue payment stablecoins in the US and how. It was signed on 18 July 2025 and takes effect no later than 18 January 2027. A business paying its own vendors is not an issuer, but it should check that the stablecoin it uses comes from an issuer permitted under the Act.

### How long did the project take and what did it cost?

18 weeks and $284,000, covering architecture, the Fabric network, chaincode, the oracle service, ERP integration and compliance setup. With a saving of $1,863,888 a year, payback took about 1.8 months.

### What ongoing costs does a settlement network add?

In this project, $84,000 a year for network infrastructure and $48,000 for AML and compliance tooling, plus about $2,100 in transaction fees. These are included in the $194,112 annual running cost.

## Discuss Your Project

Paying suppliers abroad at volume? Send us your payment count, corridors and current costs, and we will show you where the saving would come from and what it would cost to build.

**[Book a Free Strategy Call](/contact)** · [Explore enterprise blockchain solutions](/services/enterprise-blockchain-solutions)
