# 06 — Fact-Check and Evidence

All sources were checked on 16 December 2026. Regulation text was read from Cornell LII (eCFR mirror). GS1 PDFs and GCCA PDFs were downloaded and read with pdftotext.

## Regulations (binding)
| Claim in article | Source and wording |
|---|---|
| The Sanitary Transportation rule covers shippers, loaders, carriers and receivers; it does not apply to non-covered businesses (< $500,000 average annual revenue, inflation-adjusted, 3-year rolling), farm transport, or facilities regulated exclusively by USDA | 21 CFR 1.900(a)–(b)(3); 1.904 definitions of "Non-covered business" and "Transportation operations" (excludes "transportation activities that are performed by a farm") |
| Motor or rail vehicle | 1.904 "Vehicle means a land conveyance that is motorized … or that moves on rails" |
| Effective measures for food requiring temperature control | 1.908(a)(3)(iii) |
| Shipper specifies in writing an operating temperature, including pre-cooling if necessary | 1.908(b)(2) |
| Loader verifies the compartment is adequately prepared, including pre-cooling | 1.908(c)(2) |
| Receiver assessment, with quoted wording | 1.908(d), quoted verbatim |
| Carrier demonstrates on request, by any means agreeable, such as ambient readings at loading and unloading or time/temperature data | 1.908(e)(2), applicable where there is a written agreement (1.908(e)) |
| Hold until a qualified individual's determination, quoted | 1.908(a)(6), quoted verbatim |
| Records cover specifications, procedures, agreements and training; no recording device or format is prescribed | 1.912(a)–(e), (g) ("original records, true copies … or electronic records") |
| Storage conditions protect against contamination and deterioration | 117.93 |
| Corrective actions: identify and correct, reduce recurrence, evaluate all affected food, prevent entry into commerce, document | 117.150(a)(2)(i)–(iv), (d) |
| Qualified individual definition | 117.3 |
| FSMA 204 cooling KDEs carry no temperature | 1.1325(b)(1)(i)–(vii) |

## FDA guidance (non-binding)
- Guidance for Industry: Sanitary Transportation of Food, April 2010 (docket FDA-2020-D-1920). Issued before the rule. It lists "Improper refrigeration or temperature control of food products (temperature abuse)" first among problem areas and recommends "Good communications between shipper, transporter and receiver". Labelled non-binding in the article.
- FSMA FAQ page: Sanitary Transportation FAQs (ST2018.x), e.g. the rule does not require carriers to carry specific documentation. Cited as a general source.
- FDA Sanitary Transportation final rule overview page: key requirements (vehicles, operations, training, records).

## Industry practice
GCCA, Cold Chain – Transportation Best Practices, v4.0, February 2024:
- 1.4: numeric temperatures with UCL/LCL; "Plans that reference 'frozen' or 'chilled' … should not be accepted".
- 1.5: cumulative exposure above UCL "may result in unsafe food"; risk-based assessment; written procedures for deviations including inspection and criteria.
- "refrigeration units are designed to maintain product temperature, not change it".
- Internal (pulp) temperature, IR on sealed packages, thermometer between packages; "placing a calibrated thermometer between two cases".
- Cycle-Sentry with tight-control cargo "can result in product hot spots".
- Operating limit more restrictive than the critical limit.
- Telematics "every 5 minutes but no longer than 15 minutes".
- Return Air Temperature "is not necessarily the same as the product temperature … sensors are generally located along the floor".

## GS1 standards
| Claim | Source |
|---|---|
| EPCIS 2.0 ratified June 2022; `sensorElement` with optional `sensorMetadata` and one or more `sensorReport` | EPCIS Standard 2.0, 7.3.7.1 |
| Fields: type, uom, minValue, maxValue, meanValue, startTime, endTime, deviceID, rawData, exception | 7.3.7.1.1–2 |
| `gs1:Temperature` measurement type | CBV 2.0, 7.6.3 |
| `gs1:ALARM_CONDITION` | CBV 2.0 sensor alert types ("Indicates the reporting of an alarm condition detected by a sensor device") |
| Raw data should not go in events; use rawData | EPCIS 7.3.7.1 non-normative explanation ("EPCIS SHOULD NOT be used to accommodate raw sensor data unless there is a strong reason") |
| eventTime is the business step, not the sensor observation | EPCIS 7.3.7.1.1 note |
| Worked example with min/max temperature per storage move | EPCIS and CBV Implementation Guideline 2.0 (ratified March 2023), 5.11.1 |

## Not claimed
- No temperature thresholds of any kind. FDA Food Code retail limits appear in the SERPs but were deliberately excluded: they apply to retail and foodservice, not to all supply-chain shipments.
- No statistics on excursion frequency, losses or costs.
- No case studies, customers or results.
- No claim that a ledger, device signature or EPCIS event proves food safety or compliance.
- No claim that FSMA 204 requires temperature records.
- Possible disposition outcomes are listed as possibilities under "your procedures", not as regulatory options.
