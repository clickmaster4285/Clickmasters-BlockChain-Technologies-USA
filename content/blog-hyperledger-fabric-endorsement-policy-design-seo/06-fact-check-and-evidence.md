# Fact check and evidence

Checked 18 Dec 2026. Current Fabric releases on GitHub: v3.1.5 and v2.5.17 (LTS). Docs at `/en/latest/`.

| Claim in the post | Source | Status |
|---|---|---|
| Signature policy syntax AND / OR / OutOf; roles member, admin, client, peer | endorsement-policies.html; policies.html | Verified |
| `peer` role requires identity classification (Node OUs) and restricts endorsement to peers | endorsement-policies.rst ("one can use the PEER role to restrict endorsement to only peers") | Verified |
| A `member` principal can be satisfied by any valid identity of the org (including clients) | Policy principal semantics in policies.html (member = any identity of the MSP); conclusion is ours | Reasoned from docs |
| Default chaincode policy is `/Channel/Application/Endorsement` = `MAJORITY Endorsement` | endorsement-policies.html; configtx sample in policies.html | Verified |
| MAJORITY threshold = N/2 + 1 (integer division) | fabric/common/policies/implicitmeta.go line 52 | Verified in source |
| New org is auto-included in default implicit policy; explicit `--signature-policy` must be updated; new org can query but not endorse | endorsement-policies.html | Verified |
| LifecycleEndorsement default majority; separate from the chaincode endorsement policy | chaincode_lifecycle.html; endorsement-policies.html | Verified |
| Changing a policy needs a new definition with incremented sequence; no reinstall | chaincode_lifecycle.html | Verified |
| `checkcommitreadiness` shows per-org approval | chaincode_lifecycle.html | Verified |
| Collection `endorsementPolicy` (signaturePolicy or channelConfigPolicy) overrides chaincode-level for collection writes | private-data-arch.html; gateway.md | Verified |
| Non-members can endorse write-only transactions into a collection when the chaincode-level policy allows | private-data.html | Verified |
| Hash of private data goes on every peer's ledger; data gossiped to members only; orderer doesn't see it | private-data.html | Verified |
| Collection name and `blockToLive` can't be updated | private-data-arch.html | Verified |
| `PurgePrivateData` from Fabric 2.5 (capability V2_5) | private-data-arch.html | Verified |
| Key-level policy overrides chaincode/collection; first set checked against chaincode/collection ep; then key-level ep; nil reverts; all policies of touched keys must be satisfied | endorsement-policies.rst lines 276–296 | Verified |
| `SetStateValidationParameter`, `SetPrivateDataValidationParameter` signatures | fabric-chaincode-go shim/interfaces.go | Verified |
| `statebased.NewStateEP`, `AddOrgs(RoleTypePeer, …)`, `Policy()`; policy built is N-of-N (all listed orgs) | fabric-chaincode-go pkg/statebased/statebasedimpl.go; our test confirms 2-of-2 | Verified + tested |
| Validation codes ENDORSEMENT_POLICY_FAILURE (10), MVCC_READ_CONFLICT (11) | fabric-protos-go-apiv2 peer/transaction.pb.go | Verified |
| Invalid transactions stay in the block, marked invalid, no state change | txflow.html; gateway.md | Verified |
| Gateway simulates, collects policies (ChaincodeInterest), asks discovery for an endorsement plan | gateway.md | Verified |
| Gateway restricts endorsers to collection members for transient data, errors if the policy can't be met | gateway.md | Verified |
| `WithEndorsingOrganizations`; under-endorsed tx may be ordered and then invalidated | fabric-gateway pkg/client/proposalbuilder.go; gateway.md | Verified |
| `CommitError.Code` is a `peer.TxValidationCode` | fabric-gateway pkg/client/errors.go | Verified |

## Code verification

- `code/shipment.go.txt` + `code/shipment_test.go.txt`: Go 1.27.5, fabric-chaincode-go/v2 (pseudo-version required by contract-api v2.2.4), fabric-contract-api-go/v2 v2.2.4. `go vet`, `go build` and `go test` all pass. The test checks that the handover policy decodes to a 2-of-2 rule over the expected MSP IDs.
- `code/negative_test_gateway.go.txt`: fabric-gateway v1.13.0. `go vet` and `go build` pass. It isn't run against a live network.
- `code/collections.json.txt`: valid JSON; field names match private-data-arch.html.
- Not verified on a running Fabric network: end-to-end behaviour of the scenarios. The article labels them illustrative.

## Claims deliberately not made

- No performance numbers for policies (only "more endorsers = more dependencies").
- No claim that endorsement establishes legal consent, compliance or identity.
- No client projects or certifications.
