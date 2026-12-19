<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research and checks in 01–07, 10)
SEO title: NFT Ticketing for a Music Festival: Illustrative Case | Clickmasters
Meta description: Illustrative scenario: a mid-size music festival moves to ERC-1155 NFT tickets on Polygon with a capped resale contract, royalties and gate checks.
URL: /case-studies/case-study-nft-ticketing-music-festival
Breadcrumb: Home › Case Studies › NFT Ticketing for a Music Festival
Primary keyword: NFT ticketing case study
Items marked [CONFIRM] are stripped from the published page by scripts/content-pages/build.mjs; resolve them before relying on the claim.
-->

# NFT Ticketing for a Music Festival: Resale Royalties and Anti-Fraud

**This is an illustrative scenario, not a delivered client project. In it, a mid-size music festival in the Southeast US sees many general admission tickets resold on secondary sites well above face value, while fake tickets cause disputes at the gate. The design moves its tickets to ERC-1155 NFTs on Polygon, with a resale cap of 2.5 times face value and a 20% royalty to the festival on every resale.** The aim is to let fans resell at a fair price, return a share of resale value to the festival and stop forged tickets at the gate.

**[Book a Free Strategy Call](/contact)** · [See what to measure](#what-to-measure)

- 2,250 tickets in three types: 2,000 GA, 200 VIP, 50 Artist
- Resale runs through the festival's own contract, which enforces the cap and royalty
- Gate scanners check issuer, holder and used status on-chain

> - **What it is:** an illustrative scenario of NFT tickets for a 2,000–3,000 capacity music festival, covering the ticket contract, the resale rules, gate entry and what to measure after the first event.
> - **Who it is for:** festival and venue operators losing resale value to scalpers, and teams deciding whether on-chain resale rules are worth building.
> - **Key lesson:** a royalty in the token alone does not get paid. The festival collects only if every resale runs through its own resale contract, which checks the price and takes the 20% before the ticket moves.

---

## The Scenario and the Problem

In this scenario, a music festival in the Southeast US has a capacity of 2,000 to 3,000 people. Its tickets are ordinary barcodes, and three problems keep growing:

1. **Scalping.** A large share of general admission (GA) tickets end up on resale sites at several times face value. Fans pay more, and the festival sees none of it.
2. **Fake tickets.** Counterfeit tickets cause disputes at the gate, each one a fan who paid for a ticket that does not exist.
3. **No control after the sale.** Once a ticket is sold, the festival has no say over where it goes or at what price.

The festival does not want to ban resale. Fans whose plans change need a way to sell. It wants resale to happen at a fair price, with a share coming back to the festival.

## What We Would Build

### Ticket contract

One [ERC-1155](https://eips.ethereum.org/EIPS/eip-1155) contract on Polygon PoS holds all three ticket types. ERC-1155 suits tickets because one contract can manage many identical tickets of each type, and Polygon keeps minting and transfer fees low.

| Ticket type | Supply |
|---|---|
| General admission (GA) | 2,000 |
| VIP | 200 |
| Artist | 50 |

### How the resale cap and royalty work

The cap and royalty are enforced by the festival's own resale contract:

1. A fan lists a ticket for resale at a price they choose.
2. The contract checks the price against the face value. Anything above 2.5 times face value is rejected.
3. When a buyer pays, the contract sends 20% of the price to the festival and the rest to the seller, then moves the ticket to the buyer.

This design matters because royalties are not enforced by NFT standards on their own. [EIP-2981](https://eips.ethereum.org/EIPS/eip-2981), the NFT royalty standard, only tells a marketplace what royalty to pay; its authors state that payment is voluntary. OpenSea made creator fees optional for new collections from August 31, 2023 ([Decrypt](https://decrypt.co/152878)). A festival that relies on third-party marketplaces to honor a royalty will not reliably collect it. Keeping resale inside the festival's contract is what makes both the cap and the 20% enforceable.

### Gate entry

At the gate, staff scan the ticket from the fan's phone. The scanner checks that the ticket was issued by the festival's contract, is held by that fan's wallet and has not already been used. Forged tickets fail the first check and duplicates fail the last, which is how the design aims to end counterfeit disputes at the gate.

## Scalping and the Law

Price caps do not replace the law; they work alongside it. The US Better Online Ticket Sales (BOTS) Act of 2016 prohibits getting around the security measures and purchase limits that ticket sellers use ([Public Law 114-274](https://www.congress.gov/114/statute/STATUTE-130/STATUTE-130-Pg1401.pdf)). In September 2025 the FTC and seven states sued Live Nation and Ticketmaster, alleging among other things that they worked with resellers to mark up resale prices; the companies deny wrongdoing ([NPR](https://www.npr.org/2025/09/18/g-s1-89496/ftc-live-nation-ticketmaster-lawsuit-ticket-resales)).

A resale cap does not stop bots from buying tickets at face value. It removes most of the profit from doing so. Any festival planning transfer limits should also check the resale laws of the states it sells in, since some limit how far an organizer can restrict resale.

## What to Measure

These are the measures we would track after the first event on the system. No values are given because this scenario has no measured results.

| Metric | How to measure it | Why it matters |
|---|---|---|
| Counterfeit disputes at the gate | Gate incident log, compared with the prior year | The direct test of on-chain ticket checks |
| Secondary market revenue to the festival | Royalty payments received by the festival's wallet from the resale contract | Shows whether resale value is coming back to the organizer |
| Average GA resale price | Mean resale price as a multiple of face value, from resale contract events | Shows whether the cap keeps resale fair for fans |
| VIP sell-through time | Days from VIP release to sell-out | Signals whether fans trust the new tickets |
| Resale attempts above the cap | Listings rejected by the resale contract | Shows how much scalping pressure the cap absorbs |
| Off-platform resale | Listings for the festival found on outside resale sites | Tells you whether sales are leaking around the contract |

You would expect counterfeit disputes to fall and royalty income to appear if most resales stay inside the festival's contract. Build cost and timeline depend on ticket types, the resale flow and gate hardware; see [our cost guides](/cost).

## What Other Organizers Can Take From This

1. **Control the resale venue.** A royalty only gets paid where your contract handles the sale.
2. **Cap, don't ban.** A 2.5× cap lets fans resell without letting scalpers take most of the value.
3. **Check tickets on-chain at the gate.** Copies and screenshots fail; real tickets pass in the same time as a barcode scan.
4. **Use one contract for all ticket types.** ERC-1155 keeps GA, VIP and artist passes in one place.
5. **Read the resale laws first.** Federal and state rules shape how far transfer limits can go.

## Related Pages

- [NFT development company](/services/nft-development-company): how we build NFT systems.
- [NFT networks compared](/listicles/best-blockchain-for-nfts): which blockchain suits which NFT use case.
- [NFT royalty mechanics](/process/nft-royalty-mechanics): how royalties work and where they fail.
- [NFT royalty enforcement architecture](/services/nft-royalty-enforcement-architecture): designs that get royalties paid.
- [Blockchain development for media](/industries/blockchain-development-media): rights, royalties, fan access and ticketing.
- [NFT loyalty program case study](/case-studies/case-study-nft-loyalty-program-retail): ERC-1155 tiers for a restaurant group.
- [Luxury goods authentication](/case-studies/case-study-luxury-goods-authentication-blockchain): NFC chips and NFT passports.
- [All case studies](/case-studies)
- [Blockchain for sports teams and leagues](/services/blockchain-development-sports): ticketing, fan tokens and collectibles for clubs and venues.
- [Offline blockchain ticketing](/blogs/offline-blockchain-ticketing): keeping gate scanners in sync when the network is down.

## Frequently Asked Questions

### What is NFT ticketing?

Each ticket is a token held in the fan's wallet instead of a barcode in a database. The festival can see that a ticket is real, set rules for resale in a smart contract, and check at the gate that the ticket has not been used.

### How does the festival enforce a resale price cap?

All resales run through the festival's resale contract. The contract rejects any listing above 2.5 times face value before the ticket can move.

### Are NFT royalties enforced automatically?

No. The EIP-2981 royalty standard only signals what royalty a marketplace should pay, and many marketplaces treat it as optional. In this design the festival collects its 20% because its own resale contract takes the royalty before transferring the ticket.

### Why ERC-1155 on Polygon for tickets?

ERC-1155 manages many identical tickets of several types in one contract. Polygon PoS keeps minting and transfer fees low enough that they do not show up in the ticket price.

### Does NFT ticketing stop bots and scalpers?

It limits their profit rather than stopping them. Bots can still buy at face value, but with a 2.5× cap and a 20% royalty on resale, most of the margin that makes scalping worthwhile is removed.

### What drives the cost of an NFT ticketing system?

The ticket contract, the resale contract, the fan-facing wallet and resale interface, and the gate scanning app. Integration with an existing ticket seller adds scope. See [our cost guides](/cost) and [example engagements](/example-engagements) for budgets.

## Discuss Your Project

Losing ticket value to resale sites or fighting fake tickets at the gate? Tell us your capacity, ticket types and current resale problem, and we will tell you which resale rules we would build first.

**[Book a Free Strategy Call](/contact)** · [Explore NFT development](/services/nft-development-company)
