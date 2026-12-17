# NFT Ownership vs. Copyright: What Do Buyers Actually Own When They Purchase an NFT?

**Short answer:** when you buy an NFT, you own a token: a blockchain record, controlled by your wallet, that points to a piece of digital content. You do not automatically own the copyright in that content. Copyright normally stays with the creator unless it is transferred in a signed written agreement. What you may do with the artwork, music or other content depends on the license that comes with the NFT, if there is one.

That gap between the token and the rights causes most NFT disputes and disappointments. Buyers assume they can print merchandise, creators assume they can keep selling prints, and brands assume their marketing team can use a purchased image in an ad. Each assumption may be right or wrong, depending on the license.

This guide explains what an NFT records, what copyright protects, how NFT licenses work, what smart contracts can and cannot do, and what a buyer, creator or business should check. It is general educational information, not legal advice. Copyright law differs between countries, and where this article cites a law it names the jurisdiction. For a real transaction, ask a lawyer qualified where you and the other party are.

---

## What Does Owning an NFT Actually Mean?

An NFT (non-fungible token) is an entry in a smart contract on a blockchain. On Ethereum, most NFTs follow the [ERC-721](https://eips.ethereum.org/EIPS/eip-721) standard, or [ERC-1155](https://eips.ethereum.org/EIPS/eip-1155) for editions. The contract keeps a record of which address owns each token ID, and it lets the owner, or someone the owner approves, transfer it.

Owning an NFT means:

- **Your wallet address is recorded as the token's owner** in that contract. Anyone can check it.
- **You control transfers.** You can sell, give away or move the token, subject to any rules in the contract.
- **The token points to content,** usually through a metadata link (`tokenURI` in ERC-721). The metadata describes the item and links to the image, audio or video file, which is usually stored off-chain on services such as IPFS or Arweave.

What the record proves is narrower than it sounds. It shows which wallet controls the token and the history of transfers. It does not show who created the artwork, whether the person who minted it had the right to, or what anyone may legally do with the content. Anyone can mint a token that points to an image, including an image they don't own. As a [WIPO Magazine analysis](https://www.wipo.int/en/web/wipo-magazine/articles/non-fungible-tokens-nfts-and-copyright-42365) puts it, the token "is not the work itself".

---

## Does Buying an NFT Give You Copyright?

Not by itself. In most cases, buying an NFT transfers the token and nothing else, unless the sale includes a written agreement that says otherwise.

United States law states the principle directly. Under [17 U.S.C. § 202](https://www.law.cornell.edu/uscode/text/17/202), ownership of a copyright "is distinct from ownership of any material object in which the work is embodied", and transferring the object "does not of itself convey any rights in the copyrighted work". Buying a painting doesn't give you the copyright in it, and an NFT gives you even less: you don't receive the artwork itself, only a token linked to it.

US law also requires a transfer of copyright ownership to be **in writing and signed** by the owner ([17 U.S.C. § 204(a)](https://www.law.cornell.edu/uscode/text/17/204)). In the UK, an assignment of copyright likewise "is not effective unless it is in writing signed by or on behalf of the assignor" ([Copyright, Designs and Patents Act 1988, s. 90(3)](https://www.legislation.gov.uk/ukpga/1988/48/section/90)). Other countries have their own formal requirements, and many civil-law countries treat the author's moral rights as impossible to transfer at all.

In March 2024 the US Copyright Office and the USPTO concluded in a [joint report to Congress](https://www.copyright.gov/policy/nft-study/) that existing intellectual property law already covers NFTs and that no changes were needed. Their recommendation was public education, because so many buyers misunderstand what they are getting.

**Who owns the copyright in the first place?** Generally the person who created the work, from the moment it is created and fixed. In the US, if an employee creates it as part of their job, the employer owns it ("work made for hire"). An independent artist commissioned to create a collection often keeps the copyright unless a written agreement says otherwise. NFT projects get this wrong more often than you would expect.

---

## NFT Ownership vs. Copyright: Key Differences

| | What it is | Who usually holds it | How it moves | What it lets you do |
|---|---|---|---|---|
| **NFT token ownership** | A record in a smart contract | The wallet that bought or received the token | Token transfer on-chain | Hold, display as "yours" in wallets and marketplaces, sell or transfer the token |
| **Copyright ownership** | Legal rights in the creative work | The creator, their employer, or whoever it was assigned to in writing | Signed written assignment (requirements vary by country) | Copy, distribute, adapt, display and license the work, and stop others doing so |
| **Personal-use rights** | A license to use the work privately | Granted by the rights holder, often to "the current holder" of the token | Usually travels with the token if the license says so | Display it, use it as a profile picture, show it in a personal gallery |
| **Commercial-use rights** | A license to make money from the work | Granted by the rights holder, often with limits | Per the license terms | Merchandise, advertising, products, within any caps or conditions |
| **Licensing permissions** | The terms that define all of the above | Set by the rights holder | A document referenced in the sale, website or metadata | Whatever the document says, and nothing more |
| **Transfer and resale rights** | The ability to sell the token | Whoever controls the token, within contract rules | Marketplace sale or direct transfer | Sell the token. Rights under the license move only if the license says they do |

---

## What Rights Can an NFT Buyer Receive?

The answer is in the license, and NFT licenses vary widely. The common models:

| License model | What the buyer typically gets | What the creator typically keeps |
|---|---|---|
| **No stated license** | Ownership of the token only. Any rights to use the content are unclear and may be very narrow | All copyright |
| **Personal use** | Display and personal, non-commercial use while holding the token | All copyright and all commercial use |
| **Non-exclusive commercial** | Commercial use, often with a revenue cap or restrictions; others, including the creator, may use the work too | Copyright, and the right to license the same work to others |
| **Exclusive commercial** | Commercial use that the creator promises not to grant anyone else | Copyright, but limited by the exclusivity promise |
| **Full copyright assignment** | The copyright itself, if a valid written assignment is made | Nothing, except moral rights where the law keeps them with the author |
| **Public dedication (CC0)** | The same rights as everyone else: the creator waives copyright to the extent the law allows | Nothing. Anyone may use the work, holder or not |

A real example of standardized terms is the set of six ["Can't Be Evil" NFT licenses](https://a16zcrypto.com/introducing-nft-licenses/) published by a16z crypto in 2022. They range from CC0 through exclusive and non-exclusive commercial licenses to personal-use licenses, and projects can reference them from their contracts. They show the range of options; they are not legal advice for your project.

In the US, the line between exclusive and non-exclusive licenses matters legally too. An exclusive license counts as a "transfer of copyright ownership" under [17 U.S.C. § 101](https://www.law.cornell.edu/uscode/text/17/101), so it needs a signed writing. A non-exclusive license does not.

### Illustrative scenarios

*These are hypothetical examples to explain the concepts. They are not ClickMasters client projects, and they don't describe any real collection.*

1. **Personal display only.** A collector buys a 1-of-1 digital painting. The project's terms grant "the current holder a personal, non-commercial license to display the artwork". They can show it in a virtual gallery and use it as an avatar, but they can't sell prints or use it in a paid product. If they sell the token, the license passes to the buyer and ends for them.
2. **A brand with a limited commercial license.** A beverage company buys an NFT from a collection whose license allows commercial use up to a stated annual revenue cap, and excludes use in political or adult content. The company can feature the character on limited-edition packaging. Above the cap, it needs a separate agreement with the rights holder.
3. **An artist who keeps the copyright.** An illustrator sells an edition of 50 NFTs with a personal-use license. Because they kept the copyright, they can still sell physical prints, license the image to a publisher and mint other works in the same style. Buyers knew this because the license said so before purchase.

---

## How NFT Licensing Agreements Work

A useful NFT license answers the questions a buyer will actually have. At a minimum it should state:

| Term | Questions it answers |
|---|---|
| **Licensor and licensee** | Who grants the rights, and to whom: the original buyer, or whoever holds the token? |
| **Permitted uses** | Display, avatars, social media, physical goods, advertising, film and games |
| **Prohibited uses** | Hate speech, trademarks, AI training datasets, use with other brands |
| **Commercial permissions** | Allowed or not, revenue caps, attribution requirements |
| **Exclusivity** | Can the creator grant the same rights to others? |
| **Duration** | While the token is held, a fixed term, or perpetual |
| **Territory** | Worldwide or limited to certain countries |
| **Modification** | Can the holder create derivative works, and who owns them? |
| **Transferability** | Does the license pass with the token, and does it end for the seller? |
| **Termination** | What ends the license: breach, token burned, hate-speech clauses |
| **Applicable law and disputes** | Which country's law governs, and where disputes are heard |

Two practical points apply. First, the license has to be **available before purchase**, not buried on a project website that may disappear. Second, the person granting the license must actually hold the rights. A license from someone who didn't own the copyright is worth very little, however professional it looks.

---

## Can NFT Smart Contracts Protect Copyright?

Smart contracts enforce what code can check. Copyright is a legal right decided by courts and agreements. The two overlap less than many projects suggest.

| A smart contract can | A smart contract cannot |
|---|---|
| Record who owns each token and move ownership on transfer | Transfer copyright by itself, or replace a signed written agreement where the law requires one |
| Restrict transfers (soulbound tokens, allowlisted operators, creator-token transfer validators) | Stop someone from copying the image file, which is usually public |
| Report a royalty amount through [ERC-2981](https://eips.ethereum.org/EIPS/eip-2981) | Force every marketplace or buyer to pay it |
| Store a license reference: a URI, a license name, or a content hash of the license text | Make that license legally valid, enforceable or applicable to a particular buyer |
| Gate access to content or perks for current holders | Decide whether a use is infringing, fair use or licensed |
| Emit events that marketplaces and courts can use as evidence of ownership history | Prove that the minter owned the rights to the content |

**Royalties are a signal, not an obligation.** The ERC-2981 standard itself says "the royalty payment must be voluntary", because a transfer between wallets isn't always a sale. Marketplaces choose whether to honor it. OpenSea, for example, [made creator fees optional](https://www.theblock.co/post/246095/opensea-disables-royalty-enforcement-tool-makes-creator-fees-optional) for new collections from 31 August 2023. Its [help center](https://support.opensea.io/en/articles/8867026) now lists earnings as enforceable for ERC-721C or ERC-1155C compatible contracts and for collections created in OpenSea Studio after 2 April 2024, and optional for other contracts. Enforcing royalties on-chain is possible, but restricting which marketplaces can transfer a token reduces where it can be traded.

**License references help, within limits.** Writing the license's address and a hash of its text into the contract or metadata records **which version** of the terms applied when a token was sold, and keeps the terms findable if a website goes offline. Proposed standards such as [ERC-5218 (NFT Rights Management)](https://eips.ethereum.org/EIPS/eip-5218), currently listed as stagnant, go further and model licenses and sublicenses on-chain. None of this makes the terms legally binding. That still depends on proper drafting, the buyer having notice of the terms, and the law that applies.

Our [smart contract development](/services/smart-contract-development) work covers this layer: minting and transfer logic, role-based permissions, ERC-2981 royalty information, transfer restrictions where a project needs them, and immutable license references. Every one of those choices should match what the legal terms actually say.

---

## How NFT Marketplaces Should Display Ownership and Licensing Rights

Most buyers never read a smart contract. What they see is the marketplace page, so that is where the rights have to be clear. A well-designed marketplace shows, **before** the buy button:

- **The license in plain language,** with a summary ("personal use only", "commercial use up to $X a year") and a link to the full text.
- **Who the creator is,** and whether the listing comes from a verified creator account.
- **The metadata and where the content is stored:** IPFS, Arweave, on-chain or a company server. Our [comparison of IPFS, Arweave and on-chain NFT storage](/comparison/ipfs-vs-arweave-vs-on-chain-nft) explains why that affects how long the content lasts.
- **Royalty and fee information,** including whether creator earnings are enforced or optional on this marketplace.
- **Resale terms:** whether license rights pass to the next buyer, and any transfer restrictions in the contract.
- **A way to report infringement.** In the US, platforms commonly run a notice-and-takedown process to qualify for the copyright safe harbor in [17 U.S.C. § 512](https://www.law.cornell.edu/uscode/text/17/512). Rules elsewhere differ.

Marketplace terms of service also matter. They often state that the platform doesn't verify creators' rights and that sellers are responsible for them. Buyers should read both the platform's terms and the collection's license.

*Illustrative scenario (hypothetical):* a company building a marketplace for licensed sports illustrations requires every listing to select a license from a fixed set, shows the license summary on the listing card, records the license hash at mint, and displays "commercial rights stay with the creator" on every item where that applies. Buyers see the terms before they pay, not after. Our [NFT marketplace development](/services/nft-marketplace-smart-contract) work covers listing, settlement and royalty logic, and the [marketplace architecture guide](/blogs/nft-marketplace-architecture) shows how the pieces fit together.

---

## What Happens to Copyright When an NFT Is Resold?

When an NFT is resold, the **token** moves to the new owner. The **copyright** does not move, because it never left the rights holder. What happens to the **license** depends on its wording:

- **Licenses granted to "the current holder"** pass to the new owner automatically and end for the seller. Most collections with commercial licenses work this way.
- **Licenses granted to a named original buyer** may stay with that person, or may not be transferable at all.
- **A copyright assignment** made to the first buyer generally stays with them unless they assign it again in writing. Selling the token alone may not move it.
- **Rights created while holding,** such as merchandise made under a commercial license, can raise questions after a sale. Good licenses say whether existing products can keep being sold.

Creators sometimes expect a share of every resale. In the US, copyright law has no general resale-royalty right, as the [joint USPTO and Copyright Office report](https://www.copyright.gov/policy/nft-study/) notes, so NFT resale income depends on code and marketplace policies. Some other countries have artists' resale rights for physical art, and how those apply to NFTs is unsettled.

---

## How Businesses Should Build NFT Products With Clear Ownership Rules

Clear rights are a product decision first, then a contract and interface decision. In practice, building an NFT product means making three sets of choices that have to agree with each other.

**1. The NFT itself.** What does the token represent: art, membership, a ticket, a game item or a physical product? Which standard fits: ERC-721 for unique items, or ERC-1155 for editions? What does the metadata include, including a license field and its hash? Where is the content stored, and can it be changed or frozen? Who holds the copyright before launch? Is it assigned from the artists to the company in writing? Our [NFT development](/services/nft-development-company) work starts with these questions, because they decide everything else. The [ERC-20 vs ERC-721 vs ERC-1155 comparison](/comparison/erc20-vs-erc721-vs-erc1155) covers the standards.

**2. The contract.** Minting rules, transfer logic, roles for the creator and operator, royalty information, any transfer restrictions, redemption for physical items, and an immutable reference to the license version. Admin keys should be documented, so buyers know who can change metadata or settings after launch.

**3. The marketplace or storefront.** How the license is shown before purchase, how resale and royalties are explained, how creators are verified, and how complaints are handled.

*Illustrative scenario (hypothetical):* a game studio launches character NFTs. It confirms that its employees created the art as work for hire, so the studio owns the copyright. It publishes a non-exclusive commercial license capped at a stated revenue level, stores the license on IPFS, writes its content hash into the contract at deployment, and shows the summary on every listing. Royalty information is set through ERC-2981, and the studio's own marketplace honors it. The studio's lawyers drafted the license; the contract and interface make it visible and traceable.

Launch planning covers more than rights. The [NFT launch checklist](/tools/nft-launch-checklist) and the guide to [how royalties work technically](/process/nft-royalty-mechanics) cover the next steps.

---

## Common NFT Copyright Misconceptions

| Misconception | Reality |
|---|---|
| "I bought the NFT, so I own the art." | You own the token. Rights to the art come from the license or a written assignment. |
| "If it's on the blockchain, it's legally protected." | The blockchain records token transfers. Copyright protection comes from law, and it exists whether or not there is an NFT. |
| "Minting an image proves I created it." | Anyone can mint a token pointing to any file. Minting proves nothing about authorship or rights. |
| "Royalties are built into every NFT." | ERC-2981 reports a royalty; marketplaces decide whether to pay it unless the contract restricts transfers. |
| "A license stored on-chain is automatically binding." | A stored reference shows which terms applied. Whether they bind a buyer depends on drafting, notice and the governing law. |
| "CC0 means the holder has special rights." | CC0 gives everyone the same rights. Holding the token adds no extra permission. |
| "Selling the token sells my commercial rights forever." | It depends on whether the license follows the token. Many end for the seller at transfer. |

---

## What Should Buyers Check Before Purchasing an NFT?

- [ ] **Is there a license, and can I read it before buying?**
- [ ] **Personal or commercial use?** If commercial, are there revenue caps, exclusions or attribution rules?
- [ ] **Exclusive or non-exclusive?** Can the creator license the same work to others?
- [ ] **Does the license follow the token,** and what happens to my rights if I sell?
- [ ] **Who is the creator,** and do they appear to hold the rights? Is the collection verified?
- [ ] **Where is the content stored,** and can its metadata be changed?
- [ ] **Are royalties enforced or optional** on the marketplace I'm using?
- [ ] **Which law governs the license,** and where would a dispute be heard?
- [ ] **For a business purchase:** has your lawyer reviewed the license against your intended use?

---

## Frequently Asked Questions

### Does buying an NFT mean I own the artwork?
You own the token, not the artwork's copyright. Your rights to use the artwork come only from the license that applies to the NFT or from a separate written assignment.

### Can I use an NFT commercially?
Only if its license allows it. Some collections grant commercial rights, often with caps or exclusions; many grant personal use only; some grant nothing explicit.

### Can an NFT creator keep the copyright after selling the token?
Yes, and that is the default. Unless the creator signs a written assignment, they keep the copyright and can usually keep using and licensing the work, within whatever exclusivity they promised.

### Can I sell an NFT without owning the copyright?
Generally yes. Selling the token transfers the token, not the copyright. Check the contract for transfer restrictions and the license for what happens to your rights after the sale.

### Does owning an NFT give me the right to print merchandise?
Not unless the license grants commercial use that covers physical goods. Printing merchandise without that permission may infringe the copyright, wherever the NFT was bought.

### Do smart contracts transfer copyright?
No. A smart contract transfers the token. Transferring copyright needs a legal assignment that meets the law's formal requirements, such as a signed writing in the US and the UK.

### Are NFT royalties mandatory?
No, not by default. ERC-2981 says royalty payment is voluntary, and many marketplaces make creator fees optional. Payment can be enforced only through contract-level transfer restrictions or marketplace policy.

### What happens to licensing rights when an NFT is resold?
It depends on the license. Licenses granted to the current holder usually move to the buyer and end for the seller. Licenses granted to a named person may not move at all.

### Can an NFT license be stored on the blockchain?
A reference to it can: a link, a license name, or a hash that proves which version applied. Storing it doesn't make it enforceable; the terms still need proper drafting and must apply to the parties under the relevant law.

### How can businesses create NFTs with clear usage rights?
Secure the copyright or the license-granting rights first, have a lawyer draft the license, reference it immutably in the contract or metadata, and show a plain-language summary on every listing before purchase.

---

## Conclusion

An NFT gives its holder a verifiable, transferable token. Copyright is a separate legal right that stays with its owner unless properly transferred, and anything the holder may do with the content comes from the license. Buyers should read the license before paying. Creators should decide what they are granting and write it down. Businesses should make the token, the contract, the marketplace and the legal terms all say the same thing.

If you are building an NFT collection or marketplace and want the ownership rules to be clear from the contract to the listing page, ClickMasters can help design the token, smart contracts and marketplace around the rights your lawyers define. [Book a free strategy call](/contact) to talk it through.

*This article is general information about technology and law as of December 2026. It is not legal advice.*

---

## Sources and Further Reading

- US Code: [17 U.S.C. § 101](https://www.law.cornell.edu/uscode/text/17/101) (definitions), [§ 202](https://www.law.cornell.edu/uscode/text/17/202) (ownership of copyright distinct from the material object), [§ 204](https://www.law.cornell.edu/uscode/text/17/204) (execution of transfers) and [§ 512](https://www.law.cornell.edu/uscode/text/17/512) (online service provider safe harbors), via Cornell Legal Information Institute
- UK: [Copyright, Designs and Patents Act 1988, s. 90](https://www.legislation.gov.uk/ukpga/1988/48/section/90)
- US Copyright Office and USPTO: [Non-Fungible Token Study and joint report to Congress (March 2024)](https://www.copyright.gov/policy/nft-study/)
- WIPO Magazine: [Non-fungible tokens (NFTs) and copyright](https://www.wipo.int/en/web/wipo-magazine/articles/non-fungible-tokens-nfts-and-copyright-42365)
- Ethereum standards: [ERC-721](https://eips.ethereum.org/EIPS/eip-721), [ERC-1155](https://eips.ethereum.org/EIPS/eip-1155), [ERC-2981](https://eips.ethereum.org/EIPS/eip-2981), [ERC-5218](https://eips.ethereum.org/EIPS/eip-5218)
- a16z crypto: [The "Can't Be Evil" NFT licenses](https://a16zcrypto.com/introducing-nft-licenses/)
- OpenSea Help Center: [Creator earnings](https://support.opensea.io/en/articles/8867026)
- The Block: [OpenSea disables royalty enforcement tool, makes creator fees optional](https://www.theblock.co/post/246095/opensea-disables-royalty-enforcement-tool-makes-creator-fees-optional)
