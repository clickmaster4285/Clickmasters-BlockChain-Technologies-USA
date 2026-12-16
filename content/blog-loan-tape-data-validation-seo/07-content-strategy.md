# 07 — Content strategy

**Angle:** the upstream data-integrity problem. A correct contract pays wrong amounts if the inputs are wrong. The article separates three failure points (logic, input, execution) and covers only input quality and its handoff.

**Structure as implemented (brief's 13 sections):**

1. Intro: three failure points; what a contract can and cannot check; scope note (not legal, accounting or investment advice).
2. What Is a Loan Tape in Private Credit? Field-group table and a fictional record (pseudonymous obligor key).
3. Why Loan Tape Quality Matters: what each field drives; input vs execution error table.
4. Five Types of Loan Tape Validation: an H3 for each, based on the ECB AQR manual; hard failure vs warning. Image: check types.
5. How to Reconcile Loan Data Across Servicing Systems: due diligence context, 11-step workflow, differences table, Reg AB 1122(d) as a benchmark.
6. Data Lineage: lineage table; Schedule AL stable IDs; what a hash proves.
7. How Bad Loan Data Affects Tranche Waterfalls: seven errors mapped to outputs and checks, no loss amounts.
8. Building a Loan Tape Validation Pipeline: 12 components. Image: pipeline (the brief's 8-stage flow with the off-chain/on-chain boundary).
9. Connecting Validated Data to On-Chain Waterfall Execution: boundary table, what the contract checks, link to the service page and oracle page.
10. Test Matrix: 14 scenarios (all 12 required, plus a sense case and a handoff case).
11. Common Mistakes: the 10 required.
12. Pre-Calculation Checklist: plain bullets.
13. FAQ (the 8 suggested questions); CTA "Validated Data Before Every Distribution"; Sources.

**Tone:** precise and plain, written for operations and engineering readers alike. Regulatory material is labelled as benchmark, not requirement.
