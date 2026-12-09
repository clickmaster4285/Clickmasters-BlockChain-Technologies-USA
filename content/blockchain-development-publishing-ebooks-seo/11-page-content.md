<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service page (no nav item). Book publishing sector page for trade, academic and independent publishers, authors and self-publishing platforms, ebook stores and library services. Music, film and TV royalties and rights stay with /industries/blockchain-development-media; art NFTs with /service/nft-art-platform-development; generic NFT contracts and marketplaces with /service/nft-development-company.
SEO title: Blockchain Book Publishing: eBooks, Royalties | Clickmasters
Meta description: Blockchain book publishing for publishers, authors and ebook stores: tokenized ebook licences, licensed resale, royalty splits and rights records.
URL: /service/blockchain-development-publishing-ebooks
Breadcrumb: Home › Services › Blockchain for Book Publishing
Primary keyword: blockchain book publishing (secondary: blockchain for publishing, blockchain ebook platform, tokenized ebooks, NFT ebooks / NFT books, ebook resale blockchain, author royalty smart contract, book rights management blockchain, ebook licence token, blockchain library lending)
Not targeted (owned elsewhere): "blockchain for media and entertainment" / music, film and TV royalties and rights (/industries/blockchain-development-media), "NFT art platform" (/service/nft-art-platform-development), "NFT development company" / NFT marketplace development (/service/nft-development-company), "NFT royalties" / EIP-2981 mechanics (/process/nft-royalty-mechanics), "NFT development cost" (/cost/nft-development-cost), "blockchain in education" / academic credentials and research timestamps (/industries/blockchain-development-education), "NFT royalty enforcement architecture" (/service/nft-royalty-enforcement-architecture, legacy).
Company claims: approved "since 2014", "1,000+ projects", US focus, one project lead, client owns code/keys/data/accounts, independent audit of a frozen commit before launch, four ways to work, written scope and estimate after a first call. No publishers, authors, stores, libraries or DRM vendors claimed; Book.io, Ingram, Internet Archive, EDRLab and Readium are public examples with no relationship stated or implied. Price: labelled starting points copied from /cost/nft-development-cost. Not used: client names, NDA, fixed price, 24/7, uptime, awards, "compliant". Not legal advice; ClickMasters is an engineering firm. External facts are dated and sourced (file 06).
-->

# Blockchain Development for Book Publishing: eBook Licences, Author Royalties and Rights Records

**Blockchain book publishing uses a shared ledger to record who holds a licence to an ebook, which rights a publisher holds in each title and territory, and how each sale is split between publisher, author, agent and other contributors. We build those systems for US publishers, authors, self-publishing platforms, ebook stores and library services, starting from what the law allows: a token does not transfer copyright, and an ebook cannot be resold or lent the way a printed book can unless the rights holder licenses it. Nothing on this page is legal advice.**

**[Book a Free Strategy Call](/contact)** · [See why ebook resale is a licensing question](#why-ebook-resale-is-a-licensing-question)

- Building blockchain systems since 2014
- 1,000+ projects delivered
- You own the code, the keys and the catalogue and reader data

> - **Who this is for:** trade, academic and independent publishers, authors and agents, self-publishing and ebook platforms, audiobook producers, and library and education ebook services in the US.
> - **The short version:** the first-sale rule lets you resell a printed book, but US courts have held that it does not cover making a new digital copy, and the Copyright Office and USPTO noted in 2024 that rights in a work pass under signed written agreements, not by holding a token. So the useful jobs for a ledger are licence records the rights holder controls, resale or lending only on terms they set, royalty statements every contributor can check, and a clean rights history for each title.
> - **What this page is not:** music, film and TV royalties are covered on our [blockchain for media and entertainment](/industries/blockchain-development-media) page, and art NFTs on our [NFT art platform development](/service/nft-art-platform-development) page.

---

## What Blockchain Can and Cannot Do for Book Publishing

Publishing runs on contracts: author agreements, sub-rights deals, distribution terms and the licence a reader accepts when buying an ebook. A ledger helps where several parties need to see the same record of those contracts and the money that flows from them. It does not replace the contracts, the copyright register or the ebook file's protection.

| Job | What a ledger can do | What it cannot do |
|---|---|---|
| Ebook licences | Record which reader holds which licence, under which version of the terms, and move it only where those terms allow | Turn a licence into ownership of the copyright, or make resale lawful without the rights holder's permission |
| Resale and lending | Enforce the rules a publisher sets: who may transfer, how often, for what royalty, and revoke the seller's access when they do | Stop a reader keeping a copy once a file has been decrypted, without DRM or watermarking in the reading app |
| Author royalties | Give each contributor a signed statement of sales and the split applied, and pay the split the contract states | Fix a wrong split, a missing contributor or a disputed contract: it pays whatever it is given |
| Rights records | Keep a time-stamped history of who holds which rights in which territories and formats, linked to the ISBN and catalogue record | Replace a copyright registration or a signed assignment, or prove that the first person to record a work owns it |
| Provenance | Prove that a given file, edition or signed copy came from the publisher at a given time | Detect pirated copies on its own |

If only one company needs the record, such as a publisher paying its own authors from one royalty system, a well-run database with signed statements is usually cheaper. We cost that option beside every ledger design.

Market examples are few, and most public claims come from the companies themselves. In September 2022, Book.io, which sells ebooks and audiobooks recorded on a blockchain, announced a seed round with Ingram Content Group, a major book distributor ([Book.io press release](https://prnewswire.com/news-releases/ingram-content-group-the-worlds-leading-book-distributor-invests-in-web3-ebook-startup-bookio-301637417.html), 30 September 2022). The release's sales and royalty figures are the company's own and are not independently verified. We have no relationship with either company.

## Why Ebook Resale Is a Licensing Question

Current to 9 December 2026. Your copyright counsel decides how these apply to your titles and contracts.

| Source | What it says | What it means for the platform |
|---|---|---|
| [17 U.S.C. §109](https://www.law.cornell.edu/uscode/text/17/109) (first sale) | The owner of "a particular copy or phonorecord lawfully made" may sell or otherwise dispose of that copy without the copyright owner's permission. The privilege does not extend to someone who has the copy by rental, lease or loan "without acquiring ownership of it" (§109(d)) | A printed book can be resold freely. An ebook sold as a licence is not an owned copy, so resale depends on the licence |
| [Capitol Records v. ReDigi](https://law.justia.com/cases/federal/appellate-courts/ca2/16-2321/16-2321-2018-12-12.html) (2d Cir., 12 December 2018) | A service that moved purchased music files between users, deleting the seller's copy, still made unauthorized reproductions; first sale and fair use did not protect it | Resale cannot be built on moving files between readers. Rights holders have to authorize it, and the platform must deliver a fresh licensed copy and revoke the old one |
| [Hachette v. Internet Archive](https://www.govinfo.gov/content/pkg/USCOURTS-ca2-23-01260/pdf/USCOURTS-ca2-23-01260-0.pdf), 115 F.4th 163 (2d Cir., 4 September 2024) | Scanning print books and lending the digital copies, even one-to-one against owned print copies, was not fair use. The Internet Archive [did not seek Supreme Court review](https://blog.archive.org/2024/12/04/end-of-hachette-v-internet-archive/) (4 December 2024) | Digital lending needs a licence from the rights holder. A token that represents a loan does not change that |
| [Copyright Office and USPTO NFT report](https://www.copyright.gov/policy/nft-study/) (12 March 2024) | Changes to IP law are not needed for NFTs. A copyright transfer or exclusive licence must be in writing and signed (17 U.S.C. §204(a)); courts have not ruled whether a smart contract satisfies that. The first sale doctrine "does not, however, generally apply to the distribution of digital works over the internet" | The token records the licence; the licence terms, accepted by the buyer, carry the rights. Rights transfers between publishers and authors stay in signed agreements |

So a "resellable ebook" is a product the rights holder chooses to offer, not a right the reader gets by holding a token. Publishers and authors who want it can set the terms: whether resale is allowed at all, after how long, at what royalty, and how many times. The platform's job is to enforce those terms and make sure only one reader can read each licence at a time.

## Tokenized eBook Licences: How a Purchase Works

This is the flow we design for an ebook store or a publisher selling direct, with resale switched on by the rights holder:

1. **Edition set up:** the publisher creates an edition with its ISBN and catalogue record, the licence terms and their version, any edition limit, and whether resale is allowed. Hashes of the terms and the catalogue record are written to the ledger.
2. **Purchase:** the reader pays by card or, if the store accepts it, a stablecoin. Payment clears off-chain, then the store issues a licence token to the reader's wallet. Readers who do not want a wallet get one created behind a normal login.
3. **Delivery:** the store checks the licence and delivers the EPUB, PDF or audiobook through its protection service, such as a DRM licence bound to the reader, or a watermark that identifies the buyer.
4. **Resale (only if allowed):** the seller lists the licence; the buyer pays; the platform revokes the seller's reading licence, records the transfer and issues a fresh copy to the buyer. The resale royalty the publisher set is paid to the publisher and author.
5. **Refund or withdrawal:** a refunded or withdrawn licence is burned and the reading licence revoked, so the ledger and the reading apps agree.

An ebook sold this way is a licence with a ledger record, not a copy the reader owns outright. The terms the reader accepts at checkout should say exactly that, including what happens to access if the store closes.

### An ebook licence contract that keeps resale under the rights holder's control

The contract on the earlier version of this page did not compile: it inherited from an `ERC1155` type it never imported and, once that was fixed, never passed the URI that OpenZeppelin's `ERC1155` constructor requires. It also stored a royalty rate it never used, kept access in a separate mapping so a resold token gave the buyer nothing, ignored the edition limit on purchases, and "protected" a content hash that anyone can read from public contract storage. This sketch takes a different approach: one token ID per edition, a licence per token, transfers between readers blocked unless the publisher switches resale on, an edition cap, and EIP-2981 royalty information for marketplaces.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ERC1155} from "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import {ERC2981} from "@openzeppelin/contracts/token/common/ERC2981.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";

/// Illustrative sketch, not tested or audited. One token ID per edition of
/// an ebook. Each token is a reader licence under terms the rights holder
/// sets off-chain; the hash of those terms is stored so the version that
/// applied can be proved. The ebook file is never on-chain: the storefront
/// delivers it through its DRM or watermarking service after checking the
/// reader's licence. Resale is off unless the rights holder switches it on.
contract EbookLicence is ERC1155, ERC2981, AccessControl {
    bytes32 public constant PUBLISHER = keccak256("PUBLISHER");
    bytes32 public constant STOREFRONT = keccak256("STOREFRONT");

    struct Edition {
        bytes32 termsHash;    // hash of the licence terms text
        bytes32 metadataHash; // hash of the ONIX or catalogue record (ISBN etc.)
        uint64 maxSupply;     // 0 = no cap
        uint64 minted;
        bool resaleAllowed;   // set by the rights holder, off by default
        bool exists;
    }

    mapping(uint256 => Edition) public editions;

    event EditionCreated(uint256 indexed id, bytes32 termsHash, bytes32 metadataHash, uint64 maxSupply);
    event ResaleSet(uint256 indexed id, bool allowed);

    constructor(string memory uri_, address admin) ERC1155(uri_) {
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(PUBLISHER, admin);
    }

    function createEdition(
        uint256 id,
        bytes32 termsHash,
        bytes32 metadataHash,
        uint64 maxSupply,
        address royaltyReceiver,
        uint96 royaltyBps
    ) external onlyRole(PUBLISHER) {
        require(!editions[id].exists, "edition exists");
        editions[id] = Edition(termsHash, metadataHash, maxSupply, 0, false, true);
        if (royaltyReceiver != address(0)) _setTokenRoyalty(id, royaltyReceiver, royaltyBps);
        emit EditionCreated(id, termsHash, metadataHash, maxSupply);
    }

    function setResaleAllowed(uint256 id, bool allowed) external onlyRole(PUBLISHER) {
        require(editions[id].exists, "no edition");
        editions[id].resaleAllowed = allowed;
        emit ResaleSet(id, allowed);
    }

    /// Called by the storefront after payment has cleared off-chain.
    function issue(address reader, uint256 id) external onlyRole(STOREFRONT) {
        Edition storage e = editions[id];
        require(e.exists, "no edition");
        require(e.maxSupply == 0 || e.minted < e.maxSupply, "sold out");
        e.minted += 1;
        _mint(reader, id, 1, "");
    }

    /// Refunds and revocations: the storefront burns the licence it issued.
    function revoke(address reader, uint256 id) external onlyRole(STOREFRONT) {
        _burn(reader, id, 1);
    }

    function hasLicence(address reader, uint256 id) external view returns (bool) {
        return balanceOf(reader, id) > 0;
    }

    // Transfers between readers only where the rights holder allows resale.
    function _update(address from, address to, uint256[] memory ids, uint256[] memory values)
        internal
        override
    {
        if (from != address(0) && to != address(0)) {
            for (uint256 i = 0; i < ids.length; i++) {
                require(editions[ids[i]].resaleAllowed, "resale not licensed");
            }
        }
        super._update(from, to, ids, values);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC1155, ERC2981, AccessControl)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
```

EIP-2981 only tells a marketplace what royalty is expected; the standard itself says "the royalty payment must be voluntary". So where resale is allowed, it should run through the publisher's own resale flow, which pays the royalty and swaps the reading licence in one step, rather than through any marketplace. A production version also needs a way to restore a licence to a reader who loses a wallet, a pause, and events the royalty system reads. The admin role should sit with a multisig, not one person. The sketch compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0; it is illustrative, not tested or audited. For how on-chain royalties work and where they fail, see [NFT royalty mechanics](/process/nft-royalty-mechanics).

## Author Royalty Splits and Rights Records

Royalty statements are where authors most often lose trust: sales arrive from many stores and territories, in different formats and currencies, months apart, and the author sees only the publisher's summary. A shared ledger does not change the contract terms, but it can make each step checkable:

- **Signed split records:** each title's contributors (author, co-author, translator, illustrator, agent) and their shares, signed by each party and versioned when a contract changes.
- **Sales statements with fingerprints:** each retailer or distributor statement is stored off-chain and its hash written to the ledger, so a contributor can check that the statement they see is the one the payment was based on.
- **Payouts:** the split is calculated from the statement, after any advance has earned out under the contract, and paid by bank or, where a contributor wants it, a regulated stablecoin. The ledger records the amount, the statement and the rule applied.
- **Rights history:** which rights (ebook, audio, translation, territory, term) the publisher holds in each title, and when they were licensed out or reverted, linked to the ISBN. A publisher can show a clean history before selling a backlist or licensing a translation.

### ISBNs and catalogue metadata

An ISBN identifies "the registrant as well as the specific title, edition and format", and each product form, for example paperback, EPUB and PDF, should have its own; it "does not convey any form of legal or copyright protection" ([International ISBN Agency](https://www.isbn-international.org/content/what-isbn/10), checked 9 December 2026). In the US, ISBNs come from the [US ISBN Agency at Bowker](https://www.myidentifiers.com/isbn/US_isbn_agency). The agency's [e-book guidelines](https://www.isbn-international.org/node/26) add that versions with different DRM usage constraints, or tied to a platform, need separate ISBNs. So the platform should key each edition token to the ISBN of the exact product being sold, and never mint its own identifier in place of one.

### Royalty-share and fractional tokens

Selling readers or fans a share of a book's future royalties is a different product from selling them a licence. The SEC and CFTC release [33-11412](https://www.sec.gov/files/rules/interp/2026/33-11412.pdf) (17 March 2026, effective 23 March 2026) says a digital collectible does not convey "rights to future income", and that a fractionalized collectible "could constitute the offer or sale of a security". A token that pays its holder a share of royalties should be treated as a possible securities offering, and designed with securities counsel before anything is built.

## Piracy, DRM and Provenance

A ledger does not stop piracy. Once a reading app has decrypted a book, it can be copied, so protection lives in the file and the reading app, and the ledger records who was licensed to read it.

- **EPUB:** the [EPUB 3.3](https://www.w3.org/TR/epub-33/) specification (a W3C Recommendation) reserves places in the container for encryption and rights information (`encryption.xml`, `rights.xml`) but does not define a DRM scheme of its own.
- **Readium LCP:** a DRM for EPUB, PDF and audiobooks that its maintainer EDRLab describes as vendor-neutral and published as [ISO/IEC 23078-2:2024](https://www.edrlab.org/readium-lcp/). Its [License Status Document](https://readium.org/lcp-specs/releases/lsd/latest) defines a licence that the issuer can revoke and the reader can return, and once a licence is returned the reading app must stop opening the book. That is the behaviour a resale or lending flow needs.
- **Watermarking:** a visible or hidden mark identifying the buyer, used by some publishers instead of DRM. A ledger can hold the link between the mark and the licence, so a leaked copy can be traced to a licence without putting the reader's name on-chain.
- **Provenance:** a hash of the publisher's master file, a signed edition or a limited collector's edition proves the copy came from the publisher at a given time. It does not find copies posted elsewhere.

Readers' names, emails and reading histories stay in the store's systems, never on a public chain.

## Library Lending and Academic Publishing

Public and academic libraries generally lend ebooks under licences from publishers and distributors, on terms those licences set. Hachette v. Internet Archive confirmed in 2024 that a library cannot replace that licence by scanning print copies and lending them digitally. A lending platform can use a ledger to enforce licence terms (loan counts, simultaneous loans, expiry) and give the publisher a checkable record of each loan, with the loan itself delivered through a DRM that supports returns and renewals.

For academic and scholarly publishers, the useful records are versions and rights: a fingerprint of each version of record, the licence (open access or otherwise) it was published under, and the rights history of each chapter or article. Student records and academic credentials are covered on our [blockchain for education](/industries/blockchain-development-education) page.

## Mistakes We Correct

These come up when we review ebook and publishing platforms, including the earlier version of this page:

- **"Own your ebook" marketing.** A token records a licence; it does not give the reader the copyright or first-sale rights. Say what the reader actually gets, in the terms they accept.
- **Resale without revoking the seller's copy.** If the seller can still read after selling, the platform is distributing copies, which is the problem the ReDigi court ruled on.
- **Content "protected" by a hash in contract storage.** Everything in a public contract can be read by anyone. Access control for files belongs in the delivery service.
- **Access stored apart from the token.** If access is tracked in a separate mapping, a resold token gives the buyer nothing. Read the licence from the token holder, or keep both in step.
- **Edition limits that only apply at mint.** A limited edition must be enforced on every sale, not only when the publisher mints.
- **Royalties that rely on marketplaces.** EIP-2981 royalties are voluntary. Route resale through a flow that pays the royalty.
- **Royalty-share tokens sold as "collectibles".** Rights to future income are not a collectible; get securities advice before selling them.

## Who Does What

| Task | Us | You and your advisers |
|---|---|---|
| Licence contracts, storefront and resale flows, royalty ledger, integrations | We build them | You approve the rules and the workflows |
| Licence terms readers accept, author and sub-rights contracts | We link each version to the records | Your counsel and contracts team |
| Copyright, first sale, lending and securities questions | We build the limits counsel sets | Your copyright and securities counsel |
| DRM or watermarking | We integrate the service you choose | Your DRM or watermarking provider |
| ISBNs and catalogue metadata | We read them from your catalogue feed | Your metadata team and ISBN agency |
| Royalty accounting and tax reporting | We send the data your systems need | Your royalty and finance teams and tax advisers |

## How We Build It

You talk to one project lead from discovery to launch and after. We work in four ways:

- **Full build:** an ebook store or publisher direct-sales platform with licence tokens, resale or lending where you allow it, and a royalty ledger, integrated with your catalogue, DRM and royalty systems.
- **Team extension:** our engineers join your team to build the contracts, the resale flow or the royalty statements.
- **Architecture only:** a design for your team to build: what goes on-chain, the contracts, the resale and lending rules, and how statements are reconciled.
- **Takeover or rescue:** we review an NFT book or ebook platform that is stuck (contracts that cannot revoke, royalties nobody pays, a vendor closing) and fix or migrate it. Inherited code starts with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery:** which titles and formats, which rights you hold, what readers will be offered (licence only, resale, lending, collector's editions), and what counsel has decided.
2. **Specification:** each rule (resale on or off, resale royalty, edition limit, loan terms, refund handling, contributor splits) written down with its owner and its source contract.
3. **Build and integration:** contracts, storefront or lending flow, DRM or watermarking, catalogue feed and royalty statements.
4. **Testing:** resale with licence revocation, refunds, lost wallets, edition limits, a full royalty run reconciled against a real statement.
5. **Launch:** contracts are independently audited on a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process).
6. **After launch:** new titles, contract changes and new stores go through the same review; see [blockchain maintenance and support](/service/blockchain-post-launch-support).

You own the code, the contracts and admin keys, and the catalogue, reader and royalty data throughout.

## Cost

Our [NFT development cost guide](/cost/nft-development-cost) lists an ERC-1155 multi-token contract from $12,000 (published development range $12,000–$25,000, plus $8,000–$15,000 for the audit), and a full custom NFT marketplace from $90,000 (published development range $90,000–$180,000, plus $20,000–$40,000 for the audit). An edition licence contract for an existing store sits near the first; a store or lending platform with resale, licence revocation, DRM integration and royalty statements sits near the second. These are starting points, not quotes, and they exclude legal work, DRM and payment provider fees, and storage. You get a written scope and estimate after a first call.

## Related

- [NFT development company](/service/nft-development-company) for NFT contracts and marketplaces in any sector.
- [NFT art platform development](/service/nft-art-platform-development) for artists, galleries and museums.
- [NFT royalty mechanics](/process/nft-royalty-mechanics) for how EIP-2981 works and why enforcement is fragile.
- [NFT development cost](/cost/nft-development-cost) for the full price ranges.
- [Blockchain for media and entertainment](/industries/blockchain-development-media) for music, film and TV royalties and rights.
- [Blockchain for education](/industries/blockchain-development-education) for credentials and research records.
- [Crypto payment gateway development](/service/crypto-payment-gateway-development) for accepting stablecoin payments at checkout.

## FAQ

### What is blockchain book publishing?

Using a shared ledger to record ebook licences, the rights a publisher holds in each title, and how each sale is split between publisher, author and other contributors. The book file stays off-chain and is delivered through DRM or watermarking; the ledger holds the records several parties need to trust.

### Can I resell an ebook bought as an NFT?

Only if the rights holder's licence allows it. The US first-sale rule covers owned copies, and the Second Circuit held in 2018 that reselling digital files by copying them is not protected. A platform can offer resale where publishers authorize it, revoking the seller's access when the licence moves.

### Does buying an NFT book give me the copyright?

No. The Copyright Office and USPTO noted in 2024 that a copyright transfer or exclusive licence must be in writing and signed, and that courts have not ruled whether a smart contract can meet that requirement. Holding the token gives you the licence described in the terms you accept, not the copyright.

### Does a blockchain stop ebook piracy?

No. Once a reading app decrypts a book it can be copied. Protection comes from DRM such as Readium LCP or from watermarking; the ledger records who was licensed, so a leaked watermarked copy can be traced to a licence.

### How can blockchain make author royalties more transparent?

Each contributor's share is recorded and signed, each sales statement is fingerprinted, and each payout is recorded with the statement and rule behind it. Authors can check their statement against the record. It does not fix a wrong contract or a missing contributor.

### Can libraries lend tokenized ebooks?

Libraries can lend ebooks they license, and a ledger can enforce the licence terms, such as loan counts and expiry, with returns handled by the DRM. It does not let a library lend without a licence: Hachette v. Internet Archive (2024) rejected scanning and lending print copies as fair use.

### Do I need a separate ISBN for each ebook format?

Generally yes. The International ISBN Agency says each product form, such as EPUB and PDF, should be identified separately, and that versions with different DRM usage constraints need separate ISBNs. In the US, ISBNs come from the US ISBN Agency at Bowker. An ISBN gives no copyright protection.

### Are tokens that share a book's royalties securities?

They may be. The SEC and CFTC said in March 2026 that a digital collectible does not convey rights to future income, and that fractional interests in a collectible could be securities. A token paying holders a share of royalties needs securities counsel before it is offered.

### How much does a blockchain ebook platform cost?

Our NFT development cost guide lists an ERC-1155 multi-token contract from $12,000 (published range $12,000–$25,000, plus audit) and a full custom marketplace from $90,000 (published range $90,000–$180,000, plus audit). These are starting points, not quotes. You get a written scope and estimate after a first call.

## Plan Your Publishing Platform

Tell us which titles, formats and rights you have, what you want readers or libraries to be able to do, and what your counsel has decided. A solution architect will show you which records belong on a ledger, which should stay in your catalogue and royalty systems, and how the two stay in step.

**[Book a Free Strategy Call](/contact)**
