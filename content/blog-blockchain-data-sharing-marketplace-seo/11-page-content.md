<!--
PAGE METADATA (for implementation — not visible copy)
Source: research in 00-research-report.md (overlap, keywords, SERP, competitors); fact-check in 06-fact-check-and-evidence.md
Page type: blog post (architecture guide for CTOs, data platform teams, data marketplace founders and consortia), category Guides
SEO title: Blockchain Data Sharing: Data Marketplace Architecture | ClickMasters (override: "Blockchain Data Sharing for Marketplaces | ClickMasters")
Meta description: Blockchain data sharing for data marketplaces: what goes on-chain, catalogs, ODRL licences, provenance, access grants, revocation and audit logs.
URL: /blogs/blockchain-data-sharing-marketplace
Breadcrumb: Home › Blog › Blockchain Data Sharing for Data Marketplaces
Primary keyword: blockchain data sharing; secondary: blockchain-based secure data sharing, secure data sharing using blockchain, blockchain for data sharing, blockchain-based access control, data marketplace architecture, enterprise data marketplace architecture, data provenance blockchain, data access permission management, how to build a data marketplace
Supports: /services/blockchain-data-marketplace-platform (keeps "blockchain data marketplace", "decentralized data marketplace", licences, compute-to-data, pricing, disputes, GDPR/Data Act detail), /services/enterprise-blockchain-solutions (keeps "enterprise blockchain solutions"), /services/blockchain-engineering (keeps "blockchain engineering services")
Not targeted (owned elsewhere): health data exchange (/services/healthcare-data-exchange-blockchain), on-chain vs off-chain storage (comparison), blockchain vs traditional database (comparison), Fabric governance (blog)
Example: "Harbourline Data Cooperative" and "Kitefield Freight" are fictional; terms, prices and shares are illustrative, not client data. Code: content/blog-blockchain-data-sharing-marketplace-seo/code/ (9 node:test tests passing on Node 24.21, incl. transparency-dev Merkle reference vectors).
No legal conclusions. Author: ClickMasters Blockchain Team · Published 22 December 2026
-->

# Blockchain Data Sharing for Data Marketplaces: Architecture, Access Control and Provenance

**Blockchain data sharing means using a ledger that several organisations can check to record who listed which dataset version, who licensed it on which terms, what was paid, and when access started, was revoked or expired. The data itself stays off-chain. Catalogs, licence policies, identity, access grants and delivery all run in conventional systems that read the ledger before they release anything. Done well, the ledger gives providers, buyers and auditors one record nobody has to take on trust. It cannot prove a dataset is accurate, lawful or owned by the person who listed it, and putting a hash on a chain does not make private data safe to publish.**

This guide is for CTOs, data platform teams and founders designing a data marketplace or a consortium data-sharing service. It sets out what runs on-chain and what does not, and how catalogs, machine-readable licences, provenance records, enterprise sign-on, short-lived access grants and audit logs fit together. Tested example code and a worked example follow. Pricing models, compute-to-data and the EU and US data rules for marketplace operators are covered on our [blockchain data marketplace development](/services/blockchain-data-marketplace-platform) page. This article is about the architecture underneath.

> - **The ledger is evidence, not storage.** It holds IDs, hashes, licence terms, payments, revocations and audit-log roots, and never the data or personal information.
> - **A licence has three layers.** The legal text, a machine-readable policy and an on-chain record of acceptance are separate, and each does a different job.
> - **Access is enforced off-chain.** A gateway checks the licence and issues short-lived grants. Revocation stops future access but cannot recall copies already delivered.
> - **Decentralised infrastructure is not a decentralised market.** Who runs the catalog, the gateway and the payouts decides how much anyone has to trust the operator.

*Educational content, not legal advice. Whether a dataset may be shared, and on which terms, depends on contracts, data protection law and sector rules in each jurisdiction; ask qualified counsel. Sources are dated December 2026.*

## What a Blockchain Data Marketplace Actually Does

Every data marketplace does four things. It describes datasets well enough for buyers to find and assess them. It agrees the terms of use. It takes payment. It delivers access only to those entitled to it, and only for as long as they are. A conventional marketplace does all four in one company's database. A blockchain-supported marketplace moves the *record* of the agreement, the payment and the access rights onto a ledger that providers, buyers and the operator can all verify.

What the record does and does not establish:

| Record on the ledger | What it shows | What it does not show |
|---|---|---|
| Hash of a dataset manifest | The files a buyer received are the ones that were listed, byte for byte | That the data is accurate, complete or lawfully collected |
| Provider's signature on a listing | The holder of that key published the listing | That the provider owns the data or holds the rights to license it |
| Licence acceptance and payment | A buyer accepted specific terms for a specific version and paid | That the buyer will respect the terms once it has the data |
| Revocation event | Access was withdrawn at a given time | That copies made before revocation are gone |
| Anchored audit-log root | The access log has not been edited since the root was recorded | That every access went through the logged path |

Ownership and licensing rights come from contracts and law. Data quality comes from checks on the data. The ledger makes the claims about both traceable.

## Four Ways to Run a Data Marketplace

Not every data-sharing problem needs a blockchain. The four common models differ mainly in who operates the records that participants have to rely on:

| Model | Examples | Who keeps the record | Fits | Trade-offs |
|---|---|---|---|---|
| **Centralised platform** | [Snowflake Secure Data Sharing](https://docs.snowflake.com/en/user-guide/data-sharing-intro), Databricks Marketplace on [Delta Sharing](https://docs.databricks.com/aws/en/delta-sharing/), AWS Data Exchange | The platform operator | Buyers and providers already on that platform | Everyone trusts one operator's records. AWS Data Exchange [stops accepting new subscribers on 15 January 2027](https://docs.aws.amazon.com/data-exchange/latest/userguide/what-is.html), a reminder that platform choices can end |
| **Data space** | Connectors built on [Eclipse Dataspace Components](https://eclipse-edc.github.io/documentation/) and the [Dataspace Protocol](https://eclipse-dataspace-protocol-base.github.io/DataspaceProtocol/2025-1/); [IDSA](https://internationaldataspaces.org/) and [Gaia-X](https://gaia-x.eu/) frameworks | Each participant's connector; agreements negotiated peer to peer | Industry ecosystems, especially in the EU, that want data sovereignty without a central platform | No shared ledger by default. Each side keeps its own copy of the agreement |
| **Public-chain marketplace** | [Ocean Protocol](https://docs.oceanprotocol.com/developers/contracts/datanft-and-datatoken) (data NFTs and datatokens) | A public blockchain, plus the off-chain services around it | Open markets with anonymous buyers and token payments | Public visibility of every transaction. Off-chain services still need operators |
| **Consortium ledger marketplace** | Permissioned ledger run by member organisations | The members jointly | Several known organisations that need one shared record of licences, versions and revenue shares | Members must agree on governance, operations and cost |

These models combine. The Dataspace Protocol's catalog already uses [DCAT and ODRL](https://github.com/eclipse-dataspace-protocol-base/DataspaceProtocol/blob/main/specifications/catalog/catalog.protocol.md), and a consortium can add a ledger to record negotiated agreements and revenue shares that no single member controls.

**What the evidence says about decentralised marketplaces.** A December 2026 study of Ocean Protocol's Polygon deployment analysed 4,413 orders over 47 months ([Hayashi et al., arXiv 2612.03030](https://arxiv.org/abs/2612.03030)). It found that paid trading "arose almost entirely during a reward program" run by the protocol's foundation. Access tokens were mostly consumed in the transaction that acquired them, and asset availability "depended on off-chain services and decision rights, each held by a single entity". The authors conclude that the base layer "worked as designed" and that the promises failed in the layers above it. For anyone building a marketplace, the lesson is architectural: decide who operates the catalog, the gateway, storage and payouts, because that decides how decentralised the market really is.

## Who Takes Part: Providers, Buyers and the Operator

| Role | Responsible for | Holds |
|---|---|---|
| **Data provider** | The right to share the data, its accuracy and lawful collection, accurate metadata, answering disputes | The data, encryption keys or the compute environment; a signing key for listings |
| **Data consumer (buyer)** | Using the data only as licensed, protecting what it receives, paying | Licence records, delivered data, its own users' identities |
| **Platform operator** | Onboarding checks, catalog, access gateway, delivery infrastructure, fee collection, takedowns | Accounts, policies, logs; never more key access than the design needs |
| **Consortium members** (if any) | Running ledger nodes, voting on rules, listing approvals and upgrades | A copy of the ledger |
| **Auditors and regulators** | Checking revenue shares, access and compliance | Read access to records and logs |

Write these responsibilities into the participation agreement before writing contracts. The code can only enforce what the agreement says.

## Reference Architecture: What Runs On-Chain and Off-Chain

| Function | Where it runs | Why |
|---|---|---|
| Provider and buyer identity, KYB | Off-chain identity provider and onboarding service | Personal and company data must be correctable and erasable |
| Dataset files, tables, streams | Provider storage, encrypted cloud storage, or the provider's own environment | Size, confidentiality, deletion |
| Dataset manifest (file hashes, schema, version) | Off-chain, with its **hash on-chain** | Proves which bytes were listed without publishing them |
| Catalog metadata and search index | Off-chain catalog service | Needs full-text search, edits and access-controlled fields |
| Licence text and machine-readable policy | Off-chain, with **hashes on-chain** | Readable by both parties, with acceptance recorded on the ledger |
| Licence record: buyer, version, start, expiry, price | **On-chain** | The shared evidence everyone needs to agree on |
| Payment confirmation and revenue shares | **On-chain** record; money moves by stablecoin or the normal banking system | Providers can check their share without trusting the operator's database |
| Revocations and takedowns | **On-chain** event; enforced off-chain | Provable time of withdrawal |
| Access grants and delivery | Off-chain gateway and delivery API | Needs milliseconds, secrets and rate limits |
| Access log | Off-chain, append-only, with **periodic Merkle roots on-chain** | Tamper evidence without writing every access to a chain |

### Cost and throughput

Every on-chain write costs a transaction fee on a public network, or capacity on a permissioned one. The design above writes a handful of records per listing and per licence, plus one log root per batch, not one transaction per download or query. Streaming and high-frequency API access are metered off-chain and settled periodically. If a design writes every access event to a chain, cost and latency will set the limits of the product.

## Catalog and Discovery: Metadata Buyers Can Search

Buyers cannot assess data they cannot find or understand, and most data marketplace projects underinvest here. Use existing vocabularies instead of inventing a schema:

- **[DCAT version 3](https://www.w3.org/TR/vocab-dcat-3/)** (W3C Recommendation, August 2024) is "an RDF vocabulary designed to facilitate interoperability between data catalogs". Use `dcat:Dataset` for what is offered, `dcat:Distribution` for each form it comes in (file, API, table share), and `dcat:DataService` for APIs.
- **[schema.org Dataset](https://developers.google.com/search/docs/appearance/structured-data/dataset)** markup makes public listings eligible for Google Dataset Search. Google also accepts DCAT.
- **[Croissant 1.1](https://docs.mlcommons.org/croissant/docs/croissant-spec-1.1.html)** from MLCommons extends schema.org Dataset for machine-learning datasets: record sets, fields and file structure that training pipelines can load directly.

A listing usually needs a title and description, the provider, schema or data dictionary, time range and refresh frequency, row and file counts, distributions and formats, the licence offer, sample or preview, quality metrics, and the dataset version ID that ties it to the on-chain manifest hash.

Keep descriptive metadata off-chain, especially on a public network. A label such as "location history, 2.1 million devices" written to a public ledger advertises what a provider holds, and it cannot be edited if it turns out to be wrong.

## Licences as Contracts, Policies and Records

Competing guides often describe a token as "ownership" of data. In practice, a data licence has three layers that should never be confused:

| Layer | What it is | Where it lives | Enforced by |
|---|---|---|---|
| **Legal licence** | The agreement: permitted uses, prohibited uses, liability, termination, governing law | A document both parties can read, with its hash on-chain | Courts and contracts |
| **Machine-readable policy** | The same rules in a form software can evaluate: duration, purpose, prohibited actions, payment duty | A policy document, typically [ODRL](https://www.w3.org/TR/odrl-model/) | The access gateway and catalog |
| **On-chain record** | Proof that this buyer accepted this policy for this dataset version, and paid | The ledger | Anyone who can read the ledger |

[ODRL 2.2](https://www.w3.org/TR/odrl-model/), a W3C Recommendation, is "a policy expression language that provides a flexible and interoperable information model" for permissions, prohibitions and duties. It is also the policy language the Dataspace Protocol uses for dataset offers. Here is a licence offer for the worked example later in this article, written against the ODRL 2.2 information model and common vocabulary:

```json
{
  "@context": "http://www.w3.org/ns/odrl.jsonld",
  "@type": "Offer",
  "uid": "https://market.example/policy/ds-dwell-times/2026-11/standard",
  "assigner": "https://market.example/org/harbourline",
  "permission": [{
    "target": "https://market.example/dataset/ds-dwell-times/2026-11",
    "action": "use",
    "constraint": [
      { "leftOperand": "elapsedTime", "operator": "lteq",
        "rightOperand": { "@value": "P90D", "@type": "xsd:duration" } },
      { "leftOperand": "purpose", "operator": "isA",
        "rightOperand": "https://market.example/purpose/internal-analytics" }
    ],
    "duty": [{
      "action": "compensate",
      "constraint": [{ "leftOperand": "payAmount", "operator": "eq",
        "rightOperand": { "@value": "12000.00", "@type": "xsd:decimal" },
        "unit": "http://dbpedia.org/resource/United_States_dollar" }]
    }]
  }],
  "prohibition": [{
    "target": "https://market.example/dataset/ds-dwell-times/2026-11",
    "action": "distribute"
  }]
}
```

The gateway can check the 90-day term, and through the buyer's declared purpose and account type, the purpose constraint. It cannot check the prohibition on redistribution once a file has left. That is still a contract term, backed by audits and, where needed, by delivering results instead of files. The hash of this policy goes on-chain with the licence, so neither side can later claim different terms applied.

## Provenance, Versions and Integrity

**Hash each version, not just the dataset.** A manifest lists every file or table snapshot in a dataset version, with its SHA-256 hash, size and schema version. The hash of the manifest goes on-chain at listing time. A buyer who receives the files can recompute the hashes and confirm they match what was licensed. A new refresh is a new version with a new manifest, and licences name the versions they cover.

**Record derivations.** When a dataset is cleaned, aggregated or merged from several providers' inputs, record where it came from. [W3C PROV-O](https://www.w3.org/TR/prov-o/) gives a standard vocabulary for this: entities (datasets), activities (the processing job) and agents (who ran it), linked by relations such as `wasDerivedFrom`. The provenance graph stays off-chain. Its hash, or the hash of each version's provenance record, can be anchored alongside the manifest, so derived datasets can be traced back to their inputs and to the providers owed a share.

**Know what integrity proves.** A matching hash proves the bytes are unchanged since listing. It says nothing about whether they were right when listed. Malicious or inaccurate submissions are handled by:

- verified provider identities, through KYB and contractual warranties;
- automated checks at ingestion: schema validation, null rates, duplicates, freshness and outliers against previous versions;
- quality metrics computed by the platform and signed into the manifest;
- samples and previews;
- a dispute path with a refund window;
- delisting and reputational consequences for repeat problems.

## Access Control: Enterprise Identity, Grants and Audit Logs

Many blockchain marketplace designs assume buyers sign in with a crypto wallet. Enterprise buyers sign in with their company's identity provider, and their security teams expect it.

- **Single sign-on.** Use [OpenID Connect](https://openid.net/specs/openid-connect-core-1_0.html) (or SAML) federation, so a buyer's employees use corporate accounts and lose access when they leave.
- **Provisioning.** Use [SCIM (RFC 7644)](https://www.rfc-editor.org/rfc/rfc7644) to create and remove users and groups automatically from the buyer's directory.
- **Roles and attributes.** Role-based access control decides who in an organisation can accept licences, download or run queries. Attribute-based rules ([NIST SP 800-162](https://csrc.nist.gov/pubs/sp/800/162/upd2/final)) add conditions such as purpose, region or data classification.
- **No implicit trust.** Follow [zero trust](https://csrc.nist.gov/pubs/sp/800/207/final) principles: every request is authenticated and authorised against the current licence, not against a session that was valid yesterday.
- **Token exchange.** Swap a user's identity token for a narrow, dataset-specific access token, following [OAuth 2.0 Token Exchange (RFC 8693)](https://www.rfc-editor.org/rfc/rfc8693) or the [JWT access token profile (RFC 9068)](https://www.rfc-editor.org/rfc/rfc9068).
- **Wallets where they fit.** Organisations' on-chain accounts sign licence acceptances and receive payouts. The keys belong to the organisation and are held in custody with approval policies, not on an employee's laptop.

### Example code: an access gateway with grants, revocation and anchored logs

The module below is the enforcement point between the ledger and the data:

- It reads licence state indexed from on-chain events.
- It issues a 15-minute grant bound to one buyer, dataset version and licence, and the grant never outlives the licence.
- The delivery API re-checks revocation on every request.
- Every access is written to a hash-chained log, and a batch of log entries reduces to one Merkle root, computed as in [RFC 9162](https://www.rfc-editor.org/rfc/rfc9162), which is anchored on-chain.

```js
// Illustrative only: not production code, not audited. Node.js 20+, no dependencies.
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

const sha256 = (...parts) => createHash("sha256").update(Buffer.concat(parts)).digest();

// Licence records come from indexed contract events (granted, revoked). Times are Unix seconds.
export function licenceStatus(lic, { buyer, datasetId, version, now }) {
  if (!lic || lic.buyer !== buyer || lic.datasetId !== datasetId) return "no_licence";
  if (!lic.versions.includes(version)) return "version_not_licensed";
  if (lic.revokedAt !== undefined && lic.revokedAt <= now) return "revoked";
  if (now >= lic.expiresAt) return "expired";
  return "ok";
}

// Issue a short-lived grant bound to one buyer, dataset version and licence.
export function issueGrant(secret, lic, req, ttl = 900) {
  const status = licenceStatus(lic, req);
  if (status !== "ok") return { status };
  const exp = Math.min(req.now + ttl, lic.expiresAt); // never outlives the licence
  const claims = { sub: req.buyer, ds: req.datasetId, v: req.version, lic: lic.id, exp };
  const body = Buffer.from(JSON.stringify(claims)).toString("base64url");
  const sig = createHmac("sha256", secret).update(body).digest("base64url");
  return { status, token: `${body}.${sig}`, exp };
}

// Delivery API check. Revocation is re-checked here because a grant issued
// before a revocation would otherwise stay usable until it expires.
export function checkGrant(secret, token, { datasetId, version, now, revoked }) {
  const [body, sig] = String(token).split(".");
  if (!body || !sig) return { ok: false, reason: "malformed" };
  const expected = createHmac("sha256", secret).update(body).digest();
  const given = Buffer.from(sig, "base64url");
  if (given.length !== expected.length || !timingSafeEqual(given, expected))
    return { ok: false, reason: "bad_signature" };
  const c = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
  if (now >= c.exp) return { ok: false, reason: "expired" };
  if (c.ds !== datasetId || c.v !== version) return { ok: false, reason: "wrong_dataset" };
  if (revoked.has(c.lic)) return { ok: false, reason: "revoked" };
  return { ok: true, buyer: c.sub, licence: c.lic };
}

// Append-only access log: each entry commits to the one before it.
export function appendLog(log, event) {
  const prev = log.length ? log[log.length - 1].hash : "0".repeat(64);
  const entry = { ...event, prev };
  entry.hash = sha256(Buffer.from(JSON.stringify(entry))).toString("hex");
  log.push(entry);
  return entry;
}

export function verifyLog(log) {
  let prev = "0".repeat(64);
  for (const { hash, ...rest } of log) {
    if (rest.prev !== prev) return false;
    if (sha256(Buffer.from(JSON.stringify(rest))).toString("hex") !== hash) return false;
    prev = hash;
  }
  return true;
}

// Merkle tree hash as defined in RFC 9162 section 2.1.1, so one root per batch
// of log entries can be anchored on-chain instead of every entry.
export function merkleRoot(leaves) {
  if (leaves.length === 0) return sha256(Buffer.alloc(0));
  if (leaves.length === 1) return sha256(Buffer.from([0x00]), leaves[0]);
  let k = 1;
  while (k * 2 < leaves.length) k *= 2;
  return sha256(Buffer.from([0x01]), merkleRoot(leaves.slice(0, k)), merkleRoot(leaves.slice(k)));
}
```

We ran it against nine `node:test` cases on Node.js 24, and all passed:

- a valid grant;
- a grant used after its 15 minutes;
- a grant capped at licence expiry;
- refusal for expired, revoked, wrong-buyer and unlicensed-version requests;
- revocation enforced against a grant issued before it;
- forged and re-targeted grants;
- log edits and deletions;
- Merkle roots against the reference vectors in the [transparency-dev/merkle](https://github.com/transparency-dev/merkle) test suite.

In production, the signing secret lives in a key management service, grants are usually standard JWTs, and the revocation set is fed by an indexer that follows the chain with a bounded delay.

### Audit trails that providers can check

The hash-chained log shows edits and deletions to anyone holding the log. Anchoring a Merkle root of each batch on the ledger, hourly or daily, means the operator cannot later rewrite a batch without the root changing. Providers can then be given their own access entries plus a proof that those entries are in the anchored batch. That is how certificate transparency logs work: RFC 9162 notes that the append-only property "is achieved using Merkle Trees". Note that RFC 9162 is an Experimental RFC. The log proves what was recorded, not that every access went through the gateway, which is why delivery should only be possible through it.

## Time-Limited Access, Revocation and Expiry

Licence expiry and revocation are recorded on-chain, but they only matter if the gateway enforces them quickly. Three design rules:

1. **Keep grants short.** The grant lifetime is the maximum time a revoked buyer can keep using a grant that was valid when issued, unless the delivery API re-checks revocation itself, as the code above does. Delivery protocols differ here. Delta Sharing, for example, makes [URL and token expiry optional](https://github.com/delta-io/delta-sharing/blob/main/PROTOCOL.md), so check what your delivery layer actually enforces.
2. **Bound the indexing delay.** The gateway learns of on-chain revocations through an indexer. Monitor how far it lags the chain, and stop issuing grants if it falls behind.
3. **Rotate keys for future versions.** Revoking a buyer stops new grants. Encrypting the next version with a new key ensures old key material is useless for new data.

What revocation can achieve depends on the delivery mode:

| Delivery mode | What the buyer receives | What revocation or expiry achieves |
|---|---|---|
| **File download** | Decrypted copies | Stops further downloads and updates; cannot recall copies. Contracts, watermarking and audits cover reuse |
| **Query or table share** | Live query access to provider-hosted data | Stops access immediately; results already exported remain |
| **Compute-to-data** | Results of approved jobs, never raw data | Stops further jobs. [Ocean's documentation](https://docs.oceanprotocol.com/developers/compute-to-data) describes this model as letting data "remain on-premise" while third parties run specific compute tasks |
| **Streaming API** | A live feed | Stops the feed at the next check; delivered messages remain |

## Payments, Settlement and Revenue Distribution

Payments do not have to be on-chain for the licence record to be. Enterprise buyers often pay by invoice. The operator's finance system confirms the payment, and the licence is then recorded on-chain with a reference to that confirmation. Marketplaces with crypto-native buyers can take stablecoin payments directly in the licence transaction, which removes the reconciliation step but adds wallet, custody and payment rules.

Either way:

- **Record revenue shares where providers can check them.** For a dataset built from several providers' contributions, the shares can come from the manifest, such as the proportion of records each provider contributed. The ledger then records the amount owed to each.
- **Hold funds through a dispute window.** A provider can withdraw only after the window closes, and a failed integrity check or an undelivered key refunds the buyer.
- **Meter usage-based pricing off-chain** and settle it periodically, with the metering totals' hash anchored with the settlement.
- **Reconcile ledger records with the bank or treasury records** on a schedule.

Pricing models (fixed-term, subscription, per query, streaming) and escrow design are covered on the [data marketplace service page](/services/blockchain-data-marketplace-platform#pricing-previews-and-disputes).

## Privacy and Confidential Data

The rule is the same in every design: personal data, and hashes of personal data, stay off-chain. The European Data Protection Board's [Guidelines 02/2025 on blockchain](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf) (version 2.0, adopted 7 July 2026) say personal data in clear, encrypted or hashed form should not be registered on a blockchain and "should be stored off-chain". They also note that a hash of personal data "will also be considered personal data". Public networks add a further constraint: [ethereum.org](https://ethereum.org/en/privacy/) describes Ethereum as "a public and transparent ledger by design".

For confidential commercial data, the controls are encryption at rest with a key per dataset version, keys held in an HSM or key management service with logged release, and selective disclosure: previews, aggregates or compute-to-data instead of full files. On a permissioned ledger, also keep prices and buyer identities visible only to the parties involved. The marketplace-operator obligations (GDPR, US state privacy laws, the US Data Security Program, the EU Data Act and Data Governance Act) are set out on our [data marketplace page](/services/blockchain-data-marketplace-platform#personal-data-gdpr-and-us-privacy-laws). Health data exchange has its own [service page](/services/healthcare-data-exchange-blockchain).

## Enterprise Integration

A marketplace that requires providers to re-platform their data will struggle to get supply. The integration work usually includes:

- **Data platforms:** delivering through what buyers already use, such as table shares on Snowflake or OpenSharing/Delta Sharing, object storage with signed URLs, or REST and GraphQL APIs. The ledger records the licence regardless of the channel.
- **Identity:** OIDC or SAML federation and SCIM with each buyer's directory.
- **Finance:** invoices and payouts from the ERP, with ledger references on both.
- **Security operations:** access logs streamed to the buyer's and operator's SIEM, and alerts on unusual download volumes.
- **Ledger connectivity:** events from the ledger feed the catalog, the gateway and finance systems through an indexer, so most systems never talk to the chain directly.

Choosing the ledger platform, running nodes for a consortium and connecting it to ERP and identity systems is what our [enterprise blockchain solutions](/services/enterprise-blockchain-solutions) work covers.

## Governance and Dispute Resolution

A shared ledger needs shared rules. Before launch, the participation agreement and the consortium's governance should answer:

- Who approves new providers and listings, and who can delist a dataset after a complaint or a court order?
- Who can pause the marketplace, rotate keys, upgrade contracts or change fees, and with how many approvals and how much notice?
- How are disputes raised, evidenced and decided? Who refunds, and from which funds?
- Which law governs, and where are disputes heard?

A practical dispute flow:

1. **Raise.** The buyer raises a dispute within the window, citing a reason code: data does not match the manifest, key or access not delivered, or data materially differs from the listing description.
2. **Settle the mechanical cases from the ledger.** If the manifest hash check fails or no grant was ever issued, the buyer is refunded automatically.
3. **Review the substantive cases.** Where the data is present but wrong or misleading, a reviewer named in the agreement decides, using samples, the listing and quality metrics. The decision and any refund are recorded on-chain.
4. **Track repeat problems.** Repeat disputes against a provider trigger review or delisting.

Smart contracts handle steps 1 and 2. Judgement about data quality stays with people, under the agreement. See our [smart contract admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance) guide for the key-holding side.

## A Hypothetical Enterprise Data Marketplace, Step by Step

*Hypothetical example. "Harbourline Data Cooperative" and "Kitefield Freight" are fictional; the dataset, terms, price and shares are illustrative assumptions, not client data.*

Three container terminal operators form Harbourline to sell monthly, aggregated vessel dwell-time and berth-occupancy data, which contains no personal data, to logistics companies. The three terminals and the marketplace operator run a permissioned ledger. Buyers receive signed receipts and read access to their own licence records.

1. **The provider registers a dataset.** Terminal A uploads the November 2026 version through the onboarding service, which validates the schema, computes quality metrics and builds a manifest of file hashes. The listing transaction records the listing ID, version `2026-11` and the manifest hash. The files stay in encrypted storage in Terminal A's cloud account.
2. **The metadata becomes searchable.** The catalog publishes a DCAT record with a description, time range, refresh frequency, sample rows and the ODRL offer shown earlier.
3. **A buyer discovers the dataset.** An analyst at Kitefield Freight, signed in through Kitefield's identity provider, searches for berth-occupancy data and opens the listing.
4. **The parties agree terms.** Kitefield's procurement lead, who holds the role allowed to accept licences, accepts the 90-day, internal-analytics licence for $12,000.
5. **The ledger records the agreement and payment.** Kitefield pays Harbourline's invoice. Once finance confirms the payment, the licence is recorded with the buyer's organisation ID, version, policy hash, start, expiry and payment reference.
6. **Access is granted off-chain.** Kitefield's data engineer requests access. The gateway checks the licence, issues a 15-minute grant, and the delivery API serves the files, which Kitefield checks against the manifest hash.
7. **Usage and transactions are recorded.** Each download is written to the access log. At midnight the day's Merkle root is anchored on the ledger.
8. **Revenue is distributed.** After the 14-day dispute window, the ledger records the shares: 80% to the providers in proportion to records contributed (45%, 35% and 20% of that pool) and 20% to the operator. The payouts go out by bank transfer with ledger references.
9. **Access expires or is revoked.** On day 90 the licence expires and new grants are refused. Had Kitefield breached the terms, the operator could revoke the licence earlier under the agreement; the revocation event would stop grants within the indexer's lag. Copies already downloaded would be dealt with under the contract.

## Security and Business Risks

| Risk | What reduces it | What the blockchain cannot do |
|---|---|---|
| Unauthorised data access | Gateway-only delivery, short grants, revocation checks at delivery, encryption with per-version keys | Stop a legitimate buyer leaking what it received |
| Malicious or inaccurate datasets | Provider KYB and warranties, ingestion checks, signed quality metrics, samples, dispute window | Judge whether data is true |
| Compromised credentials | SSO with MFA, SCIM deprovisioning, scoped tokens, anomaly alerts on downloads | Undo access already used |
| Smart contract vulnerabilities | Small contracts, standard libraries, tests, an independent audit before launch, timelocked upgrades, an emergency pause | Make contract code correct by being on a chain |
| Licence enforcement limits | Contract terms, watermarking, audit rights, compute-to-data for sensitive data | Enforce terms after data leaves the platform |
| Privacy and regulatory obligations | Personal data off-chain, DPIAs where required, counsel review of each data category | Make unlawful sharing lawful |
| Provider–buyer disputes | Clear reason codes, automatic refunds for mechanical failures, named reviewers | Decide matters of judgement |
| Data availability | Redundant storage, provider SLAs, escrow copies for critical datasets | Keep off-chain data available |
| Operator or governance capture | Multisig and timelocks for admin actions, published rules, member votes | Prevent a single entity from controlling off-chain services, as the Ocean study shows |

Blockchain improves the transparency of records and the coordination between parties who do not fully trust each other. It does not on its own guarantee the quality, legality or accuracy of anything held off-chain. Designing the system around that limit is what our [blockchain engineering](/services/blockchain-engineering) teams do, from architecture and contracts to the indexers, gateways and operations around them.

## Questions to Answer Before You Build

- Which parties need to check the records independently? If the answer is nobody but the operator, a conventional database with signed logs may be enough. See [blockchain vs traditional database](/comparison/blockchain-vs-traditional-database).
- Would a data space connector, a platform share or a consortium ledger fit your participants better, and could you combine them?
- What will you deliver: files, query shares, compute results or streams? That choice decides what revocation can do.
- Who operates the catalog, gateway, storage and payouts, and what happens if that party leaves?
- Which datasets contain personal data, and who has confirmed the legal basis for sharing them?
- How will buyers sign in, and how will their access end when employees leave?

## Frequently Asked Questions

### What is blockchain data sharing?

It is a way for several organisations to share data while recording the listings, licence terms, payments, access rights and audit-log roots on a ledger they can all verify. The data itself stays off-chain and is delivered through conventional systems that check the ledger first.

### How does blockchain make data sharing more secure?

It makes the records tamper-evident and shared. No single party can quietly change who licensed what, when access ended or what was paid. Confidentiality still comes from encryption, access control and keeping data off-chain. A ledger does not encrypt data on its own.

### Does storing a hash on a blockchain prove ownership of data?

No. A hash proves that a file has not changed since it was recorded, and a signature proves which key recorded it. Ownership and the right to license data come from contracts and law, and neither proves the data is accurate.

### Can a blockchain enforce a data licence?

It can record the licence and let an access gateway enforce its time limits and revocation. It cannot stop a buyer copying or reusing data it has already received. Contracts, audits, watermarking and compute-to-data cover that.

### What should be stored on-chain in a data marketplace?

Listing IDs, manifest and policy hashes, licence records with start and expiry, payment confirmations, revenue shares, revocations and periodic audit-log roots. Datasets, descriptive metadata and personal data stay off-chain.

### How is access revoked in a blockchain data marketplace?

A revocation is recorded on-chain, an indexer passes it to the access gateway, and the gateway refuses new grants. The delivery API should also re-check revocation for grants already issued. Data delivered before revocation cannot be recalled.

### What is the difference between a data marketplace and a data space?

A data marketplace usually has an operator that runs the catalog, licensing and payments. A data space, such as one built on the Dataspace Protocol, connects participants' own connectors, which negotiate agreements directly using DCAT catalogs and ODRL policies. A ledger can be added to either to record agreements that no single participant controls.

### Can personal data be shared through a blockchain data marketplace?

Only off-chain, and only with a legal basis and the safeguards data protection law requires. EU data protection authorities advise against putting personal data on a blockchain in clear, encrypted or hashed form.

## Sources

- W3C, [ODRL Information Model 2.2](https://www.w3.org/TR/odrl-model/) and [ODRL Vocabulary](https://www.w3.org/TR/odrl-vocab/) (2018); [DCAT version 3](https://www.w3.org/TR/vocab-dcat-3/) (2024); [PROV-O](https://www.w3.org/TR/prov-o/) (2013).
- MLCommons, [Croissant 1.1](https://docs.mlcommons.org/croissant/docs/croissant-spec-1.1.html); Google Search Central, [Dataset structured data](https://developers.google.com/search/docs/appearance/structured-data/dataset).
- Eclipse Foundation, [Dataspace Protocol 2025-1](https://eclipse-dataspace-protocol-base.github.io/DataspaceProtocol/2025-1/) and [Eclipse Dataspace Components](https://eclipse-edc.github.io/documentation/); [IDSA](https://internationaldataspaces.org/); [Gaia-X](https://gaia-x.eu/).
- [Delta Sharing protocol](https://github.com/delta-io/delta-sharing/blob/main/PROTOCOL.md); Databricks, [Delta Sharing documentation](https://docs.databricks.com/aws/en/delta-sharing/); Snowflake, [Secure Data Sharing](https://docs.snowflake.com/en/user-guide/data-sharing-intro); AWS, [AWS Data Exchange user guide](https://docs.aws.amazon.com/data-exchange/latest/userguide/what-is.html).
- Ocean Protocol, [data NFTs and datatokens](https://docs.oceanprotocol.com/developers/contracts/datanft-and-datatoken) and [compute-to-data](https://docs.oceanprotocol.com/developers/compute-to-data); Hayashi et al., [Decentralized in design, concentrated in operation](https://arxiv.org/abs/2612.03030), arXiv 2612.03030 (December 2026).
- IETF, [RFC 7644 (SCIM)](https://www.rfc-editor.org/rfc/rfc7644), [RFC 8693 (Token Exchange)](https://www.rfc-editor.org/rfc/rfc8693), [RFC 9068 (JWT access tokens)](https://www.rfc-editor.org/rfc/rfc9068), [RFC 9162 (Certificate Transparency 2.0)](https://www.rfc-editor.org/rfc/rfc9162); OpenID Foundation, [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html); [transparency-dev/merkle](https://github.com/transparency-dev/merkle).
- NIST, [SP 800-162 (ABAC)](https://csrc.nist.gov/pubs/sp/800/162/upd2/final) and [SP 800-207 (Zero Trust Architecture)](https://csrc.nist.gov/pubs/sp/800/207/final).
- EDPB, [Guidelines 02/2025 on processing of personal data through blockchain technologies, version 2.0](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf); ethereum.org, [privacy](https://ethereum.org/en/privacy/).

## Related Guides and Services

- [Blockchain data marketplace development](/services/blockchain-data-marketplace-platform): licences, stablecoin payments, compute-to-data, pricing, disputes and the data rules for operators
- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions): permissioned ledgers, consortium governance and ERP and identity integration
- [Blockchain engineering services](/services/blockchain-engineering): architecture, contracts, indexers and operations from design to production
- [Healthcare data exchange on blockchain](/services/healthcare-data-exchange-blockchain): sharing health records between organisations
- [Permissioned blockchain governance with Hyperledger Fabric](/blogs/permissioned-blockchain-governance-hyperledger-fabric): channel policies and member governance
- [Smart contract admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance): who can pause, upgrade and change fees

## Plan Your Data-Sharing Architecture

If you are designing a data marketplace or consortium data-sharing service and need the on-chain and off-chain split, licence policies, access gateway and governance worked out before you build, we can go through them with you. We build the software; data rights, licence terms and legal conclusions stay with you and your counsel.

**[Book a Free Strategy Call](/contact)**
