# 07 — Content Strategy

**Prepared:** 10 December 2026.

## Positioning

A remote US engineering firm that builds shared, tamper-evident records for what happens after a security incident: the timeline several Augusta organizations (a hospital or practice, its security provider, incident response firm, forensic examiner, business associates, counsel and insurer) each keep part of and later have to prove. The page leads with verified local data (BLS: education and health services 41.4k jobs; healthcare practitioners 7.9% vs 6.3% US; QCEW: Richmond County private hospitals LQ 2.85, accounting and tax LQ 2.73; Augusta University's medical school and Wellstar MCG Health; the Georgia Cyber Center and the EDA's cyber target industry) and turns it into one concrete design built on the federal breach rule: one record per incident from first alert to notice, with the 45 CFR 164.404(a)(2) discovery date, the 60-day notices (164.404, 164.410) and the burden of proof (164.414) visible to every party. The second H2 covers evidence hand-offs (NIST SP 800-86/800-61r3 as guidance), the law enforcement delay (164.412) and the other clocks (SEC Item 1.05, FTC Safeguards 314.4(j), CIRCIA not yet in force).

**Why this record (rule 24 and rule 25):** the city's two defining facts are a medical district and a cyber identity. The cyber identity is mostly military (Army Cyber, Fort Gordon) and the energy one is DOE (SRS) or commercial nuclear (Plant Vogtle, owned by Knoxville). The record that joins the medical district to the cyber trade, without touching military, DOE or nuclear work, is the incident record that exists after something goes wrong (rule 25). No earlier city uses it.

**Rules 11, 16 and 22 (boundaries):** answer paragraph, remote H2 and FAQs 2–3 say: no clearances, CMMC status or ITAR registration; no Army, DOE, NNSA or national-security work; not an incident response firm, forensic examiner, MSSP, breach counsel, notification vendor or insurer. Fort Gordon, Army Cyber Command and SRS appear once, in the boundary paragraph, with sources.

**Rule 18 (no superlatives):** "largest state investment in a cybersecurity facility", "second largest NSA facility", "over 100 defense companies" not used.

**Two states (rule 27):** Aiken and Edgefield counties named in the economy H2; the rules H2 tells South Carolina companies to ask their own counsel; FAQ 10 mentions the South Carolina side. One SC row (39-1-90) is included in the single rules table because breach notice duties follow where affected people live, which is a design input (the state of each notice list is a configuration field); no separate SC table.

**First Georgia city (rules 23, 29):** Georgia rows sit below the federal rows; the breach statute row comes first among them because it is the one that touches the lead record, and the privacy and money rows go last ("an incident record moves no money").

## Section plan

| # | H2 | Job |
|---|---|---|
| 1 | Where Blockchain Fits in the Augusta Economy | BLS ×2, QCEW, Augusta University ×3, Georgia Cyber Center, EDA; boundary paragraph; four-row table with "keep it off the ledger when" |
| 2 | How We Work Remotely With Augusta Teams | No office/visits; not an IR/forensic firm; no clearances; placeholders; no PHI; no access to security tools |
| 3 | One Incident, One Record From First Alert to Notice | 164.404, 164.410, 164.414, 164.530(j); five steps |
| 4 | Evidence Hand-offs, Delays and the Other Clocks | SP 800-86/800-61r3, 164.412, Item 1.05, 314.4(j); on/off-ledger table |
| 5 | Federal, Georgia and South Carolina Rules That Shape the Design | Eight rows |
| 6 | When Write-Once Storage or Your Case Tool Is the Better Choice | Honest alternatives incl. classified data |
| 7–10 | Mistakes, Who Does What, How We Build It, Cost | Standard blocks adapted |
| 11–13 | Related, FAQ (10), closing CTA | |

## Ten-city difference table

| | Fort Collins | Huntsville | Shreveport | Laredo | Corpus Christi | Knoxville | Chattanooga | Tallahassee | Fort Lauderdale | **Augusta** |
|---|---|---|---|---|---|---|---|---|---|---|
| Defining fact | Research university | Aerospace/defense | Gas, healthcare | Inland port | Energy export port | Commercial nuclear | Freight | State capital | Marine trade | **Medical district + cyber trade** |
| Lead record | Research provenance | Part traceability | Royalty statement | Load | Cargo | Heat number | Freight claim | Public records request | Vessel through a sale | **Security incident, first alert to notice** |
| Federal rules | — | DFARS, CMMC, ITAR | — | 19 CFR | 15 CFR 30 | 10 CFR 50 App. B, 21 | 49 CFR 370 | — | 46 CFR 67 | **45 CFR 164 Subpart D; SEC Item 1.05; 16 CFR 314.4(j); CIRCIA (pending)** |
| State rules | Colorado | Alabama | Louisiana | Texas | Texas | Tennessee | Tennessee | Florida (lead) | Florida | **Georgia (10-1-912 first); South Carolina 39-1-90** |
| What we are not | — | No clearances | — | Customs broker | Inspector | QA supplier | Carrier, adjuster | Agency | Broker, surveyor | **IR firm, forensic examiner, MSSP, counsel; no clearances** |
| Cost rows | Enterprise | Enterprise | Enterprise | Supply chain | Supply chain | Supply chain | Assessment + pilot | Assessment + pilot | Assessment + pilot | **Assessment + focused pilot + legacy integration** |

## Tone and claims

Plain, specific, honest about limits ("a hash proves a file has not changed since it was recorded, not that it was complete"). No outcome promises, no superlatives, every figure dated and linked.
