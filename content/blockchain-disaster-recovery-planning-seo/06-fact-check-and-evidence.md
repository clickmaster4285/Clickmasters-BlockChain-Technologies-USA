# 06 — Fact-Check and Evidence

All checks 9 December 2026. "PDF read" = text extracted with pypdf (`python -I`) from the saved PDF and read; "Page read" = official or primary web page fetched and read; "Secondary" = confirmed from a reputable news/analysis page that was fetched and read, or from consistent search-result text across several outlets (named); "Compiled" = verified by compiling.

## Claims used on the page

| Claim | Source | Status |
|---|---|---|
| NIST SP 800-34 Rev. 1, "Contingency Planning Guide for Federal Information Systems", May 2010, updated 11 November 2010; not withdrawn | https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final | Page read |
| RTO definition ("the maximum amount of time that a system resource can remain unavailable before there is an unacceptable impact…"), RPO definition ("the point in time … to which mission/business process data can be recovered (given the most recent backup copy of the data)"), MTD | SP 800-34 Rev. 1 §3.2 (https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf) | **PDF read** |
| Seven-step contingency planning process (policy, BIA, preventive controls, strategies, plan, testing/training/exercises, maintenance) | SP 800-34 Rev. 1 executive summary | **PDF read** |
| Tabletop exercises: "A facilitator presents a scenario and asks the exercise participants questions…", discussion-based only; functional exercises in a simulated operational environment | SP 800-34 Rev. 1 §3.5.3 (citing SP 800-84) | **PDF read** |
| NIST CSF 2.0 released 26 February 2024; six functions Govern, Identify, Protect, Detect, Respond, Recover; Govern new | https://www.nist.gov/news-events/news/2024/02/nist-releases-version-20-landmark-cybersecurity-framework | Page read |
| NIST SP 800-61 Rev. 3 (April 2025), "Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile", supersedes Rev. 2 | https://csrc.nist.gov/pubs/sp/800/61/r3/final | Page read |
| 23 NYCRR 200.17: each Licensee keeps a written BCDR plan (essential data/personnel, communication, backup facilities, off-site backups, third parties); tested at least annually by qualified independent internal personnel or a qualified third party | https://www.law.cornell.edu/regulations/new-york/23-NYCRR-200.17 | Page read |
| 23 NYCRR 500.16(d): test incident response and BCDR plans "periodically, but at a minimum annually", including the "ability to restore its critical data and information systems from backups"; (a)(2) backups "with sufficient frequency" stored offsite | https://www.law.cornell.edu/regulations/new-york/23-NYCRR-500.16 | Page read |
| Multichain stopped operating July 2023; team said CEO held by police (since 21 May 2023); MPC node servers in his personal cloud account, no one else could log in | The Block (14 July 2023), IBTimes, Blockworks, Cryptorank | Secondary (search-result text, consistent across outlets). Page wording: "Its team said…" |
| Ronin: attack 23 March 2022, found 29 March after a user could not withdraw 5k ETH; 5 of 9 validator keys (4 Sky Mavis, 1 Axie DAO); ~173,600 ETH and 25.5M USDC; threshold raised to eight | The Record (https://therecord.media/more-than-625-million-stolen-in-defi-hack-of-ronin-network), quoting Ronin's 29 March post | Secondary, page read. Ronin's own posts (roninchain.com, substack) return 404 today; web.archive.org is blocked for the fetch tool |
| Ronin: Axie DAO allowlisted Sky Mavis to sign on its behalf in November 2021; arrangement ended December 2021; access not revoked | Fortune (1 April 2022), CyberScoop, Decrypt, PC Gamer, all quoting Ronin's post-mortem | Secondary (search-result text) |
| Bybit theft ~$1.5 billion on or about 21 February 2025; FBI attributes to North Korea (PSA 26 February 2025) | https://www.ic3.gov/PSA/2025/PSA250226 | Page read |
| Safe Ecosystem Foundation statement (28 February 2025): compromised Safe{Wallet} developer machine; "disguised malicious transaction"; no vulnerabilities in Safe contracts | https://safefoundation.org/blog/safe-ecosystem-foundation-statement | Page read |
| Safe owner management: `swapOwner`, `removeOwner`, `addOwnerWithThreshold`, `changeThreshold`, each done via a Safe transaction | https://docs.safe.global/reference-smart-account/owners/swapOwner and sibling pages | Search (official docs titles and snippets) |
| Ethereum slashing conditions (two blocks for one slot, surround vote, double vote); inactivity leak after "more than four epochs without finalizing" | https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/ | Page read. "Two machines with one key can sign two blocks or votes for one slot" is our inference from these conditions, worded as such |
| OpenZeppelin Pausable: "emergency stop mechanism that can be triggered by an authorized account"; not pausable "by simply including this module, only once the modifiers are put in place" | `@openzeppelin/contracts` 5.4.0 `utils/Pausable.sol` NatSpec (local package) | Source read |
| Infura 11 November 2020: components "locked to an older stable version of the go-ethereum client which encountered a critical consensus bug at block 11234873"; Geth 1.9.9 and 1.9.13 affected; first update 08:12 UTC, resolved 14:42 UTC | https://status.infura.io/incidents/syvkl4pr4mk2 | Page read. "Exchanges paused ETH withdrawals": The Block, 11 November 2020 (secondary) |
| AWS: DynamoDB disruption in us-east-1 from 11:48 PM PDT 19 October to 2:20 PM PDT 20 October 2025; "a latent race condition in the DynamoDB DNS management system" | https://aws.amazon.com/message/101925 | Page read |
| Fabric: if active Raft nodes fall below a majority, "quorum will be lost and the ordering service will stop processing blocks on the channel" | https://hyperledger-fabric.readthedocs.io/en/latest/raft_configuration.html | Page read |
| Fabric ledger snapshots: join a channel from a snapshot; not full backups (exclude peer configuration such as MSPs); private data pulled afterwards; keep a full-history peer | https://hyperledger-fabric.readthedocs.io/en/latest/peer_ledger_snapshot.html | Page read |
| Ethereum finality loss 11 May 2023 (~25 min) and 12 May 2023 (~64 min); Prysm/Teku and old attestations; blocks kept being produced; Prysm 4.0.4 / Teku 23.5.0 fixes; Lighthouse unaffected | Thomas Thiery, "Cascading Network Effects on Ethereum's Finality", 26 May 2023 (https://hackmd.io/kfBDZe9xTdObMN2gDJjXYQ); Lighthouse: Blockworks/Etherscan blog | Page read (EF researcher analysis); Lighthouse point secondary |
| Arbitrum One outage 15 December 2023, over an hour (10:29–11:57 ET reported), inscription surge | The Block (https://www.theblock.co/post/267950/…); Cointelegraph (~78 minutes) | Secondary (search-result text). Page says "over an hour" |
| Solana 6 February 2024: finalization halted 09:53 UTC; JIT cache infinite recompile loop; restart from slot 246,464,040 on v1.17.20; about five hours | Anza report on solana.com (https://solana.com/news/02-06-24-solana-mainnet-beta-outage-report), 9 February 2024 | Search-result text of the official report (direct fetch rate-limited, HTTP 429). Page states only date, halt time, JIT cache bug, agreed slot, patched release, ~5 hours |
| Solana cluster restart: validators wait at an agreed slot for a supermajority (`--wait-for-supermajority`, `--expected-bank-hash`) | https://docs.anza.xyz/operations/guides/restart-cluster | Page read |
| Holesky: after Pectra (24 February 2025), Geth, Nethermind and Besu accepted an invalid block due to a misconfigured deposit contract address; long non-finality | https://sigmaprime.io/blog/pectra-holesky-incident/ | Page read. "About two weeks" / finality back ~10 March: The Block (secondary) |
| CISA Tabletop Exercise Packages: customizable objectives, scenarios, discussion questions | https://www.cisa.gov/resources-tools/services/cisa-tabletop-exercise-packages | Page read. CISA does not state a cost, so the page says "public scenario material", not "free" (fix 3 in file 10) |
| Cost starting points: node hosting or provider fees $500–$5,000/month; enterprise node infrastructure $3,000–$10,000/month; managed monitoring $1,000–$5,000/month | `data/costs.ts`: blockchain-development-cost FAQ, enterprise-blockchain-cost FAQ, defi-development-cost monitoring | Copied from live cost pages, linked |
| GuardedVault sketch | solc 0.8.28 + @openzeppelin/contracts 5.4.0 (scratch folder outside repo): 0 errors, 0 warnings | **Compiled**. Labelled illustrative, not tested or audited |

## Hedged statements (kept general)

- "We do not publish standard recovery times" — deliberate; no RTO/RPO numbers anywhere.
- Multichain and Ronin details are attributed ("its team said", "Ronin then raised…") because the primary posts are no longer online.
- MPC and HSM recovery described generically ("the provider's documented procedure"); no vendor named or claimed.

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "target: <1 hour" for majority orderer failure | Invented figure |
| "RTO of 4 hours is reasonable … under 1 hour" (FAQ) | Invented norms presented as guidance |
| Runbook timings 0–15 / 15–60 / 60–90 min, ">50% … for >5 minutes" | Invented; replaced with component targets from a BIA |
| "Notify on-call team via PagerDuty"; "if SLA was affected" | Vendor named without context; SLA language |
| "Daily snapshot backups of CouchDB … weekly full backups of LevelDB block files" | Unsourced cadence; backs up rebuildable state, misses identities, CA data, private data; ignores Fabric's own snapshot caveats |
| "Restore orderer nodes from backup configuration immediately" | Misleading: quorum loss stops ordering; configuration alone does not restore it |
| Dead links `/hyperledger-fabric-development/`, `/tools/blockchain-incident-response/`; legacy `/enterprise-blockchain-solutions/` | Replaced with live URLs |

## Not used

Uptime or recovery-time figures from vendor guides (Chainscore tables, "under five minutes" response claims) — unsourced and forbidden. Chainalysis or CertiK loss totals — not needed. EU DORA — outside the US focus. Ronin "zero-trust" and validator expansion plans — secondary only and not needed. Pre-signed emergency transactions (suggested by one vendor guide) — not recommended on the page because nonces and state change; the page says "drafted, decoded and checked" instead.
