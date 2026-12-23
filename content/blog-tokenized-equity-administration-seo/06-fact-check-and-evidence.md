# Fact-check and evidence: Equity Administration on a Tokenized Share Register

Checked 23 December 2026. Every factual claim on the page has a source below, or is the output of the article's own code in `code/`.

## Claims and sources

| Claim on the page | Source | Status |
|---|---|---|
| Delaware allows a corporation's records, "including its stock ledger", on "1 or more distributed electronic networks or databases"; conditions: convertible to legible paper, stockholder list (§§219–220), information in §§156, 159, 217(a), 218, and transfers under UCC Article 8 | 8 Del. C. § 224, delcode.delaware.gov (text read 23 Dec 2026) | Verified (quoted) |
| OCF is an open, JSON-based cap table standard from the Open Cap Table Coalition; latest release v1.2.1 on 13 December 2026 | GitHub repository and releases API | Verified |
| OCF object types: `TX_EQUITY_COMPENSATION_ISSUANCE`, `CE_STAKEHOLDER_STATUS`, `TX_EQUITY_COMPENSATION_CANCELLATION`, `TX_STOCK_PLAN_RETURN_TO_POOL`, `TX_VESTING_ACCELERATION`, `TX_EQUITY_COMPENSATION_EXERCISE`, `TX_STOCK_ISSUANCE`, `TX_STOCK_TRANSFER`, `TX_EQUITY_COMPENSATION_REPRICING`, `TX_STOCK_CLASS_SPLIT`, `TX_STOCK_PLAN_POOL_ADJUSTMENT`, plus retraction types | OCF v1.2.1 `enums/ObjectType.schema.json` | Verified |
| Fields: `termination_exercise_windows` (reason, period, period_type), `vestings`, `resulting_security_ids`, `new_exercise_price`, `split_ratio` (numerator/denominator), VestingAcceleration requires `reason_text`; StockIssuance requires `custom_id`, `share_price`, `stock_legend_ids` | OCF v1.2.1 schemas | Verified; enforced by the test suite |
| Termination reasons: voluntary, involuntary, death, disability, retirement, with cause | OCF `TerminationWindowType` enum | Verified |
| ERC-3643 is Final; identity registry, compliance contract with `canTransfer`, agent functions `mint`, `burn`, `forcedTransfer`, `recoveryAddress`, `freezePartialTokens`, `setAddressFrozen`, `pause` | eips.ethereum.org/EIPS/eip-3643 and ethereum/ERCs `erc-3643.md` | Verified |
| IRS Form 3921 reports exercises of incentive stock options under §422(b) | irs.gov "About Form 3921" | Verified |
| ISOs must not be transferable during the employee's lifetime | IRC §422(b)(5); summarised on the ESOP service page | Consistent with the service page |
| EDPB: only data "necessary to achieve the purpose may be processed on a blockchain"; rights to erasure and to object "must be complied with by design" | EDPB Guidelines 02/2025 v2.0 PDF (text extracted) | Verified (quoted) |
| Transfer agents for securities registered under the Exchange Act must be registered | SEC transfer agents page, as cited on the ESOP service page (sec.gov blocks automated fetches) | Referenced via the service page |
| SEC: the format of a security does not change how the securities laws apply | SEC staff statement (28 Jan 2026) and release 33-11412, verified on the ESOP service page on 9 Dec 2026 | Not quoted here; linked through the service page |
| Termination test case: 48,000 options, start 1 Jan 2024, one-year cliff; resign 15 Jul 2025 → 18,000 vested, 30,000 cancelled and returned, window to 15 Oct 2025; 18,001 refused; 16 Oct refused | `code/register.test.mjs` | Own test, passing |
| Split case: 1,000,001 → 2,000,002 → 666,667 (0.333333 cash in lieu); 48,001 → 96,002 → 32,000 options; $1.25 → $0.63 → $1.89; reconciliation clean after each step | `code/register.test.mjs` | Own test, passing |
| Leave boundary: a tranche on the first day of leave vests under our rule; later tranches move 91 days | `code/register.test.mjs` | Own test, passing |

## Claims deliberately not made

- No statistics on how often equity administration errors occur. A NASPP/Deloitte outsourcing figure seen in search results was not used, because the survey itself was not read.
- No claim that a token creates legal ownership on its own, or that tokenization creates liquidity.
- No tax or accounting conclusions on repricing, leave or ISO windows; these are referred to advisers and the ESOP page.
- No vendor comparisons, and no client results.

## Owner flags

1. The register is a tested reference design, not a production system. Contracts are not included or audited.
2. The leave-of-absence and rounding rules in the code are examples; each company's plan and board decide them.
