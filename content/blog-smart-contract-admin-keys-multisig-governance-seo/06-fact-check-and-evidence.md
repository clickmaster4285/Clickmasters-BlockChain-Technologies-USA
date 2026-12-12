# 06 — Fact Check and Evidence (checked 12 December 2026)

| Claim in post | Source | Status |
|---|---|---|
| 43.8% of funds stolen in hacks in 2024 came from compromised keys (all platforms) | Trail of Bits June 2025, citing Chainalysis 2024 | Verified; scope stated in copy |
| Access control is first in OWASP Smart Contract Top 10 (2026) | OWASP SC Top 10 | Verified earlier this session |
| Bybit, 21 Feb 2025, ~$1.5B ETH; attackers accessed a Safe developer's computer and altered the Safe UI | Chainalysis blog (24 Feb 2025, updated 27 Feb) | Verified |
| FBI attributes Bybit theft to North Korea | FBI PSA I-022625-PSA | Verified. "Lazarus" NOT used: not named in either source |
| WazirX, July 2024, ~$230M; phished/compromised signatures used to upgrade the wallet to a malicious implementation | SolidityScan analysis | Verified (secondary source, named in copy) |
| Radiant Capital details | Radiant post-mortem returned 403 | Not verified, so Radiant is not described in the post |
| Ownable2Step requires the new owner to accept | OpenZeppelin access-control docs 5.x | Verified |
| DEFAULT_ADMIN_ROLE "carries significant risk"; AccessControlDefaultAdminRules recommended | Same | Verified, quoted |
| AccessManager: permissions in one contract, per-function targets, execution delays; single admin under multisig recommended | Same | Verified |
| TimelockController roles; constructor proposers get canceller role; executor to address(0) opens execution; admin optional and should be renounced; lock-out warning | OpenZeppelin governance API 5.x | Verified |
| Safe modules "can execute arbitrary transactions"; "a malicious module can take over a Safe"; broken guard can cause denial of service | Safe docs (modules, guards) | Verified, quoted |
| EIP-7702 Final; delegate can "take near complete control over a signer's EOA"; breaks tx.origin == msg.sender checks | EIP-7702 | Verified, quoted |
| Trail of Bits: timelocks create a delay; pause guardian not behind timelock; monitoring needed ("the control is worthless") | Trail of Bits June 2025 | Verified, quoted |
| Hardware-wallet recommendation | General practice; NOT attributed to Trail of Bits (its post does not mention hardware wallets) | Stated as our advice |
| Example thresholds (2-of-3, 3-of-5, 4-of-7) | Presented as starting points only | Not a claim of a universal standard |

No company claims, client names, contract addresses or statistics about ClickMasters appear in the post.
