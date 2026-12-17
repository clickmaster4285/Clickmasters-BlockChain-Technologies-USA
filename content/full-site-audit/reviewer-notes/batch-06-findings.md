# Batch 06 findings (17 pages: 7 howto, 1 industries hub, 9 industry guides)

Average score 74.9. Howto guides 55-74 (average about 60); industry hub and guides 82-86.

## Section observations

### /howto (6 guides + /howto/page/2)
- The five older guides (monitoring, Fabric setup, exchange, business case, tech spec) follow one template: a short intro, code or tables, a 2-3 question FAQ, and a "Download the ... Template/Checklist" CTA. Every "Download" link points to /howto, not a file, so the promised asset does not seem to exist. The same four sibling links (DeFi, Fabric, multi-chain, loyalty) are repeated as "related" on all of them.
- Cost, timeline and price figures are unsourced company estimates, stated as fact, in 4 of 6 guides.
- /howto/how-to-tokenize-real-estate is the strongest howto (74). It has a legally accurate exemption comparison, a "short answer", ERC-3643, an FAQ and a "we do not give legal advice" line. It is held back by unsourced costs and a gas-cost claim that does not match its own distribution design.
- /howto/page/2 repeats the /howto infrastructure essay and FAQ (84.5% shared 5-grams; page-unique words about 150). Its hero stats ("30 Practical 100% 2026") say nothing.

### /industries hub and 9 industry guides
- These are the best pages in the batch. They share one rebuilt template: definition, "problems a ledger can help with" with sourced figures, a status table of named programs and failures, three failure modes, use cases, step-by-step flow, on/off-chain architecture, platform choice, US regulatory section, a named delivery method (FIELD, ISSUE, METER, LEDGER, RAILS, LEVEL, CIVIC, PULSE, HIRED), cost table, "when blockchain is not the right fit", vendor comparison, a long FAQ and a "current to 3 December 2026" disclaimer.
- Strengths: failures are admitted (TradeLens, B3i, we.trade, Marco Polo, Contour, Toucan, Synapse, Akiri). There are no-chain and no-build options on every page. Case studies are labelled illustrative. The company line ("since 2022, 1,000+ projects") matches the owner facts. Third-party facts are attributed to a named source.
- Systemic issue: every one of the 9 guides keeps its rewrite notes in live copy (see issue 1 below). The pages are 5,000-7,000 words, and the FAQ restates body sections nearly verbatim.
- The cost table on every guide reuses the same ladder ($15k-$30k assessment, $80k pilot, $350k-$430k network). The same figures on all guides read as a template rather than per-industry pricing. They are unverifiable estimates, though labelled "starting points, not quotes".
- Many specific Oct-Dec 2026 regulatory and product events (OCC final rule 21 Oct 2026, CLARITY cloture failure, HTI-5, FedRAMP rules, DOL rule, Ronin L2, Champions Tactics closure, HHS Privacy Rule update) are beyond the reviewer's knowledge. They are attributed on the page but were not independently verified (no web searches used).

## Critical and high-impact issues

1. Category: weak trust / editorial (high). Where: /industries/blockchain-development-agriculture, -education, -energy, -fintech, -gaming, -government, -healthcare, -hr (finance has none). Quotes:
   - fintech: "The live version of this page suggested a neobank could deploy user deposits to permissioned DeFi protocols for 4-7% yield." and FAQ "No, not as the old version of this page suggested."
   - energy: "The live version of this page described a carbon credit marketplace case study with $4.2 million in volume and settlement cut from 30 days to real time."
   - gaming: "The live version of this page described a mobile strategy game case study with a token up 34% after six months."
   - healthcare: "An earlier version of this page said that Part 11 requirements were met by a blockchain's audit trail. That was wrong".
   - Why it matters: the pages narrate their own revisions to readers. This re-publishes retracted claims (unverified savings, a token gain, a $4.2M volume) and exposes internal edit history. It reads as a change-log, not a customer-facing guide.
   - Fix: remove every "live version / old version / earlier version" passage, in body, "What it covers" intro and FAQ. Keep the substantive corrections (e.g. "payment stablecoin issuers may not pay holders interest").

2. Category: factual error (high). Where: /howto/how-to-write-blockchain-business-case. Quotes: "Year 1 net benefit $1,510,000" next to "Annual infrastructure cost $84,000" and "Annual AML licensing $48,000", and "After: Payment instruction triggers USDC transfer on Hyperledger Fabric network ... Cost: $0.08".
   - Why it matters: $1,794,000 minus $284,000 is $1,510,000, so the table ignores its own run costs (about $1,378,000 is the consistent figure). The 5-year NPV of $7.8M is also overstated for these inputs. USDC does not run on a permissioned Fabric network, and Fabric has no per-transaction fee. The page teaches a CFO-credibility method with numbers a CFO would reject.
   - Fix: rebuild the worked example with consistent arithmetic, label it hypothetical, and use a coherent rail (public-chain stablecoin or a Fabric asset).

3. Category: outdated (high). Where: /howto/how-to-set-up-hyperledger-fabric. Quotes: "curl -sSL https://bit.ly/2ysbOFE | bash -s -- 2.5.0 1.5.7" and "configtxgen -profile TwoOrgsOrdererGenesis -outputBlock ./channel-artifacts/genesis.block".
   - Why it matters: it pipes a bit.ly shortlink into bash, installs 2.5.0, and uses the system-channel genesis-block flow that Fabric 3.0 removes (channel participation / osnadmin replaces it). The site links its own Fabric 3 news page, and the Compose v2.20.0 binary install is dated. The commands mix cryptogen domains with the test-network compose file, so they will not run end to end.
   - Fix: base the guide on current fabric-samples test-network and the channel participation API, with a pinned official install script.

4. Category: outdated / factual (high). Where: /howto/how-to-set-up-blockchain-monitoring. Quotes: "The Graph (hosted) $0-$49/month" and "with automated circuit breakers, in milliseconds".
   - Why it matters: The Graph's hosted service was sunset in 2024. The circuit-breaker contract inherits only Ownable but calls _pause() ("Assumes Pausable mixin"), so it does not compile as shown. It only trips when a withdrawal executes, so it does not detect an exploit. The Tenderly alert JSON is not the real API schema. The title and subtitle promise Forta, but no Forta setup is shown, and Forta's 2026 status is unchecked.
   - Fix: replace the hosted-service reference, state the real Tenderly Alerts/Web3 Actions flow, and cite or drop the price figures.

5. Category: unverifiable statistic (medium-high). Where: /howto/how-to-start-crypto-exchange. Quotes: "$1M-$5M for 50-state coverage, 2-3 years" versus "Legal/licensing $100,000-$500,000+" and "Wyoming, Montana, New Mexico, and South Carolina have been more permissive".
   - Why it matters: the headline licensing cost contradicts the cost table by 2-10x. The "license-exempt states" strategy and state list are unsourced, and "no off-the-shelf matching engine can be repurposed" is an overclaim. The 22-34 week technical timeline conflicts with phases running to month 10. There is no SEC/CFTC or securities-listing analysis and no 2025-26 US regulatory update. This is legal-adjacent advice, so errors carry real risk.
   - Fix: cite state sources, reconcile the cost and timeline figures, add the SEC/CFTC/stablecoin context and a counsel caveat near the top.

6. Category: duplicate / cannibalization (medium). Where: /industries vs /industries/page/2, and /howto vs /howto/page/2. Evidence: /industries shares 94.9% of 5-grams with /industries/page/2 (page-unique words 137 of 2,698). /howto/page/2 shares 84.5% with /howto (page-unique words about 149).
   - Why it matters: each paginated page repeats a 2,000-word essay, so the "pillar" content competes with itself. /industries page 1 shows only "1-6 of 18" cards.
   - Fix: keep the long content on page 1 only. Give page 2 a short unique intro, or decide index/canonical treatment. Do not delete the pages.

7. Category: unsupported company claim (low-medium). Where: /industries/blockchain-development-finance ("delivered 1,000+ projects across finance, real estate and enterprise") and /industries/blockchain-development-healthcare ("across industries").
   - Why it matters: the confirmed fact is "since 2022, 1,000+ projects" company-wide. A breakdown of where those projects were delivered is not owner-confirmed. The same sentence on the other seven guides avoids it.
   - Fix: use the plain company line.

8. Category: factual error (medium). Where: /howto/how-to-tokenize-real-estate. Quote: "Cost: $12-$50 in gas regardless of number of investors" (for USDC distributions).
   - Why it matters: a looped distribution contract costs gas per holder, so the cost is not constant. A pull/claim or merkle design would be needed to make the claim true. The cost table also has an orphan second range ("$40,000-$80,000 / $30,000-$60,000") and no header.
   - Fix: describe the claim-based distribution design or remove the claim. Repair the table.

## Cannibalization and merge candidates

- /howto and /howto/page/2: same infrastructure essay and FAQ on both pages; intent "how to set up blockchain infrastructure". Not a merge. Fix by de-duplicating (see issue 6).
- /industries and /industries/page/2: the hub body is repeated. Same fix.
- /industries/blockchain-development-finance vs /industries/blockchain-development-fintech: the pages explicitly cross-scope (wholesale versus consumer/payments) and both cover the GENIUS Act and stablecoins. Overlap is low (7% shared). Keep both. The cross-links are correct.
- /industries/blockchain-development-education vs /industries/blockchain-development-hr: shared credential standards (W3C VC 2.0, Open Badges 3.0). Scoped as issuer versus employer. Keep both. HR also repeats the Swift 90%/43% statistic from the fintech page.
- /howto/how-to-write-blockchain-business-case vs /tools/enterprise-blockchain-business-case and /listicles/how-to-evaluate-blockchain-roi: shared intent. Merge candidate (needs evidence): check which page ranks or earns links before deciding. The howto currently has the weakest accuracy of the three.
- /howto/how-to-start-crypto-exchange vs /cost/crypto-exchange-development-cost: both give cost and timeline for an exchange build, and the figures should be reconciled. Keep both, with the howto carrying the legal path and the cost page the build cost.
- /howto/how-to-tokenize-real-estate vs /services/real-estate-tokenization-platform and /services/asset-tokenization-platform: informational versus commercial intent. Not a merge.

## Improve, do not remove

All 17 pages are improve or keep. None is recommended for deletion or redirect.
- Fix facts first: /howto/how-to-write-blockchain-business-case, /howto/how-to-set-up-hyperledger-fabric, /howto/how-to-set-up-blockchain-monitoring.
- Improve: /howto/how-to-start-crypto-exchange, /howto/how-to-write-blockchain-technical-specification (add formal verification and invariant-testing detail, link to the template page, fix the table header), /howto/how-to-tokenize-real-estate, /howto/page/2, /industries.
- Edit lightly, then keep: the 9 industry guides (remove revision notes; consider trimming repeated FAQ/body text; re-verify late-2026 dates before the next "current to" update).
- Keep: /industries/blockchain-development-finance (only edit the "1,000+ projects across ..." line and the missing Fabric row label in the platform table).

## Method note
No web searches were used. All checks are reviewer knowledge plus internal consistency (arithmetic, cross-page, and page-versus-brief). Every claim marked "not verified" in the JSONL is unchecked, not confirmed.
