# 04 Audience and Search Intent

## Readers

- Backend and Web3 engineers who build or run indexers (custom code, subgraphs, hosted frameworks)
- QA engineers asked to test the data layer of a dApp
- Technical founders and leads whose product shows balances, ownership or history from an indexer

## Intent

Informational and practical ("how to test"). Readers want failure modes, concrete test cases and code they can adapt. A secondary commercial intent (finding a team to do it) is served by the CTA and the "When to Bring in a QA Team" section, which link to /services/blockchain-qa-testing-strategy.

## What they need from the page

- A clear separation between node, RPC, contract, indexer and database
- Why reorgs, duplicates and gaps happen, with primary-source evidence
- A reproducible way to trigger a reorg locally
- A test oracle (clean rebuild) rather than vague advice
- A matrix they can copy into a test plan
- Honest limits: chain-specific finality, frameworks that disable rollback in test harnesses, side effects that cannot be rolled back
