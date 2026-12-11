# 02 — Competitor Research

**Research date:** 10 December 2026. Results come from the WebSearch tool's index (US), not a live Google SERP; positions are indicative only. No rank-tracking or volume tool was connected.

## Queries

1. `blockchain data marketplace development company`
2. `how to build a data marketplace on blockchain compute-to-data access control licence GDPR`
3. `blockchain data marketplace platform tokenized data access datatokens AI training data`

## What ranks

| Query | Result types seen | Notes |
|---|---|---|
| 1 | Many programmatic agency pages from one vendor (Chainscore Labs: "institutional-grade", "EVM-based", "validium", "encrypted", "DePIN" data marketplace development), general agencies (10Pearls, Webkul, Toptal, ScienceSoft), a SettleMint/Databroker page (404 when fetched), academic papers | Commercial intent is served by thin, templated agency pages. No page explains key release, access models or EU/US data rules in build terms |
| 2 | Academic papers only (arXiv 1811.11462 "Blockchain Enabled Data Marketplace — Design and Challenges"; MPC access-policy paper arXiv 2206.07507; KRAKEN; a TUM seminar paper on Ocean) | Informational intent served by research, not practitioners. **Gap:** a practitioner page with architecture, access models and privacy rules |
| 3 | Crypto research (Messari "on-chain AI data stack", Crypto.com research), news on Itheum, Bottos; arXiv surveys | Token and market framing; little on licences, privacy or regulation |

## Pages reviewed

| Page | Type | Strengths | Weaknesses | Rough score /100 |
|---|---|---|---|---|
| Chainscore Labs, "Institutional-Grade Data Marketplace Development" (~2,000 words of copy) | Agency service page | Strong keyword coverage; FAQ; roadmap; names GDPR/CCPA | Internal contradictions (MVP $75K–$200K vs phases summing to ~$250K–$430K; 6–8 weeks vs 16+ weeks); uptime SLAs (99.9% / 99.95%); "0 critical launch bugs", "SOC 2 / ISO 27001" badges without evidence; no Data Act, compute-to-data or key management detail | 40 |
| Other Chainscore variants (EVM, validium, encrypted, DePIN) | Programmatic pages | Cover long-tail variants | Same template; thin | 30 |
| arXiv 1811.11462 (2018) | Academic | Design challenges, architecture | Old; no current rules; no build guidance | 45 (informational) |
| Messari "on-chain AI data stack" | Research | Datatoken / data NFT split, compute-to-data as a training pattern | Token-market framing; no privacy law | 40 |
| 10Pearls / Webkul / Toptal blockchain pages | General agency | Brand authority | Do not cover data marketplaces specifically | 25 |

**Typical competitor ≈ 38.**

## Gaps this page fills

1. **On-chain / off-chain split per field** (table) and a six-part architecture where the key service and compute gateway, not the contract, deliver access.
2. **A compiled licence contract** with expiry, terms hash, revocation, emergency stop and pull payments, replacing the non-compiling legacy sketch.
3. **Access models compared** (download, compute-to-data, aggregates) with what each cannot do.
4. **Dated rules no competitor covers:** EDPB Guidelines 02/2025 v2.0 (7 July 2026), Delete Act/DROP (August 2026), DOJ 28 CFR 202.301/302 data brokerage rules, EU Data Act Article 36, DGA intermediation and the November 2025 omnibus proposal status.
5. **Ocean Protocol's real status** (ASI merger and October 2025 withdrawal) instead of naming it as a timeless default.
6. **Honest limits:** no SLA, no "compliant" claim, "when a blockchain is the wrong tool".


---

## 11 December 2026: ranking pages read in full

Searched "blockchain data marketplace" and "decentralized data marketplace platform development" (US results). The results are almost all academic papers and patents (arXiv 1811.11462, DataMesh+, SEDIMARK/IOTA, PDS2, FAST DATA, a TU Delft thesis, USPTO patents), plus Nokia's B2B Data Marketplace, Analytics India Magazine, Cloudera and 451 Research. No agency page ranks for the head term. We tried seven pages. Two were readable: arXiv 1811.11462 (Banerjee and Ruj, 2018) and Analytics India Magazine (Jun 2020). Nokia returned 403, both PubMed Central articles served a CAPTCHA, and the TUM PDF had no extractable text.

| Page | Type, date | Covers | Weaknesses |
|---|---|---|---|
| Banerjee and Ruj, "Blockchain Enabled Data Marketplace: Design and Challenges" | Academic idea paper, 2018 | Requirements (fairness, transparency/privacy/security, regulation, efficiency); escrow by freezing funds; key release after payment; quality predicates; proofs of misbehaviour for disputes; intermediaries and commissions; six open challenges (multi-hop fairness, encrypted checks, incentives, codifying law, duplicate purchases, discovery and analytics) | No prototype; no current law; no pricing models beyond agreed price |
| Analytics India Magazine, "A Look At Blockchain-Powered Decentralized Data Marketplaces" | Trade media, Jun 2020 | Datum, Ocean (compute-to-data roadmap), Enigma, IOTA data marketplace; IoT data; provenance | Six years old; roadmap claims stale; no design detail |

The 10 Dec file above covers the agency results (Chainscore programmatic pages and others) for the commercial query.

### Coverage compared

The academic page that ranks highest frames the problem as **pricing, fair exchange (escrow and disputes) and quality checks before payment**, plus discovery and IoT streams. Our page covered licences, key release, compute-to-data, privacy law and the Data Act in depth, but had **no pricing-model section** (no subscription, pay-per-query or streaming), **no previews or quality checks**, **no escrow or dispute flow**, and only passing mentions of streams.

### Added on 11 December

1. H2 "Pricing, Previews and Disputes", citing arXiv 1811.11462: a five-row pricing-model table (fixed-term, subscription, pay per query or job, streaming, negotiated), previews and quality checks (schema, sample, signed platform metrics, trial compute job), and an escrow and dispute flow (automatic refund on hash failure or no key release; written process for disputes over meaning; verified-purchase ratings). It says plainly that the sample contract credits sellers at once and production adds a dispute window.
2. FAQs: "How do buyers check a dataset's quality before paying?", "What happens if the data does not match the listing?", "Can a blockchain data marketplace sell real-time data streams?"

Not added: Datum, Enigma and IOTA's data marketplace as current options. They appear only in 2018–2020 sources, and we could not confirm they are active.
