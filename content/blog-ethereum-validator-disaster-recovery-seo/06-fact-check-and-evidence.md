# 06 · Fact check and evidence

All sources read on 16 Dec 2026. Client releases from GitHub `releases/latest`: Lighthouse v8.3.3 (2026-11-09), Prysm v7.4.0 (2026-12-07), Teku 26.12.0 (2026-12-16), Nimbus v26.12.0 (2026-12-09), Lodestar v2.0.0 (2026-11-30), Web3Signer 26.12.0 (2026-12-02). Docs pages are the current published versions; the Web3Signer page states "stable (26.12.0)". Other docs pages do not print a version, so the article says "documentation as published on 16 December 2026" and names the latest release.

| Claim | Source |
|---|---|
| Recovering from a private key gives an empty slashing DB; import history from a trusted source (EIP-3076); >6h gap refusal recommendation; write record before broadcast | consensus-specs phase0/validator.md "How to avoid slashing", "Protection best practices" |
| Proposer slashing = two different headers, same slot and proposer | beacon-chain.md `process_proposer_slashing` |
| Double vote / surround vote; 0.0078125 ETH burn for 32 ETH; 36-day removal; day-18 correlation penalty; max = full balance; inactivity leak after >4 epochs without finality | ethereum.org rewards-and-penalties |
| EIP-3076 fields, version "5", strings for integers, 5 conditions, complete vs minimal, gaps, export/import only when stopped, 225-epoch example, status Last Call | eips.ethereum.org/EIPS/eip-3076 |
| Lighthouse SQLite path, exclusive lock, ineffective cases, import/export commands, "needs to be stopped", import since v1.6.0 stores max, refuses to start for unregistered keys, `--init-slashing-protection` "incredibly dangerous", wait ≥1 epoch, offline-for-a-day ≈ a day's rewards | Lighthouse book validator_slashing_protection.md |
| Lighthouse DP: `--enable-doppelganger-protection`, needs Lighthouse BN, 2–3 epochs, "best-effort and imperfect", "Absolutely not" | validator_doppelganger.md |
| Lighthouse `validator-manager move`: Lighthouse-only, no Web3Signer, can remove from src without adding to dest, keep keystore backup | validator_manager_move.md |
| Prysm: beacon node "holds no keys"; sync first; disable; "If in doubt, unplug it"; export/import flags; delete snapshots; wait ≥2 epochs (~13 min); same `--datadir`; `--enable-doppelganger` single check; "most slashings happen exactly this way"; old-machine-gone procedure | prysm.offchainlabs.com/docs/operate/move-to-new-machine |
| Teku import/export flags; slashprotection path; external-signer flag | docs.teku.consensys.io use-a-slashing-protection-file |
| Teku repair: repair slot = current slot + 1 epoch; `--update-all-enabled`; `--check-only-enabled`; key without file = never signed; stops on other-network root | repair-slashing-protection |
| Teku DP: `--doppelganger-detection-enabled`, BN `--beacon-liveness-tracking-enabled`, exit code 2 | detect-doppelgangers |
| Nimbus: no separate VC required; `build/nimbus_beacon_node slashingdb export/import`; sync first; DP on by default, `--doppelganger-detection=off`, exit 129 | nimbus.guide migration.html, doppelganger-detection.html |
| Web3Signer: PostgreSQL DB, shared by instances, requests fail if DB unreachable, older copy risk, low/high watermark handover, low watermark only raised | docs.web3signer.consensys.com concepts/slashing-protection |
| Stolen key can slash or force exit; EIP-7002 withdrawal-address exit since Pectra | ethereum.org pos/keys; EIP-7002 (Final) |
| DVT splits the key; threshold e.g. 3 of 4 | ethereum.org/staking/dvt |

Not claimed: any incident, statistic, performance figure or customer project. Lodestar commands not shown (not verified for v2.0.0). No Beacon API endpoint paths are given.

## Update, 29 December 2026

Releases rechecked on GitHub: Lighthouse v9.0.0, Prysm v7.5.0, Teku 26.12.1, Nimbus v26.12.1, Lodestar v2.1.1, Web3Signer 26.12.0 (26.12.1 is a release candidate).

| Claim | Source |
|---|---|
| "Most slashings happen exactly this way" (starting the new validator just before stopping the old one, or running a failover copy) | Prysm move-to-new-machine |
| EIP-8560: attester slashings disabled from epoch 501248 (7 Jan 2027, 06:27:35 UTC) until Izar; proposer slashings unaffected; status Last Call, deadline 6 Jan 2027 | EIP-8560; Lighthouse v9.0.0, Prysm v7.5.0 and Nimbus v26.12.1 release notes |
| Glamsterdam scheduled for mainnet on 26 Jan 2027 | Nimbus v26.12.1 release notes |
| xor-cipher keystores no longer importable; non-ASCII wallet password downgrade issue | Prysm v7.5.0 release notes |
| Launchnodes (20 validators), Ankr/SSV (39-validator cluster), InfStones (2 May 2026, 05:28 to 14:50 UTC) | Lido blog, The Block, Lido research forum |
| Lodestar import/export flags | Lodestar validator CLI reference |

### Tests we ran (synthetic keys and histories only)

- Beacon API calls (syncing, genesis, validators, liveness) against ethereum-beacon-api.publicnode.com, Lighthouse v9.0.0.
- Prysm v7.5.0 validator binary for Windows, SHA-256 checked. `slashing-protection-history import --mainnet` into empty data directories: correct, stale, missing-key and Hoodi-root files imported with exit code 0; version "4" and truncated files rejected. The Hoodi file was rejected when the database already held mainnet history.
- check-interchange.sh.txt with jq 1.7.1: passes the correct file and fails the stale, wrong-network, old-version, missing-key, truncated and future-epoch files.

Recheck after 7 January 2027: change the EIP-8560 section from future to present tense, and check its final status.
