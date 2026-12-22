# Fact Check and Evidence

Checked 22 December 2026. Binding = statute/regulation; Standard = HL7/NIST; Research = academic. Everything else in the article is labelled as our recommendation.

| Claim in article | Source text (short) | Source | Type |
|---|---|---|---|
| MedRec stores ownership and viewership permissions, not raw records | "data ownership and viewership permissions" | [PMC9739765](https://pmc.ncbi.nlm.nih.gov/articles/PMC9739765/) | Research |
| Recent work keeps encrypted FHIR resources off-chain with on-chain commitments and time-limited permissions | Abstract | [arXiv 2511.17464](https://arxiv.org/abs/2511.17464) | Research |
| MPI definition; `$match` operation | "a service used to manage patient identification in a context where multiple patient databases exist" | [FHIR R4 Patient $match](https://hl7.org/fhir/R4/patient-operation-match.html) | Standard |
| Provenance.signature | "A digital signature on the target Reference(s). The signer should match a Provenance.agent." | [FHIR R4 Provenance definitions](https://hl7.org/fhir/R4/provenance-definitions.html) | Standard |
| Attachment.hash is SHA-1, base64 | "The calculated hash of the data using SHA-1. Represented using base64." | [FHIR R4 data types](https://hl7.org/fhir/R4/datatypes-definitions.html) | Standard |
| NIST retires SHA-1, stop by 31 Dec 2030; collision attacks | "…December 31, 2030, in favor of the more secure SHA-2 and SHA-3…"; "collision attacks have been used to undermine SHA-1" | [NIST, Dec 2022](https://www.nist.gov/news-events/news/2022/12/nist-retires-sha-1-cryptographic-algorithm) | Standard body |
| Right to request amendment | 45 CFR 164.526 | [Cornell LII](https://www.law.cornell.edu/cfr/text/45/164.526) | Binding |
| UDI = fixed DI + variable PI (lot, serial, expiry…) | 21 CFR 830.3; FDA UDI basics | [830.3](https://www.law.cornell.edu/cfr/text/21/830.3), [FDA](https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/udi-basics) | Binding |
| Device.udiCarrier.deviceIdentifier definition | "a mandatory, fixed portion of a UDI that identifies the labeler and the specific version or model of a device" | [FHIR R4 Device](https://hl7.org/fhir/R4/device-definitions.html) | Standard |
| DeviceMetric.calibration | "the calibrations that have been performed or that are required to be performed" | [FHIR R4 DeviceMetric](https://hl7.org/fhir/R4/devicemetric-definitions.html) | Standard |
| UDI in complaint and servicing records | 21 CFR 820.35 (QMSR) | [820.35](https://www.law.cornell.edu/cfr/text/21/820.35); also blog-medical-device-traceability-data-validation-seo/06 | Binding |
| FDA premarket cybersecurity guidance covers "cyber devices" under 524B | "Section VII to address FDA's recommendations regarding section 524B of the FD&C Act for cyber devices" | [FDA cybersecurity](https://www.fda.gov/medical-devices/digital-health-center-excellence/cybersecurity) | Guidance |
| DSCSA product identifier and standardized numerical identifier | 360eee(14), (20) | [21 U.S.C. 360eee](https://www.law.cornell.edu/uscode/text/21/360eee) | Binding |
| Medication.batch.lotNumber | "The assigned lot number of a batch of the specified product." | [FHIR R4 Medication](https://hl7.org/fhir/R4/medication-definitions.html) | Standard |
| HIPAA integrity standard and addressable authentication mechanism | "(c)(1) Standard: Integrity… (2) Implementation specification: Mechanism to authenticate electronic protected health information (Addressable). Implement electronic mechanisms to corroborate…" | eCFR versioner API, 45 CFR 164.312 as of 2026-12-01; linked to [Cornell LII](https://www.law.cornell.edu/cfr/text/45/164.312) | Binding |
| Fabric private data: hash on ledger; purge leaves hash as evidence | "leaving behind a hash of the data on the blockchain to serve as immutable evidence of the private data" | [Fabric 2.5 private data](https://hyperledger-fabric.readthedocs.io/en/release-2.5/private-data/private-data.html) | Documentation |

## Recommendations (labelled as ours in the article)

Organization-scoped record keys, keyed fingerprints (HMAC), canonicalization before fingerprinting, version chains for amendments, gateway batch signing for device data, recording lot at administration, the implementation roadmap and the "when not to use" criteria.

## Deliberately not claimed

- No market size, breach cost, adoption or performance statistics.
- No claim that any deployment exists or that blockchain makes a system HIPAA compliant.
- No claim that DSCSA data reaches EHRs by default, or that hospitals must record serial numbers at administration.
- No client work or case study.
