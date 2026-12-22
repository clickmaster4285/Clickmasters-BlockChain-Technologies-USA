# Fact check and evidence (22 Dec 2026)

"Read" = the primary page, source file, PDF or on-chain value was checked directly.

| Claim in the article | Source | Status |
|---|---|---|
| Compound P62 executed 29 Sep 2021, introduced a Comptroller bug; P63 cancelled because it "would have reverted transactions and broken several third-party integrations"; P64 executed 8 Oct 2021 | compound.substack.com "Compound Treasury Updates, COMP Bug Fix, Dynamic Risk Parameters" | Read |
| P64 changed `>` to `>=`; "does not undo the excess COMP that was accrued or distributed"; blocked withdrawals for affected accounts | comp.xyz "Analysis of Proposal 64", 4 Oct 2021 | Read |
| Leshner: "no admin controls or community tools to disable the COMP distribution"; 7-day governance process | The Block, 29 Sep 2021 (title "Compound bug leaves $80 million in COMP at risk of being misrewarded") | Read (secondary report of his statements; original tweets not read). Article says "public the same day" (The Block dated 29 Sep); an earlier draft's "within hours" was removed as unsourced |
| 830,387 upgradeable contracts, 83,085 upgraded, about 10%; 37 incidents > $400M; Ethereum and BSC | arXiv 2508.02145 HTML §IV-B and introduction | Read (abstract via arXiv API; figures in the HTML body) |
| Aave replaced VotingMachines after a dependency flaw (component swap) | bgd-labs/aave-governance-v3 README (proposal #273) | Read by research agent |
| Uniswap v3 "entirely new set of contracts"; v2 and v3 core non-upgradeable; v4 "non-upgradable" | Uniswap v3 and v4 whitepapers | Read |
| DAI–USDS 1:1 two-way converter; MKR→SKY converter `mkrToSky` only in the current README | sky-ecosystem/usds and sky READMEs | Read. The 24,000 rate and the late-conversion penalty date are not used (unconfirmed) |
| Compound III: governance sets Configurator values then `deployAndUpgradeTo` on CometProxyAdmin | docs.compound.xyz/governance/ | Read |
| OZ v5 transparent proxy deploys its own ProxyAdmin; admin immutable; admin cannot call implementation functions | TransparentUpgradeableProxy.sol (master) | Read |
| OZ v5 UUPS exposes only `upgradeToAndCall`; `_authorizeUpgrade` must be overridden | UUPSUpgradeable.sol (`UPGRADE_INTERFACE_VERSION = "5.0.0"`) | Read |
| BeaconProxy beacon address fixed at construction | BeaconProxy.sol | Read |
| Validator needs a reference (`@custom:oz-upgrades-from`) to report layout incompatibilities | docs.openzeppelin.com/upgrades-plugins/api-core ("you MUST define a reference contract …") | Read |
| "A layout check … does not tell you whether a value's meaning changed …" | Our inference from what the validator checks; written as our statement, not attributed to OZ | Inference, labelled implicitly as our guidance |
| Validator outputs shown, and the two validator lessons | Our own run: @openzeppelin/upgrades-core 1.48.0 CLI on Hardhat 2.30 build-info, Solidity 0.8.28, OZ Contracts(-Upgradeable) 5.6.1 (npm `latest`; 5.7.0 is tagged `dev`) | Reproduced 22 Dec 2026; code in `code/` |
| Four tests pass (timelock delay, state preserved, one-shot reinitializer, unauthorized upgrade rejected, implementation locked) | `code/upgrade.test.js.txt` with `npx hardhat test` | Reproduced: 4 passing |
| Audius: admin in slot 0 with Initializable flags; 18,564,497 AUDIO | blog.audius.co post-mortem | Read |
| Compound v2: 2-day review, 3-day vote, Timelock; on-chain delay 2 days | docs.compound.xyz/v2/governance/; `delay()` on Timelock 0x6d90…3925 = 172,800 s | Read (docs) and on-chain read 22 Dec 2026 |
| Aave v3: L1 1-day cooldown, 3-day vote, 1-day execution delay; L2 1-day cooldown, 10-day vote, 7-day delay; Guardian can cancel unexecuted payloads | bgd-labs docs/overview.md; on-chain reads of Governance 0x9AEE…2BC7 and PayloadsController 0xdAba…AEc5 on 22 Dec 2026 | Read |
| Uniswap: RFC ≥7 days, 5-day temperature check, 7-day vote, 2-day timelock | developers.uniswap.org governance process | Read by research agent |
| Beanstalk: flash loan > $1B; `emergencyCommit` with two-thirds after 1-day delay; ~$77M per Beanstalk | bean.money post-mortem; Immunefi analysis | Read. The often-cited $182M (total value affected) is not used |
| Tornado: 1.2M votes vs ~700k legitimate; self-destruct and redeploy at same address | samczsun thread; Rekt | Read (Halborn's "70,000" conflicts; samczsun used) |
| EIP-6780: SELFDESTRUCT no longer deletes code except in the creating transaction; Dencun mainnet 13 Mar 2024 | eips.ethereum.org/EIPS/eip-6780; EF Dencun announcement | Read (EIP); date from the EF announcement |
| Aave Seatbelt re-simulates pending proposals hourly | governance.aave.com BGD release | Read by research agent |
| Aave proposals repo publishes before/after diffs | bgd-labs/aave-proposals-v3 README | Read |
| Diffusc reproduced the Compound P62 bug | Trail of Bits, Jul 2023 | Read by research agent |
| Trail of Bits: plan a migration even if upgradeable | Trail of Bits, Oct 2018 | Read by research agent |
| ERC-1967 implementation slot 0x3608…2bbc | EIP-1967 | Read; also used in our test |

## Hypothetical scenario

"Harbor Lend", its versions, days, the event finding and the 500-position check are fictional and labelled as such. The timelock (2 days) and vote (3 days) in the scenario are illustrative, not recommendations.

## Deliberately left out

- Exact Compound P62 loss figures (press estimates range widely).
- Sky late-conversion penalty date and the 24,000 rate (secondary sources only).
- Tornado `emergencyStop` function name (unconfirmed).
- Aave threshold values (unit unconfirmed).
- Any ClickMasters client stories, results or credentials.
