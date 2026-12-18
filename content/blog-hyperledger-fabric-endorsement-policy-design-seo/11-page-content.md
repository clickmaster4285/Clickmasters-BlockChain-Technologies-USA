<!--
PAGE METADATA (for implementation, not visible copy)
SEO title: Hyperledger Fabric Endorsement Policy Design | Clickmasters
Meta description: How to design Hyperledger Fabric endorsement policies: chaincode, collection and key-level rules, multi-org approval matrices, testing and fixes.
URL: /blogs/hyperledger-fabric-endorsement-policy-design
Primary keyword: Hyperledger Fabric endorsement policy
Research: 00-research-report.md and 06-fact-check-and-evidence.md (this folder). Code: code/ (compiled and tested).
-->

# Hyperledger Fabric Endorsement Policy Design for Multi-Org Networks

A Hyperledger Fabric endorsement policy says which organizations' peers must execute a transaction and sign the result before every peer on the channel will accept it as valid. In a network shared by competitors, suppliers, banks or care providers, that rule decides something quite precise: **which set of organizations would have to collude to write a false record.**

Most guides stop at the syntax: `AND`, `OR`, `OutOf`. The hard part is the step before the syntax, turning "the buyer must confirm delivery" or "both banks must agree the obligation" into rules that are technically correct, that survive an organization joining or leaving, and that don't stall routine work when one partner's peer is down. This guide is about that step.

It is written for solution architects, chaincode developers and consortium technical leads. The policy syntax and lifecycle commands were checked against the current Fabric documentation (the 2.5 LTS and 3.x releases share the same chaincode lifecycle). The Go examples compile and their tests pass against fabric-chaincode-go v2 and fabric-gateway v1.13. Scenarios are illustrative, not descriptions of client projects.

---

## What Is an Endorsement Policy in Hyperledger Fabric?

On Fabric, a client application doesn't write to the ledger directly. It sends a transaction proposal to peers of selected organizations. Each of those **endorsing peers** runs the chaincode (Fabric's name for a smart contract) against its own copy of the ledger, without changing anything, and signs the result: the keys it read, with their versions, and the keys it would write. That signed result is an **endorsement**.

The endorsement policy is the rule every peer later applies to decide whether a transaction collected the right endorsements. If it didn't, the transaction is still recorded in the block, but marked invalid, and its writes are never applied.

Three properties make endorsement useful between organizations that don't fully trust each other:

- **Independent execution.** Each required organization runs the chaincode on its own infrastructure. A single organization running modified chaincode can't produce a write that satisfies a policy requiring a second organization.
- **Independent validation.** Every peer on the channel, not only the endorsers, checks the policy before applying a transaction.
- **A tunable trust threshold.** The policy is the smallest group of organizations whose peers must agree. Choosing it is a trust decision, not a configuration detail.

### Endorsement vs authentication vs authorization

These three are often blurred, and the confusion causes most design errors:

| Question | Mechanism in Fabric | Who enforces it |
|---|---|---|
| **Authentication:** is this identity real? | X.509 certificates issued by each organization's certificate authority and recognized through its MSP | Peers and orderers, on every signed message |
| **Authorization:** may this identity call this function on this record? | Chaincode logic that checks the caller's MSP ID or certificate attributes; channel ACLs for system resources; collection read and write rules | Your chaincode and the channel configuration |
| **Endorsement:** did the right organizations execute it and agree on the result? | Endorsement policies at chaincode, collection or key level | Every peer at validation time |

An endorsement policy that requires the buyer's peer does **not** mean the buyer, as a business, approved anything. It means the buyer's peer ran the same chaincode and got the same result. The peer doesn't consult the buyer's ERP or ask a person. If "the buyer approves" is a business requirement, model it as a transaction **submitted by a buyer identity**, check that identity in chaincode, and use the endorsement policy to make sure no other organization can fake that transaction on its own.

Nor does an endorsement establish legal consent, regulatory compliance or a person's identity. It is technical evidence that specific organizations' peers executed specific code and agreed on its result.

---

## How Hyperledger Fabric Transaction Endorsement Works

Fabric uses an **execute-order-validate** flow. The three phases are separate, and each catches different failures:

1. **Proposal.** The client application, holding an identity issued by its organization, sends a signed transaction proposal. With the Fabric Gateway (Fabric 2.4 and later), it sends the proposal to one gateway peer, which works out the endorsers.
2. **Simulation.** Endorsing peers execute the chaincode against their current world state. Nothing is written. Each peer records a read-write set.
3. **Endorsement.** Each endorsing peer signs its proposal response and returns it.
4. **Assembly.** The gateway (or, in older SDKs, the client) checks that the responses match and packs them into a transaction.
5. **Ordering.** The ordering service puts transactions into blocks. It doesn't execute chaincode or check endorsement policies.
6. **Validation.** Every peer on the channel checks each transaction in the block: are the endorsements valid signatures that satisfy every applicable policy, and are the versions in the read set still current? A failure marks the transaction invalid, for example with ENDORSEMENT_POLICY_FAILURE or MVCC_READ_CONFLICT.
7. **Commit.** Valid transactions' writes update the world state. Invalid transactions stay in the block as a record but change nothing.

The gateway doesn't need to be told the policy for each call. As the [Fabric Gateway documentation](https://hyperledger-fabric.readthedocs.io/en/latest/gateway.html) explains, it simulates the proposal once, collects the chaincode, collection and key-level policies the simulation touched, and asks the discovery service for an endorsement plan that satisfies all of them.

Two consequences matter for design. First, endorsement happens **before** ordering, so two transactions can both be endorsed against the same version of a key; only the first one in the block is committed, and the second fails with MVCC_READ_CONFLICT. Second, key-level policies are stored in the ledger, so the set of endorsers a transaction needs can depend on data and can change over time.

---

## The Three Levels of Endorsement Policy

Fabric lets you set endorsement requirements at three levels. Each one is narrower than the last, and the narrower one wins when it is present.

### Chaincode-level endorsement policies

The chaincode-level policy is part of the **chaincode definition**. Each organization approves it with the `approveformyorg` lifecycle command, and it takes effect when the definition is committed to the channel. It applies to every write by that chaincode that a narrower policy doesn't override.

You either write an explicit signature policy (`--signature-policy`) or point to a channel policy (`--channel-config-policy`). If you set neither, the definition uses the channel's `/Channel/Application/Endorsement` policy, which by default is `MAJORITY Endorsement`: more than half of the application organizations on the channel.

### Collection-level endorsement policies

A private data collection can carry its own `endorsementPolicy` in the collection configuration, which also lives in the chaincode definition. When it is set, writes to keys in that collection must satisfy it **instead of** the chaincode-level policy. This matters because, according to the [private data documentation](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html), an organization doesn't have to be a collection member to endorse a write-only transaction into it if the chaincode-level policy lets it. A collection-level policy closes that gap.

### State-based (key-level) endorsement policies

Chaincode can attach a policy to an individual key with `SetStateValidationParameter` (or `SetPrivateDataValidationParameter` for a key in a collection). From then on, any write to that key, including a change to its policy, must satisfy the key-level policy instead of the chaincode or collection policy. Setting it to nil returns the key to the broader policy.

Three validation rules, from the [endorsement policy documentation](https://hyperledger-fabric.readthedocs.io/en/latest/endorsement-policies.html), drive most designs:

- The **first** write of a key, and the first time a key-level policy is set on it, are checked against the chaincode or collection policy.
- After that, both value changes and policy changes are checked against the key's **current** key-level policy.
- If a transaction touches several keys with different policies, **all** of them must be satisfied.

### Comparison of the three levels

| | Chaincode-level | Collection-level | Key-level (state-based) |
|---|---|---|---|
| **Scope** | All writes by the chaincode on that channel | Writes to keys in one private data collection | One key, public or private |
| **Where it is configured** | Chaincode definition (`--signature-policy` or `--channel-config-policy`) | `endorsementPolicy` in the collection config JSON | Ledger metadata, set by chaincode at runtime |
| **Who changes it** | Channel members, through a new chaincode definition with the next sequence number | Same as chaincode-level | Chaincode logic, in a transaction that satisfies the key's current policy |
| **Good fit** | A baseline rule that suits most transactions | Private data shared by a subset of organizations | Assets whose responsible parties differ record by record or change over time |
| **Advantages** | Simple, visible, reviewed by every organization | Keeps endorsement inside the group that holds the data | Per-asset rules without one chaincode per relationship |
| **Operational considerations** | Explicit policies must be updated when members change; changes need lifecycle approvals | Can't rename a collection or change its `blockToLive`; endorsers should hold the data | Logic lives in code, so audit and testing matter more; the gateway resolves endorsers per transaction |

---

## Common Endorsement Policy Patterns

A signature policy combines principals of the form `'MSPID.role'` with `AND`, `OR` and `OutOf(n, ...)`, nested as deep as needed. The roles are `member`, `admin`, `client` and `peer`.

Use `peer` for endorsement wherever you can. A `member` principal is satisfied by **any** valid identity of that organization, including a client application's certificate, so a client could sign a "proposal response" without running a peer. The `peer` role restricts endorsement to peer identities. It requires Node OUs (identity classification) to be enabled in each organization's MSP, which is standard in current networks but worth confirming in older ones.

The expressions below are policy strings, the value you pass to `--signature-policy` or put in a collection's `signaturePolicy`. They use invented MSP IDs.

| Pattern | Policy expression | What it means |
|---|---|---|
| **AND** (both parties) | `AND('BuyerMSP.peer', 'SellerMSP.peer')` | One peer from each of the two organizations must endorse |
| **OR** (either party) | `OR('BuyerMSP.peer', 'SellerMSP.peer')` | Either organization's peer is enough on its own |
| **Out-of** (threshold) | `OutOf(2, 'SupplierMSP.peer', 'CarrierMSP.peer', 'BuyerMSP.peer')` | Any two of the three organizations |
| **Anchor plus one** | `AND('OperatorMSP.peer', OR('BankAMSP.peer', 'BankBMSP.peer'))` | The operator and at least one of the banks |
| **Majority** (implicit) | `MAJORITY Endorsement` via `--channel-config-policy` | More than half of the channel's application organizations, recalculated as members change |
| **Single organization** | `OR('RegistryMSP.peer')` | Only the registry's peers. Every write depends on one organization |

### Buyer and seller: a worked reading

`AND('BuyerMSP.peer', 'SellerMSP.peer')` means that neither organization can change the record alone, even with modified chaincode on its own peers. It doesn't say who may **start** the transaction; that is an authorization check in the chaincode. A sale might allow only a seller identity to call `CreateInvoice` and only a buyer identity to call `AcceptInvoice`, while both transactions still need both peers to endorse.

### Majority: implicit or explicit?

`MAJORITY Endorsement` is an implicit-meta policy: it counts the `Endorsement` sub-policy of every application organization on the channel. Fabric calculates the threshold as N/2 + 1 (integer division), so three organizations need two endorsements, four need three, and five need three. Because it adjusts automatically, adding a fourth organization to a three-organization channel **raises** the endorsements every default-policy transaction needs, from two to three. An explicit `OutOf(2, ...)` stays at two, but it never includes the newcomer until someone updates it.

---

## Designing Endorsement Policies for Real Business Workflows

The method below works for most consortium workflows. For each transaction, write down who **submits** it (authorization), whose **peers must endorse** it (endorsement), and which organizations the requirement protects against (the collusion threshold). Then pick the narrowest policy level that can express it.

### Transaction approval matrix for a multi-organization network

The matrix covers a logistics channel shared by suppliers, carriers, buyers and an insurer, with a separate bank-to-bank example. Every row is a design choice, not a Fabric default.

| Transaction | Who may submit (chaincode check) | Required endorsers | Policy level | Collusion needed to fake it | Failure if one party's peers are down |
|---|---|---|---|---|---|
| Create shipment | A supplier identity | Any 2 of supplier, carrier, buyer | Chaincode-level | Two organizations | Proceeds if the other two are up |
| Confirm pickup | The named carrier | That supplier and that carrier | Key-level | Both sides of the handover | Waits for the missing party |
| Confirm receipt | The named buyer | That carrier and that buyer | Key-level | Both sides of the handover | Waits for the missing party |
| Correct or dispute delivered record | Supplier or buyer | That supplier and that buyer | Key-level | Both commercial parties | Waits; dispute stays open |
| Update agreed price (private) | Supplier or buyer | Supplier and buyer only | Collection-level | Both commercial parties | Waits |
| Propose settlement | Initiating bank | Both banks | Collection-level | Both banks | Waits |
| Mark settled after payment | Operator identity | Operator and both banks | Key-level | All three | Waits |
| Change any policy above | Channel admins | `LifecycleEndorsement` approvals (majority by default) | Chaincode lifecycle | A majority of organizations | Change can't be committed |

Two rows show the pattern this guide recommends: authorization picks the **actor**, endorsement picks the **witnesses**. The carrier submits the pickup, but the supplier's peer must also execute and agree with it, so a carrier can't invent a pickup using a modified peer.

### Scenario A: Supply chain delivery confirmation

**Business requirement.** A supplier ships goods through a carrier to a buyer. Each custody handover must be confirmed by the party taking custody, and neither the supplier, carrier nor buyer may rewrite the shipment record alone. The channel has many suppliers and buyers, so the responsible organizations differ for every shipment.

**Participating organizations.** SupplierMSP, CarrierMSP, BuyerMSP, plus others on the channel (an insurer, other suppliers) who must not be needed for routine shipments.

**Required approvals.** Creation by the supplier; pickup confirmed by the carrier with the supplier's agreement; receipt confirmed by the buyer with the carrier's agreement.

**Appropriate policy level.** A chaincode-level policy can't name "this shipment's carrier", so per-shipment rules belong at **key level**. Each handover sets the policy for the next one:

| State of the shipment key | Key-level policy for the next write | Next legitimate transaction |
|---|---|---|
| CREATED | AND(supplier peer, carrier peer) | Carrier confirms pickup |
| IN_TRANSIT | AND(carrier peer, buyer peer) | Buyer confirms receipt |
| DELIVERED | AND(supplier peer, buyer peer) | Correction or dispute by the commercial parties |

The excerpt below implements that pattern with the Go `statebased` package. It is a teaching example, not production chaincode: real chaincode also needs input validation, events, a dispute path and tests against a running network. Our [Go chaincode development](/services/smart-contract-development) work starts from this kind of state model.

```go
// Builds an all-of policy: one peer from every listed organization.
// RoleTypePeer requires Node OUs to be enabled in each organization's MSP.
func handoverPolicy(mspIDs ...string) ([]byte, error) {
	ep, err := statebased.NewStateEP(nil)
	if err != nil {
		return nil, err
	}
	if err := ep.AddOrgs(statebased.RoleTypePeer, mspIDs...); err != nil {
		return nil, err
	}
	return ep.Policy()
}

// save writes the record and the key-level policy for its next write.
func (c *ShipmentContract) save(ctx contractapi.TransactionContextInterface,
	s *Shipment, nextEndorsers ...string) error {
	b, err := json.Marshal(s)
	if err != nil {
		return err
	}
	if err := ctx.GetStub().PutState(s.ID, b); err != nil {
		return err
	}
	ep, err := handoverPolicy(nextEndorsers...)
	if err != nil {
		return err
	}
	return ctx.GetStub().SetStateValidationParameter(s.ID, ep)
}

// ConfirmPickup: authorization picks the actor (the named carrier);
// the key-level policy set at creation, AND(supplier, carrier), picks
// the witnesses. The next write needs the carrier and the buyer.
func (c *ShipmentContract) ConfirmPickup(
	ctx contractapi.TransactionContextInterface, id string) error {
	s, err := c.get(ctx, id)
	if err != nil {
		return err
	}
	caller, err := ctx.GetClientIdentity().GetMSPID()
	if err != nil {
		return err
	}
	if caller != s.CarrierMSP || s.Status != "CREATED" {
		return fmt.Errorf("pickup not allowed for %s in status %s",
			caller, s.Status)
	}
	s.Status = "IN_TRANSIT"
	return c.save(ctx, s, s.CarrierMSP, s.BuyerMSP)
}
```

**Design considerations.**

- The **creation** write can't be protected by the key-level policy, because the key doesn't exist yet. It is checked against the chaincode-level policy. In this example that is "any two of three", so two colluding organizations could create a fake shipment. If that's unacceptable, use a two-step pattern: the supplier creates a PROPOSED record whose key-level policy is AND(supplier, buyer), and the buyer accepts it.
- `statebased` always builds an all-of policy over the organizations you add. For "any two of three" at key level, build the policy yourself (the fabric-samples asset-transfer-sbe sample shows an N-out-of helper).
- Each organization should run at least two endorsing peers. A policy names organizations, not peers, so any one healthy peer of each required organization will do.

**Failure cases.** The carrier's peers are down: the buyer can't confirm receipt, by design. The supplier confirms pickup instead of the carrier: the chaincode's caller check rejects it during simulation, before anything is ordered. A client forces endorsement from the carrier only: the transaction is ordered and then invalidated with ENDORSEMENT_POLICY_FAILURE. Two buyers' clients confirm receipt of the same shipment in one block: the second fails with MVCC_READ_CONFLICT.

### Scenario B: Inter-organizational financial settlement

**Business requirement.** Bank A owes Bank B under a bilateral obligation. Bank A proposes a settlement; Bank B verifies it against its own records; an operator that runs the network records the outcome once the payment has gone through the banks' existing payment rails. Other banks on the channel must not see the amount.

**Participating organizations.** BankAMSP, BankBMSP, OperatorMSP and other member banks.

**Required approvals.** The proposal and acceptance need both banks. Marking it settled needs the operator and both banks.

**Appropriate policy level.** The obligation's details go in a **bilateral private data collection** for Bank A and Bank B, with a collection-level policy of `AND('BankAMSP.peer', 'BankBMSP.peer')`. A public status key carries no amount and has a key-level policy that adds the operator for the "settled" step.

**Design considerations.**

- Bank B's endorsement proves that Bank B's peer computed the same result from the same ledger data. It doesn't prove that Bank B's treasury agreed. Acceptance should be a separate transaction submitted by a Bank B identity, which the chaincode checks.
- Chaincode must be deterministic. It can't call a payment system or read the clock during simulation, so "payment completed" arrives as a transaction from the operator, backed by evidence held off-chain.
- A dozen bilateral collections in one chaincode definition get hard to manage. Beyond a handful of counterparties, consider key-level policies on private keys (`SetPrivateDataValidationParameter`) in fewer, larger collections, or separate channels.
- Accountability for settlement, reporting and outages stays with each bank and the operator's agreements. Our guide to [blockchain consortium governance for banks](/blogs/blockchain-consortium-governance-for-banks) covers that side.

**Failure cases.** Bank B's peers are unavailable at month end: nothing settles, so endorsement-peer availability belongs in the consortium's service levels. The bilateral collection's `requiredPeerCount` can't be met because the other bank's peers are unreachable: endorsement fails before ordering. An organization outside the collection tries to endorse: the collection-level policy rejects it at validation.

### Scenario C: Healthcare data exchange

**Business requirement.** A provider registers a reference to a clinical document (a hash and a pointer to the record held in the provider's own system) so that an authorized partner, such as a referral hospital, can verify that what it later receives is unchanged. Only permitted participants may update the reference, and the clinical content itself stays off the shared ledger.

**Participating organizations.** ClinicMSP, HospitalMSP, and possibly a health information exchange operator.

**Required approvals.** The provider that created the reference must endorse every change to it; the receiving hospital endorses updates that affect it.

**Appropriate policy level.** A collection for the clinic–hospital pair, holding the pointer and metadata, with a collection-level policy, and key-level policies where a record's responsible provider can change. A collection definition might look like this:

```json
[
  {
    "name": "referralDetails",
    "policy": "OR('ClinicMSP.member', 'HospitalMSP.member')",
    "requiredPeerCount": 1,
    "maxPeerCount": 2,
    "blockToLive": 0,
    "memberOnlyRead": true,
    "memberOnlyWrite": true,
    "endorsementPolicy": {
      "signaturePolicy": "AND('ClinicMSP.peer', 'HospitalMSP.peer')"
    }
  }
]
```

The distribution `policy` says which organizations receive the private data; it uses `member` because it describes data access, not endorsement. `blockToLive: 0` keeps the private data until it is purged. A finite value, or `PurgePrivateData` (Fabric 2.5 and later), removes it from peers, though the hash on the public ledger remains.

**Design considerations.**

- Don't put protected health information on a ledger, even in a collection. Private data is copied to every member organization's peers and is hard to erase everywhere. A pointer and a hash are usually enough.
- A patient's consent to share is an authorization rule, enforced in the application and the chaincode, not an endorsement. Our article on [patient consent management on blockchain](/blogs/patient-consent-management-blockchain) covers that pattern.
- Endorsement doesn't make a design compliant with health privacy law. Compliance depends on the whole system, contracts and operations.

**Failure cases.** The client passes record details in the transient field, and the gateway can't find endorsers inside the collection that satisfy the policy: the gateway returns an error rather than sending the data to unauthorized organizations. The hospital rereads data after the clinic updated it: it sees the new version only after commit, so applications should wait for commit status.

---

## Endorsement Policies and Private Data Collections

A private data collection is **not** a separate channel. Every organization on the channel receives the transaction and a **hash** of the private data, which is endorsed, ordered and written to every peer's ledger. The data itself is sent peer to peer, through gossip, only to peers of member organizations. The ordering service never sees it.

That gives you a useful property: any channel member can later check, using the hash, that a party presenting the data is presenting the original. It also leaves visible metadata: non-members can see that a transaction touched the collection, when, and which public keys changed.

Endorsement and data access interact in three places:

- **Endorsers need the data.** A peer that has to read private data during simulation must belong to a member organization. The collection's distribution policy should therefore include every organization its endorsement policy requires.
- **Writes can come from non-members.** Without a collection-level policy, an organization outside the collection can endorse write-only transactions if the chaincode-level policy lets it. Set an `endorsementPolicy` on the collection, and `memberOnlyWrite` if only member clients should write.
- **The gateway protects transient data.** When the proposal carries private data in the transient field, the gateway endorses only with collection members. If those members can't satisfy the policy, the client must name endorsing organizations explicitly, or the design needs changing.

| | Private data collection | Separate channel |
|---|---|---|
| What non-members see | Transactions, hashes, timing | Nothing; they aren't on the channel |
| Chaincode | Shared with the rest of the channel | Deployed and approved separately per channel |
| Endorsement rules | Collection-level or key-level policies | Their own chaincode definitions |
| Data removal | `blockToLive` and `PurgePrivateData` remove private data from peers; hashes stay | Channel ledger is permanent for its members |
| Membership changes | New chaincode definition with updated collection config | Channel configuration update |
| Choose it when | A subset of a shared workflow is confidential | The whole workflow, including its existence, must be hidden |

---

## How to Design an Endorsement Policy Step by Step

1. **Identify the business transaction.** One row per state change ("confirm receipt"), not per chaincode function. A function that does two business things often needs splitting.
2. **Identify the organizations involved.** Separate the organizations whose interests the record affects from the ones that merely share the channel.
3. **Define who can propose it.** This is authorization: the MSP IDs, roles or certificate attributes your chaincode will check against the caller.
4. **Identify which organizations must endorse it.** Ask which organizations would lose if the record were false. At least one of them, other than the actor, usually belongs in the policy.
5. **Decide the scope.** Does the rule apply to all chaincode state, one collection, or individual keys whose parties change? Choose the narrowest level that expresses it.
6. **Define the policy.** Write it as an expression and read it back as "these organizations would have to collude". Check what happens when each required organization is offline.
7. **Configure the network and chaincode.** Node OUs for the `peer` role, the chaincode definition, collection configuration, and key-level logic. This is the infrastructure side of a [Hyperledger Fabric network setup](/services/hyperledger-fabric-network-setup).
8. **Test approval and rejection.** Every row needs a passing test and at least one test that must fail for the right reason (see the testing section below).
9. **Document governance and change procedures.** Record who can propose a policy change, how many organizations must approve it, and how it is rolled out. Our [enterprise blockchain governance](/services/enterprise-blockchain-governance) work turns those decision rights into written procedures.
10. **Monitor as membership evolves.** Review the matrix whenever an organization joins, leaves, merges or changes its role, and track invalid-transaction rates by validation code.

### Chaincode-level configuration example

Each organization approves the same definition, including the same policy and collection file. The values here are placeholders:

```bash
peer lifecycle chaincode approveformyorg \
  -o orderer.example.com:7050 --tls --cafile "$ORDERER_CA" \
  --channelID logistics --name shipment --version 1.0 \
  --package-id "$PACKAGE_ID" --sequence 1 \
  --signature-policy "OutOf(2, 'SupplierMSP.peer', 'CarrierMSP.peer', 'BuyerMSP.peer')" \
  --collections-config ./collections.json

peer lifecycle chaincode checkcommitreadiness \
  --channelID logistics --name shipment --version 1.0 --sequence 1 \
  --signature-policy "OutOf(2, 'SupplierMSP.peer', 'CarrierMSP.peer', 'BuyerMSP.peer')" \
  --collections-config ./collections.json --output json
```

To change the policy later, every organization approves a new definition with `--sequence 2` and the new policy, then one administrator commits it. The chaincode package doesn't need reinstalling. Committing needs approvals that satisfy the channel's `LifecycleEndorsement` policy, which is a majority of organizations by default, whatever the chaincode's own endorsement policy says.

---

## Common Endorsement Policy Design Mistakes

- **Requiring too many organizations for routine transactions.** `AND` across five organizations turns every outage, maintenance window and slow peer into a stopped business process. Keep all-party rules for high-impact changes and use the counterparties for routine ones.
- **Making every transaction depend on a single organization.** `OR('OperatorMSP.peer')` turns a shared ledger into one company's database with extra steps. The operator can write anything, and nobody else's peers check it.
- **Using overly broad rules.** An `OR` across every member means any one organization can write any record. That is rarely what a consortium agreed to, even if it makes testing easy.
- **Using `member` where you mean `peer`.** A client certificate can satisfy a `member` principal. Restrict endorsement to peers.
- **Confusing collection membership with endorsement.** Distribution policy decides who receives the data; endorsement policy decides who must sign writes. Without a collection-level policy, a non-member can endorse a write into the collection.
- **Forgetting explicit policies when membership changes.** An explicit signature policy doesn't include a new organization, which can query but can't endorse until the policy is updated. An organization that left keeps appearing in policies, and an `AND` that names it can never be satisfied again.
- **Ignoring the lifecycle policy.** The rule for changing a chaincode definition (`LifecycleEndorsement`) is separate from the endorsement policy. A network where two organizations endorse every transaction can still need a majority of five to change anything.
- **Not planning for endorsement mismatches.** Non-deterministic chaincode (clock reads, random values, map iteration order, external calls) produces different results on different peers, so endorsements never match.
- **Treating endorsement as access control.** Endorsement doesn't stop an organization's client from calling a function. If only buyers may confirm receipt, the chaincode must check the caller.

---

## Testing and Troubleshooting Endorsement Policies

### What the common failures look like

| Symptom | Likely cause | Where to look |
|---|---|---|
| Endorsement error before ordering; responses differ | Non-deterministic chaincode, or peers running different chaincode packages | Compare package IDs on each peer; review chaincode for time, randomness, map order and external calls |
| Transaction ordered, then invalid with ENDORSEMENT_POLICY_FAILURE | Endorsements don't satisfy a chaincode, collection or key-level policy, or an endorser lacks the required role | Read the key's validation parameter, the committed definition and each endorser's certificate OU |
| MVCC_READ_CONFLICT | Another transaction changed a key this one read, in an earlier block or earlier in the same block | Hot keys, retries without re-simulation, batch jobs updating the same records |
| `commit` fails though everyone "approved" | Approvals differ in policy string, collection file, version or sequence, or there aren't enough for `LifecycleEndorsement` | `checkcommitreadiness --output json` shows each organization's approval for the exact parameters |
| Private data writes fail or endorsers can't be found | Endorsing organizations aren't collection members, or `requiredPeerCount` can't be met | Collection config, gossip anchor peers, the gateway's endorser selection |
| A new organization can query but its transactions fail | It isn't named in an explicit policy | The committed chaincode definition and key-level policies |

### Negative testing

The most useful test of an endorsement policy is one that should fail. With the Fabric Gateway client you can restrict endorsement to chosen organizations, which lets you prove that an under-endorsed transaction is rejected:

```go
// The key-level policy for this step needs carrier AND buyer, so forcing
// endorsement by the carrier alone must fail at commit.
func expectPolicyFailure(contract *client.Contract, shipmentID string) error {
	_, err := contract.Submit("ConfirmReceipt",
		client.WithArguments(shipmentID),
		client.WithEndorsingOrganizations("CarrierMSP"),
	)
	var commitErr *client.CommitError
	if errors.As(err, &commitErr) &&
		commitErr.Code == peer.TxValidationCode_ENDORSEMENT_POLICY_FAILURE {
		return nil // rejected as designed
	}
	return fmt.Errorf("expected ENDORSEMENT_POLICY_FAILURE, got: %v", err)
}
```

According to the gateway documentation, a transaction endorsed by organizations that don't satisfy the policy can still be ordered, and is then invalidated by every peer, recorded in the ledger without changing state. Your test asserts that outcome, not just "an error happened".

### Endorsement policy testing checklist

- Every row of the approval matrix has a passing test with the intended submitter and endorsers.
- Every row has a failing test with each required organization left out in turn.
- Each restricted function rejects callers from the wrong organization during simulation.
- Policies use `peer`, and a client certificate can't satisfy them.
- First writes of new keys are tested against the chaincode or collection policy, not only later updates.
- Two conflicting transactions in one block produce one success and one MVCC_READ_CONFLICT.
- Private data tests cover member and non-member endorsers, transient data, and `requiredPeerCount` with a peer down.
- A policy change through a new sequence number is rehearsed on a staging channel, including approval mismatches.
- The test network includes an organization joining and one leaving, with policies checked afterwards.
- Chaincode is checked for determinism: the same proposal on two peers gives identical read-write sets.

---

## From Policy Design to Production Fabric Infrastructure

An endorsement policy is only as reliable as the infrastructure that enforces it. Production networks need:

- **Organization MSPs** with Node OUs enabled, so the `peer`, `client` and `admin` roles mean what the policies assume, plus a certificate revocation process.
- **Peers** in each endorsing organization: at least two per organization, sized for simulation load, with state databases and private data stores backed up.
- **Channel policies**: `Readers`, `Writers`, `Admins`, `Endorsement` and `LifecycleEndorsement`, plus ACLs for system resources, set deliberately rather than left at defaults.
- **Chaincode lifecycle** procedures: who packages, who reviews, how each organization approves, and how sequence numbers are tracked.
- **Endorsement policy definitions** kept in version control next to the approval matrix that justifies them.
- **Private data collection configuration**, including distribution, endorsement, `requiredPeerCount`, retention and purge rules.
- **Client application integration** through the Fabric Gateway, handling endorsement errors, commit status, and retries that re-simulate.
- **Monitoring and audit**: invalid transactions by validation code, endorsement latency per organization, and approvals pending for each chaincode definition.
- **Runbooks** for adding and removing organizations, rotating certificates, changing policies and recovering a failed peer.

ClickMasters can help at each layer. We handle [Fabric MSP, channel and peer configuration](/services/hyperledger-fabric-network-setup) for production networks. We build [chaincode with state-based endorsement](/services/smart-contract-development), and its tests, in Go. And we turn the approval matrix into [consortium decision rights and change procedures](/services/enterprise-blockchain-governance) that members sign off. Many projects start with a short design review of the approval matrix before any code is written.

---

## Frequently Asked Questions

### How do endorsement policies work in Hyperledger Fabric?
Endorsing peers run the chaincode and sign the result. After ordering, every peer checks that the signatures satisfy the applicable chaincode, collection and key-level policies; transactions that fail are marked invalid and change nothing.

### How do I configure an endorsement policy in Hyperledger Fabric?
Set the chaincode-level policy when each organization approves the chaincode definition, with `--signature-policy` or `--channel-config-policy`. Add `endorsementPolicy` to a collection's configuration for private data, and call `SetStateValidationParameter` from chaincode for key-level rules.

### What is the difference between chaincode-level and collection-level endorsement?
A chaincode-level policy covers every write by that chaincode. A collection-level policy covers writes to one private data collection and overrides the chaincode-level policy there, so endorsement can stay within the organizations that hold the data.

### How do multiple organizations approve transactions in Hyperledger Fabric?
Their peers each execute the transaction and sign the result, as many as the endorsement policy requires. Business approval by a specific organization is modeled as a transaction that organization submits, which the chaincode authorizes.

### What happens to the endorsement policy when an organization joins the channel?
`MAJORITY Endorsement` and other implicit policies include it automatically and may raise the threshold. Explicit signature policies don't: members must approve and commit a new chaincode definition, and key-level policies change only through chaincode.

---

## Related Guides and Services

- [How to set up Hyperledger Fabric](/howto/how-to-set-up-hyperledger-fabric): a test network to try these policies on.
- [Hyperledger Fabric vs Ethereum](/comparison/hyperledger-fabric-vs-ethereum): when a permissioned ledger fits better than a public chain.
- [Enterprise blockchain governance process](/process/enterprise-blockchain-governance): membership, decision-making and upgrade governance for consortiums.
- [Enterprise blockchain integration](/blogs/enterprise-blockchain-integration): connecting chaincode events to ERP and legacy systems.
- [Hire Hyperledger Fabric developers](/hire/hire-hyperledger-fabric-developer): dedicated Fabric engineers for your team.

---

## Review Your Network's Approval Rules

Bring your transaction list and member organizations. In a free 30-minute call we'll sketch the approval matrix, flag single-organization dependencies and all-party bottlenecks, and suggest which rules belong at chaincode, collection or key level.

**[Book a Free Strategy Call](/contact)**

---

## Sources

- Hyperledger Fabric documentation: [Endorsement policies](https://hyperledger-fabric.readthedocs.io/en/latest/endorsement-policies.html), [Policies](https://hyperledger-fabric.readthedocs.io/en/latest/policies/policies.html), [Private data](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html), [Private data architecture and collection configuration](https://hyperledger-fabric.readthedocs.io/en/latest/private-data-arch.html), [Fabric chaincode lifecycle](https://hyperledger-fabric.readthedocs.io/en/latest/chaincode_lifecycle.html), [Transaction flow](https://hyperledger-fabric.readthedocs.io/en/latest/txflow.html), [Fabric Gateway](https://hyperledger-fabric.readthedocs.io/en/latest/gateway.html), [Membership Service Providers](https://hyperledger-fabric.readthedocs.io/en/latest/msp.html), [Access control lists](https://hyperledger-fabric.readthedocs.io/en/latest/access_control.html), [Blockchain network concepts](https://hyperledger-fabric.readthedocs.io/en/latest/network/network.html)
- Go packages: [fabric-chaincode-go statebased](https://pkg.go.dev/github.com/hyperledger/fabric-chaincode-go/v2/pkg/statebased) and [fabric-gateway client](https://pkg.go.dev/github.com/hyperledger/fabric-gateway/pkg/client)
- Sample: [fabric-samples asset-transfer-sbe](https://github.com/hyperledger/fabric-samples/tree/main/asset-transfer-sbe)

*This guide is general technical information, current to 18 December 2026. Check the documentation for the Fabric release you run before deploying.*
