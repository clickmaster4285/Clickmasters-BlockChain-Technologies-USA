# Fact check (30 December 2026)

| Claim | Source | Status |
|---|---|---|
| 78% of transfers informal after the Buenos Aires program | World Bank blog, 29 March 2019 | Read |
| Georgia: fingerprints on a private ledger and Bitcoin, titles in a central database, over 100,000 titles | European Commission JRC study (2019), section 2.2.1 | Read. UN-Habitat repeats 1.5 million for 2018; not reconciled, so the article says so |
| Sweden: 34 to 13 manual steps, 2016 to 2018, electronic signatures not allowed | Bennett and others, Land 2021, 10(2), 220, section 4.2 | Read. Some authors worked for ChromaWay, the supplier |
| Hybrid designs feasible in three trials | Same paper, conclusions | Read. Proofs of concept, not production |
| Andhra Pradesh pilot: 23 July 2026, 89 villages, 137,763 parcel maps, Hyperledger Fabric | GKToday; launch also in Millennium Post, quoting the state press release | Read. A November statewide target was reported at launch; no later report found |
| Uganda statement, 10 December 2026: moving to blockchain, data cleaning in the budget, members' questions | APO Group press release | Read |
| Registration has legal effect; sale not effective at law until registered; general boundaries; alteration | Land Registration Act 2002, sections 58, 27, 60 and Schedule 4 | Read. England and Wales only |
| Compensation without fault | HM Land Registry practice guide 39 | Read |
| Salted hash is still personal data | EDPB Guidelines 02/2025 version 2.0, paragraph 52 | Read |
| Qualified signature equals handwritten | eIDAS Article 25(2), UK version | Read |
| ISO 19152-2:2025 scope | ISO page as shown in search results | **Page not opened by us: iso.org returned 403 to automated requests.** Full standard not read |
| Nine pathways, governance first | UN-GGIM Framework for Effective Land Administration (2020) | Read |

## Not used
- "Millions" of Georgian titles and "over EUR 100 million a year" saved in Sweden: a vendor page and a projection.
- Saudi Arabia's registry: trade press only, mostly about tokenization, no official release found.
- Pakistan's announced registry: one hosting company's blog, no official source.
- Claims that blockchain records have the same legal weight as paper deeds in Georgia, Sweden or Australia: no legal source found.

## Tests: 21 passed
Registry contract L1 to L15, record checker M1 to M6. The double sale comes from L6 and L7; the forged deed from L13; the remaining mortgage from L14; the overlap and data table from M3 and M4; the two fingerprints of one boundary from M5; the guessed number from M6.

## Simplifications in the example
- No splitting or joining of parcels, shared ownership, leases, taxes or fees.
- The overlap check handles simple convex shapes only. Real work needs a GIS engine.
- All members of the example ledger can see that a parcel changed.
