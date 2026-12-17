# Batch 13 findings (14 /services pages, audited 15 Dec 2026)

Scores (total/100): west-palm-beach 70, winston-salem 74, food-safety 86, for-businesses 71, pharmaceutical 86, publishing-ebooks 84, real-estate-agents 83, development-services 70, sports 81, startups 77, disaster-recovery-planning 88, blockchain-engineering 74, blockchain-expertise 66, medical-device-manufacturer 86. Average 78.3. No web searches used; all fact checks are reviewer knowledge, and post-2025 events are marked unverified.

## Section-level observations

The batch splits into four groups.

1. **Regulation-led vertical pages** (food safety, pharmaceutical, medical device, real estate agents, publishing, sports). These are the strongest pages in the batch. Each opens with what the law actually requires, says plainly that blockchain is not required, tabulates what goes on-chain and off-chain, and includes a "when blockchain is not the right fit" section. Statutory citations (21 CFR Part 1 Subpart S, DSCSA 360eee, 21 CFR 806/803, 17 U.S.C. 109, RESPA s.8, FTC 16 CFR 464) check out against my knowledge. The Solidity sketches are labelled illustrative and are sound designs. The weaknesses are shared (see below).
2. **Local city pages** (West Palm Beach, Winston-Salem). They are 5,500-6,000 words and the same engine produces both: BLS/QCEW local data, a niche use case, "federal and state rules", "how to compare companies", a cost table and a FAQ. They are candid ("we have no office"). But a searcher for "blockchain development company West Palm Beach" gets a deep dive into fund commitment records, which satisfies only a small slice of local-commercial intent. They share 30-34% of 5-grams with sibling city pages. Section numbering skips "10" in the TOC.
3. **Generic hub/overview pages** (development-services, blockchain-engineering, for-businesses, expertise). They are accurate but generic. They have little original evidence, and several overlap each other heavily. Of these, only `/services/blockchain-development-services` and `/services/blockchain-engineering` are a near-twin pair.
4. **Advisory depth page** (disaster-recovery-planning). The best page in the batch: a specific, sourced incident record with correct dates and a standards map.

## Critical and high-impact issues

1. **Revision-history notes visible to readers (8 of 14 pages).** Category: weak trust / generic filler / editorial.
   - Pages: food-safety, pharmaceutical, real-estate-agents, publishing-ebooks, sports, startups, disaster-recovery-planning, medical-device-manufacturer.
   - Quotes:
     - food-safety: "The live version of this page promised a '10-20% price premium' for 'blockchain-verified' food ... We found no evidence for either, and removed them."
     - pharmaceutical: "The live version of this page claimed a blockchain satisfies FDA's data integrity principles on its own. It does not."
     - real-estate-agents: "The live page suggested agents offer 'fractional property investment listing' ... We removed both."
     - publishing: "The contract on the earlier version of this page did not compile"
     - sports: "The contract on the earlier version of this page counted a holder's current token balance"
     - startups: "The earlier version of this page gave stage prices, an MVP target of 10-12 weeks..."
     - medical-device: "Two points the older version of this page got wrong."
   - Why it matters: it exposes that prior content made unsupported claims, so a prospective client or a reviewer reads a changelog instead of an authoritative page. It also wastes the above-the-fold intro of several sections.
   - Fix: delete all "earlier/live/older version" references and keep only the corrected statements ("a ledger does not satisfy data integrity on its own"). Keep the "mistakes we correct" lists, phrased as general industry mistakes.
2. **Company-wide project count attributed to blockchain work (4 pages).** Category: unsupported company claim / conflict with owner facts.
   - Pages: for-businesses ("built blockchain systems since 2022 and delivered more than 1,000 projects for startups, enterprises, financial firms, fintechs, DeFi teams and small businesses"); startups ("since 2022 across 1,000+ projects"); blockchain-engineering (same); blockchain-expertise ("We have built blockchain systems since 2022, across 1,000+ projects").
   - Why it matters: the owner-confirmed fact is 1,000+ projects company-wide, not 1,000+ blockchain projects. The for-businesses sentence also implies delivery for every named client type.
   - Fix: use the wording already on the city pages: "ClickMasters has built software since 2022 and delivered 1,000+ projects."
3. **Unsupported engagement and experience claims.**
   - `/services/blockchain-development-startups`: "We can discuss part-payment in equity or token warrants for some pre-seed teams" (not a corroborated engagement model); "In our experience about a third of startup enquiries end with a smaller on-chain scope" (unverifiable).
   - `/services/blockchain-expertise`: the sector table claims "What we build" in six sectors with no evidence.
   - Site-wide CTA "Book a Free Strategy Call" appears on every page in this batch ("free" consultations not corroborated).
   - Fix: remove or substantiate; label any scenario as illustrative.
4. **Unverifiable 2026 statistics and events** (unverified by me; verify against sources before keeping).
   - for-businesses: rwa.xyz $14.31bn, DefiLlama $63.83bn/$278.85bn, EY 521-executive survey, Kinexys "$4 trillion", Shopify "34 countries".
   - startups and blockchain-engineering: Galaxy funding data, CertiK H1 2026 $1.316bn, Sherlock audit ranges, Immunefi 93.9%, Alliance "$250,000 SAFE at $3.125 million post-money", Base Batches "$100,000", SEC "Regulation Crypto Assets" 18 Aug 2026, Senate 49-50 vote 15 Sept 2026, Glamsterdam on Sepolia 6 Oct 2026.
   - sports and publishing: SEC/CFTC release 33-11412 (17 Mar 2026), NFL ALL DAY stop 13 May 2026, Socios-Securitize, FIFA "100,000 fans".
   - expertise: KelpDAO April 2026 ~$290m.
   - real-estate-agents: FinCEN rule "vacated 19 March 2026", IC3 24,768 BEC, ALTA 5.0.
   - pharmaceutical: small-dispenser extension 6 Aug 2026.
   - These are cited with named sources and dates, which helps. The risk is staleness (for-businesses states "current to 5 December 2026" with daily-changing market figures).
5. **Outdated tool versions in code notes.** Category: outdated.
   - Pages: publishing, sports, disaster-recovery, medical-device (all say "compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0").
   - Current state: OpenZeppelin Contracts v5.7.0 stable and Solidity 0.9.0 released 8 Dec 2026.
   - Fix: re-compile against current versions and update the note, or say "tested against 0.8.28/5.4.0".
6. **Local city pages are intent-mismatched and template-heavy.**
   - West Palm Beach: "Blockchain Development Company for West Palm Beach: One Record per Fund Commitment, From Capital Call to Distribution".
   - Winston-Salem: "One Record per Research Specimen, From Signed Consent to Last Aliquot".
   - Both also call ClickMasters "a US blockchain development company" / "a US engineering firm". That is mild, but the rules say US-based is unsupported.
   - Fix: lead with a short plain-language answer for the local query (remote delivery, what you can build, how to compare vendors), then link the vertical use case. Replace "US ... company" with "works with US organizations".
7. **Minor accuracy/editorial issues.**
   - food-safety and pharmaceutical name Trail of Bits and Certora as example auditors for Hyperledger Fabric work. Certora does formal verification of EVM/Solana, so this is a poor fit for chaincode.
   - Enterprise pilot duration is "12-20 weeks" on blockchain-engineering but "12-18 weeks" on city, food, pharma and real-estate pages.
   - blockchain-development-services has extraction/markup gaps in the network table (the Solana row has lost its name and examples) and gives no dollar ranges in its cost section or FAQ.
   - Section-heading gaps: food-safety and pharma are missing visible headings for "When blockchain is not the right fit"/"Cost"; city pages and sports skip TOC item "10".

## Cannibalization / merge candidates (evidence)

- **`/services/blockchain-development-services` vs `/services/blockchain-engineering` (high; merge candidate, needs evidence).**
  - Both target "blockchain development/engineering services" and carry the same sections: service list, stack/layers, lifecycle, security, cost drivers and engagement models, and FAQs on the same questions.
  - Each links to the other as the "full overview". The engineering page itself says "engineering is the umbrella and development is one of six tracks". That is a semantic, not an intent, distinction.
  - Check ranking/impressions in GSC before consolidating. Consider keeping engineering as the hub and turning development-services into the "build a product" track, or the reverse.
- **West Palm Beach vs Fort Lauderdale; Winston-Salem vs Greensboro (medium).**
  - They share 30-34% of 5-grams; each city page keeps a distinct vertical use case. They compete only if the local query is generic.
  - Differentiate the intros.
- **`/services/blockchain-development-for-businesses` vs `/services/blockchain-development-startups` and `/industries` (medium).** A hub plus a child with an overlapping "blockchain for startups" query. The child page is far more complete.
- **`/services/blockchain-expertise` vs `/services/clickmasters-difference`, `/services/why-choose-clickmasters`, `/services/blockchain-quality-outcomes` (medium).** Same "why trust us" intent spread across four pages.
- **Vertical pages (pharma, food, device, real estate agents vs `/industries/...`) (low).** Each states a boundary with its industry hub. Keep.

## Pages to improve rather than remove

All 14. No page should be deleted or redirected on score alone.

- **Highest-value fixes:**
  - Strip revision-history text from the eight pages above.
  - Correct the "1,000+ projects" wording on four pages.
  - Re-test code sketches on current Solidity/OpenZeppelin versions.
  - Replace the generic content on blockchain-expertise with real, labelled-illustrative scenarios.
  - Add dollar ranges to blockchain-development-services.
- **Keep as models:** disaster-recovery-planning, food-safety, pharmaceutical, medical-device-manufacturer.
