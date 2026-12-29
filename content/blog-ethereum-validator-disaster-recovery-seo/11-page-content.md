# Ethereum Validator Disaster Recovery Without Slashing

A validator server fails at 3 a.m. The keystores are backed up and a spare machine is ready. Importing the keys and starting the spare is quick, and it can get the validator slashed. On starting a new validator before the old one has stopped, or running a failover copy, Prysm's [migration guide](https://prysm.offchainlabs.com/docs/operate/move-to-new-machine/) says: "Most slashings happen exactly this way."

The danger is two signers, or one signer with no memory. If the original machine is still running somewhere, or the spare starts without the original's signing history, the same key can sign two conflicting messages, and the protocol cannot tell that apart from an attack.

This guide is for staking operators, infrastructure and SRE teams, validator service providers and the CTOs who own the risk. It covers Ethereum's public proof-of-stake network; for Fabric and Besu consortium networks, see our guide to [recovering a permissioned network](/blogs/permissioned-blockchain-disaster-recovery).

Client behaviour comes from each client's official documentation, checked on 29 December 2026, when the latest stable releases were Lighthouse v9.0.0, Prysm v7.5.0, Teku 26.12.1, Nimbus v26.12.1, Lodestar v2.1.1 and Web3Signer 26.12.0. Commands change between releases, so check them against the documentation for the version you run.

> **Ethereum validator disaster recovery** means getting a failed validator signing again with the same keys, its full signing history and only one active signer. Staying offline is cheap. Two signers are not, so when in doubt, keep the validator offline.
>
> ### What leads to slashing
>
> - The old machine is still running, or restarts by itself, after the replacement goes live.
> - The replacement starts with missing, stale or wrong-network signing history.
> - A standby with live keys promotes itself when a health check fails.
>
> ### What to do first
>
> 1. **Do not start a second validator client.** Missed duties cost little.
> 2. **Find out what failed.** If only the execution client or beacon node is down, repair that and leave the keys where they are.
> 3. **If the host is lost, make sure it cannot return.** Power it off from the provider's console, detach its disk and disable anything that restarts it.
>
> ### Recovery checklist
>
> - Old signer proven stopped, by a check that does not depend on the old host
> - At least two epochs (about 13 minutes) of missed attestations confirmed on chain for every key
> - Signing history exported after the stop, and checked for network, version, inventory and freshness
> - History imported first and keys second, with the new validator client stopped
> - One signer started, with doppelganger protection on
> - Duties, slashing-protection errors and the old host watched afterwards
>
> If you cannot prove the old signer is stopped, or have no trusted history, do not improvise: follow the [missing or stale history](#when-signing-history-is-missing-or-stale) path.

## Why Ethereum Validator Recovery Requires More Than Restoring a Private Key

A validator's signing key proves who it is. It does not say what the validator has already signed. That second fact lives in the validator client's slashing-protection database, and it decides whether the next signature is safe.

The consensus specification says this directly. Its [validator guide](https://github.com/ethereum/consensus-specs/blob/master/specs/phase0/validator.md) warns that "recovering a validator from a private key will result in an empty local slashing db", and recommends importing the validator's history "from a trusted source" using EIP-3076. A restored key with an empty history is a validator that believes it has never signed anything. It will sign whatever its beacon node asks for, including messages that conflict with ones the old machine signed minutes earlier.

So a validator recovery has three parts, and a backup that covers only the first is not a validator backup:

1. **Identity:** the signing keys, as encrypted keystores, with their passwords held separately.
2. **History:** the blocks and attestations each key has signed, in a form the new signer can import.
3. **Exclusivity:** proof that the old signer has stopped and cannot start again.

Recovery targets, signer recovery for other systems, RPC failover and recovery drills across a whole blockchain stack are covered by our [blockchain disaster recovery planning](/services/blockchain-disaster-recovery-planning) service. This article goes deeper into one part of that plan: restoring an Ethereum proof-of-stake validator safely.

## How Ethereum Validator Infrastructure Works

### Execution clients and beacon nodes

An Ethereum node runs two clients. The **execution client** (for example Geth, Nethermind, Besu, Erigon or Reth) processes transactions and holds execution-layer state. The **consensus client**, also called the beacon node, follows the proof-of-stake chain: blocks, attestations, checkpoints and finality. The beacon node tells a validator what its duties are and broadcasts what it signs.

Neither client holds validator keys. Prysm's migration guide says so plainly about the old beacon node: "it holds no keys". That matters for recovery. Execution clients and beacon nodes can be rebuilt, resynced or run in redundant pairs like any other infrastructure, because a second beacon node cannot sign anything.

### Validator clients, signing keys and duties

The **validator client** holds the signing keys, or connects to a remote signer that holds them. It performs the validator's duties:

- **Attestations:** once per epoch, each active validator votes for a head block and for a source and target checkpoint. An epoch is 32 slots of 12 seconds, about 6.4 minutes.
- **Block proposals:** occasionally, a validator is chosen to propose the block for a slot.
- **Sync committee messages:** a smaller set of validators also sign for the sync committee. These are not slashable, but they are still duties.

Finality comes from attestations. When validators holding two-thirds of the staked ether agree on a pair of checkpoints, the older checkpoint is finalized. Slashing exists to make it expensive for a validator to vote for two conflicting versions of history.

Nimbus is a partial exception to the split: its migration guide notes that it "does not require a separate validator client", and validators can run inside its beacon node process. The principles below still apply, but the process you stop and the database you export live in a different place.

### Slashing-protection databases

Every client keeps a local record of what each key has signed and refuses to sign anything that would conflict with it. The [consensus specification](https://github.com/ethereum/consensus-specs/blob/master/specs/phase0/validator.md) asks the validator client to write that record to disk *before* it broadcasts, so that a crash never leaves a signed message unrecorded.

The record is client-specific. The [Lighthouse book](https://github.com/sigp/lighthouse/blob/stable/book/src/validator_slashing_protection.md) describes an SQLite file, `slashing_protection.sqlite`, in the `validators` folder of the data directory, locked exclusively while the client runs. Teku's documentation describes one YAML file per validator under `<data-path>/validator/slashprotection/`. Web3Signer stores its records in PostgreSQL. You cannot copy one client's files into another; you move history between them with the EIP-3076 interchange format, covered below.

### Six recoveries that are not the same

"Restore the validator" can mean very different operations. Name which one you are doing before you start:

| Operation | What changes | Signing risk |
|---|---|---|
| Restoring a node | Execution client and beacon node rebuilt or resynced | None on its own: these hold no keys. Duties are missed until the node is synced |
| Restoring a validator client | Validator client reinstalled or restarted on the same host, with its existing data directory | Low if the slashing-protection database is intact and nothing else runs the keys |
| Restoring signing keys | Keystores imported onto a host from a backup or the mnemonic | High: the new signer starts with no history unless you import it |
| Restoring slashing-protection history | Signing history imported into the signer that will run the keys | High if the history is stale, from the wrong network or incomplete |
| Migrating between validator clients | Keys and history move from one client to another | High: two clients, two database formats, one interchange file between them |
| Replacing a failed server | New host takes over keys from a host that may or may not be dead | Highest: you may not be able to prove the old host is stopped |

## Why Two Active Signers Turn a Failover into a Slashing

### What the protocol punishes

The consensus specification defines two kinds of slashable behaviour, and [ethereum.org](https://ethereum.org/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/) describes three ways to commit them:

- **Double proposal:** signing two different blocks for the same slot. The specification's `process_proposer_slashing` accepts two block headers with the same slot and proposer index that differ.
- **Double vote:** signing two different attestations with the same target epoch.
- **Surround vote:** signing an attestation whose source and target checkpoints surround those of another attestation, or are surrounded by them. The specification checks both cases in `is_slashable_attestation_data`.

The penalty is not small. ethereum.org describes an immediate burn (0.0078125 ETH for a 32 ETH validator, scaled with balance), forced removal over a 36-day period, and a "correlation penalty" at the midpoint that grows with the total stake slashed in the surrounding period. An isolated slashing burns a small part of the stake. If a very large share of all stake is slashed in the same period, the penalty can reach the full balance.

Being offline, by comparison, costs little. The Lighthouse book puts it this way: "the inactivity penalty for being offline for even a day or so is approximately equal to the rewards earned in a day". Prysm's migration guide is blunter: "A few missed attestations cost very little; a slashing costs far more." That asymmetry should shape every recovery decision. When in doubt, stay offline. The exception is an inactivity leak: if the chain has gone more than four epochs without finalizing, ethereum.org explains that the stake of offline validators gradually bleeds away. Even then, the answer is a faster *safe* recovery, not a second signer.

### What changes on 7 January 2027

[EIP-8560](https://eips.ethereum.org/EIPS/eip-8560) temporarily disables attester slashings. On mainnet it applies from epoch 501248, at 06:27:35 UTC on 7 January 2027, and lasts until the Izar upgrade. During that time a block that contains an attester slashing is invalid, so double votes and surround votes will not be slashed. The EIP was in Last Call when we checked, and the current [Lighthouse](https://github.com/sigp/lighthouse/releases/tag/v9.0.0), [Prysm](https://github.com/OffchainLabs/prysm/releases/tag/v7.5.0) and [Nimbus](https://github.com/status-im/nimbus-eth2/releases/tag/v26.12.1) releases all schedule it.

It is not a reason to relax a recovery procedure:

- **Double proposals are still slashable.** The EIP states that "Proposer slashings are not affected". Two signers with one key can still propose two blocks for the same slot.
- **It is temporary.** At Izar, attester slashings "are accepted again as that upgrade defines".
- **It adds a version check.** A replacement host built from an old image may run a release that does not know the rule. Lighthouse and Prysm both tell operators to upgrade the beacon node and the validator client before the date.

### How a failover produces two signers

Two signers rarely come from a deliberate decision. They come from a failover that assumed the old machine was dead:

- The old host lost its network link but kept running. When the link returns, it resumes signing alongside the replacement.
- The process was killed, but systemd, a container orchestrator, an autoscaling group, a cron job or a startup script restarts it.
- A VM snapshot or disk image that contains the keystores is restored later by someone fixing an unrelated problem.
- An "active/standby" pair was set up so that the standby promotes itself when health checks fail. A health-check failure is not proof of death.

Terminating a process is not enough when the host is unreachable. Prysm's guide puts it as a rule: "If in doubt, unplug it. A machine you can't reach is a machine you can't prove is off."

### What published incidents show

These incidents happened to other operators and are described in public reports. None of them involved ClickMasters.

| Incident | What went wrong | Lesson for recovery |
|---|---|---|
| Launchnodes, October 2023: 20 validators slashed ([Lido post-mortem](https://blog.lido.fi/post-mortem-launchnodes-slashing-incident/)) | During a data centre connectivity problem, a fallback validator client was started against a Web3Signer that had slashing protection turned off. The original client was never blocked from the signer | Isolate the old client at the signer or firewall, and keep protection on in the signer itself |
| Ankr-operated validators on SSV, September 2025: a cluster of 39 affected ([The Block](https://www.theblock.co/news/ecosystems/2025-09-11-ssv-labs-ceo-protocol-not-compromised-validator-slashing-incidents-370299)) | A maintenance misconfiguration left keys active in two infrastructures at once | Distributed validators do not help if the full key also runs somewhere else |
| InfStones, May 2026: a cluster offline for more than nine hours ([Lido research forum](https://research.lido.fi/t/post-mortem-execution-layer-data-corruption-incident-april-28-2026/11694)) | A bare metal server was terminated by mistake. Migration then waited hours for the key management system to become available | Test access to keys as part of recovery, not only the spare server |

### Infrastructure redundancy is not validator redundancy

For a web service, two servers behind a load balancer improve availability. For a validator, two servers holding the same key reduce safety. The [Lighthouse slashing-protection documentation](https://github.com/sigp/lighthouse/blob/stable/book/src/validator_slashing_protection.md) lists "running two validator client instances simultaneously" as a case where the database "cannot protect you": each instance has its own database and knows nothing about what the other signed.

Safe redundancy keeps the parts that hold no keys redundant, and keeps exactly one signing path:

- **Redundant:** execution clients, beacon nodes, network links, power and monitoring.
- **Single:** one active signer per key, with one slashing-protection database. A remote signer such as Web3Signer can serve several validator clients, but its documentation requires that instances signing for the same validators share one database.
- **Designed for it:** Distributed validator technology (DVT) is the protocol-aware way to spread one validator across machines. [ethereum.org](https://ethereum.org/staking/dvt/) describes splitting the key so that a threshold of operators must cooperate to sign. It is a different architecture with its own recovery procedures, not a way to run a standby copy of an ordinary key.

### Doppelganger protection is a last line of defence

Most clients offer doppelganger protection: the validator client stays silent for a couple of epochs after starting and shuts down if it sees the key active on the network. Use it on every replacement signer. Do not treat it as proof. The [Lighthouse book](https://github.com/sigp/lighthouse/blob/stable/book/src/validator_doppelganger.md) calls it "best-effort and imperfect" and warns that it can "fail to detect another validator due to network faults". Asked whether doppelganger protection makes redundant instances safe, it answers: "Absolutely not."

## Slashing-Protection History and EIP-3076

[EIP-3076](https://eips.ethereum.org/EIPS/eip-3076) defines a JSON format for moving a validator's signing history between signers. It exists because a common keystore format moves the key but "does not contain any information about a key's signing history". The EIP's status was "Last Call" when we checked, and the clients covered in this guide document import and export using it. It is an Ethereum consensus-layer format. It is not a general backup format, and it says nothing about keys, configuration or other blockchains.

### What an interchange file contains

| Field | What it holds | Why it matters in recovery |
|---|---|---|
| `metadata.interchange_format_version` | The format version, `"5"` | Versions below 5 are earlier drafts and are not compatible |
| `metadata.genesis_validators_root` | A value calculated at genesis that identifies the chain | Proves the history belongs to the network you are restoring on |
| `data[].pubkey` | Each validator's BLS public key | Must match the keys you are restoring, no more and no fewer |
| `data[].signed_blocks[]` | `slot` and optional `signing_root` for each signed block | Stops the new signer from proposing again for a slot already signed |
| `data[].signed_attestations[]` | `source_epoch`, `target_epoch` and optional `signing_root` | Stops double and surround votes against past attestations |

Numbers are encoded as strings to avoid integer-precision problems across languages. An empty list means the validator has not signed that kind of message.

### What a signer must refuse after import

EIP-3076 sets five conditions on the importing signer. It must refuse to sign:

1. A block that is slashable against an imported block. If a block has no `signing_root`, any new block at the same slot is treated as slashable.
2. A block at or below the lowest imported slot for that key, unless it is a repeat of the same block (same signing root).
3. An attestation that is slashable against an imported attestation.
4. An attestation whose source epoch is lower than the lowest imported source epoch.
5. An attestation whose target epoch is at or below the lowest imported target epoch, unless it is a repeat.

Conditions 2, 4 and 5 act as low watermarks. They let a client import a "minimal" history and still be safe, as long as it never signs below the line. They protect you only from what is in the file: a stale file sets the line too low.

### Complete and minimal histories

The EIP describes two strategies. A **complete** database keeps every message signed; a **minimal** one keeps only the latest. Clients differ, and the difference shows up during migration. The Lighthouse book explains that since version 1.6.0, Lighthouse ignores slashable data on import and stores "only the maximum-slot block for each validator, and the maximum source/target attestation". The EIP gives two warnings that matter during recovery:

- **Gaps are dangerous.** If two interchange files are imported with a gap between them, signing in that gap is unsafe because nothing records what happened there.
- **Export and import only when stopped.** Exporting from a running signer produces an outdated file, which the EIP calls "an action which creates a slashing risk". Importing into a running client is unsafe for the same reason.

### Validating an interchange file before import

A file that parses is not a file you can trust. Before import, check:

- **Source:** it was exported from the signer that last ran these keys, after that signer stopped, by someone on your team, and it reached you over an encrypted channel. A file from an unknown source can be crafted to look complete.
- **Integrity:** a checksum taken at export matches the file you are importing.
- **Network:** `genesis_validators_root` matches the network you are restoring on. Do not count on the client to catch this on a new host: in [our test](#what-the-client-did-not-catch), Prysm accepted a testnet file into an empty mainnet database.
- **Version:** `interchange_format_version` is `"5"`.
- **Inventory:** the set of `pubkey` values matches your validator inventory exactly. A missing key will start with no history.
- **Freshness:** for each key, the latest signed block and attestation are close to the time the old signer stopped. A file whose newest attestation is days old is stale.
- **Plausibility:** no slot or epoch is in the future relative to the chain. A future entry suggests the old host's clock was wrong.

EIP-3076 defines the format and the conditions. It does not define how each client imports it, where it stores the result or what it does with conflicts. The worked example below includes a script that runs these checks before import.

## When Signing History Is Missing or Stale

The hardest recoveries are the ones where the old host is gone and its database with it. EIP-3076 explains why this matters: if a client's clock ran ahead, a validator moved without its history can be exposed to double votes "for the next 225 epochs" in the EIP's one-day example. Re-orgs can also assign a validator new duties in an epoch it has already attested in.

A **stale** backup is not a safe substitute. Web3Signer's documentation warns that if you "replace it with an older copy, Web3Signer can sign a message it no longer has on record". The same is true for any client: a history that stops before the last messages actually signed lets the new signer repeat those slots with different data.

In order of preference:

1. **Recover the real history.** Retrieve the database or an export from the failed host's disk, a disk snapshot taken after the last signature, or the storage volume. Lighthouse's documentation recommends searching for the old database before doing anything else.
2. **Set a protection floor instead of starting empty.** Some signers can record a minimum slot and epoch below which they will not sign. Teku's `slashing-protection repair` command writes a "repair slot", by default the current slot plus one epoch, into each validator's file. With `--update-all-enabled` it also creates files for keys that have none. Web3Signer supports a low watermark that "can be raised and cannot be lowered". Set the floor beyond anything the old signer could have signed, and only after on-chain evidence shows the old signer has gone silent.
3. **Escalate before importing keys without history.** Prysm's guide covers the case where the old machine has died and its history cannot be exported: make sure it "can never come back online with the keys", wait until a block explorer shows several epochs of missed attestations, and only then import the keys. Lighthouse's `--init-slashing-protection` flag recreates an empty database, and its documentation calls the flag "incredibly dangerous". It asks you to wait at least one epoch, and longer if you suspect clock drift. Treat both as last-resort procedures that need written sign-off from someone other than the on-call engineer, with the evidence attached.

Never start a signer on an empty database "to see if it works". A history check that is skipped once is the failure the whole procedure exists to prevent.

## How to Safely Recover an Ethereum Validator

The workflow below is a sequence of gates, not a script. The order depends on the incident and on your clients. The gates do not move: no key is imported until the old signer is proven stopped, and no signer starts without trusted history or a documented floor. The worked steps in Prysm's [move-to-a-new-machine guide](https://prysm.offchainlabs.com/docs/operate/move-to-new-machine/) and Nimbus's [migration guide](https://nimbus.guide/migration.html) follow the same shape.

### Contain the incident

1. **Declare the incident and identify the validators.** Name an incident lead and record the affected public keys and validator indices. One person decides when keys may move.
2. **Determine whether the original host is still signing.** Check the host if you can reach it. Check the chain either way: recent attestations from the affected validators after the failure mean something is still signing.
3. **Isolate the original host.** Stop the validator client, then disable everything that could restart it: service units, container definitions, orchestrator replicas, scheduled jobs, startup scripts. If the host is unreachable, use controls that do not depend on it: power it off through the provider's console, detach its disk or cut its network. Then delete or quarantine keystores, VM images and snapshots that contain the keys.
4. **Preserve logs and state.** Copy the validator client and beacon node logs, the slashing-protection database or export, the configuration and the client version. Hash them before you change anything.

### Recover trusted history

5. **Verify validator identity and network.** Confirm the public keys, indices, network, fee recipient and withdrawal address against your inventory, not against the failed host's configuration.
6. **Recover trusted slashing-protection history.** Export it from the stopped signer with that client's documented command, or recover it from the failed host's storage. If neither is possible, follow the escalation path in the previous section.
7. **Verify the backup and migration data.** Run the interchange checks above: network, version, inventory, freshness, plausibility and checksum. Confirm the keystores decrypt and match the inventory.

### Prepare and activate

8. **Prepare the replacement environment.** Sync the execution client and beacon node on the new host without a validator client and without keys. Prysm and Nimbus both recommend this order, so the new node is ready before the old validator stops.
9. **Confirm client compatibility and configuration.** Check client versions against the target network's current fork, the network flag, the data directory the validator will actually use and the fee-recipient and builder settings. Prysm warns: "Use the same `--datadir` the validator will run with, or it starts with empty slashing protection."
10. **Verify that only one signer can become active.** Wait at least two epochs (Prysm's guidance, about 13 minutes) after the old signer stopped, and confirm missed attestations for every affected validator on a block explorer or your own beacon node. Attestations after the stop mean something is still signing: stop and find it.
11. **Follow the selected client's documented recovery process.** With the new validator client stopped, import slashing-protection history first, then the keys. Start it with doppelganger protection enabled.
12. **Monitor validator status and duties.** Watch for doppelganger completion, the first successful attestations, slashing-protection warnings and any second appearance of the keys.
13. **Record the incident and recovery evidence.** Keep the timeline, decisions, who approved each gate, the checks run and their outputs, file hashes and the first duties performed. Review the runbook against what actually happened.

## Client Commands for Signing-History Export and Import

These commands come from each client's official documentation as published on 29 December 2026. Paths in angle brackets are placeholders. Run export only on a stopped signer, and import only into a stopped signer.

| Client (release checked) | Export | Import | Doppelganger protection |
|---|---|---|---|
| Lighthouse v9.0.0 | `lighthouse account validator slashing-protection export <FILE>` | `lighthouse account validator slashing-protection import <FILE>` | `--enable-doppelganger-protection`; needs a Lighthouse beacon node |
| Prysm v7.5.0 | `validator slashing-protection-history export --datadir=<DATADIR> --slashing-protection-export-dir=<DIR>` | `validator slashing-protection-history import --datadir=<DATADIR> --slashing-protection-json-file=<FILE>` | `--enable-doppelganger` |
| Teku 26.12.1 | `teku slashing-protection export --data-path=<DATA_PATH> --to=<FILE>` | `teku slashing-protection import --data-path=<DATA_PATH> --from=<FILE>` | `--doppelganger-detection-enabled=true`; the beacon node needs `--beacon-liveness-tracking-enabled=true` |
| Nimbus v26.12.1 | `build/nimbus_beacon_node slashingdb export <FILE>` | `build/nimbus_beacon_node slashingdb import <FILE>` | On by default; `--doppelganger-detection=off` turns it off |
| Lodestar v2.1.1 | `./lodestar validator slashing-protection export --file <FILE>` | `./lodestar validator slashing-protection import --file <FILE>` | `--doppelgangerProtection` |

Notes on the table:

- **Lighthouse** imports keystores separately from history; importing an interchange file does not import keys. Its documentation says the validator client "needs to be stopped in order to export".
- **Prysm** runs the commands through its `validator` binary, or as `./prysm.sh validator` when installed with the script. Its doppelganger check runs once at startup, looks back about two epochs, and exits if it finds attestations that are not in its own history.
- **Teku** publishes these commands in its 26.12.0 documentation, the newest version online when we checked. It writes imported history to `<data-path>/validator/slashprotection/`. Its documentation warns that a key with no slashing-protection file is treated as "never having signed anything". When doppelganger detection finds the key active at startup, Teku exits with code 2.
- **Nimbus** shows these commands for validators running in the beacon node process. Doppelganger detection shuts the node down with exit code 129 if it finds activity.
- **Lodestar** takes its commands from its [validator CLI reference](https://chainsafe.github.io/lodestar/run/validator-management/validator-cli/). Add `--network` if you are not on mainnet.

To check a Teku database without changing it, its documentation provides a dry run:

```bash
# Teku: report damaged or missing slashing-protection files without changing them
teku slashing-protection repair --config-file=<CONFIG_FILE> --check-only-enabled
```

## Worked Example: Recovering From a Lost Validator Host

This scenario is hypothetical. The commands are real: on 29 December 2026 we ran the read-only checks against a public mainnet beacon node running Lighthouse v9.0.0, and the import tests with Prysm v7.5.0 and made-up signing histories. No real validator keys were used.

**The situation:** host A runs a Prysm validator client with two validators. At 03:10 it stops answering SSH and both validators miss attestations. Host B is synced, with no keys on it. The last signing-history export is three weeks old.

### Step 1: Diagnose before moving any keys

Ask a beacon node you control, not host A, what the network sees. These are standard [Beacon API](https://github.com/ethereum/beacon-APIs) calls, so they work with any consensus client:

```bash
BEACON=http://localhost:5052      # host B's synced beacon node
IDS='["<INDEX_1>","<INDEX_2>"]'   # your validator indices

# Is this node healthy? Expect is_syncing, is_optimistic and el_offline to be false
curl -s "$BEACON/eth/v1/node/syncing" | jq .data

# Are the validators active and not slashed?
curl -s "$BEACON/eth/v1/beacon/states/head/validators?id=<INDEX_1>,<INDEX_2>" |
  jq -r '.data[] | [.index, .status, .validator.slashed] | @tsv'

# Has anything signed with these keys in the previous or current epoch?
EPOCH=$(( $(curl -s "$BEACON/eth/v1/node/syncing" | jq -r .data.head_slot) / 32 ))
for e in $((EPOCH - 1)) $EPOCH; do
  curl -s -X POST -H 'Content-Type: application/json' -d "$IDS" \
    "$BEACON/eth/v1/validator/liveness/$e" | jq -c .data
done
```

Read the answers one way only. Any `"is_live": true` for an epoch after the failure means something is still signing. A `false` is supporting evidence, not proof. When we ran this, one healthy validator showed `false` for the current epoch and `true` for the previous one, most likely because it had not attested yet. The [API specification](https://github.com/ethereum/beacon-APIs/blob/master/apis/validator/liveness.yaml) also calls the values "best-effort", and a recently started node can miss a live validator. Wait for completed epochs and confirm on a block explorer too.

### Step 2: Decide what kind of recovery this is

| What you find | What it means | Decision |
|---|---|---|
| Host A answers; its beacon node or execution client is down | Node failure | Repair the node. Do not move keys |
| `is_live` is `true` after the failure | Host A, or something else, is still signing | Stop. Find and isolate it before anything else |
| Host A is unreachable, validators are silent, and you can control its power or disk | Host lost, isolation possible | Power it off, detach the disk, then recover the history from that disk |
| Host A is unreachable and you cannot control it | Host state unknown | Stay offline and escalate to the provider |

In this example the provider's console works. The team powers host A off, detaches its disk and attaches it to an isolated machine without network access. Prysm's database is on that disk, so they export the history from there. The three-week-old export is set aside: it ends long before the last signature.

### Step 3: Check the history file before importing it

This script reads the file, your key inventory and your beacon node. It changes nothing. The third argument is the last epoch in which a block explorer shows an attestation from these keys. If your validators stopped at different times, run it per group.

```bash
#!/usr/bin/env bash
# Read-only pre-import check for an EIP-3076 file. Needs bash, curl and jq 1.6+.
# Usage: ./check.sh <interchange.json> <inventory.txt> <last_attested_epoch>
set -euo pipefail
BEACON=${BEACON:-http://localhost:5052}   # your own synced beacon node
FILE=$1 INVENTORY=$2 LAST=$3              # inventory: one 0x public key per line

ROOT=$(curl -fsS "$BEACON/eth/v1/beacon/genesis" | jq -r .data.genesis_validators_root | tr -d '\r')
HEAD=$(curl -fsS "$BEACON/eth/v1/node/syncing" | jq -r .data.head_slot | tr -d '\r')

RESULT=$(jq -r --arg root "$ROOT" --argjson last "$LAST" --argjson now "$((HEAD / 32))" \
  --rawfile inv "$INVENTORY" '
  ($inv | ascii_downcase | [scan("0x[0-9a-f]{96}")]) as $want
  | [.data[].pubkey | ascii_downcase] as $have
  | (if .metadata.interchange_format_version != "5" then "FAIL version" else empty end),
    (if .metadata.genesis_validators_root != $root then "FAIL wrong network" else empty end),
    ($want - $have | .[] | "FAIL no history for \(.[0:12])"),
    ($have - $want | .[] | "FAIL not in inventory \(.[0:12])"),
    (.data[] | .pubkey[0:12] as $k
      | ([.signed_attestations[].target_epoch | tonumber] | max // -1) as $t
      | if $t < $last then "FAIL stale \($k): newest target \($t), last on chain \($last)"
        elif $t > $now then "FAIL future epoch \($k): \($t)" else empty end)
  ' "$FILE")

if [ -n "$RESULT" ]; then echo "$RESULT"; exit 1; fi
echo "PASS: version, network, inventory and freshness"
```

A pass means the file is for this network, covers exactly your keys and reaches the last attestation you saw on chain. It does not prove that host A is off. That gate is separate.

### What the client did not catch

We gave Prysm v7.5.0 six synthetic files to see which mistakes the import command stops by itself, using a new, empty data directory each time:

| History file | Prysm import, empty database | Our script |
|---|---|---|
| Correct file | Imported | Pass |
| Format version "4" | Rejected | Fail: version |
| Truncated JSON | Rejected | Fail: parse error |
| Hoodi testnet file, imported with mainnet settings | **Imported** | Fail: wrong network |
| One key more than 2,000 epochs out of date | **Imported** | Fail: stale |
| One of the two keys missing | **Imported** | Fail: no history for that key |

Prysm did reject the Hoodi file when the database already held mainnet history. A replacement host starts with an empty database, so that check has nothing to compare against. This is one client, one version and a small test, not a survey. It does show why "import successful" is not evidence that a history is safe.

### Step 4: Activate one signer and verify

1. Confirm at least two epochs of missed attestations for both validators.
2. On host B, with the validator client stopped, import the checked history and then the keys, into the data directory the validator will use.
3. Start the validator client with doppelganger protection.
4. Watch the logs. Prysm's guide lists `Doppelganger check done`, then `Validator activated` and `Submitted new attestations`. If it reports `Duplicate instances exists in the network for validator keys`, do not restart it: the keys are active elsewhere.
5. Repeat the Step 1 checks. Expect `is_live` to be `true` for the previous epoch, the status to be `active_ongoing` and `slashed` to be `false`.
6. Destroy the keystores on host A's disk, and any snapshots of it, before the disk is reused.

## Migrating Between Validator Clients, Hosts and Remote Signers

### Changing validator clients

Moving from one validator client to another is a recovery you get to plan. It still has every risk of an unplanned one: two clients, two database formats and one interchange file between them. The rules are the same: stop and disable the old client, export after it stops, validate the file, wait, import history then keys, and start with doppelganger protection.

Two client-specific traps are worth knowing:

- **Same-client move tools are not cross-client.** Lighthouse's `validator-manager move` command moves keystores and slashing records between two running Lighthouse validator clients over their HTTP APIs. Its documentation says it is "only guaranteed to work between two Lighthouse VCs", does not support Web3Signer validators, and can fail in a way that removes a validator from the source client without adding it to the destination. It recommends never using it "without having a backup of all validator keystores".
- **Doppelganger support differs.** Lighthouse's needs a Lighthouse beacon node. Teku's needs liveness tracking on the beacon node. Nimbus enables it by default. Check the pairing you will actually run.

### Changing execution clients, consensus clients, hardware or storage

Execution and beacon clients hold no keys, so changing them carries no slashing risk of its own. The risk is the validator client being pointed at a new or unsynced node at the wrong moment. Sync the new pair first, then switch.

Changing hardware, operating system or storage is a server replacement. It needs the full workflow, with one extra check: the new data directory path. A validator client started with a new path finds no database. Lighthouse, by default, refuses to start if it finds validator keys that are not registered in its slashing-protection database. Teku treats a key with no file as never having signed. Confirm the behaviour of the client you run.

### Remote signers

A remote signer holds the keys and the slashing-protection database, and validator clients ask it to sign. [Web3Signer's documentation](https://docs.web3signer.consensys.com/concepts/slashing-protection) describes three properties that matter for recovery:

- **One shared database.** Instances that sign for the same validators must share the PostgreSQL database. If the database cannot be reached, signing requests fail rather than being signed.
- **Watermarks for handovers.** For a handover, set the outgoing signer's high watermark and the incoming signer's low watermark to the same future slot and epoch, and import the history.
- **Built-in protection in the validator client.** When the validator client uses an external signer with its own protection, Teku allows its built-in protection to be turned off with `--validators-external-signer-slashing-protection-enabled`. Do that only when the signer really enforces protection for every key.

### Compatibility, configuration drift and rollback

- **Versions:** every client on the new host must support the network's current rules and its next upgrade. Two dates matter now: EIP-8560 on 7 January 2027, and the Glamsterdam upgrade, which the [Nimbus v26.12.1 release notes](https://github.com/status-im/nimbus-eth2/releases/tag/v26.12.1) schedule for mainnet on 26 January 2027.
- **Old keystores and passwords:** test that your backups import into the version you would recover on. The [Prysm v7.5.0 notes](https://github.com/OffchainLabs/prysm/releases/tag/v7.5.0) say keystores that use the `xor` cipher can no longer be imported, and that a wallet with a non-ASCII password may not open in earlier versions once v7.5.0 has saved it.
- **Network settings:** a validator configured for the wrong network either fails to start or signs nothing useful. Comparing `genesis_validators_root` catches history for the wrong network. It does not catch a wrong network flag.
- **Configuration drift:** fee recipient, builder settings, graffiti, data paths and service definitions should come from version-controlled configuration, not from a copy of the failed host.
- **Rollback:** going back to the old host is another migration, with the same gates. There is no "quick revert" for a validator.

## Ethereum Validator Backup and Restore Checklist

Some recovery state can be rebuilt from the network; some exists only in your backups. Know which is which before an incident.

| Component | Rebuild from the network? | How to protect it |
|---|---|---|
| Execution and beacon chain data | Yes: resync, or checkpoint sync for the beacon node | Snapshots speed up a rebuild, but they are optional |
| Validator signing keys | Only from the mnemonic | Encrypted keystores in at least two places, plus the mnemonic offline. Keystore passwords stored separately, in a secrets manager or equivalent |
| Mnemonic | No | Offline, never photographed, typed into a cloud service or stored unencrypted. Access split so that no single person holds every copy |
| Slashing-protection history | No | Export from the stopped signer at every migration. A scheduled copy of a running database is stale the moment it is taken |
| Validator client configuration | No | Version control: network, data paths, fee recipient, builder settings, doppelganger flag |
| Execution and consensus client configuration | No | Version control: network, JWT secret handling, endpoints, ports |
| Network and endpoint settings | No | Documented beacon node and remote signer endpoints, firewall rules |
| Secrets and access controls | No | Who can reach keystores, passwords, hosts and the cloud console |
| Monitoring configuration | No | Alert rules and dashboards in version control |
| Recovery documentation | No | Runbooks, the validator inventory, contacts, client versions in use |

Key custody choices themselves (hardware, MPC and multisig) are covered in our [crypto wallet key management](/process/crypto-wallet-key-management) guide.

### Six terms that get confused

- **Backup:** a protected copy you can restore from. For validators, keys and configuration back up well. Signing history does not, because it changes every epoch.
- **Snapshot:** a point-in-time copy of a disk or VM. A snapshot of a validator host contains keys and an old history. Restoring one brings back a signer that is behind. Prysm's guide warns that restoring "any VM snapshots or images that contain the keys" later "would bring the validator back".
- **Client resynchronization:** rebuilding chain data from peers. It restores the node, not the validator.
- **Validator migration:** moving keys and history from one signer to another under the full workflow.
- **Signing-history export:** an EIP-3076 file taken from a stopped signer at one moment.
- **Key restoration:** decrypting keystores, or regenerating them from the mnemonic, onto a signer. Safe only together with trusted history.

### If a signing key may be compromised

A recovery from loss is not a recovery from theft. ethereum.org's page on [proof-of-stake keys](https://ethereum.org/developers/docs/consensus-mechanisms/pos/keys/) explains that someone holding a stolen signing key could get the validator slashed or force a voluntary exit. Restoring the key elsewhere does not remove the thief's copy, and a second copy in hostile hands is exactly the two-signer problem. The same page notes that since the Pectra upgrade, [EIP-7002](https://eips.ethereum.org/EIPS/eip-7002) lets a validator's withdrawal address trigger its exit without the signing key, for validators with execution-address withdrawal credentials. Treat a suspected compromise as a security incident with its own decision, which may be to exit the validator rather than restore it.

Never send keystores, passwords or a mnemonic to anyone who asks for them to "help with recovery", including your own vendors' support staff. Client teams and recovery partners do not need secret material to diagnose a problem.

## Validator Failover Test Matrix: Hosts and Signers

Test each scenario on a testnet or in a drill environment first. Passing there shows the procedure is coherent. It does not prove production safety, which also depends on your real infrastructure, people and access. Our [blockchain QA and testing](/services/blockchain-qa-testing-strategy) work treats recovery tests like any other test suite: defined preconditions, expected results and retained evidence. The scenarios below are a design, not a record of tests we have run.

### 1. Validator host becomes unavailable

- **Initial condition:** one validator client running normally on host A, with doppelganger protection configured on the standby.
- **Failure simulated:** host A loses power or network.
- **Expected safe behaviour:** duties are missed; nothing starts signing automatically elsewhere.
- **Required checks:** host A's state from out-of-band controls, missed attestations on chain.
- **Recovery decision:** run the full workflow; isolate host A before any import.
- **Evidence to retain:** timeline, isolation action, on-chain evidence of silence.
- **Must prevent signing:** any doubt that host A is permanently stopped.

### 2. Original validator process remains active during a failover attempt

- **Initial condition:** host A still running and signing; an operator begins failover to host B.
- **Failure simulated:** the failover is attempted without stopping host A.
- **Expected safe behaviour:** step 10 finds recent attestations and halts the procedure; if B is started anyway, doppelganger protection on B shuts it down.
- **Required checks:** recent attestations for the affected keys, doppelganger logs on B.
- **Recovery decision:** abort the failover; return to containment.
- **Evidence to retain:** the on-chain check and B's shutdown logs.
- **Must prevent signing:** any attestation from the keys after the declared stop time.

### 3. Replacement server is prepared but not yet authorized to sign

- **Initial condition:** host B synced, with no keys and no validator client running.
- **Failure simulated:** an automation run or operator tries to start B's validator client early.
- **Expected safe behaviour:** B has no keys to sign with; the start fails or loads nothing.
- **Required checks:** keystore directory empty, service disabled, no remote-signer credentials.
- **Recovery decision:** keys are imported only at step 11, after approval.
- **Evidence to retain:** inventory of B before approval.
- **Must prevent signing:** missing incident-lead approval.

### 4. Original host is unreachable and cannot be confirmed stopped

- **Initial condition:** host A unreachable over SSH and the management network.
- **Failure simulated:** pressure to fail over before A's state is known.
- **Expected safe behaviour:** the team uses the provider console or physical access to power off, detach storage or cut networking; if none works, the validators stay offline.
- **Required checks:** out-of-band confirmation of power or network state, on-chain silence over at least two epochs.
- **Recovery decision:** proceed only with proof; otherwise escalate.
- **Evidence to retain:** console actions, screenshots, timestamps.
- **Must prevent signing:** no out-of-band proof that A is stopped.

### 5. Remote signer connection fails

- **Initial condition:** validator clients use a remote signer with its own slashing-protection database.
- **Failure simulated:** the signer, or its database, becomes unreachable.
- **Expected safe behaviour:** signing requests fail; duties are missed; no validator client falls back to local keys.
- **Required checks:** no local keystores on validator client hosts, signer health, database reachability.
- **Recovery decision:** restore the signer or its database; never stand up a second signer with a separate database.
- **Evidence to retain:** signer and validator client logs, failed-request counts.
- **Must prevent signing:** a signer without the shared, current database.

### 6. Validator is migrated to a new host

- **Initial condition:** a planned move from host A to host B, both under your control.
- **Failure simulated:** the full planned migration, timed.
- **Expected safe behaviour:** steps 1–13 run in order with a defined offline window.
- **Required checks:** every gate, including the two-epoch wait and doppelganger completion.
- **Recovery decision:** go or no-go at step 10.
- **Evidence to retain:** the full checklist with times and approvals.
- **Must prevent signing:** any failed gate.

## Validator Failover Test Matrix: Signing History and Identity

### 7. Slashing-protection database is missing

- **Initial condition:** keys present on the replacement host; no database.
- **Failure simulated:** the database file is deleted or never copied.
- **Expected safe behaviour:** the client refuses to start or refuses to sign (by default, Lighthouse refuses to start when it finds keys that are not registered in its database), or the procedure catches the gap before start.
- **Required checks:** the client's actual behaviour for the version you run.
- **Recovery decision:** recover the real history, or set a documented floor under escalation.
- **Evidence to retain:** client error output and the decision record.
- **Must prevent signing:** an empty history for any key.

### 8. Slashing-protection backup is stale

- **Initial condition:** the latest available export is from hours or days before the failure.
- **Failure simulated:** the operator tries to import it as if it were current.
- **Expected safe behaviour:** the freshness check flags the gap between the newest entry and the time the old signer stopped.
- **Required checks:** newest signed slot and epoch per key compared with on-chain activity and the stop time.
- **Recovery decision:** do not import a stale file on its own; find the current history or set a floor.
- **Evidence to retain:** the comparison and the decision.
- **Must prevent signing:** history that ends before the old signer's last signature.

### 9. EIP-3076 export contains invalid data

- **Initial condition:** an interchange file that is malformed, truncated or has a wrong version.
- **Failure simulated:** import of the damaged file.
- **Expected safe behaviour:** schema and version checks fail before import; the client's own import rejects it.
- **Required checks:** JSON validity, `interchange_format_version` is `"5"`, required fields present, checksum.
- **Recovery decision:** re-export from the stopped signer, or escalate.
- **Evidence to retain:** validator output and file hash.
- **Must prevent signing:** any failed validation.

### 10. Signing history belongs to the wrong network

- **Initial condition:** an export from a testnet signer is mixed up with the mainnet one.
- **Failure simulated:** import of the wrong file.
- **Expected safe behaviour:** your pre-import check finds that `genesis_validators_root` does not match the target network and stops the procedure. The client may not: Prysm v7.5.0 imported such a file into an empty database in our test.
- **Required checks:** compare the file's root with the one your beacon node reports.
- **Recovery decision:** locate the correct file.
- **Evidence to retain:** both values and the source of each file.
- **Must prevent signing:** a root mismatch.

### 11. Validator configuration is restored with incorrect network settings

- **Initial condition:** configuration restored from an old template that names the wrong network.
- **Failure simulated:** the replacement starts with the wrong network flag.
- **Expected safe behaviour:** the beacon node syncs the wrong chain or fails; the validators are not active there, so nothing useful is signed; the pre-start check catches it first.
- **Required checks:** network flag, genesis and fork information reported by the beacon node.
- **Recovery decision:** correct the configuration from version control and repeat step 9.
- **Evidence to retain:** configuration diff.
- **Must prevent signing:** network mismatch between configuration, history and inventory.

### 12. Recovery uses an incomplete validator inventory

- **Initial condition:** the inventory lists fewer keys than were running on host A.
- **Failure simulated:** some keys are left on A, or imported to B without history.
- **Expected safe behaviour:** the inventory check compares keystores, history pubkeys and on-chain indices, and finds the difference.
- **Required checks:** three-way match of keystores, `pubkey` entries and validator indices.
- **Recovery decision:** stop until the inventory is reconciled.
- **Evidence to retain:** the reconciled inventory.
- **Must prevent signing:** any key without matching history, or any key still present on the old host.

## Validator Failover Test Matrix: Clients, Clocks and Drills

### 13. Validator client version changes during recovery

- **Initial condition:** the replacement runs a newer client release than the failed host.
- **Failure simulated:** history exported by the old version is imported by the new one.
- **Expected safe behaviour:** the import succeeds or fails explicitly; the release notes show no change to slashing-protection handling that affects you.
- **Required checks:** release notes between the two versions, the import result, the post-import record for each key.
- **Recovery decision:** if behaviour is unclear, recover on the same version and upgrade afterwards.
- **Evidence to retain:** both versions and the import output.
- **Must prevent signing:** an unexplained import warning.

### 14. Consensus client is unavailable while the validator client remains active

- **Initial condition:** the validator client is running; its beacon node crashes.
- **Failure simulated:** beacon node down.
- **Expected safe behaviour:** the validator client cannot get duties and misses them; it does not move keys anywhere.
- **Required checks:** the validator client's connection errors and missed duties.
- **Recovery decision:** restore the beacon node, or point the validator client at another trusted beacon node. This is node recovery, not key movement.
- **Evidence to retain:** outage window and missed duties.
- **Must prevent signing:** none needed beyond normal protection; do not start a second validator client to "cover" the outage.

### 15. Execution client is unavailable

- **Initial condition:** the beacon node is healthy; its execution client fails.
- **Failure simulated:** execution client down or unsynced.
- **Expected safe behaviour:** the beacon node cannot validate new payloads; validator performance degrades; no key movement.
- **Required checks:** beacon node logs for the execution connection, sync status.
- **Recovery decision:** restore or resync the execution client.
- **Evidence to retain:** outage window.
- **Must prevent signing:** do not start validators on another host as a workaround.

### 16. Server clock is incorrect

- **Initial condition:** the host's time source is disabled or drifting.
- **Failure simulated:** the clock is set ahead or behind.
- **Expected safe behaviour:** clock monitoring alerts; the validator misses duties rather than signing for the wrong time. The consensus specification recommends that validator clients refuse, by default, messages with a large gap (more than six hours) from their recorded history.
- **Required checks:** time-sync status, offset against reliable sources, any future-dated entries in the signing history.
- **Recovery decision:** fix time first. If the history contains future entries, treat the export with suspicion; EIP-3076's time-skew example explains why.
- **Evidence to retain:** offset measurements, history entries checked.
- **Must prevent signing:** unsynchronized time.

### 17. Backup restoration is interrupted

- **Initial condition:** keys or history are being copied to the replacement.
- **Failure simulated:** the copy or import stops partway.
- **Expected safe behaviour:** the client stays stopped; partial files are detected by checksums and inventory counts.
- **Required checks:** file hashes, number of keys and history entries imported.
- **Recovery decision:** clear the partial import and restart it from the verified files.
- **Evidence to retain:** hashes, import logs.
- **Must prevent signing:** any count or hash mismatch.

### 18. A recovery drill is performed without production signing keys

- **Initial condition:** a drill on a testnet or isolated environment, with test keys.
- **Failure simulated:** a full server-loss recovery by the on-call team.
- **Expected safe behaviour:** the team completes every gate from the runbook alone, within the target time.
- **Required checks:** that production keys, mnemonics and credentials were not used or exposed.
- **Recovery decision:** the drill passes only if every gate was followed and evidenced.
- **Evidence to retain:** drill report, timings, gaps found, owners and dates for fixes.
- **Must prevent signing:** production keys anywhere in the drill environment.

## Monitoring After Recovery

A validator that is attesting again has not proved its recovery was safe. It has proved one signer is working. A second signer, a stale history or a wrong configuration can all coexist with a healthy-looking dashboard for a while. Monitoring tells you whether the validator is performing. Disaster recovery validation tells you whether the recovery followed its gates and left nothing behind. You need both.

Signals worth alerting on after a recovery:

| Signal | What it tells you |
|---|---|
| Validator status and balance | The validator is active and not slashed; its balance is not falling unexpectedly |
| Attestation performance and missed duties | Duties have resumed. Continued misses after doppelganger completion mean something is still wrong |
| Proposal performance | Proposals succeed when scheduled; a missed proposal after recovery needs explanation |
| Slashing-protection errors | Any refusal to sign a slashable message is a critical event. Lighthouse logs these as `CRIT Not signing slashable attestation` |
| Doppelganger detection | A shutdown for a detected doppelganger means the key is active elsewhere: do not restart |
| Client synchronization | The beacon node and execution client are synced and following the head |
| Beacon node and execution client connectivity | The validator client can reach its beacon node, and the beacon node its execution client |
| Clock synchronization | Time sync is active and the offset is small |
| Remote signer availability | The signer and its database respond; signing latency is normal |
| Unexpected process activation | A validator client process, container or service appears on a host that should not have one, including the old host |

Our guide to [setting up blockchain monitoring](/howto/how-to-set-up-blockchain-monitoring) covers alerting design. For ongoing operations after launch, including client upgrades and incident response, see our [blockchain maintenance and support](/services/blockchain-post-launch-support) service.

## Common Validator Recovery Mistakes

- **Running a hot standby with live keys.** Automatic promotion turns a network partition into two signers.
- **Exporting history from a running client.** The file is out of date before it is written.
- **Overlapping the old and new validators to save a few minutes.** The missed duties you avoid are worth far less than the risk.
- **Relying on doppelganger protection as the safety mechanism.** It is a last check, not a lock.
- **Forgetting snapshots and images.** A restored VM image can bring the old signer back months later.
- **Using a new data directory by accident.** The client finds an empty database and, depending on the client, may start signing.
- **Copying configuration from the failed host.** The failure may be in the configuration.
- **Never rehearsing.** A runbook nobody has run will be followed differently under pressure.
- **Trusting "import successful".** Clients check that a file is valid. You have to check that it is the right one.

## Common Questions About Validator Recovery

### Can I run a backup validator with the same keys for high availability?

No. Two validator clients with the same key and separate slashing-protection databases can sign conflicting messages. Keep the beacon nodes and execution clients redundant, keep one signer per key, and accept short downtime during failover. Distributed validator technology is the protocol-aware alternative for spreading a validator across machines.

### Is restoring my keystores from backup enough to recover a validator?

No. The keystores restore the validator's identity. You also need trusted slashing-protection history, imported before the validator starts, and proof that the old signer is stopped.

### Can a validator still be slashed after EIP-8560?

Yes. From 7 January 2027 until the Izar upgrade, double votes and surround votes are not slashed on mainnet, but signing two different blocks for the same slot still is. Keep one signer per key and keep slashing protection on.

### What is EIP-3076 used for?

It defines a JSON interchange format for slashing-protection history, so a validator's signing record can move from one client or signer to another. It does not carry keys or configuration, and each client implements import and export in its own way.

### How long should I wait before starting a replacement validator?

Prysm's guide asks for at least two epochs, about 13 minutes, after the old validator stopped, and for on-chain confirmation that its attestations have stopped. Doppelganger protection then keeps the new validator silent for longer: the Lighthouse book puts it at two to three epochs.

### What if my old validator machine died and I have no slashing-protection export?

Try to recover the database from the old disk first. If that fails, make sure the old machine can never return with the keys, confirm on-chain silence, and use a protection floor where your signer supports one. Importing keys with no history is a last resort that should need explicit sign-off and documented evidence.

## Where ClickMasters Fits

Validator recovery is one part of a wider recovery plan, alongside keys and signers, contracts, nodes, RPC providers and custodians. Our [blockchain disaster recovery planning](/services/blockchain-disaster-recovery-planning) work starts with what you run and who holds the keys. It produces per-component runbooks with named roles, sets up signer and key backups and failover, and ends with tabletop and functional drills, each written up with owners and dates for every fix. We can deliver the whole plan, extend your team for parts such as signer recovery procedures, design the architecture for your team to implement, or review an existing plan and close its gaps. You keep ownership of the plan, the runbooks, the keys, the backups and every account throughout.

## Related Guides and Services

- [Recovering Fabric and Besu networks](/blogs/permissioned-blockchain-disaster-recovery) for consortium chains, where members agree on the ledger and validator set.
- [Monitoring and alerting setup](/howto/how-to-set-up-blockchain-monitoring) for alert design.
- [Testing recovery procedures](/services/blockchain-qa-testing-strategy) as part of a QA plan.
- [Support after launch](/services/blockchain-post-launch-support) for client upgrades and incident response.
- [Key custody with HSM, MPC and multisig](/process/crypto-wallet-key-management) for keys that hold funds.

## Plan Your Validator Recovery Before You Need It

Tell us which networks you validate on, which clients and signers you run, and how your keys and backups are held. A solution architect will show you where a single failure would stop you today, and what your first recovery drill should test. **[Plan your recovery with our blockchain disaster recovery team](/services/blockchain-disaster-recovery-planning)**

## Sources

- Ethereum consensus specifications: [Phase 0 validator guide](https://github.com/ethereum/consensus-specs/blob/master/specs/phase0/validator.md) and [beacon chain specification](https://github.com/ethereum/consensus-specs/blob/master/specs/phase0/beacon-chain.md).
- [EIP-3076: Slashing Protection Interchange Format](https://eips.ethereum.org/EIPS/eip-3076) and [EIP-8560: Temporarily Disable Attester Slashings](https://eips.ethereum.org/EIPS/eip-8560).
- [Ethereum Beacon APIs](https://github.com/ethereum/beacon-APIs).
- ethereum.org: [Proof-of-stake rewards and penalties](https://ethereum.org/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/), [Proof-of-stake keys](https://ethereum.org/developers/docs/consensus-mechanisms/pos/keys/) and [Distributed validator technology](https://ethereum.org/staking/dvt/).
- Lighthouse book: [Slashing protection](https://github.com/sigp/lighthouse/blob/stable/book/src/validator_slashing_protection.md), [Doppelganger protection](https://github.com/sigp/lighthouse/blob/stable/book/src/validator_doppelganger.md) and [Moving validators](https://github.com/sigp/lighthouse/blob/stable/book/src/validator_manager_move.md).
- Prysm: [Move validators to a new machine](https://prysm.offchainlabs.com/docs/operate/move-to-new-machine/).
- Teku: [Use a slashing protection file](https://docs.teku.consensys.io/how-to/prevent-slashing/use-a-slashing-protection-file), [Repair slashing protection](https://docs.teku.consensys.io/how-to/prevent-slashing/repair-slashing-protection) and [Detect doppelgangers](https://docs.teku.consensys.io/how-to/prevent-slashing/detect-doppelgangers).
- Lodestar: [Validator CLI](https://chainsafe.github.io/lodestar/run/validator-management/validator-cli/).
- Nimbus: [Migrate from another client](https://nimbus.guide/migration.html) and [Doppelganger detection](https://nimbus.guide/doppelganger-detection.html).
- Web3Signer: [Slashing protection](https://docs.web3signer.consensys.com/concepts/slashing-protection).
