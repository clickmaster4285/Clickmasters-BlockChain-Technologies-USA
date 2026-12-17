<!--
PAGE METADATA (for implementation — not visible copy)
Source: research in 02-competitor-research.md and 03-keyword-research.md; fact-check in 06-fact-check-and-evidence.md
Page type: blog post (operational guide for food quality, food safety, cold storage, transport and supply chain technology teams), category Guides
SEO title: Food Cold Chain Temperature Excursion Guide | Clickmasters
Meta description: What to do when a refrigerated food shipment or cold room goes out of range: hold the product, investigate, get a qualified assessment, and document it.
URL: /blogs/food-cold-chain-temperature-excursions
Breadcrumb: Home › Blog › Food Cold Chain Temperature Excursions
Primary keyword: cold chain temperature excursion (food); secondary: food temperature excursion management, temperature deviation in food transportation, cold chain corrective actions, refrigerated transport temperature monitoring, product temperature vs air temperature, EPCIS sensor data, food cold chain monitoring
Supports: /services/blockchain-development-food-safety (keeps "food safety blockchain", "FSMA 204 blockchain"). Not targeted: logistics blockchain and freight cold chain records (/industries/blockchain-development-logistics), cross-industry traceability (/industries/blockchain-development-supply-chain), FDA Food Code retail holding temperatures.
Regulatory statements are labelled as rule (21 CFR text), guidance (FDA 2010 guidance, non-binding) or industry practice (GCCA). No universal temperature limits. Not legal, regulatory or food safety advice.
Author: Clickmasters Blockchain Team · Published 16 December 2026
-->

# How to Handle Food Cold Chain Temperature Excursions: Monitoring, Investigation, and Corrective Actions

**A cold chain temperature excursion is any period when refrigerated or frozen food, or the space it is held in, goes outside the temperature range specified for it. Handling one well means holding the affected product, working out which lots and shipments were exposed and for how long, checking whether the readings can be trusted, and having a qualified person decide whether the food is still safe before it moves again. A reading that returns to normal is not, by itself, that decision.**

A temperature alert is the start of an investigation, not its conclusion. Some alerts come from a logger left near a door, and the product never warmed. Others hide a real problem: the air in a trailer looked fine while pallets loaded warm never cooled down. What protects consumers, and your business, is a procedure that turns an alert into a documented decision about specific lots.

This guide is for food manufacturers and processors, distributors, cold storage operators, refrigerated carriers, food safety and quality teams, and the technology teams that build their monitoring and traceability systems. It covers US requirements and common industry practice. It is operational and technical guidance, not legal, regulatory or food safety advice. Your temperature limits and disposition decisions come from your own food safety plan, product specifications and qualified staff.

> - **No universal number.** Acceptable limits depend on the food, its condition and the written specification for that shipment or storage area.
> - **Hold, then decide.** Under FDA's sanitary transportation rule, food with a possible material failure of temperature control must not be sold or distributed unless a qualified individual determines it was not rendered unsafe.
> - **Air is not product.** A short spike in air temperature may not change product temperature; a steady air reading may hide warm product.
> - **Records are evidence, not proof of safety.** A complete temperature history, on paper, in a database or on a ledger, still needs a qualified assessment.

## What Is a Cold Chain Temperature Excursion?

An excursion is a departure from a specified temperature condition. In practice, three numbers define it:

- **The set point** the refrigeration unit or cold room is set to hold.
- **The upper and lower limits** the food must stay within, which industry guidance often calls the upper control limit (UCL) and lower control limit (LCL).
- **A time allowance**, if any, for how long the food may spend outside those limits before it needs assessment.

There is no single temperature that applies to all food. A frozen dessert, a bagged salad, fresh fish and a shelf-stable sauce have different needs, and so can the same food at different stages, such as raw ingredient and finished product. The Global Cold Chain Alliance's [Cold Chain – Transportation Best Practices](https://www.gcca.org/wp-content/uploads/2025/10/2024-Final-GCCA-Cold-Chain-Best-Practices-Guide-Global.pdf) guide (version 4.0, February 2024) recommends that written specifications give a numeric temperature or range with "not to exceed" and "not below" margins, and says plans that only say "frozen" or "chilled" should not be accepted. It also notes that exceeding the upper limit for a specified cumulative exposure time is what may make food unsafe, so the time a product spends out of range matters as much as the peak reading.

Excursions also matter for quality: texture, shelf life and appearance can suffer even when safety does not. Keep the two questions separate, because they lead to different decisions.

| An alert tells you | It does not tell you |
|---|---|
| A sensor recorded a value outside a configured threshold | That the food reached that temperature |
| When the sensor recorded it | That the sensor was accurate, calibrated or correctly placed |
| Which device sent it | Which lots were next to that device |
| That a deviation may have occurred | That the food is unsafe, or that a rule was broken |

## What US Rules Require, and What Is Industry Practice

**The Sanitary Transportation rule (21 CFR Part 1, Subpart O)** covers shippers, loaders, carriers and receivers moving food by motor or rail vehicle in the US, with exclusions that include businesses under an inflation-adjusted $500,000 in average annual revenue, transport performed by farms, and facilities regulated exclusively by USDA ([21 CFR 1.900](https://www.law.cornell.edu/cfr/text/21/1.900), [1.904](https://www.law.cornell.edu/cfr/text/21/1.904)). For food that requires temperature control for safety, [21 CFR 1.908](https://www.law.cornell.edu/cfr/text/21/1.908) requires that:

- The shipper specifies in writing an operating temperature for the carrier, including pre-cooling if necessary.
- The loader verifies that each refrigerated compartment is adequately prepared and pre-cooled if necessary.
- The receiver takes steps to assess that the food was not subjected to significant temperature abuse, "such as determining the food's temperature, the ambient temperature of the vehicle and its temperature setting, and conducting a sensory inspection".
- Where the carrier is responsible under a written agreement, it must, if asked, demonstrate that it maintained the specified temperature, by any means agreeable to carrier and shipper, such as ambient readings at loading and unloading or time/temperature data from the trip.
- Anyone who becomes aware of "an indication of a possible material failure of temperature control" must not sell or distribute the food, and must take appropriate action, including telling other parties as necessary, "unless a determination is made by a qualified individual that the temperature deviation or other condition did not render the food unsafe."

The rule's record requirements cover written specifications, procedures, agreements and carrier training ([21 CFR 1.912](https://www.law.cornell.edu/cfr/text/21/1.912)); it does not prescribe a recording device or a format for temperature data.

**In storage**, food must be held under conditions that protect it against contamination and deterioration ([21 CFR 117.93](https://www.law.cornell.edu/cfr/text/21/117.93)). Where a facility's food safety plan uses refrigeration as a preventive control, [21 CFR 117.150](https://www.law.cornell.edu/cfr/text/21/117.150) requires corrective actions that identify and correct the problem, reduce the chance it recurs, evaluate all affected food for safety, and prevent affected food from entering commerce if its safety cannot be assured, with all corrective actions documented in records.

**FSMA 204, the Food Traceability Rule,** does not add temperature records. Its Key Data Elements identify lots, quantities, locations, dates and reference documents; even the cooling event records the date and place of cooling, not a temperature ([21 CFR 1.1325](https://www.law.cornell.edu/cfr/text/21/1.1325)). Its value in an excursion is identifying which lots went where.

**Industry practice** fills in the detail the rules leave open: how to set limits, monitor and respond. FDA's [2010 guidance on sanitary transportation](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-industry-sanitary-transportation-food), issued before the rule and non-binding, lists "improper refrigeration or temperature control of food products (temperature abuse)" first among transport risks and recommends good communication between shipper, transporter and receiver. The GCCA guide is the most detailed industry reference. Treat both as recommendations, not requirements.

## Common Causes of Temperature Excursions

- **Product loaded warm.** The GCCA guide points out that, with a few exceptions, refrigeration units are designed to maintain product temperature, not change it.
- **No pre-cooling, or the wrong set point.** A trailer or container that was not pre-cooled as specified, or a controller set to the wrong temperature.
- **Dock delays and door openings.** Long dwell times on unrefrigerated docks, multi-stop deliveries and doors left open.
- **Equipment and power failures.** Refrigeration unit faults, fuel or power loss, defrost problems, or a cold room compressor failure.
- **Airflow problems.** Blocked return air from tight loading, or a unit run in cycle (start-stop) mode with cargo that needs continuous airflow, which the GCCA guide warns can cause hot spots.
- **Measurement problems.** Sensors placed near doors, walls or evaporator outlets, uncalibrated devices, wrong time settings, or loggers that were never started.
- **Data gaps.** Telematics units that lose signal, gateways that go offline or logs that cannot be downloaded, which leave no evidence either way.
- **Procedure gaps.** Unclear specifications, no named person responsible for alerts, or handoffs where nobody checks the readings.

## Air Temperature Is Not Product Temperature

Most monitoring measures air. The GCCA guide notes that the return air reading on a refrigeration unit "is not necessarily the same as the product temperature or the overall temperature of the cargo area", because those sensors generally sit near the floor. Product has thermal mass: a brief rise in air temperature from a door opening may barely change the temperature inside a pallet, while warm product can stay warm for hours in air that reads correctly.

That is why the receiving requirement in 21 CFR 1.908(d) names the food's temperature alongside the vehicle's ambient temperature and setting. Where the food allows it, product temperature is measured with a calibrated probe in the product, by placing a thermometer between cases, or by an infrared reading of the surface of sealed packages, which the GCCA guide describes as options. Probing destroys a sample and infrared reads only the surface, so your procedure should say which method applies to which product.

## How Food Businesses Detect Temperature Deviations

| Method | What it records | Limits to keep in mind |
|---|---|---|
| Refrigeration unit controller download | Set point, return and discharge air, unit alarms, defrost cycles | Air near the unit, not product; often read only after delivery |
| Single-use or reusable data loggers | Air or probe readings at fixed intervals per shipment | Must be started, placed well and read at receiving |
| Real-time telematics and IoT sensors | Temperature, location, door status, sent during the trip | Coverage gaps; the GCCA guide recommends transmissions every 5 minutes and no longer than 15 |
| Cold room and warehouse monitoring | Continuous room temperature with alarms | One sensor may not represent every rack position |
| Manual checks and receiving probes | Product and air readings at loading and receiving | Only as good as the thermometer's calibration and the method |

Alert thresholds should be set below the point where safety is in question. The GCCA guide describes carriers using an operating limit that is more restrictive than the critical limit, so there is time to fix a problem before it becomes critical. Every alert also needs an owner: a named role, a backup and a time by which someone must acknowledge it, around the clock if product moves at night.

## What to Do When a Temperature Excursion Occurs

Use this order as a starting point and adapt it to your written procedures.

1. **Acknowledge and record the alert.** Note who received it, when, and from which device or location.
2. **Contain the risk.** Fix the cause if you can: close doors, restart or repair the unit, move product to working refrigeration. Stabilizing temperature does not settle what happened to the product already exposed.
3. **Identify the shipment, products and lots.** Link the device to the trailer, container or room, then to the shipments, products, pallets (SSCCs) and lot codes it covered.
4. **Place the product on hold.** Stop sale, shipment or use of the affected lots, and tell partners who hold or are about to receive them.
5. **Preserve the original data.** Download and keep the raw readings, timestamps and device identifiers before anything is reset, overwritten or summarized.
6. **Check the sensor.** Confirm device identity, placement, calibration status, battery and clock.
7. **Establish magnitude and duration.** How far outside the limit, for how long, and how many times, using the specification's limits and any time allowance.
8. **Gather the handling records.** Loading, pre-cooling and pre-trip records, transit stops, storage moves and receiving records.
9. **Measure product temperature** where appropriate, using a documented method and calibrated equipment.
10. **Escalate to the responsible food safety person** with the evidence gathered so far.
11. **Get a qualified assessment and decision.** A qualified individual decides whether the food is still safe and what happens to it.
12. **Record the decision and corrective actions,** including the cause, the fix and how recurrence will be prevented.
13. **Notify the parties that need to know,** such as the shipper, carrier, receiver or customers, as your agreements and procedures require.
14. **Close the incident** only when the decision, the evidence behind it and the corrective actions are on file.

## How to Investigate a Temperature Excursion

The investigation answers two questions: what did the food actually experience, and why did it happen?

| Evidence | Question it answers | Where it usually lives |
|---|---|---|
| Raw sensor readings and timestamps | What was recorded, when and how often | Logger software, telematics or monitoring platform |
| Device ID, calibration and accuracy records | Can the readings be trusted? | Device management system, calibration certificates |
| Sensor placement | Did the sensor represent the product? | Loading records, photos, procedures |
| Set point and unit operating mode | Was the equipment set up as specified? | Refrigeration unit download, pre-trip record |
| Loading, pre-cooling and product temperatures at loading | Was the product cold when it was loaded? | Shipper's loading checklist |
| Stops, door events and dwell times | When and where heat could have entered | Telematics, driver logs, dock records |
| Product temperature at receiving | What the food reached, as opposed to the air | Receiving record |
| Shipment and lot identifiers | Which lots, and how much of each, were exposed | Bill of lading, advance ship notice, WMS |
| Carrier and receiver communications | Who knew what, and when | Email, carrier portal, incident log |
| Previous incidents on the same unit, lane or room | Is this a repeat? | Maintenance and incident history |

Treat missing data as a finding in its own right. A gap in the readings does not show that the food stayed cold, and the decision maker needs to know it is there.

## Making and Documenting the Disposition Decision

The decision belongs to someone qualified to make it. Federal regulations define a qualified individual as a person with the education, training or experience necessary to manufacture, process, pack or hold clean and safe food as appropriate to their assigned duties ([21 CFR 117.3](https://www.law.cornell.edu/cfr/text/21/117.3)). That person weighs the readings, product temperatures, the product's sensitivity, the specification and any validated time and temperature criteria in your food safety plan. Depending on the evidence, possible outcomes include releasing the product, diverting or reconditioning it under your procedures, rejecting the load, or destroying the product. Releasing food only because the readings returned to range is not an assessment.

Record, at minimum:

- The lots, quantities and locations affected.
- The readings and product temperatures relied on, with their source and any gaps.
- The limits and criteria applied.
- The decision, who made it, and when.
- The cause found and the corrective and preventive actions.
- Who was notified.

## Linking Temperature Records to Lots and Trading Partners

An excursion record is only useful if it can be tied to the product. Most of that link comes from identifiers you already use: the shipment's bill of lading or advance ship notice, pallet SSCCs, GTINs and lot codes, and the location identifiers of shipper and receiver. If the device ID is recorded against the shipment at loading, the readings can be traced to every lot on board, and your traceability records show where those lots went next.

GS1's [EPCIS 2.0 standard](https://ref.gs1.org/standards/epcis/) (ratified June 2022) added a `sensorElement` for this. An event such as shipping, storing or receiving can carry `sensorReport` entries with a measurement type such as `gs1:Temperature` from the [Core Business Vocabulary](https://ref.gs1.org/standards/cbv/), a unit, minimum, maximum or mean values over a start and end time, the device ID, and a `rawData` link to the full readings. An alert can be expressed with an exception value such as `gs1:ALARM_CONDITION`. The standard advises against putting raw sensor data in EPCIS events: share an aggregated, business-oriented summary and point to the raw data. The standard also notes that an event's time records when the business step happened, not when a sensor reading was taken, so sensor times go in their own fields. GS1's [implementation guideline](https://ref.gs1.org/guidelines/epcis-cbv/) includes a worked example that reports minimum and maximum temperatures for each storage move of a pallet.

When records like these are shared among the partners who handled a lot, [blockchain-based food traceability systems](/services/blockchain-development-food-safety) and conventional platforms can both answer the question that matters in an excursion: which lots were in the affected trailer or room, and who has them now.

## Where IoT, EPCIS and a Shared Ledger Fit

Each layer does a different job, and none of them replaces the assessment.

| Layer | Its job | What it cannot do |
|---|---|---|
| Sensor or logger | Measure air or product temperature at a point and time | Measure what it is not near; stay accurate without calibration |
| Monitoring platform | Store raw readings, raise alerts, route them to owners | Decide whether food is safe |
| EPCIS events | Share summaries tied to products, lots and locations in a standard format | Prove that the summary matches the physical conditions |
| Shared, permissioned ledger | Keep a tamper-evident record of who submitted which summary, when, and in what order, across companies | Make an inaccurate sensor accurate, or show that food was safe |

**What can go on a ledger:** a fingerprint (hash) of the raw data file, the shipment or lot reference, the excursion summary, the device ID, signatures from the parties, and a reference to the disposition record.

**What stays off-chain:** the raw readings, calibration certificates, photos, the qualified individual's assessment and commercial terms, in the systems that already hold them.

A device can sign its readings so that later changes are detectable. That proves which device sent the data, not that the device was in the right place, working or calibrated. A ledger preserves what it is given, including a wrong reading.

A shared record helps where several companies contribute evidence about the same lot and may disagree about it: handoffs between a shipper, a carrier, a cold store and a receiver, disputed claims about who broke the cold chain, or a lot history that many partners need to check. If one company controls the monitoring end to end, or its partners already exchange logger data and resolve disputes without trouble, a monitoring platform and a database are usually enough. Our [blockchain development for logistics](/industries/blockchain-development-logistics) page covers carrier-side condition records, and [blockchain oracle integration](/process/blockchain-oracle-integration) explains how off-chain data such as sensor readings reaches a ledger.

## Temperature Excursion Procedure Checklist

- **Limits:** numeric set points, upper and lower limits and any time allowances for each product, in writing and shared with carriers and storage providers.
- **Sensors:** device types chosen for the product and route; placement rules for trailers, containers and rooms; product-probe or between-case methods for receiving.
- **Calibration:** a schedule, records per device and a rule for what happens when a device fails verification.
- **Monitoring frequency:** logging and transmission intervals that match the product's sensitivity.
- **Alert ownership:** named roles, backups, acknowledgment times and an out-of-hours contact list.
- **Escalation:** when food safety staff, the shipper, the carrier or customers must be told.
- **Hold procedure:** how lots are put on hold in the warehouse system and physically segregated.
- **Qualified assessment:** who may decide, the criteria they apply and how decisions are recorded.
- **Corrective action records:** cause, fix, preventive action and closure date.
- **Data linkage:** device ID recorded against shipment, pallet and lot at loading.
- **Partner communication:** written agreements on who provides which data, in what format, and how quickly.
- **Review:** periodic review of incidents by lane, carrier, unit and room to find repeats.

## Common Mistakes to Avoid

- **Treating every alert as proof of unsafe food,** or as no problem because the reading recovered.
- **Ignoring duration.** A high peak for minutes and a moderate rise for hours are different exposures.
- **Relying only on ambient air readings** when product temperature can be measured.
- **Skipping the sensor check.** Uncalibrated, misplaced or unstarted loggers produce confident numbers.
- **Losing the link between readings and lot codes,** so nobody can say which lots were exposed.
- **Releasing product before the assessment** to keep orders moving.
- **Assuming an immutable record means accurate data.** Tamper-evidence protects the record, not the reading.
- **Treating technology as a food safety control.** Monitoring and ledgers support your preventive controls; they are not substitutes for them.

## Frequently Asked Questions

### What is a cold chain temperature excursion?

A period when temperature-controlled food, or the space holding it, goes outside its specified temperature range. Whether it affects safety depends on how far and how long the food itself was out of range, and on the product.

### What should a food business do when a shipment exceeds its temperature limits?

Hold the affected product, identify the lots, preserve the original readings, check the sensor, measure product temperature where appropriate, and have a qualified individual decide whether the food is safe. Under FDA's sanitary transportation rule, food with a possible material failure of temperature control must not be sold or distributed until that determination is made.

### How are temperature excursions documented?

With the raw readings and device details, the lots affected, product temperatures, the limits applied, the decision and who made it, the cause and the corrective actions. Facilities whose food safety plans use refrigeration as a preventive control must document corrective actions in records.

### Why is product temperature different from air temperature?

Food has thermal mass, so it warms and cools more slowly than the air around it. Air sensors may also sit far from the load. A short air spike can leave product cold, while product loaded warm can stay warm in air that reads correctly.

### Can EPCIS record temperature sensor data?

Yes. Since EPCIS 2.0, events can include a sensor element with temperature summaries, device IDs, alarm conditions and a link to raw data. GS1 recommends sharing summaries rather than raw readings in the events themselves.

### Can blockchain prove that food was stored safely?

No. A ledger can show that a record has not changed since it was written and who wrote it. It cannot show that the sensor was accurate or well placed, or that the food is safe. That still takes calibrated measurement and a qualified assessment.

### How can temperature records be linked to food lot traceability?

Record the device ID against the shipment, pallet and lot codes when the load is built, and keep the shipment's reference documents. The readings can then be traced to every lot on board, and your traceability records show where each lot went next.

## Conclusion

Handling a temperature excursion is a procedure, not a reading: contain the problem, hold the product, tie the readings to lots, check that the readings can be trusted, measure the product, and let a qualified person decide and document the outcome. Good monitoring, clear specifications and lot-level records make that faster and easier to defend. Where several companies handle the same lots and need to trust one shared history of readings, handoffs and decisions, [food safety blockchain development](/services/blockchain-development-food-safety) can add a shared evidence layer on top of the monitoring and traceability systems you already run, not in place of them.

## Sources

- 21 CFR Part 1, Subpart O (Sanitary Transportation of Human and Animal Food): [1.900](https://www.law.cornell.edu/cfr/text/21/1.900), [1.904](https://www.law.cornell.edu/cfr/text/21/1.904), [1.908](https://www.law.cornell.edu/cfr/text/21/1.908), [1.912](https://www.law.cornell.edu/cfr/text/21/1.912); FDA, [Sanitary Transportation final rule overview](https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-sanitary-transportation-human-and-animal-food) and [FSMA frequently asked questions](https://www.fda.gov/food/food-safety-modernization-act-fsma/frequently-asked-questions-fsma).
- 21 CFR Part 117: [117.3](https://www.law.cornell.edu/cfr/text/21/117.3) (definitions), [117.93](https://www.law.cornell.edu/cfr/text/21/117.93) (warehousing and distribution), [117.150](https://www.law.cornell.edu/cfr/text/21/117.150) (corrective actions); 21 CFR [1.1325](https://www.law.cornell.edu/cfr/text/21/1.1325) (FSMA 204 records for harvesting and cooling).
- FDA, [Guidance for Industry: Sanitary Transportation of Food](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-industry-sanitary-transportation-food) (April 2010, issued before the rule; non-binding).
- Global Cold Chain Alliance, [Cold Chain – Transportation Best Practices](https://www.gcca.org/wp-content/uploads/2025/10/2024-Final-GCCA-Cold-Chain-Best-Practices-Guide-Global.pdf), version 4.0 (February 2024).
- GS1, [EPCIS Standard 2.0](https://ref.gs1.org/standards/epcis/) (ratified June 2022), [Core Business Vocabulary 2.0](https://ref.gs1.org/standards/cbv/) and [EPCIS and CBV Implementation Guideline 2.0](https://ref.gs1.org/guidelines/epcis-cbv/) (ratified March 2023).

## Related Guides and Services

- [Blockchain development for supply chain](/industries/blockchain-development-supply-chain): product traceability across industries, with FSMA 204, DSCSA and UFLPA
- [How to run a pharmaceutical traceability drill](/blogs/pharmaceutical-traceability-drill): a mock recall method that also works for testing lot tracing in food
- [Hyperledger development](/technologies/hyperledger-development): permissioned ledgers for networks of known companies

## Need Help Linking Temperature Data to Your Lots?

If excursions keep turning into arguments about whose readings are right, or your temperature data cannot be tied to lot codes quickly, we can help you design the data links between loggers, EPCIS events and your traceability records, and tell you whether a shared ledger adds anything over the systems you already have.

**[Discuss Your Project](/contact)**
