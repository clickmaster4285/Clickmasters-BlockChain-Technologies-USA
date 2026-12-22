# 06 — Fact Check and Evidence

Checked 22 December 2026 on the local production build:

- all 28 external links returned HTTP 200;
- all internal links on the page returned 200;
- all 12 image URLs returned 200.

## Corrections before publishing

| Draft assumption | Correction | Source |
|---|---|---|
| AWS Data Exchange is a current option | It stops accepting new subscribers on 15 January 2027 and support ends on 28 February 2028. The article says so | AWS Data Exchange user guide |
| EDPB 02/2025 is a draft | Version 2.0 was adopted 7 July 2026 (v1.1 of April 2025 was the consultation version) | EDPB PDF |
| Croissant 1.0 | The current version is 1.1 (29 January 2026) | MLCommons spec |
| RFC 9162 is a standard | It is Experimental (it obsoletes RFC 6962). The article says so | rfc-editor.org |
| Delta Sharing tokens are short-lived | Expiry is optional; "the bearer token can be seen as never expire" when there is no `expirationTime`. The article says expiry is optional | Delta Sharing PROTOCOL.md |
| A GitHub URL for the Dataspace Protocol catalog spec | My draft URL was wrong. Replaced with the verified catalog.protocol.md URL | Source agent |

## Claims and evidence

| Claim | Evidence | URL |
|---|---|---|
| ODRL 2.2 is a W3C policy expression language | "a policy expression language that provides a flexible and interoperable information model" (Recommendation, 15 Feb 2018) | w3.org/TR/odrl-model/ |
| The ODRL terms in the example exist | `Offer`, `assigner`, `elapsedTime`, `purpose`, `isA`, `lteq`, `compensate`, `payAmount`, `unit`, `distribute` found as term anchors | w3.org/TR/odrl-vocab/ (fetched) |
| DCAT 3 purpose, Dataset, DataService | "an RDF vocabulary designed to facilitate interoperability between data catalogs published on the Web" (Recommendation, 22 Aug 2024) | w3.org/TR/vocab-dcat-3/ |
| PROV-O entities, activities, agents, wasDerivedFrom | Recommendation, 30 Apr 2013 | w3.org/TR/prov-o/ |
| Croissant extends schema.org Dataset for ML | "The Croissant metadata format simplifies how data is used by ML models" | docs.mlcommons.org (spec 1.1) |
| Google Dataset Search uses schema.org Dataset, accepts DCAT | Google Search Central dataset docs | developers.google.com |
| Dataspace Protocol: publish, negotiate, access; catalog reuses DCAT and ODRL | "defines the schemas and protocols required for entities to publish data, negotiate Agreements, and access data"; "The Catalog Protocol reuses properties from the DCAT and ODRL vocabularies" | DSP 2025-1; GitHub catalog spec |
| EDC implements DSP | "a framework for building globally-scalable data sharing services" | eclipse-edc.github.io |
| Snowflake sharing does not copy data | "no actual data is copied or transferred between accounts" | docs.snowflake.com |
| Ocean data NFTs and datatokens; compute-to-data | "ERC20 datatokens represent licenses to access the assets"; compute-to-data "enables the data to remain on-premise…" | docs.oceanprotocol.com |
| Ocean empirical study | Abstract fetched from export.arxiv.org: 47 months, 4,413 orders; "Paid trading arose almost entirely during a reward program"; tokens "mostly consumed in the transaction that acquired them"; availability "depended on off-chain services and decision rights, each held by a single entity"; base layer "worked as designed" | arxiv.org/abs/2612.03030 |
| RFC 9162 append-only via Merkle trees | "The append-only property of each log is achieved using Merkle Trees." | rfc-editor.org/rfc/rfc9162 |
| Merkle implementation is correct | All 8 reference roots reproduced | github.com/transparency-dev/merkle testonly/constants.go (fetched) |
| RFC 7644, 8693 and 9068 scope | IETF abstracts (Standards Track) | rfc-editor.org |
| NIST SP 800-162 ABAC; SP 800-207 zero trust | "Zero trust assumes there is no implicit trust granted to assets or user accounts" | csrc.nist.gov |
| EDPB: personal data in clear, encrypted or hashed form should be stored off-chain; a hash of personal data is personal data | Para 104: "…personal data in those forms should be stored off-chain"; para 52: "the hash will also be considered personal data" | EDPB Guidelines 02/2025 v2.0 |
| Ethereum is public by design | "Ethereum is a public and transparent ledger by design" | ethereum.org/en/privacy/ |

## Deliberately not claimed

- No search volumes, rankings, client projects or results. Harbourline and Kitefield are fictional and labelled twice.
- No claim that blockchain encrypts data, proves ownership or guarantees quality. The article states the opposite with reasons.
- No claim that any model is best. The comparison table lists trade-offs, and the build-question list includes "a conventional database may be enough".
- EU Data Act, DGA, GDPR obligations, US state laws and the DOJ Data Security Program are left to the service page, linked by anchor, to avoid duplication and stale restatement.
- Competitors' misleading claims are corrected in general terms, without naming them.
