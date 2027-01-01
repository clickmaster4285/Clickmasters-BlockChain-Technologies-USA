# Service package: Token Vesting Contract Security Review

- **URL:** /services/defi-vesting-attack-vectors (unchanged)
- **Primary keyword:** token vesting contract
- **Secondary:** token vesting contract security, vesting contract audit, token vesting attack vectors, vesting contract vulnerabilities, token vesting smart contract, OpenZeppelin VestingWallet
- **Angle:** twelve attack vectors tied to real incidents with sources, the old timestamp advice corrected, tested code, then the review and build service.
- **Status:** implemented locally on 31 December 2026. Not committed or deployed when written.
- **Audit score:** 56 before, 95 after, scored with scripts/seo-service-audit.cjs on the local build (the 5 points lost are local-server effects: a slow dev response and one internal link that returned 500 only during the crawl). The live page stays at 56 until deployed.

Files: 00-research-report.md (limitations, competitors, keywords, cannibalization), 06-fact-check-and-evidence.md, 10-images.md, 11-page-content.md, code/vesting-math.cjs (every number in the rounding and top-up sections), code/VestingSketch.sol (the sample on the page), code/TestTokens.sol and code/vesting-sketch.test.cjs (its ten tests).

Before changing a number on the page, re-run `node code/vesting-math.cjs`. Before changing the Solidity sample, re-run the tests (setup is in the header of the test file).

Re-check: the UNCX wording once UNCX publishes its technical report, and the "Build or use" table after OpenZeppelin Contracts 5.8 ships.
