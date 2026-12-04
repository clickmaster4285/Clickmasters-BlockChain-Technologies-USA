---
path: /templates
keywords: blockchain rfp template | blockchain email template
title: Blockchain RFP Template and Project Template Library
description: Blockchain RFP template guidance, vendor email templates and project documents: what an RFP must include, how to score responses, which template to use.
label: RFP and email templates in depth
---

## Which template to use at each stage of a vendor selection

Most teams arrive here looking for one document, but a vendor selection uses several in sequence. This is the order we recommend, with the matching template from the library:

| Stage | Document | Template |
|---|---|---|
| 1. Describe the project internally | Project brief | [Blockchain project brief template](/templates/blockchain-project-brief-template) |
| 2. Ask vendors for proposals | Request for proposal | [Smart contract RFP template](/templates/smart-contract-rfp-template) |
| 3. Invite and follow up with vendors | Email templates | Below on this page |
| 4. Answer an RFP (vendor side) | RFP response | [Blockchain RFP response template](/templates/blockchain-rfp-response-template) |
| 5. Contract the winner | Statement of work | [Blockchain SOW template](/templates/blockchain-sow-template) |

## What a blockchain RFP template must include

A generic software RFP misses the questions that decide blockchain projects. A useful blockchain RFP template adds these sections on top of the usual scope, timeline and commercial terms:

1. **Network and architecture constraints:** public chain, L2 or permissioned network; chains required at launch and later; upgradeability expectations.
2. **Asset and custody model:** what value the system holds, who holds keys, and whether custody or MPC providers are already chosen.
3. **Security requirements:** independent audit as a mandatory line item, testing expectations (unit, fuzz, invariant), and who pays for re-audits.
4. **Regulatory context:** jurisdictions, licensing status, KYC/AML obligations, and any securities analysis already done.
5. **Integration points:** existing systems, data sources, oracles, identity and payment providers.
6. **Evidence requests:** verifiable mainnet contract addresses, published audit reports from past work, and references from comparable projects.
7. **Post-launch operations:** monitoring, incident response, upgrade process and support terms.

Any blockchain RFP template that leaves out sections 2, 3 and 6 will produce proposals you cannot compare on risk, only on price.

## Scoring vendor responses

Decide the weights before the responses arrive, so the scoring is not bent towards a favorite. A starting point many of our clients adapt:

| Criterion | Weight |
|---|---|
| Relevant verifiable experience | 25% |
| Technical approach and specification quality | 25% |
| Security process and audit plan | 20% |
| Team and continuity | 15% |
| Price and commercial terms | 15% |

A blockchain RFP template works best with a short list. Send it to three to five firms that already pass basic checks, give them two to three weeks, and offer one round of clarification questions with answers shared with every bidder.

## Blockchain email template: inviting vendors to the RFP

Email is where many selections lose time. This blockchain email template invites a shortlisted firm and sets expectations in one message:

```text
Subject: RFP invitation: [Project name] smart contract development

Hi [Name],

We are selecting a development partner for [one-line project description]
on [network]. We would like to invite [Firm] to respond to our RFP (attached).

Key dates:
- Clarification questions due: [date]
- Proposals due: [date]
- Shortlist calls: [week]

Please include verifiable mainnet contract addresses and at least one
published audit report from comparable work. An NDA is attached if you
need access to our technical documentation.

Please confirm by [date] whether you intend to respond.

[Name], [Role], [Company]
```

## Blockchain email template: follow-up and decline

Two more messages cover most of the remaining correspondence. Use this blockchain email template after you receive a proposal with gaps:

```text
Subject: [Project name] RFP: clarification requested

Hi [Name],

Thank you for your proposal. Before scoring, we need clarity on:
1. [Specific question, e.g. how the audit is scoped and who selects the firm]
2. [Specific question, e.g. what happens to timeline if the audit finds critical issues]

Please reply by [date]. The same deadline applies to all bidders.
```

And a short decline that keeps the relationship intact: thank the firm, name the main reason in one sentence (for example "another proposal matched our chain requirements more closely"), and offer a brief feedback call. Vendors remember how a selection ended, and you may need them later.

## FAQ

### Is there a free blockchain RFP template I can use?

Yes. Our [smart contract RFP template](/templates/smart-contract-rfp-template) is free to use as a starting point. Add the custody, security and evidence sections described above if your project holds user funds or operates under financial regulation.

### What should a blockchain email template to vendors avoid?

Avoid sharing confidential technical details before an NDA, vague deadlines, and different information for different bidders. Keep each message short, put dates in the body, and send the same clarifications to everyone.

### How long should a blockchain RFP be?

Typically 8 to 20 pages once the blockchain RFP template sections are filled in: long enough to state requirements, constraints and evaluation criteria clearly; short enough that serious vendors respond in two to three weeks. Trim any blockchain RFP template section that does not change how you will score the answers.
