# 06 — Fact Check and Evidence

Checked 28 December 2026. Solidity 0.8.28, OpenZeppelin Contracts 5.6.1 (npm `latest`; 5.7.0 is tagged `dev`).

| Claim | Evidence |
|---|---|
| OWASP ranks access control first (SC01:2026) and includes conditions and parameters | OWASP page, read |
| Cork Protocol, May 2025, $11–12M, hook lacked a caller check | OWASP case study |
| SwapNet, January 2026, about $13.4M; CertiK: likely an arbitrary call vulnerability | The Block, 26 January 2026. Attributed as "likely" |
| DEFAULT_ADMIN_ROLE is its own admin and "carries significant risk" | OpenZeppelin docs |
| Never use tx.origin for authorization | Solidity docs |
| renounceOwnership on Ownable2Step is one step | Tested |
| Revoking an admin leaves their grants | Tested |
| AccessManager: unmarked function open even on a closed target; default admin role; admin loses access after mapping; delayed call reverts until scheduled | Tested |
| Self-grant escalation; confused deputy; expired role re-grant emits RoleRevoked then RoleGranted | Tested |

**Tests:** 15 of 15 pass, including 90 matrix combinations and a seeded random run (123 accepted calls, 131 rejected, 12 days). Each of 11 single-change bugs fails at least one test. One bug survived the first version of the suite and led to an added test, as the article says. The code is not audited.

**Static analysis (28 December 2026):** Slither 0.11.6 with solc 0.8.28 (102 detectors, OpenZeppelin files filtered out) and solhint 6.2.5.

| File | Slither result | Decision |
|---|---|---|
| PayoutVault.sol | 3 timestamp comparisons in the expiring role code; nothing else | Intended: expiry has to read the block time, and small drift does not matter for access lasting hours or days |
| Helpers.sol | Router: low-level call and no zero-address check | Intended: Router is the deliberately unsafe confused deputy used by a test |

solhint reported 0 errors and 109 warnings, covering style, gas and documentation, its own import lookup, and the same Router call. No contract code was changed. Slither did not flag the role escalation in the Leaky test contract, which is a design fault rather than a code pattern.

**Left out:** Balancer V2 as an access control case (OWASP lists it, other analyses centre on rounding); Echo Protocol and Resolv figures (primary sources not opened); loss totals from blogs.
