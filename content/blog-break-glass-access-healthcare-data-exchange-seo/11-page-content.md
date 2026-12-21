# Break-Glass Access in Healthcare Data Exchange: Emergency Overrides, Consent Rules and Audit Trails

An unconscious patient arrives in an emergency department. The treating physician needs the patient's medication list and allergies, which are held by a clinic across town. The clinic is a member of the same health information exchange, but the patient once asked that the clinic's records not be shared with other members. The exchange's consent check says no. The patient cannot say yes.

Break-glass access is how the exchange lets that physician see what is needed, and only what is needed, without turning the override into a backdoor. Done well, it is a separate authorization path with its own rules: who may use it, for which data, for how long, with what justification, and who checks afterwards. Done badly, it is a checkbox that anyone can tick.

This guide is about building that path. It covers:

- how emergency access differs from normal access, and why it needs its own workflow;
- the request lifecycle, from the clinician's request to retrospective review;
- what FHIR provides (security labels, purpose of use, Consent, AuditEvent and Provenance), and what it leaves to you;
- how to write an emergency authorization policy, with a sample policy and tested decision code;
- what to record, who reviews it, and where a shared ledger helps;
- misuse scenarios, the controls for each, and the tests to run before go-live.

It is written for health information exchange architects, hospital IT and security teams, FHIR integration engineers and developers building permissioned healthcare networks. The example is fictional and illustrative. Nothing here is legal advice. Which rules apply depends on the data, the organizations involved and the states they operate in.

## What Is Break-Glass Access in Healthcare?

Break-glass access is a controlled emergency override that lets an authorized clinician reach patient information that the normal access or consent rules would withhold, when delaying care to obtain consent could cause harm. The override is limited in scope and time, every use is recorded with a stated reason, and every use is reviewed afterwards.

HL7's vocabulary captures the idea precisely. The purpose-of-use code BTG ("break the glass") in the HL7 v3 ActReason code system is defined as operations "for provision of immediately needed health care for an emergent condition affecting potential harm, death or patient safety by end users who are not provisioned for this purpose of use". The definition adds that it "may include override of subject of care consent directive restricting access" ([HL7 terminology, v3-ActReason](https://terminology.hl7.org/CodeSystem-v3-ActReason.html)).

Five distinctions run through the rest of this guide:

| Easily confused | The difference |
|---|---|
| Authentication vs authorization | Authentication proves who the clinician is. Authorization decides what that person may see now. Break-glass changes the second, never the first: an emergency is a reason for stronger authentication, not weaker |
| Emergency access vs a consent change | A break-glass grant is a temporary exception. The patient's consent directive is not edited, and it applies again the moment the grant expires |
| A clinician's attestation vs a verified emergency | The clinician states that an emergency exists. Nobody verifies that at the time. Review afterwards decides whether the statement was justified |
| Audit logging vs enforcement | The policy engine enforces the rules before any data is released. The audit log records what happened. A complete log of an unrestricted override is still an unrestricted override |
| An immutable record vs a justified action | A tamper-evident record proves what was claimed and done, and that the record has not changed. It does not prove the access was right |

## Why Emergency Access Needs a Separate Authorization Workflow

Normal access in a health information exchange is a chain of checks. Each one exists for a reason, and break-glass should bypass as few of them as possible.

| Check | Normal access | Break-glass access |
|---|---|---|
| Organization | Requester belongs to a member organization in good standing | Same, plus the organization must be authorized to use break-glass under the network policy |
| Clinician identity | Unique user, authenticated through the member's identity provider | Same, plus a fresh step-up authentication at the time of the request |
| Role | Role allows access for the stated purpose | Only roles the policy names, such as physicians and nurse practitioners |
| Purpose of use | Usually treatment (TREAT) or emergency treatment (ETREAT) | Break the glass (BTG), recorded as such |
| Patient consent | Consent directive is checked and honored | Consent directive is checked, the denial is recorded, and the override is applied only within policy |
| Data scope | Whatever the consent and role allow | A defined emergency set, such as medications, allergies, problems and recent labs. Sensitive categories need more |
| Duration | Session or token lifetime | A short grant with a fixed expiry; further access needs a new justification |
| Justification | None beyond the purpose of use | A structured reason code and a written justification |
| Monitoring | Routine audit | Real-time alert to the privacy team, and mandatory individual review |

Two points from the vocabulary matter in practice:

- **ETREAT is not BTG.** In the HL7 hierarchy, BTG sits under ETREAT, which sits under TREAT. Emergency department staff who are provisioned for emergency workflows every day use ETREAT. BTG is for a user who is not provisioned for this access, or a request the rules would otherwise refuse. If your ED clinicians break the glass every shift, the normal access rules are wrong, and fixing them is better than normalizing overrides.
- **Some emergency access is not an override at all.** The HL7 definition notes that in the US, 42 CFR Part 2 and 38 U.S.C. 7332 "permit emergency access without the need to override a patient's consent directive". Under [42 CFR 2.51](https://www.ecfr.gov/current/title-42/section-2.51), substance use disorder records may be disclosed to medical personnel to the extent necessary in a bona fide medical emergency, and the disclosure must be documented. Your policy should model these as rules, not as break-glass events, and still record them.

### What the rules require, and what they leave to you

The HIPAA Security Rule requires covered entities to "establish (and implement as needed) procedures for obtaining necessary electronic protected health information during an emergency" ([45 CFR 164.312(a)(2)(ii)](https://www.ecfr.gov/current/title-45/section-164.312)), alongside unique user identification, audit controls and integrity protection in the same section. Under [45 CFR 164.308(a)(1)(ii)(D)](https://www.ecfr.gov/current/title-45/section-164.308), it also requires procedures to "regularly review records of information system activity, such as audit logs". ONC's certification criteria for health IT include an emergency access capability: "Permit an identified set of users to access electronic health information during an emergency" ([45 CFR 170.315(d)(6)](https://www.ecfr.gov/current/title-45/section-170.315)).

None of these say which roles may break the glass, what reason must be given, how long access lasts or how fast review must happen. Those are your policy. HHS proposed amendments to the Security Rule in January 2025. When we checked in December 2026, secondary sources reported that no final rule had been published, so confirm the current text in the Federal Register before relying on any summary.

In an exchange, a further point applies. HIPAA generally permits disclosures for treatment without the patient's authorization. The consent restriction a break-glass request overrides usually comes from somewhere else: the exchange's opt-in or opt-out model, state law, a member's own policy or a restriction the patient asked for. That is why the network's rulebook, agreed by its members, has to define break-glass. No standard defines it for you.

## How a Break-Glass Request Moves Through a Health Information Exchange

In an exchange, two organizations are involved: the requesting member, whose clinician needs the data, and the responding member, which holds it. Both make decisions and both keep records. The ten steps:

| Step | What happens | Who does it | What is recorded |
|---|---|---|---|
| 1. Request | The clinician asks for specific data and marks the request as emergency access | Clinician, in the requesting member's EHR or portal | Requested categories, time |
| 2. Verify identity and organization | Step-up authentication; the requesting member asserts the clinician's identity, role and organization in a signed token | Requesting member's identity provider | Authentication method and time |
| 3. Evaluate normal rules | The responding member's policy engine runs the ordinary consent and access check | Responding member's policy engine | Normal decision and the consent version checked |
| 4. Capture reason and attestation | If the normal check denies, the clinician selects a reason code, writes a justification and attests that it is true | Clinician | Reason code, justification, attestation |
| 5. Evaluate the override | The policy engine applies the emergency policy: organization, role, authentication age, reason, repeat use, data categories, second approval | Responding member's policy engine | Decision, policy version, reasons for exclusions |
| 6. Grant a scoped, time-limited access | Access is issued for the permitted categories only, with a fixed expiry | Responding member's authorization server | Grant ID, categories, expiry |
| 7. Record every access | Each read under the grant writes an audit event carrying the grant ID, on both sides | Both members' FHIR servers or gateways | AuditEvent per request, correlated by grant ID |
| 8. Flag for review | The privacy team is alerted and the grant enters the review queue | Policy engine, alerting system | Alert delivery, queue entry |
| 9. Review | Reviewers check the justification against the clinical record and the access pattern | Privacy officers at both members, as the rulebook assigns | Reviewer, outcome, notes |
| 10. Escalate if needed | Suspected misuse enters incident management: investigation, sanctions, breach assessment | Privacy and security teams | Incident ID, actions taken |

Emergency access never means every record about the patient. The grant in step 6 covers the categories an emergency plausibly needs, for a few hours at most. Anything else needs a second approver, a new request or the normal process.

## Implementing Break-Glass With FHIR

FHIR gives you a vocabulary for break-glass, not a security system. The R4 security page is explicit: FHIR "is not a security protocol, nor does it define any security related functionality". It "assumes that a security system exists", including an "Access Control decision engine" that "decides whether FHIR operations are allowed" ([FHIR R4, Security](https://hl7.org/fhir/R4/security.html)). Your authorization server and policy engine make the decision. FHIR resources describe the request, the consent and the record of what happened.

### Signalling the break-glass request

The R4 security labels page describes "a special security label to support the commonly encountered 'break-the-glass' protocol, where a clinician (usually in an emergency context) requests emergency unauthorized access to the patient's record". The label is carried on the request, not on a resource. Its example is an HTTP Category header using the code BTG from the v3 ActReason system. The page states that FHIR "defines a method to represent break-the-glass in an HTTP request, but does not define any policy or protocol around such requests" ([FHIR R4, Security Labels](https://hl7.org/fhir/R4/security-labels.html)).

In practice, many exchanges carry the purpose of use as a claim in the signed access token issued by the requesting member, rather than relying on a header alone. Whichever you choose, the responding member must not accept a BTG flag simply because a request carries one. A header says the requester is asking. Only the policy engine can grant.

Note also that the dedicated break-glass section was removed from the security labels page in the FHIR R6 ballot, on the grounds that it is not security-labeling guidance. The BTG code itself remains in the HL7 terminology. If you build on R5 or R6, define the signalling mechanism in your implementation guide or network rulebook.

### Consent: what is being overridden

The R4 Consent resource represents the patient's directive: its status, scope, category, patient, policy and nested provisions with a type of deny or permit, actors, actions, security labels, purposes, data classes and periods ([FHIR R4, Consent](https://hl7.org/fhir/R4/consent.html)). The Consent page also says enforcement "is not included" and is expected to be done with access control methods such as OAuth, UMA or XACML.

For break-glass, two rules follow:

- **Never edit the Consent to grant emergency access.** The override lives in the grant and the audit trail. The patient's directive stays as it was.
- **Record which Consent version was overridden.** Reviewers need to see exactly what the patient had asked for at the time.

### AuditEvent: recording each access

AuditEvent is FHIR's resource for security audit records. Its R4 elements include a type and subtype, the action, when the event was recorded, the outcome, the purpose of the event, the agents involved with their own purpose of use, the source that observed the event, and the entities touched, with free-form details ([FHIR R4, AuditEvent](https://hl7.org/fhir/R4/auditevent.html)). The R4 security page asks that any break-glass use be "well-represented in an AuditEvent", but R4 publishes no break-glass profile, so your exchange defines one.

Here is an illustrative AuditEvent for the physician's first search under a break-glass grant, as the responding member would record it:

```json
{
  "resourceType": "AuditEvent",
  "type": {
    "system": "http://terminology.hl7.org/CodeSystem/audit-event-type",
    "code": "rest",
    "display": "RESTful Operation"
  },
  "subtype": [
    {
      "system": "http://hl7.org/fhir/restful-interaction",
      "code": "search-type",
      "display": "search type"
    }
  ],
  "action": "E",
  "recorded": "2026-12-14T03:12:10.512Z",
  "outcome": "0",
  "purposeOfEvent": [
    {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/v3-ActReason",
          "code": "BTG",
          "display": "break the glass"
        }
      ]
    }
  ],
  "agent": [
    {
      "type": {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/extra-security-role-type",
            "code": "humanuser",
            "display": "Human User"
          }
        ]
      },
      "who": {
        "identifier": {
          "system": "https://hospital-b.example.org/practitioners",
          "value": "prac-771"
        }
      },
      "requestor": true,
      "policy": ["https://exchange.example.org/policies/emergency-access/ep-2026-12"],
      "network": { "address": "10.20.4.17", "type": "2" },
      "purposeOfUse": [
        {
          "coding": [
            {
              "system": "http://terminology.hl7.org/CodeSystem/v3-ActReason",
              "code": "BTG"
            }
          ]
        }
      ]
    },
    {
      "who": {
        "identifier": {
          "system": "https://exchange.example.org/members",
          "value": "org-hospital-b"
        }
      },
      "requestor": false
    }
  ],
  "source": {
    "site": "clinic-a-fhir-gateway",
    "observer": { "display": "Clinic A FHIR gateway" },
    "type": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/security-source-type",
        "code": "4",
        "display": "Application Server"
      }
    ]
  },
  "entity": [
    {
      "what": { "reference": "Patient/ca-55120" },
      "type": {
        "system": "http://terminology.hl7.org/CodeSystem/audit-entity-type",
        "code": "1",
        "display": "Person"
      },
      "role": {
        "system": "http://terminology.hl7.org/CodeSystem/object-role",
        "code": "1",
        "display": "Patient"
      }
    },
    {
      "type": {
        "system": "http://terminology.hl7.org/CodeSystem/audit-entity-type",
        "code": "2",
        "display": "System Object"
      },
      "role": {
        "system": "http://terminology.hl7.org/CodeSystem/object-role",
        "code": "24",
        "display": "Query"
      },
      "query": "TWVkaWNhdGlvblN0YXRlbWVudD9wYXRpZW50PWNhLTU1MTIwJnN0YXR1cz1hY3RpdmU="
    },
    {
      "what": {
        "identifier": {
          "system": "https://exchange.example.org/break-glass-grants",
          "value": "bg-20261214-0042"
        }
      },
      "type": {
        "system": "http://terminology.hl7.org/CodeSystem/audit-entity-type",
        "code": "2",
        "display": "System Object"
      },
      "detail": [
        { "type": "reasonCode", "valueString": "unconscious-patient" },
        { "type": "grantedCategories", "valueString": "medications,allergies" },
        { "type": "excludedCategories", "valueString": "behavioral-health" },
        { "type": "grantExpires", "valueString": "2026-12-14T07:12:09Z" },
        { "type": "consentVersionOverridden", "valueString": "7" },
        { "type": "policyVersion", "valueString": "ep-2026-12" }
      ]
    }
  ]
}
```

Notes on the example:

- **Purpose.** Purpose of use appears twice: on the event (purposeOfEvent) and on the requesting agent (agent.purposeOfUse). R4 defines both.
- **Query.** The query entity holds the FHIR search, which R4 requires to be base64-encoded. It decodes to a MedicationStatement search for the local patient ID.
- **Grant ID.** The third entity is the break-glass grant itself. Its detail entries are an exchange-defined profile: R4 lets each detail carry a free-text type and a string value. The same grant ID appears in the requesting member's AuditEvent for the same access, which is how reviewers correlate the two sides.
- **Patient ID.** The patient reference is the responding member's local ID. That is acceptable in the member's own protected audit store. It must never leave it, as the ledger section below explains.

We checked this resource against the FHIR R4 AuditEvent type with an R4 type library, confirmed it uses only R4 AuditEvent elements, and checked every code against the published HL7 code systems.

### Provenance, where it helps

Provenance records the activity that created, revised, deleted or signed a version of a resource ([FHIR R4, Provenance](https://hl7.org/fhir/R4/provenance.html)). Break-glass reads change nothing, so AuditEvent is the right home for them. Provenance becomes relevant when emergency care leads to writes, such as a medication reconciliation or a note created during the grant. A Provenance resource with the BTG reason links those writes to the grant.

### The request is not the decision

| FHIR artifact | What it represents | What it does not do |
|---|---|---|
| BTG security label or purpose-of-use claim | The requester asks for emergency access | Grant anything |
| Consent | The patient's directive | Enforce itself |
| AuditEvent | What happened, as recorded by the system | Stop anything from happening |
| Provenance | Who created or changed a resource, and why | Authorize the change |
| Authorization server and policy engine | The decision and the grant | Not a FHIR resource. This is your security infrastructure |

How these pieces connect across members is the integration work behind our [healthcare data exchange blockchain development](/services/healthcare-data-exchange-blockchain), alongside consent registries and FHIR gateways.

## Designing an Emergency Authorization Policy

The policy answers ten questions. Write the answers in the network rulebook, and configure them in one versioned policy object that every member's policy engine loads.

| Question | Example answer (illustrative) |
|---|---|
| Which organizations may use break-glass? | Members with 24/7 emergency services, named in the rulebook |
| Which roles qualify? | Physicians and nurse practitioners; not administrative or billing roles |
| Which circumstances permit an override? | Patient unconscious, unable to consent, or a life-threatening condition |
| Which reasons must be recorded? | One structured reason code plus at least a sentence of free text |
| Is additional approval required? | For sensitive categories, and for any clinician past three grants in 24 hours |
| Which data categories may be accessed? | Medications, allergies, problems, recent labs; behavioral health only with a second approver; psychotherapy notes never |
| How long does the grant last? | Four hours, then a new request and justification |
| Does repeated access need renewed justification? | Yes, after expiry; and repeat use triggers second approval |
| Which events trigger alerts? | Every grant alerts the privacy team; sensitive categories and repeat use are high priority |
| Who reviews afterwards? | The responding member's privacy officer, with the requesting member's privacy officer for their clinician |

### A sample emergency access policy

```json
{
  "version": "ep-2026-12",
  "allowedOrganizations": ["org-hospital-b", "org-clinic-a"],
  "allowedRoles": ["physician", "nurse-practitioner"],
  "reasonCodes": ["unconscious-patient", "unable-to-consent", "life-threatening"],
  "minReasonTextChars": 20,
  "maxAuthAgeMs": 300000,
  "defaultCategories": ["medications", "allergies", "problems", "labs"],
  "secondApprovalCategories": ["behavioral-health"],
  "neverCategories": ["psychotherapy-notes"],
  "maxDurationMs": 14400000,
  "repeatThreshold24h": 3
}
```

The values are examples. The durations are in milliseconds: five minutes for step-up authentication and four hours for the grant. Your rulebook, clinicians and counsel set the real ones. Which categories count as sensitive, and how they are labeled, depends on your data segmentation and on state law.

### The decision, in code

This is the break-glass decision a responding member's policy engine makes after the normal consent check has said no. It returns a reason for every denial, and for every grant the scope, the exclusions, the expiry and the alerts, so the audit record can show exactly why.

```ts
// Break-glass decision for a member's policy engine (teaching example).
// Runs only after the normal consent and access check has denied the request.

export type DataCategory =
  | "medications"
  | "allergies"
  | "problems"
  | "labs"
  | "encounters"
  | "behavioral-health"
  | "sud-part2"
  | "psychotherapy-notes";

export interface EmergencyPolicy {
  version: string;
  allowedOrganizations: string[]; // exchange members allowed to break the glass
  allowedRoles: string[]; // e.g. "physician", "nurse-practitioner"
  reasonCodes: string[]; // structured reasons the network agreed
  minReasonTextChars: number; // free-text justification required as well
  maxAuthAgeMs: number; // step-up authentication must be this recent
  defaultCategories: DataCategory[]; // released on a single-clinician grant
  secondApprovalCategories: DataCategory[]; // need a second clinician
  neverCategories: DataCategory[]; // never released through break-glass
  maxDurationMs: number; // grant expiry
  repeatThreshold24h: number; // more grants than this needs a second approver
}

export interface Clinician {
  id: string;
  organizationId: string;
  role: string;
}

export interface BreakGlassRequest {
  normalDecision: "permit" | "deny";
  clinician: Clinician;
  mfaAt: number | null; // time of the step-up MFA, null if none
  patientRef: string; // network pseudonym, never a local MRN
  reasonCode: string;
  reasonText: string;
  requestedCategories: DataCategory[];
  secondApprover?: Clinician;
  grantsLast24h: number; // this clinician's earlier break-glass grants
  now: number;
}

export type Decision =
  | { outcome: "use-normal-access"; policyVersion: string }
  | { outcome: "deny"; reason: string; policyVersion: string }
  | {
      outcome: "grant";
      categories: DataCategory[];
      excluded: DataCategory[];
      expiresAt: number;
      alerts: string[];
      policyVersion: string;
    };

export function decideBreakGlass(req: BreakGlassRequest, policy: EmergencyPolicy): Decision {
  const v = policy.version;
  const deny = (reason: string): Decision => ({ outcome: "deny", reason, policyVersion: v });

  // 1. Break-glass is only for requests the normal rules refuse.
  if (req.normalDecision === "permit") return { outcome: "use-normal-access", policyVersion: v };

  // 2. Who may ask: a member organization, a qualifying role, a recent step-up login.
  const c = req.clinician;
  if (!policy.allowedOrganizations.includes(c.organizationId)) return deny("organization-not-authorized");
  if (!policy.allowedRoles.includes(c.role)) return deny("role-not-authorized");
  if (req.mfaAt === null || req.now - req.mfaAt > policy.maxAuthAgeMs) return deny("step-up-auth-required");

  // 3. A structured reason and a written justification, both recorded.
  if (!policy.reasonCodes.includes(req.reasonCode)) return deny("invalid-reason-code");
  if (req.reasonText.trim().length < policy.minReasonTextChars) return deny("justification-required");

  // 4. A valid second approver is a different person, in a qualifying role, at a member organization.
  const a = req.secondApprover;
  const approved =
    a !== undefined &&
    a.id !== c.id &&
    policy.allowedRoles.includes(a.role) &&
    policy.allowedOrganizations.includes(a.organizationId);

  // 5. Repeated use needs a second approver instead of another self-approved override.
  const repeat = req.grantsLast24h >= policy.repeatThreshold24h;
  if (repeat && !approved) return deny("second-approval-required");

  // 6. Scope: default categories, plus sensitive ones only with a second approver; never-categories never.
  const categories: DataCategory[] = [];
  const excluded: DataCategory[] = [];
  for (const cat of req.requestedCategories) {
    const ok =
      !policy.neverCategories.includes(cat) &&
      (policy.defaultCategories.includes(cat) ||
        (approved && policy.secondApprovalCategories.includes(cat)));
    (ok ? categories : excluded).push(cat);
  }
  if (categories.length === 0) return deny("no-permitted-categories");

  // 7. Every grant alerts the privacy team; some alert louder.
  const alerts = ["privacy-team"];
  if (repeat) alerts.push("repeat-use");
  if (categories.some((cat) => policy.secondApprovalCategories.includes(cat))) alerts.push("sensitive-category");

  return {
    outcome: "grant",
    categories,
    excluded,
    expiresAt: req.now + policy.maxDurationMs,
    alerts,
    policyVersion: v,
  };
}
```

We type-checked this in TypeScript strict mode and ran 12 test cases on Node.js 24. They cover:

- a valid grant;
- a normal permit that must not become a break-glass event;
- an unauthorized organization and an unauthorized role;
- missing and stale step-up authentication;
- an unknown reason code and an empty justification;
- a sensitive category with and without a second approver;
- a clinician approving their own request;
- a never-released category;
- repeat use with and without approval;
- a request for categories outside the policy.

It is a teaching example, not production code. A real engine also verifies the signed identity token, checks the consent version, writes the AuditEvent and issues the scoped grant.

### Configuration is not enforcement

The policy object says what should happen. Enforcement is whatever actually stops data leaving when it should not:

- **Scope.** The authorization server issues a token whose scopes cover only the granted categories.
- **Expiry.** The token expires at the grant expiry, and refresh is refused.
- **Filtering.** The FHIR server filters search results by category, not just the query the client sent.
- **Holder's rules.** The responding member applies the policy itself rather than trusting the requester's claim that the policy allowed it.

Test enforcement separately from configuration. A correct policy file with a token that never expires is still an open door. Where members encode the shared policy or the review rules in [smart contract development](/services/smart-contract-development) on a permissioned ledger, the same rule applies: the contract can hold the agreed policy version and enforce who may record which event, while each member's own systems enforce the data release.

## Recording and Reviewing Emergency Access Events

A break-glass audit record must let a reviewer reconstruct the event without asking anyone. The fields:

| Field | Why the reviewer needs it |
|---|---|
| Clinician identity and role | Who acted, and whether the role qualified |
| Organization | Which member's staff, and whether the member may break the glass |
| Patient reference | A local ID in each member's own audit store; a network pseudonym anywhere shared |
| Reason code and justification | What was claimed at the time |
| Authentication method and time | Whether step-up authentication happened, and when |
| Normal decision and consent version | What the patient's directive said, and which version was overridden |
| Requested and granted categories | What was asked for, what was released and what was excluded |
| Grant ID, start and expiry | Correlates every access under the grant, on both sides |
| Resources accessed | Every read and search, with timestamps |
| Policy version | Which rules the decision applied |
| Second approver, if any | Who approved, and from which organization |
| Reviewer, outcome and notes | Who reviewed, what they concluded and why |
| Escalation and corrective action | Incident ID, sanctions, breach assessment outcome |

### The review workflow

Review is a process with deadlines, not a report nobody opens:

1. **Queue.** Every grant enters the review queue automatically, with priority set by its alerts.
2. **Assign.** Reviewers are assigned by rule. The reviewer must not be the clinician, the second approver or anyone who reports to them. For cross-organization access, the responding member's privacy officer reviews the release, and the requesting member's privacy officer reviews their clinician's conduct.
3. **Compare.** The reviewer compares the justification with the requesting member's clinical record of the encounter, such as an emergency department arrival at that time, and with the access pattern: what was opened, and how long after the emergency.
4. **Decide.** The outcome is one of three: justified, justified with a concern such as scope or duration, or not justified.
5. **Escalate.** Not justified opens an incident: investigation, sanctions under the member's policy and a breach risk assessment by the privacy officer.
6. **Close.** The review record is signed, linked to the grant and kept for the retention period your policy sets.

Set a review deadline in the rulebook, and track the time from grant to closed review as a metric. An overdue review is itself an alert.

## How Blockchain Can Strengthen Break-Glass Audit Integrity

A break-glass audit trail is most valuable when no single party, including the member whose clinician broke the glass, can quietly change it. A permissioned ledger shared by the exchange members can provide that, as long as it holds evidence, not health information.

What the ledger can hold:

- the hash and version of the network's emergency access policy, so every member can show which rules it applied;
- a break-glass event per grant: grant ID, network pseudonym, requesting and responding member IDs, reason code, granted categories, expiry and policy version;
- the review outcome per grant: reviewer's member ID, outcome code and review time, without notes;
- Merkle roots of each member's off-chain audit log batches, so any member can later prove its full AuditEvent records were not altered.

What smart contracts can enforce on that ledger:

- only member gateways can record break-glass events, and only for their own organization;
- a review outcome can only be recorded by a reviewer assigned by rule, who is not the clinician;
- grants without a review outcome by the deadline are flagged as overdue to every member.

What the ledger cannot do:

- **Prove the emergency was real.** It records the clinician's attestation and the reviewer's conclusion. Whether there really was an emergency is a judgement made by people looking at the clinical record.
- **Decide access.** The decision is made by the responding member's policy engine, in its own systems. Putting the ledger in the decision path for emergency access would make a node outage a clinical risk. As in our [patient consent management guide](/blogs/patient-consent-management-blockchain), emergency access should not depend on the ledger. Events are queued and anchored when the ledger is reachable again.
- **Make a bad record true.** A tamper-evident log of a false justification is still a false justification. What it gives you is certainty that nobody changed it afterwards.

## Privacy and Security Risks to Design Around

Emergency reasons and access logs are themselves sensitive. A shared ledger that records "unconscious patient, overdose suspected" next to a stable identifier has published health information to every member. The rule of thumb is that protected health information stays in each organization's protected systems, and the shared layer holds only pseudonyms, codes and hashes.

| Data item | Where it lives | Why |
|---|---|---|
| Clinical records | Each member's EHR and FHIR server | They are PHI. They are never copied to the ledger |
| Local patient IDs, MRNs, names | Each member's protected systems only | Stable identifiers on a shared ledger can be linked across members and over time |
| Network patient pseudonym | Ledger event and both members' logs | Lets members correlate events without revealing identity. Derive it with a keyed function the members control, not a plain hash of the MRN, which can be reversed by guessing |
| Free-text justification | Each member's audit store only | Free text often contains diagnoses. The ledger gets the reason code only |
| Full AuditEvent records | Each member's audit store, encrypted at rest | They identify the patient and the data accessed. The ledger gets a Merkle root of each batch |
| Reviewer notes | Each member's compliance system | They discuss the patient's care and the clinician's conduct |
| Keys | Hardware-backed key stores per member; signing keys separate from encryption keys | A compromised gateway key could forge events. Rotation and revocation must be tested |

Transport between members uses mutually authenticated TLS. Retention follows the longest applicable rule for the members' audit records. Access to the audit store is itself logged, because reading a break-glass log reveals who was treated in an emergency.

## Misuse Scenarios and the Controls for Each

| Scenario | What it looks like | Controls and monitoring |
|---|---|---|
| Repeated unnecessary overrides | One clinician breaks the glass several times a shift | Repeat threshold forces second approval; per-clinician dashboards; review of the normal access rules if a role needs it routinely |
| False emergency justification | Reason code does not match any emergency encounter | Review compares the reason with the requesting member's encounter record; sanctions for unjustified use |
| Compromised clinician credentials | Overrides from an unusual device, location or time | Step-up MFA at request time; anomaly alerts; immediate token revocation and credential reset |
| Unauthorized organization | A member without emergency services, or a suspended member, requests BTG | Organization allow-list in the versioned policy; member status checked on every request |
| Excessively broad permissions | Grant releases the whole record | Category-scoped tokens; server-side filtering; never-categories; scope tests |
| Access after the emergency ends | Reads continue for days | Short fixed expiry; no refresh; reads after expiry denied and alerted |
| Audit-log manipulation | Entries deleted or edited at one member | Append-only audit store; Merkle roots anchored on the shared ledger; periodic cross-member verification |
| Reviewer conflict of interest | Clinician's own manager or colleague reviews | Assignment rules exclude the clinician, approver and reporting line; cross-member review for cross-member access |
| Privacy team never alerted | Alerts fail silently | Alert delivery is acknowledged; unacknowledged alerts escalate; daily reconciliation of grants against alerts |
| Ledger outage | Events cannot be anchored | Emergency access continues; events are queued locally and anchored on recovery; queue age is monitored |
| Policy-engine outage | No decision can be made | A documented downtime procedure, such as pre-staged emergency accounts handed out under sign-out control, as in [Yale's HIPAA break-glass procedure](https://hipaa.yale.edu/security/break-glass-procedure-granting-emergency-access-critical-ephi-systems), with full logging and review afterwards. Never a fail-open default |

## Testing an Emergency-Access Implementation

Test the policy engine, the enforcement points, the audit trail and the review process together. The [blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) we use for permissioned networks covers these as one suite.

| Test | Pass condition |
|---|---|
| Valid emergency access | Grant issued with the policy's categories and expiry; AuditEvents written on both sides with the same grant ID |
| Unauthorized user | A clinician without a qualifying role is denied, and the denial is logged |
| Unauthorized organization | A non-member or suspended member is denied |
| Consent-denied scenario | The normal check denies; the override applies only within policy; the Consent resource is unchanged |
| Expired authorization | Reads after expiry are refused and alerted; refresh fails |
| Repeated override | Past the threshold, a self-approved request is denied; with a second approver it is granted and flagged |
| Scope restriction | Categories outside the grant are not returned, even if the client queries for them directly |
| Audit-event completeness | Every read under a grant has an AuditEvent with every required field; counts match between members |
| Alert delivery | Every grant produces an acknowledged alert within the agreed time |
| Post-access review | Every grant reaches a review outcome; overdue reviews alert; reviewers cannot review their own access |
| Policy-engine outage | No data is released without a decision; the downtime procedure works and is reconciled afterwards |
| Ledger outage | Emergency access continues; events queue and anchor on recovery without loss or duplication |
| Privacy leakage | No ledger event, log export or alert contains a name, MRN, free-text reason or clinical detail |

## Example: An Emergency Clinician Requesting Restricted Records

This walkthrough is fictional. The organizations, people and identifiers are invented to show the mechanics.

**The setting.** Hospital B and Clinic A are members of a regional exchange. Two years ago, at Clinic A, a patient recorded a consent directive restricting the sharing of Clinic A's records with other members. It is now at version 7. At 03:10 the patient is brought to Hospital B's emergency department, unresponsive and unable to consent.

**03:11. Request.** Dr. A, a Hospital B physician (practitioner prac-771), searches the exchange for the patient's records and is told that Clinic A's records are restricted. She chooses emergency access and requests medications, allergies and behavioral health.

**03:11. Identity.** Hospital B's identity provider requires step-up authentication. She completes it, and Hospital B issues a signed token stating her identity, role (physician), organization and purpose of use (BTG).

**03:12. Normal check.** Clinic A's gateway checks consent version 7 for the network pseudonym. The result is deny.

**03:12. Reason.** Dr. A selects "unconscious-patient" and writes: "Unresponsive on arrival, need current medications and allergies." She attests that this is true.

**03:12. Decision.** Clinic A's policy engine applies policy ep-2026-12. Hospital B and the physician role are allowed, MFA was one minute ago, the reason is valid and this is her first grant in 24 hours. Medications and allergies are granted. Behavioral health is excluded, because it needs a second approver and none was given. The grant, bg-20261214-0042, expires at 07:12. The privacy team is alerted.

**03:12 to 03:20. Access.** Dr. A's searches return medications and allergies. Each search writes an AuditEvent at Clinic A, like the one above, and a matching one at Hospital B, both carrying the grant ID. A query for encounters returns nothing, because encounters are outside the grant.

**03:13. Ledger.** Clinic A's gateway records the break-glass event on the exchange ledger with the grant ID, the network pseudonym, both member IDs, the reason code, the granted categories, the expiry and the policy version. The free text and the patient's local ID stay in Clinic A's audit store.

**07:30. Expiry.** Dr. A opens Clinic A's records again to check a detail. The grant expired at 07:12, so the request is refused. If she still needs the data, she must make a new break-glass request with its own justification.

**Next morning. Review.** Clinic A's privacy officer is assigned the review. Hospital B's privacy officer confirms an emergency department arrival at 03:10 with the patient unresponsive. The access matches the justification and the grant. Both record "justified", and the outcome codes are written to the ledger. The patient's consent directive is still version 7, unchanged.

If the review had found no matching encounter, the outcome would have been "not justified". That would open an incident at Hospital B, with investigation, sanctions and a breach risk assessment.

## Break-Glass Implementation Checklist

Policy and governance:

- The rulebook defines who may break the glass, the reason codes, the categories, the duration, second approval, alerting and review deadlines.
- The policy is one versioned object loaded by every member, and its hash is published to all members.
- Emergency rules that are not overrides, such as Part 2 medical emergencies, are modeled as rules, not as break-glass events.
- Reviewer assignment rules exclude conflicts, and cross-member access has reviewers on both sides.

Implementation:

- Step-up authentication is required at request time, and identity claims are signed by the requesting member.
- The responding member makes the decision itself and does not trust a BTG flag on its own.
- Grants are category-scoped tokens with a fixed expiry and no refresh, and the FHIR server filters results by category.
- Consent resources are never edited to grant emergency access, and the overridden version is recorded.
- AuditEvents carry BTG purpose of use and the grant ID, on both sides, using a documented exchange profile.
- The ledger holds pseudonyms, codes, hashes and Merkle roots only, and emergency access does not depend on it.
- Downtime procedures exist for policy-engine outages and are reconciled afterwards.

Operations:

- Every grant alerts the privacy team, and alerts are acknowledged.
- Every grant gets a review outcome by the deadline, and time to review is measured.
- Misuse opens an incident with investigation, sanctions and breach assessment.
- The full test suite above passes before go-live and after every policy change.

## Frequently Asked Questions

### What is break-glass access in healthcare?

It is a controlled emergency override that lets an authorized clinician see patient information the normal access or consent rules would withhold, when waiting for consent could harm the patient. Access is limited in scope and time, the clinician must record a reason, and every use is reviewed afterwards.

### Does FHIR define a break-glass policy?

No. FHIR R4 defines a way to label a request as break-the-glass and resources to record consent and audit events. It states that it does not define any policy or protocol around such requests, and that FHIR is not a security protocol. The policy and its enforcement are agreed and built by the participating organizations.

### Does break-glass access change the patient's consent?

It should not. The grant is a temporary exception, recorded with the consent version it overrode. The patient's directive stays unchanged and applies again when the grant expires.

### How long should emergency access last?

As long as the emergency plausibly needs, and no longer. A few hours with a fixed expiry and no refresh is common. Longer access should need a new request and justification. The exact duration is a policy decision for the network and its clinicians.

### Who reviews break-glass access?

A privacy officer who is not the clinician, the second approver or anyone in their reporting line. In an exchange, the organization that released the data reviews the release, and the clinician's own organization reviews the clinician's conduct.

### Is a blockchain audit trail proof that the emergency was real?

No. A tamper-evident ledger proves what the clinician claimed, what was accessed and what the reviewer concluded, and that none of it was changed later. Whether there was a real emergency is decided by people reviewing the clinical record.

### Should emergency access work if the ledger or policy engine is down?

Emergency access should not depend on the ledger; events can be queued and anchored later. If the policy engine itself is down, no decision can be made, so use a documented downtime procedure with full logging, rather than letting requests through unchecked.

## Where ClickMasters Fits

We design and build the shared infrastructure around health data exchange:

- consent registries;
- FHIR gateways and policy engines;
- break-glass workflows;
- tamper-evident audit anchoring on permissioned ledgers, with no PHI on-chain.

We work alongside your privacy officers, clinicians and counsel, who set the rules the system enforces. You own the code, the keys and the data.

Related reading:

- [Healthcare data exchange blockchain development](/services/healthcare-data-exchange-blockchain) for consent registries, record locators, FHIR integration and cross-organization access.
- [Smart contract development](/services/smart-contract-development) for permission logic, role enforcement and contract testing on permissioned ledgers.
- [Blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) for policy tests, security validation and audit completeness checks.
- [Patient consent management on blockchain](/blogs/patient-consent-management-blockchain) for the consent registry this workflow overrides.
- [Blockchain development for healthcare](/industries/blockchain-development-healthcare) for the wider set of healthcare use cases.

## Plan Your Emergency Access Workflow

Tell us how your exchange handles consent today, which members provide emergency care and how access is reviewed. In a free strategy call, a solution architect will help you map the break-glass policy, the enforcement points and the audit trail your members and regulators expect. **[See how we build healthcare data exchange systems](/services/healthcare-data-exchange-blockchain)**

## Sources

- HL7 FHIR R4: [Security](https://hl7.org/fhir/R4/security.html), [Security Labels](https://hl7.org/fhir/R4/security-labels.html), [AuditEvent](https://hl7.org/fhir/R4/auditevent.html), [Consent](https://hl7.org/fhir/R4/consent.html) and [Provenance](https://hl7.org/fhir/R4/provenance.html).
- HL7 Terminology: [v3-ActReason code system](https://terminology.hl7.org/CodeSystem-v3-ActReason.html) (BTG, ETREAT, TREAT), plus the audit-event-type, audit-entity-type, object-role, security-source-type and extra-security-role-type code systems used in the example.
- HIPAA Security Rule: [45 CFR 164.312](https://www.ecfr.gov/current/title-45/section-164.312) and [45 CFR 164.308](https://www.ecfr.gov/current/title-45/section-164.308) (text checked against the 1 October 2025 CFR edition).
- ONC certification criteria: [45 CFR 170.315(d)(6), emergency access](https://www.ecfr.gov/current/title-45/section-170.315).
- Confidentiality of Substance Use Disorder Patient Records: [42 CFR 2.51, medical emergencies](https://www.ecfr.gov/current/title-42/section-2.51).
- Yale University HIPAA Program: [Break Glass Procedure: Granting Emergency Access to Critical ePHI Systems](https://hipaa.yale.edu/security/break-glass-procedure-granting-emergency-access-critical-ephi-systems).
