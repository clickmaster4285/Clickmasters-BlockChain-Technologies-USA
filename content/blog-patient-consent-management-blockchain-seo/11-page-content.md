<!--
PAGE METADATA (for implementation — not visible copy)
Source: research in 02-competitor-research.md and 03-keyword-research.md; fact-check in 06-fact-check-and-evidence.md
Page type: blog post (guide for health IT architects, HIE and network leaders, privacy officers, digital health product teams), category Guides
SEO title: Patient Consent Management on Blockchain, Explained | ClickMasters
Meta description: Patient consent management on blockchain: the consent record, revocation, emergency access, member conflicts, FHIR Consent mapping and when not to use a ledger.
URL: /blogs/patient-consent-management-blockchain
Breadcrumb: Home › Blog › Patient Consent Management on Blockchain
Primary keyword: patient consent management blockchain; secondary: blockchain consent management healthcare, blockchain-based consent management, shared consent registry, dynamic consent blockchain, consent revocation blockchain, FHIR Consent blockchain, smart contract patient consent
Supports: /services/healthcare-data-exchange-blockchain (keeps "healthcare data exchange blockchain", development and solutions intent). Not targeted: healthcare blockchain development/solutions/company (/industries/blockchain-development-healthcare), on-chain vs off-chain storage (/comparison/on-chain-vs-off-chain-storage), HIPAA blockchain compliance (pillar FAQ).
Author: ClickMasters Blockchain Team · Published 12 December 2026
Code: TypeScript decision function, type-checked with tsc --strict and 14 assertions passing on Node 24.21 (copies in code/). Company claims: "since 2022" only. No client, deployment, certification or compliance claims. Not legal advice.
-->

# Patient Consent Management on Blockchain: A Shared Consent Registry

**Blockchain-based patient consent management means several independent healthcare organizations record each patient's consent decision in one shared, append-only registry, and every member checks that registry before it releases data. The ledger holds the consent state (scope, purpose, permit or deny, expiry, version), keyed by a network pseudonym. It does not hold the signed form or any clinical record. The value is that a revocation made at one organization applies at every other member on its next check, with a history nobody can quietly rewrite. The hard parts are not the blockchain: they are the consent rules, emergency access, conflicts between members and the privacy of the registry itself.**

This guide is for health IT architects, HIE and network leaders, privacy officers and digital health product teams in the US who are weighing a shared consent registry. It explains what "consent" means in US health data exchange, what a consent record should contain, how revocation and emergency access work, how to map entries to FHIR Consent, where the privacy traps are, and when a central consent service is the better choice. It includes a tested TypeScript example of the release decision a gateway makes.

> - **What goes on the ledger:** a network pseudonym, a scope code, purpose codes, permit / deny / revoked, an expiry, a version number and a keyed fingerprint of the signed form. Nothing that identifies the patient or describes their care.
> - **What a ledger adds:** one consent answer that no single member controls, revocations that reach every member, and a tamper-evident history of who recorded what.
> - **What it does not add:** it cannot recall data already released, it does not make anyone HIPAA compliant, and it does not decide what your consent rules should be.
> - **When to skip it:** if one trusted operator, such as your HIE, can hold the consent record for everyone, a conventional consent service is simpler and cheaper.

---

## What "Consent" Means in US Health Data Exchange

The word "consent" covers several different legal instruments in the US, and a registry has to know which one it is recording. Most failed designs treat them as one thing.

| Instrument | Where it comes from | When it is needed | What a registry records |
|---|---|---|---|
| No consent needed (treatment, payment, operations) | HIPAA Privacy Rule, [45 CFR 164.506](https://www.ecfr.gov/current/title-45/section-164.506) | Covered entities may use and disclose PHI for treatment, payment and health care operations without the patient's authorization | Nothing by law, but many HIEs add an opt-in or opt-out choice by policy or state law |
| HIPAA authorization | [45 CFR 164.508](https://www.ecfr.gov/current/title-45/section-164.508) | Uses not otherwise permitted, such as most marketing, sale of PHI and psychotherapy notes | Permit for a named purpose and recipient, with an expiry; revocable in writing |
| Patient-requested restriction | [45 CFR 164.522(a)](https://www.ecfr.gov/current/title-45/section-164.522) | Patient asks to limit use or disclosure; the provider must agree for disclosures to a health plan when the patient paid in full out of pocket | Deny for a purpose (payment, operations) and recipient type |
| Part 2 consent for substance use disorder records | [42 CFR Part 2](https://www.ecfr.gov/current/title-42/chapter-I/subchapter-A/part-2), consent rules at [§ 2.31](https://www.ecfr.gov/current/title-42/section-2.31) | Disclosure of records from a federally assisted SUD program; since the 2024 rule, one consent can cover all future treatment, payment and operations uses | Permit for the Part 2 scope, with purpose codes and any expiry |
| HIE or network participation choice | State law and the network's own policy | Whether a patient's records are listed and shared through the exchange at all | Opt-in or opt-out per patient and network |
| Research consent | The Common Rule and HIPAA research provisions | Use of identifiable data for research | Permit for research purpose, often per study |
| Consumer health data consent | State laws such as Washington's [My Health My Data Act](https://app.leg.wa.gov/RCW/default.aspx?cite=19.373) | Collection and sharing of consumer health data by businesses HIPAA does not cover, such as many health apps | Separate permits for collection and for sharing |

Two consequences follow for anyone designing a registry.

First, **a permit is not always required, but a deny can be binding**. For routine treatment between HIPAA covered entities, the registry may hold nothing at all, while an agreed restriction or a Part 2 consent limit must be honored by every member that receives the data.

Second, **consent is always about a scope and a purpose, never a patient in general**. "Patient 123 consents" means nothing. "Patient 123 permits disclosure of Part 2 records for treatment and payment, until 31 December 2027" is something a gateway can check.

The Part 2 change matters most for networks today. HHS's 2024 final rule lets a patient give a single consent for all future treatment, payment and operations uses, and the compliance date was 16 February 2026 ([HHS fact sheet](https://www.hhs.gov/hipaa/for-professionals/regulatory-initiatives/fact-sheet-42-cfr-part-2-final-rule/)). Organizations that receive Part 2 records now need to know, at the moment of release, whether such a consent is in force and has not been revoked. That is exactly the question a shared registry answers.

## Why Consent Breaks Between Organizations

Inside one hospital, consent is a field in the EHR. Between organizations, the same decision exists as several copies that drift apart:

- **Revocations do not travel.** A patient revokes a Part 2 consent at a treatment program. The program updates its own record; the HIE, the hospital and the health plan that received the earlier consent keep a copy that still says permit.
- **Nobody holds the master copy.** Each member keeps its own consent record, and none of the others will accept it as the authority.
- **The history is unverifiable.** When a complaint or audit asks "what did the consent say on 3 March, and who changed it?", each member can only show its own log, which the others cannot check.
- **Formats differ.** One member records a scanned PDF, another a FHIR Consent resource, a third a checkbox in a portal. A gateway cannot evaluate a PDF.

A 2026 systematic review of blockchain-based dynamic and revocable consent for secondary health data use found that blockchain frameworks can support consent lifecycles and immutable audit trails, but named the open problems: limited usability testing, difficulty propagating revocations in real time, interoperability gaps with clinical systems and tension with regulations such as the GDPR ([JMIR Medical Informatics, 2026](https://medinform.jmir.org/2026/1/e88536)). Most published systems, including the ConsentChain proof of concept for genomic data ([JMIR Medical Informatics, 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8600428/)), are prototypes rather than production networks. The sections below are about closing those gaps in a design that a regulated network could run.

## The Consent Record: What Each Entry Should Hold

A consent registry entry is a small, coded fact. It should be possible to evaluate it automatically, with no human reading free text.

| Field | Example | Why it is there |
|---|---|---|
| Network pseudonym | 32-byte keyed hash of the patient's network identifier | Lets members find the entry without the ledger revealing who the patient is |
| Scope code | `part2-sud`, `general`, `research-study-17` | Which records the decision covers |
| Purpose codes | `TREAT`, `HPAYMT`, `HOPERAT`, `HRESCH` (HL7 PurposeOfUse) | What the data may be used for |
| Status | permit, deny, revoked | The decision itself |
| Recipient class (optional) | `any-member`, `treating-provider`, `health-plan` | Who may receive, as a category, never a named facility |
| Effective and expiry dates | from 1 Jan 2026 to 31 Dec 2027 | Consent that lapses must stop working without anyone acting |
| Version | 4 | Detects conflicting updates and lets auditors see every earlier state |
| Form fingerprint | keyed hash of the signed consent document | Proves later that the form shown to an auditor is the one the entry refers to |
| Recorded by | the member's signing identity | Who is accountable for the entry |

**Record the consent state, not the consent document.** The signed form carries the patient's name, signature and often the reason for the consent, which can itself reveal a diagnosis. It stays with the organization that collected it, as a FHIR Consent resource or a scanned document in its own systems. The ledger stores only a keyed fingerprint, so a member can prove the form is unchanged without anyone being able to recover its contents.

**Use keyed hashes, not plain hashes.** A plain SHA-256 of a medical record number or a date of birth can be reversed by trying every possible value, because the space of such values is small. A keyed hash (for example HMAC-SHA-256 with a key held by the network operator or each member) cannot be reversed without the key. Our [healthcare data exchange blockchain](/services/healthcare-data-exchange-blockchain#what-belongs-on-chain-and-what-must-stay-off-chain) page lists every field that is safe on a ledger and every field that is not.

## How a Shared Consent Registry Works

A shared consent registry has four moving parts: the organizations that collect consent, a gateway in front of each member's FHIR server, the ledger, and the network rulebook.

1. **Collect.** A patient signs or changes a consent at any member: a clinic, a treatment program, a health plan or a patient portal. The member stores the signed form in its own systems.
2. **Record.** The member's gateway derives the network pseudonym, codes the scope and purposes, and writes a new entry version to the ledger, signed with the member's identity. The ledger's smart contract rejects entries that are malformed, already expired, or based on an out-of-date version.
3. **Replicate.** Every member node receives the new entry when the next block is committed. On a permissioned network this is typically a matter of seconds, set by the network's block interval.
4. **Check before release.** When any member is about to release records, for a FHIR query, an HIE request or a payer API call, its gateway reads the current entry for that pseudonym, scope and purpose, and decides. The decision, its reason and the consent version it relied on go into the member's audit log.
5. **Audit.** Auditors and privacy officers can see every version of the entry, who recorded it and when, and can match a signed form to its fingerprint.

The network rulebook, a legal agreement among the members, decides everything the code cannot: which members may record which scopes, what happens when there is no entry, how a patient revokes at any member, how conflicts are settled, and who may use emergency access. The registry enforces the rulebook; it does not replace it.

We cover the platform choice, the contract and the gateway integration as part of [shared consent registry development](/services/healthcare-data-exchange-blockchain#healthcare-blockchain-solutions-we-develop) for health networks. For a Fabric-based network, the [Hyperledger Fabric network setup](/services/hyperledger-fabric-network-setup) page covers channels, endorsement policies and private data collections.

## Revocation: What Happens When a Patient Withdraws Consent

Revocation is the main reason to share a consent registry, and the part where designs fail most often.

**What the ledger makes better.** A revocation recorded at any member creates a new entry version with status `revoked`. Every member's gateway sees it on its next read, so the treatment program, the HIE and the health plan all stop releasing under the old consent, without phone calls or fax confirmations. The earlier permit stays visible to auditors, so nobody can later claim it never existed or that it was revoked earlier than it was.

**What it cannot do.**

- **It cannot recall data already released.** Records disclosed under a valid consent before the revocation have left the ledger's reach. HIPAA reflects this: an authorization can be revoked in writing at any time, except to the extent the covered entity has already acted in reliance on it ([45 CFR 164.508(b)(5)](https://www.ecfr.gov/current/title-45/section-164.508)). Recipients' own obligations, such as Part 2's limits on redisclosure, still apply to what they hold.
- **It cannot be faster than the gateways' caches.** If a gateway caches consent reads for an hour, a revocation takes up to an hour to apply there. The rulebook should set a maximum read age, and gateways should refuse to rely on a read older than that.
- **It cannot reach systems that do not check.** A member that releases data through a path that bypasses the gateway, such as a manual records request or an old point-to-point interface, ignores the registry. Every release path has to be listed and routed through the check.

**Design rules that make revocation work.**

- The patient can revoke at any member, not only the one that collected the consent. Every member's gateway must be able to record a revocation for any scope it is allowed to touch.
- Revocation should never fail because of a version race. If two members try to update the same entry at once, the contract rejects the stale write, and the gateway retries with the new version; a revocation must always win that retry.
- The gateway that recorded the revocation should confirm to the patient when it was committed, so the patient has a date and time.
- Expiry is automatic revocation. An entry with an expiry date stops releasing at that time, with nobody needing to act.

## Emergency Access Without Breaking Consent

Clinicians need records in an emergency, sometimes when the patient cannot consent. US law already allows for this in several places. HIPAA permits disclosures for treatment without authorization, and Part 2 permits disclosure of SUD records to medical personnel to the extent necessary to meet a bona fide medical emergency in which the patient's prior written consent cannot be obtained ([42 CFR 2.51](https://www.ecfr.gov/current/title-42/section-2.51)). Part 2 requires the disclosing program to document such a disclosure.

A registry handles this with a documented override, often called break-glass access:

- **The rulebook defines which scopes allow an override**, who may invoke it (a clinician identity, not a system account) and what must be recorded: the clinician, the reason, the time and the consent version that was overridden.
- **The gateway releases and flags.** The release goes ahead, but the decision is marked as an emergency override in the member's audit log and, where the rulebook says so, as an event on the ledger, without clinical detail.
- **Every override is reviewed.** A privacy officer reviews each one after the fact. Overrides that do not meet the rules become a compliance matter, not a technical one.
- **Overrides work when the ledger is down.** A clinician in an emergency department should not lose access because a node is unreachable. The example below lets an override through even if the ledger read fails, while normal requests fail closed.

## When Members Disagree: Conflicts and Precedence

In a multi-member network, two members can record different decisions for the same patient and scope: a clinic records permit on Monday, a health plan's portal records deny on Tuesday. The ledger orders the writes; the rulebook says which one counts.

Common rules, in the order we would consider them:

- **Latest valid entry wins.** Each new version supersedes the last. This is simple, matches how patients expect consent changes to work, and is what the version check in the contract enforces.
- **Deny and revoke always win over permit when they arrive together.** If a permit and a revocation are submitted against the same version, the revocation is retried and committed; the permit has to be resubmitted against the new version, and its gateway shows the conflict to a person.
- **Only authorized members may record a scope.** The rulebook can say, for example, that only Part 2 programs and the HIE may record `part2-sud` entries. The contract enforces this with roles, so a payer's system cannot accidentally grant Part 2 consent.
- **Some scopes need a stronger form.** If a scope requires a signed written consent, the contract can refuse a permit that has no form fingerprint.

Conflicts that are not resolved by these rules, such as a dispute about whether a form was validly signed, go to people. The registry gives them one ordered history of what each member recorded, which is more than they would otherwise have.

## Mapping Ledger Entries to FHIR Consent

Members already use FHIR, so the registry should speak it. In FHIR R4, the Consent resource records a patient's choices: its `status` (draft, proposed, active, rejected, inactive or entered-in-error), its `scope` (for example patient-privacy, research or treatment), a base `provision` of type permit or deny, and nested provisions that narrow it by actor, action, purpose, security label, data class and period ([HL7 FHIR R4 Consent](https://hl7.org/fhir/R4/consent.html)).

| Ledger entry field | FHIR R4 Consent element | Notes |
|---|---|---|
| Status permit / deny | `provision.type` = permit / deny; `status` = active | The base decision |
| Status revoked | `status` = inactive | Withdrawn or lapsed consent must not be enforced as active; keep the resource for history |
| Purpose codes | `provision.purpose` (HL7 PurposeOfUse: TREAT, HPAYMT, HOPERAT, HRESCH, ETREAT) | Check whether your implementation guide restricts purpose constraints |
| Scope code | `scope`, `category` and `provision.securityLabel` (for example the HL7 ETH sensitivity code for substance use information) | The network's own scope codes map to these per the rulebook |
| Effective and expiry dates | `provision.period` | |
| Recorded by | `performer`, `organization` | Resolved off-chain from the member's signing identity |
| Form fingerprint | `sourceAttachment` or `sourceReference` points to the signed form; the fingerprint is computed from it | The form itself stays with the collecting member |
| Version | `meta.versionId` on the member's copy, plus the ledger version | |
| Network pseudonym | Not stored in FHIR | The member resolves it to its own `patient` reference off-chain |

FHIR R5 renamed the base decision to `Consent.decision`. US production systems still run R4, so map to R4 and keep the R5 change in mind for later upgrades.

Two practical points:

- **Profiles may restrict what you can express.** Some implementation guides constrain how purpose of use may be used in a Consent. Check the guides your members and their trading partners use before you design the scope and purpose codes.
- **The gateway also writes AuditEvent and Provenance.** Each release decision becomes an AuditEvent in the member's FHIR server, and each consent change can carry a Provenance resource. That lets privacy officers use the FHIR tooling they already have.

## The Gateway's Release Decision, in Code

This is the decision a member's gateway makes before releasing any record. It reads the ledger entry, then applies the network's rules in a fixed order: documented emergency first, then fail closed if the ledger cannot be read or the read is too old, then the opt-in or opt-out rule when there is no entry, then scope, expiry, status and purpose.

```ts
// Gateway release decision for a shared consent registry (teaching example).
// The gateway calls decide() before it releases any record over FHIR.

export type ConsentStatus = "permit" | "deny" | "revoked";

export interface ConsentEntry {
  status: ConsentStatus;
  version: number;
  scope: string; // e.g. "part2-sud", "general"
  purposes: string[]; // HL7 PurposeOfUse codes, e.g. ["TREAT", "HPAYMT"]
  expiresAt: number | null; // ms since epoch; null = no expiry
}

export type LedgerRead =
  | { ok: true; entry: ConsentEntry | null; readAt: number }
  | { ok: false; error: string };

export interface ReleaseRequest {
  scope: string;
  purpose: string;
  now: number;
  emergency?: { clinicianId: string; reason: string };
}

export interface NetworkPolicy {
  /** What to do when no entry exists for this scope: set by the rulebook. */
  noEntry: "release" | "withhold";
  /** Oldest ledger read the gateway may rely on, in ms. */
  maxReadAgeMs: number;
  /** Scopes where a documented emergency may override (rulebook and counsel decide). */
  emergencyScopes: string[];
}

export interface Decision {
  release: boolean;
  reason: string;
  consentVersion: number | null;
  emergencyOverride: boolean;
}

const result = (
  release: boolean,
  reason: string,
  consentVersion: number | null = null,
  emergencyOverride = false,
): Decision => ({ release, reason, consentVersion, emergencyOverride });

export function decide(read: LedgerRead, req: ReleaseRequest, policy: NetworkPolicy): Decision {
  const version = read.ok && read.entry ? read.entry.version : null;

  // 1. A documented emergency, in a scope the rulebook allows, releases and is flagged for review.
  if (req.emergency && policy.emergencyScopes.includes(req.scope)) {
    return result(true, "emergency-override", version, true);
  }

  // 2. Fail closed if the ledger cannot be read or the read is too old to trust.
  if (!read.ok) return result(false, "ledger-unavailable");
  if (req.now - read.readAt > policy.maxReadAgeMs) return result(false, "stale-read", version);

  const entry = read.entry;

  // 3. No entry: the network's opt-in or opt-out rule decides.
  if (entry === null) {
    return result(policy.noEntry === "release", "no-entry-" + policy.noEntry);
  }

  // 4. The entry must be about the same scope as the request.
  if (entry.scope !== req.scope) return result(false, "scope-mismatch", entry.version);

  // 5. Expired consent never releases, whatever it said.
  if (entry.expiresAt !== null && req.now >= entry.expiresAt) {
    return result(false, "expired", entry.version);
  }

  // 6. Deny and revoked withhold; permit releases only for a listed purpose.
  if (entry.status !== "permit") return result(false, entry.status, entry.version);
  if (!entry.purposes.includes(req.purpose)) {
    return result(false, "purpose-not-permitted", entry.version);
  }
  return result(true, "permit", entry.version);
}
```

We type-checked this with TypeScript in strict mode and ran 14 test cases on Node.js 24: permit with a listed and an unlisted purpose, deny, revoked, expired and not yet expired, scope mismatch, no entry under opt-in and opt-out rules, ledger unavailable, a stale read, and emergency overrides inside and outside an allowed scope. It is a teaching example, not production code: a real gateway also derives the pseudonym, authenticates the requester, applies the member's own access policy and writes the AuditEvent.

Three choices in it are deliberate:

- **It fails closed.** If the ledger cannot be read, or the last read is older than the rulebook allows, normal requests are refused. A consent registry that releases data when it cannot check consent is worse than none.
- **It returns a reason and a version.** Every decision says why, and which consent version it relied on, so the audit log can show it later.
- **Emergency access does not depend on the ledger.** It is limited to scopes the rulebook names, and it is always flagged.

The ledger side of this, a consent contract with versions, expiry and stale-write protection, is shown on our [healthcare data exchange](/services/healthcare-data-exchange-blockchain#what-belongs-on-chain-and-what-must-stay-off-chain) page. Our [smart contract development](/services/smart-contract-development) team tests and reviews contracts like it before any network relies on them.

## Privacy Traps in Consent Registries

A consent registry is designed to protect privacy, but a careless one leaks it. These are the traps we look for in every design review.

- **The entry itself reveals care.** A `part2-sud` scope next to a patient key tells every node that the patient has a substance use disorder record. Options include recording sensitive scopes only after the patient consents to being listed, using coarser scope codes, or keeping sensitive scopes on a private channel or private data collection that only authorized members can see.
- **Plain hashes of identifiers.** As above, a plain hash of a medical record number or a date of birth can be reversed. Use keyed pseudonyms and keep the key off the ledger.
- **One pseudonym across networks.** If the same pseudonym is used in two networks, the networks can link their records. Use a different key per network.
- **Free text.** A "reason" or "notes" field invites someone to type a diagnosis. Allow only coded values.
- **Wallets as identities.** Public addresses tied to patients link every consent and every transaction to one identity forever. In a permissioned registry, the patient does not need a wallet at all; members sign, and the patient acts through any member.
- **Deletion.** An append-only ledger cannot erase an entry, and state laws give some people deletion rights. Keep entries free of personal data so the question rarely arises, and choose a platform that can purge private data where the rulebook requires it: Hyperledger Fabric 2.5 added purging of private data collections ([Hyperledger Fabric docs](https://hyperledger-fabric.readthedocs.io/en/release-2.5/private-data/private-data.html)).

## When a Central Consent Service Is the Better Choice

A shared ledger is one way to hold a consent record. It is not always the best one. A central consent service, run by an HIE or one trusted operator with a database and a FHIR API, does the same job more simply when:

- one organization already holds the participation agreements and every member accepts it as the authority on consent;
- the network has a small number of members that all connect through the same HIE;
- the consents are routine opt-in or opt-out choices with no sensitive scopes that need separate governance;
- nobody needs to verify the consent history independently of the operator.

A shared ledger is worth its extra cost when:

- several independent organizations, such as several HIEs, health plans or research networks, must rely on the same consent record and none of them will let another hold the master copy;
- revocations must reach organizations that do not share an operator;
- regulators, auditors or members need to verify the consent history without trusting one party;
- the consents include sensitive scopes, such as Part 2, where getting revocation wrong carries real penalties.

If you are unsure, start with the rulebook and the consent data model. Both are needed either way, and they make the platform decision obvious. Our [healthcare blockchain development](/industries/blockchain-development-healthcare) page covers the wider range of healthcare use cases, and the [on-chain vs off-chain storage](/comparison/on-chain-vs-off-chain-storage) comparison explains the storage trade-offs in general terms.

## Design Checklist for a Consent Registry

Before building, a network should be able to answer each of these:

1. Which consent instruments will the registry record: HIPAA authorizations, restrictions, Part 2 consents, HIE participation choices, research consents, state-law consents?
2. What are the scope codes and purpose codes, and how do they map to FHIR Consent?
3. What happens when there is no entry: release (opt-out) or withhold (opt-in), per scope?
4. Which members may record which scopes, and which may revoke?
5. How does a patient revoke at any member, and how is the revocation confirmed to them?
6. What is the maximum age of a consent read a gateway may rely on?
7. Which scopes allow emergency override, who may invoke it, and who reviews it?
8. How are conflicts between members resolved, and who handles the ones the rules do not?
9. Which release paths exist at each member, and are all of them routed through the gateway?
10. How are pseudonyms derived, who holds the keys, and how are keys rotated?
11. Which scopes are too sensitive to list without the patient's consent to being listed?
12. What does the rulebook say about deletion, retention and leaving the network?
13. Who reviews the design for HIPAA, Part 2 and state law before go-live? (Counsel, not the developer.)

## Frequently Asked Questions

### What is blockchain-based patient consent management?

It is a shared registry, run on a permissioned blockchain, where several healthcare organizations record each patient's consent decisions as coded, versioned entries. Every member checks the registry before releasing data, so a change recorded at one member applies at all of them. The signed consent form and the patient's records stay off the ledger.

### Is patient consent stored on the blockchain?

The consent decision is, as a coded entry keyed by a network pseudonym. The consent document is not: the signed form stays with the organization that collected it, and the ledger holds only a keyed fingerprint so members can later prove the form has not changed.

### How does a patient revoke consent on a blockchain registry?

The patient tells any member, through a portal, a form or in person. That member's gateway writes a new version of the entry with status revoked. Every other member sees it on its next read and stops releasing under the old consent. Data already released before the revocation cannot be recalled, which matches how HIPAA treats revoked authorizations.

### Does a blockchain consent registry make an organization HIPAA compliant?

No. HIPAA compliance depends on each organization's policies, safeguards and agreements, not on a technology. A well-designed registry can help members honor restrictions, Part 2 consents and revocations consistently and keep a verifiable history, but it does not replace a privacy program or legal review.

### How do clinicians get records in an emergency?

Through a documented emergency override defined in the network rulebook. The gateway releases the records, records the clinician, reason and time, and flags the release for review by a privacy officer. Part 2 allows disclosure to medical personnel in a bona fide medical emergency when consent cannot be obtained, and requires the disclosure to be documented.

### Does a consent registry work with FHIR?

Yes. Each ledger entry maps to a FHIR R4 Consent resource: status, provision type permit or deny, purpose, security labels and period. Members keep the full Consent resource and the signed form in their own FHIR servers, and the gateway writes an AuditEvent for each release decision.

### Do patients need a crypto wallet to give consent?

Not in a permissioned registry. Members sign entries with their own identities, and patients give or revoke consent through any member, the way they do today. Giving patients wallets adds key-loss and linkability problems without improving consent.

### What is dynamic consent, and can a blockchain support it?

Dynamic consent lets people review and change their consent over time, often per study or per use, instead of signing once. A versioned registry supports it well, because every change is a new entry with a full history. The harder parts are the patient interface and making sure every data user checks the current entry before each use.

### Can a public blockchain be used for patient consent?

We do not recommend it. Even pseudonymous entries on a public chain can be linked and analyzed by anyone, forever. A permissioned network with known members, private channels for sensitive scopes and no personal data on-chain is the safer design.

### What does it cost to build a shared consent registry?

The cost depends on the number of members, the number of release paths each must route through the gateway, the platform, and how much of the rulebook has to be designed from scratch. The ledger contract is a small part of the work; gateways, FHIR integration, key management, testing with synthetic patients and governance take most of it. We scope it after a discovery phase rather than quote a range without knowing the network.

## Sources

- HHS, [Fact sheet: 42 CFR Part 2 final rule](https://www.hhs.gov/hipaa/for-professionals/regulatory-initiatives/fact-sheet-42-cfr-part-2-final-rule/) (compliance date 16 February 2026).
- eCFR: [45 CFR 164.506](https://www.ecfr.gov/current/title-45/section-164.506), [164.508](https://www.ecfr.gov/current/title-45/section-164.508), [164.522](https://www.ecfr.gov/current/title-45/section-164.522); [42 CFR 2.31](https://www.ecfr.gov/current/title-42/section-2.31) and [2.51](https://www.ecfr.gov/current/title-42/section-2.51).
- Washington State Legislature, [RCW 19.373, My Health My Data Act](https://app.leg.wa.gov/RCW/default.aspx?cite=19.373).
- HL7, [FHIR R4 Consent resource](https://hl7.org/fhir/R4/consent.html).
- Hyperledger Fabric 2.5 docs, [Private data](https://hyperledger-fabric.readthedocs.io/en/release-2.5/private-data/private-data.html).
- [Blockchain-Based Dynamic and Revocable Consent for Secondary Health Data Use: Systematic Review](https://medinform.jmir.org/2026/1/e88536), JMIR Medical Informatics, 2026.
- [A Blockchain-Based Dynamic Consent Architecture to Support Clinical Genomic Data Sharing (ConsentChain)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8600428/), JMIR Medical Informatics, 2021.
- [A Systematic Review of Blockchain for Consent Management](https://pmc.ncbi.nlm.nih.gov/articles/PMC7912759/), Healthcare, 2021.

## Related Guides and Services

- [Healthcare data exchange blockchain development](/services/healthcare-data-exchange-blockchain): consent registries, record locators and audit anchoring we build beside FHIR and TEFCA
- [Blockchain development for healthcare](/industries/blockchain-development-healthcare): the wider range of healthcare use cases
- [Hyperledger Fabric network setup](/services/hyperledger-fabric-network-setup): channels, endorsement policies and private data collections
- [Smart contract development](/services/smart-contract-development): contracts that are tested and reviewed before a network relies on them
- [On-chain vs off-chain storage](/comparison/on-chain-vs-off-chain-storage): what belongs on a ledger in general
- [Consent form versions in clinical trials](/blogs/blockchain-in-clinical-trials): when an amendment means people must consent again
- [Clinical trial blockchain case study](/case-studies/case-study-clinical-trial-blockchain): consent and data integrity in a research setting

## Plan a Consent Registry for Your Network

Tell us which organizations need to share consent, which consent types you handle, and how records move between members today. A solution architect will tell you whether a shared ledger or a central consent service fits better, and what a first phase would include: the consent data model, the rulebook decisions, the gateway design and a test plan with synthetic patients. We build the software; your counsel decides the legal questions.

**[Book a Free Consultation](/contact)** · [See our healthcare data exchange blockchain services](/services/healthcare-data-exchange-blockchain)

*This guide is general technical information, current to 12 December 2026. It is not legal advice; ClickMasters provides software engineering services, and consent rules should be reviewed by your counsel. ClickMasters Blockchain Technologies, building blockchain systems since 2022.*
