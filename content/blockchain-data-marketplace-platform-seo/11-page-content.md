<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service depth page under /services/enterprise-blockchain-solutions (no nav item). Owns building a data marketplace on a ledger: dataset listings, time-limited licences paid in stablecoins, key release and compute-to-data access, the privacy design that keeps personal data off-chain, and the EU and US data rules a marketplace operator meets. Health information exchange stays on the healthcare data exchange page; oracles, storage comparisons and costs stay with their owners.
SEO title: Blockchain Data Marketplace Development | ClickMasters
Meta description: Blockchain data marketplace development: dataset licences and stablecoin payments on-chain, compute-to-data access, personal data kept off the chain.
URL: /services/blockchain-data-marketplace-platform
Breadcrumb: Home › Services › Blockchain Data Marketplace
Primary keyword: blockchain data marketplace (secondary: blockchain data marketplace development, decentralized data marketplace, data marketplace platform development, data licensing on blockchain, compute-to-data, tokenized data access, datatokens, data monetization platform, AI training data marketplace, EU Data Act smart contracts, data intermediation service)
Not targeted (owned elsewhere): "healthcare data exchange blockchain" / health data sharing (/services/healthcare-data-exchange-blockchain), "blockchain oracle integration" (/process/blockchain-oracle-integration), "on-chain vs off-chain storage" (/comparison/on-chain-vs-off-chain-storage), "blockchain vs traditional database" (/comparison/blockchain-vs-traditional-database), "enterprise blockchain solutions" / "enterprise blockchain development" (/services/enterprise-blockchain-solutions), "Hyperledger Fabric network setup" (/services/hyperledger-fabric-network-setup), "enterprise blockchain governance" (/process/enterprise-blockchain-governance), "blockchain customer identity management" / self-sovereign identity (/comparison/blockchain-customer-identity-management), "web3 development cost" (/cost/web3-development-cost), "enterprise blockchain cost" (/cost/enterprise-blockchain-cost), "NFT marketplace development" (/services/nft-development-company), "hire smart contract developer" (/hire/hire-smart-contract-developer).
Company claims: approved "since 2022", "1,000+ projects", US focus, one project lead, client owns code/keys/data/accounts, independent audit of a frozen commit before launch, four ways to work, written scope and estimate after a first call. No marketplace, data seller or buyer clients claimed; Ocean Protocol is named as a public example with no relationship. Prices: labelled starting points copied from /cost/web3-development-cost and /cost/enterprise-blockchain-cost. Not used: client names, NDA, fixed price, 24/7, uptime, awards, partnerships, "compliant". Not legal advice; we are an engineering firm, not a law firm, data protection officer or data intermediation service. External facts are dated and sourced (file 06).
-->

# Blockchain Data Marketplace Development: Licences and Compute-to-Data

**A blockchain data marketplace is a platform where data sellers list datasets, buyers pay for a licence, and a shared ledger records the listing, the licence terms, the payment and every access grant, while the data itself stays encrypted off-chain or never leaves the seller's environment. We build these marketplaces for US companies and consortia: the licence contracts, stablecoin payments, the key service and compute-to-data gateway that check a licence before releasing anything, and the privacy design that keeps personal data off the chain. Nothing on this page is legal advice.**

**[Book a Free Strategy Call](/contact)** · [See how personal data stays off the chain](#personal-data-gdpr-and-us-privacy-laws)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, contracts, keys and marketplace data

> - **Who this is for:** companies that want to sell or license data they hold, consortia that want to share data between members on agreed terms, and teams building marketplaces for AI training data, sensor and IoT data, or research datasets.
> - **The short version:** the ledger is good at one thing here: a shared, tamper-evident record of who licensed which dataset version, on which terms, for how much, and when access ran out. It cannot stop a buyer copying a file once it is decrypted, and it is the wrong place for personal data. Most of the engineering is the key service, the compute environment and the privacy design around the contracts.
> - **What this page is not:** sharing patient records between hospitals is on our [healthcare data exchange blockchain](/services/healthcare-data-exchange-blockchain) page; feeding outside data into smart contracts is [blockchain oracle integration](/process/blockchain-oracle-integration); where to keep files is compared on [on-chain vs off-chain storage](/comparison/on-chain-vs-off-chain-storage).

---

## What a Blockchain Data Marketplace Does, and What the Chain Records

A data marketplace has four jobs: describe a dataset well enough for a buyer to want it, agree the terms of use, take payment, and deliver access only to buyers who paid and only for as long as they may use it. A conventional marketplace does all four in one company's database. A blockchain data marketplace moves the record of the second and third jobs, and the proof of the fourth, to a ledger that sellers, buyers and the operator can all check.

| What | On the chain | Off the chain |
|---|---|---|
| Dataset | A listing ID and the hash of a manifest (schema, version, file checksums) | The data, encrypted in cloud storage, a data room or content-addressed storage, or kept in the seller's own systems |
| Licence terms | The hash of the licence text the buyer accepted | The licence text itself, readable by both parties |
| Payment | Price, stablecoin payment, platform fee, amounts owed to each seller | Invoices, tax records, fiat settlement where used |
| Access | Licence start and expiry, revocations | Decryption keys, signed download links, compute jobs and their logs |
| People | Nothing that identifies a person | Seller and buyer accounts, KYC records, consent records, any personal data in a dataset |

The value of the ledger is shared evidence. A seller can show which buyers licensed which version of a dataset on which terms; a buyer can show it paid and was entitled to access on a given date; an auditor or a consortium member can check revenue shares without trusting the operator's database. If one company runs the marketplace, sets every price and settles every dispute, that evidence may not be worth the cost (see [when a blockchain is the wrong tool](#when-a-blockchain-is-the-wrong-tool)).

## Architecture: Listings, Licences, Key Release and Compute-to-Data

The contracts are the smallest part of a working marketplace. A typical build has six parts:

1. **Seller onboarding and listing.** The seller is verified off-chain, prepares the dataset and a manifest, and the platform publishes a listing with the manifest hash, the licence terms hash, a price and a licence period.
2. **Encrypted storage or a seller-side node.** Files are encrypted before they leave the seller, with a separate key per dataset version, and stored where the seller chooses. For compute-only listings, the data stays in the seller's environment.
3. **Licence contract.** The buyer pays in a stablecoin and confirms the terms hash it accepted; the contract records the licence expiry and the amount owed to the seller and the platform.
4. **Key service or compute gateway.** Before releasing a short-lived key, a signed download link or running a job, this service reads the contract and checks that the buyer's licence is valid, not revoked and not paused. Keys are held so that no single operator server can release every key, for example in a hardware security module or split across several key holders.
5. **Delivery and verification.** The buyer receives the file and checks it against the manifest hash, or receives only the results of an approved job.
6. **Indexing, reporting and payouts.** An indexer turns contract events into seller dashboards and revenue reports; sellers withdraw what they are owed.

### A dataset licence contract with expiry, revocation and an emergency stop

Marketplace contracts we review often fail to compile (no compiler version, an undeclared `IERC20` import and an unchecked token transfer) and grant access forever with no terms, expiry or revocation. This sketch shows the licence record described above. It assumes a business-to-business marketplace where accounts belong to companies:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/// Illustrative sketch, not tested or audited. Time-limited dataset licences
/// paid in a stablecoin. The chain holds listing IDs, hashes of the licence
/// terms and of a dataset manifest (schema, version, file checksums), prices
/// and licence expiry dates. It holds no personal data and no dataset content.
/// An off-chain key service or compute gateway reads hasValidLicence() before
/// it releases a short-lived key or runs an approved job.
contract DataLicenceMarket is AccessControl, Pausable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    bytes32 public constant OPERATOR_ROLE = keccak256("OPERATOR_ROLE");

    struct Listing {
        address seller;
        bytes32 manifestHash; // hash of the dataset manifest for this version
        bytes32 termsHash;    // hash of the licence text the buyer accepts
        uint256 price;        // stablecoin units per licence period
        uint64 period;        // licence length in seconds
        bool computeOnly;     // true: results only, raw files never released
        bool active;
    }

    IERC20 public immutable paymentToken;
    address public feeRecipient;
    uint16 public feeBps; // platform fee, e.g. 500 = 5%

    Listing[] public listings;
    mapping(uint256 => mapping(address => uint64)) public licenceUntil;
    mapping(uint256 => mapping(address => bool)) public revoked;
    mapping(address => uint256) public owed; // pull payments

    event Listed(uint256 indexed id, address indexed seller, bytes32 manifestHash, bytes32 termsHash);
    event NewVersion(uint256 indexed id, bytes32 manifestHash);
    event ListingActive(uint256 indexed id, bool active);
    event LicenceBought(uint256 indexed id, address indexed buyer, bytes32 termsHash, uint64 until);
    event LicenceRevoked(uint256 indexed id, address indexed buyer, bytes32 reasonHash);
    event Withdrawn(address indexed account, uint256 amount);

    constructor(IERC20 token, address admin, address feeRecipient_, uint16 feeBps_) {
        require(feeBps_ <= 2_000 && feeRecipient_ != address(0), "bad settings");
        paymentToken = token;
        feeRecipient = feeRecipient_;
        feeBps = feeBps_;
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(OPERATOR_ROLE, admin);
    }

    function list(bytes32 manifestHash, bytes32 termsHash, uint256 price, uint64 period, bool computeOnly)
        external
        whenNotPaused
        returns (uint256 id)
    {
        require(period > 0 && manifestHash != bytes32(0) && termsHash != bytes32(0), "bad listing");
        listings.push(Listing(msg.sender, manifestHash, termsHash, price, period, computeOnly, true));
        id = listings.length - 1;
        emit Listed(id, msg.sender, manifestHash, termsHash);
    }

    function publishVersion(uint256 id, bytes32 manifestHash) external {
        Listing storage l = listings[id];
        require(msg.sender == l.seller, "not seller");
        require(manifestHash != bytes32(0), "bad hash");
        l.manifestHash = manifestHash;
        emit NewVersion(id, manifestHash);
    }

    function setActive(uint256 id, bool active) external {
        Listing storage l = listings[id];
        require(msg.sender == l.seller || hasRole(OPERATOR_ROLE, msg.sender), "not allowed");
        l.active = active;
        emit ListingActive(id, active);
    }

    /// The buyer passes the terms hash it accepted, so a change of terms
    /// between viewing and paying makes the purchase fail.
    function buy(uint256 id, bytes32 acceptedTermsHash) external whenNotPaused nonReentrant {
        Listing storage l = listings[id];
        require(l.active, "not active");
        require(acceptedTermsHash == l.termsHash, "terms changed");
        require(!revoked[id][msg.sender], "revoked");

        uint64 start = licenceUntil[id][msg.sender] > block.timestamp
            ? licenceUntil[id][msg.sender]
            : uint64(block.timestamp);
        uint64 until = start + l.period;
        licenceUntil[id][msg.sender] = until;

        uint256 fee = (l.price * feeBps) / 10_000;
        owed[l.seller] += l.price - fee;
        owed[feeRecipient] += fee;
        paymentToken.safeTransferFrom(msg.sender, address(this), l.price);
        emit LicenceBought(id, msg.sender, l.termsHash, until);
    }

    /// Stops future access for a breach of the licence terms. Data already
    /// delivered cannot be recalled; the reason document is referenced by hash.
    function revoke(uint256 id, address buyer, bytes32 reasonHash) external onlyRole(OPERATOR_ROLE) {
        revoked[id][buyer] = true;
        licenceUntil[id][buyer] = 0;
        emit LicenceRevoked(id, buyer, reasonHash);
    }

    function hasValidLicence(uint256 id, address buyer) external view returns (bool) {
        return !paused() && listings[id].active && !revoked[id][buyer] && licenceUntil[id][buyer] >= block.timestamp;
    }

    function withdraw() external nonReentrant {
        uint256 amount = owed[msg.sender];
        require(amount > 0, "nothing owed");
        owed[msg.sender] = 0;
        paymentToken.safeTransfer(msg.sender, amount);
        emit Withdrawn(msg.sender, amount);
    }

    /// Emergency stop for the whole market: no new listings or purchases, and
    /// hasValidLicence() returns false so key release and jobs stop.
    function pause() external onlyRole(OPERATOR_ROLE) {
        _pause();
    }

    function unpause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _unpause();
    }
}
```

What it leaves out on purpose: seller verification, refunds and disputes, licence tiers and seat counts, per-version access, and a time lock or multi-signature on the admin role. A production build splits the operator role across several signers so that no single key can pause the market, revoke licences and unpause it. The sketch compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0; it is illustrative, not tested or audited.

Licences can also be tokens. Ocean Protocol's documentation describes a datatoken as an ERC-20 token that serves as access control for a dataset or service represented by a data NFT, each one a sub-licence from the base intellectual property owner ([Ocean datatokens docs](https://docs.oceanprotocol.com/developers/contracts/datatokens)). A rental-style NFT standard such as [ERC-4907](https://eips.ethereum.org/EIPS/eip-4907) (Final) adds a user role with an expiry to an NFT. A transferable licence token is a product decision: it lets licences be resold, which most data sellers do not want.

## Pricing, Previews and Disputes

Design work on data marketplaces, from the widely cited paper by Banerjee and Ruj ([arXiv 1811.11462](https://arxiv.org/abs/1811.11462)) onwards, keeps returning to the same three questions: how a price is set, how a buyer knows the data is worth paying for, and what happens when it is not. Each needs an answer before the contracts are written.

### Pricing models

| Model | How it is charged | Fits | What the contract tracks |
|---|---|---|---|
| Fixed-term licence | One price for access to a dataset version for a period | Static datasets, research and training data | Licence start, expiry, terms hash |
| Subscription | A recurring price for every new version or refresh | Datasets updated daily or weekly | Paid-through date; renewals extend the licence |
| Pay per query or per compute job | A price per approved query or job run on the seller's side | Compute-to-data, sensitive data | Jobs purchased and consumed |
| Streaming | A price per period or per volume of a live feed | Sensor, IoT and market data | Paid-through time or units; the gateway cuts the feed when it lapses |
| Negotiated or bid | Buyer and seller agree a price off-chain, recorded on-chain | Large or exclusive deals | The agreed price and terms hash |

Fixed prices and subscriptions are the simplest to explain to buyers and auditors, and most first releases start with them. Auctions sound attractive but rarely suit data, because the same file can be sold many times.

### Previews and quality checks

Buyers will not pay for data they cannot assess, and sellers will not hand over data before payment. The usual compromises:

- **A published schema and data dictionary** in the manifest, with row counts, time ranges and update frequency.
- **A sample or synthetic preview** of a few rows, released freely or under a light licence.
- **Quality metrics computed by the platform** (missing values, duplicates, freshness) and signed into the manifest, so the seller cannot edit them later.
- **A trial compute job** on the real data that returns only summary statistics.

### Escrow and disputes

If the file a buyer receives does not match its manifest hash, or a key is never released, the buyer needs a way back. The sample contract above credits the seller as soon as the buyer pays; in production we add a short dispute window before the seller can withdraw. A failed hash check, or no key released within a set time, refunds the buyer automatically. Disputes about meaning (a dataset that matches its hash but not its description) go to the platform's written dispute process, with the on-chain record of terms and delivery as evidence. Seller ratings built from completed licences and resolved disputes help buyers choose, but only if the platform verifies that the rater actually bought the data.

## Three Access Models: Download, Compute-to-Data and Aggregated Results

The licence decides who may access a dataset; the access model decides what the buyer actually gets. Choose it per dataset, not per marketplace:

| Model | What the buyer gets | Suits | What it cannot do |
|---|---|---|---|
| **Licensed download** | An encrypted file and a short-lived key after the licence check; the buyer verifies the file against the manifest hash | Non-personal data: market data, sensor readings, imagery, documents the seller may share | Stop copying after decryption. Watermarking and licence terms help trace and enforce, not prevent |
| **Compute-to-data** | Results of an approved algorithm run where the data sits; the raw files never leave | Sensitive commercial data, data the seller may not hand over, model training on data the buyer may not see | Guarantee that results reveal nothing. Allowed algorithms and output checks need review |
| **Aggregated or synthetic results** | Statistics, aggregates or synthetic records prepared by the seller | Wide distribution of insights from detailed data | Give buyers record-level detail |

Compute-to-data is described in Ocean Protocol's documentation as a way to monetize sensitive datasets "while keeping the data private": it "enables the data to remain on-premise while granting third parties the ability to perform specific compute tasks on it", and the data owner has control over which algorithms can run on the dataset ([Ocean compute-to-data docs](https://docs.oceanprotocol.com/developers/compute-to-data), checked 10 December 2026). We build the same pattern with or without that protocol:

- **Approved algorithms only.** The seller reviews and approves each algorithm or container image, identified by its hash, before it can run.
- **Output checks.** Results are checked before release: minimum group sizes for statistics, size limits, and a block on outputs that copy input rows.
- **Isolated runs.** Each job runs in an isolated environment with no outbound network access except to return results.
- **A record of every job.** The ledger records which approved algorithm ran on which dataset version for which licence, so the seller can audit use without logging the data.

Compute-to-data reduces what leaves the seller; it does not make personal data anonymous. If the dataset contains personal data, running an algorithm on it is still processing under the GDPR, and the outputs may still be personal data.

## Personal Data, GDPR and US Privacy Laws

Our rule is simple: **personal data never goes on the chain, in any design.** That includes names, emails, device IDs, location traces and the records inside a dataset, and also hashes of them. Here is what the rules say, checked on 10 December 2026; your counsel and data protection officer decide how they apply to your marketplace.

| Rule | What it says | What the design does |
|---|---|---|
| GDPR and the [EDPB Guidelines 02/2025 on blockchain](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf) (version 2.0, adopted 7 July 2026) | Storing personal data as plain text on a blockchain is "strongly discouraged"; the EDPB recommends storing any additional personal data off-chain. A salted or keyed hash of personal data is still personal data, and unsalted hashes are not enough. Wallet addresses can be personal data when they can be linked to a person. Personal data must be erasable or made anonymous on an erasure request (Article 17) | No personal data or hashes of it on-chain. Accounts belong to companies where possible. Where sellers or buyers are individuals, a permissioned ledger or an off-chain licence register with batch commitments, decided in a DPIA |
| [California Consumer Privacy Act](https://cppa.ca.gov/faq.html) | Consumers can ask a business to delete personal information it collected from them, to stop selling or sharing it, to correct it and to know what it holds | Personal data in an erasable store; listings that include personal information tagged so opt-outs and deletions reach every copy the platform controls |
| California Delete Act, [DROP](https://privacy.ca.gov/drop/about-drop-and-the-delete-act/) | DROP launched in January 2026 and registered data brokers began processing deletion requests from it in August 2026, downloading their lists at least once every 45 days | Sellers who are data brokers process DROP lists against their listed datasets before each new version is published |
| DOJ Data Security Program, [28 CFR 202.301](https://www.ecfr.gov/current/title-28/chapter-I/part-202/subpart-C/section-202.301) and [202.302](https://www.ecfr.gov/current/title-28/chapter-I/part-202/subpart-C/section-202.302) | In effect since 8 April 2025 ([DOJ](https://www.justice.gov/nsd/data-security)). A US person may not knowingly engage in data brokerage involving bulk US sensitive personal data or government-related data with a country of concern (China, Cuba, Iran, North Korea, Russia, Venezuela) or a covered person. Brokerage of such data with other foreign persons needs a contract barring onward transfer to them, and known or suspected violations must be reported within 14 days | Buyer screening before a licence is issued; the onward-transfer clause in the licence terms whose hash the buyer accepts; a register of foreign buyers for counsel |

Many other US state privacy laws give consumers similar rights to delete and to opt out of sales; the design treats any listing with personal data as subject to deletion and opt-out, whichever state the consumer is in.

This is why the ledger only ever sees IDs, hashes of non-personal manifests and licence terms, prices and dates. Consent records, seller and buyer identities and the datasets live in systems that can delete. When a person asks for deletion, the seller removes their records, publishes a new dataset version with a new manifest hash, and the old version's keys are destroyed so it can no longer be released; buyers who already downloaded it are bound by the licence terms, not by the chain.

## EU Data Act and Data Governance Act: What a Marketplace Must Consider

If your marketplace serves the EU, two EU regulations matter as well as the GDPR. Checked on 10 December 2026:

- **The Data Act applies since 12 September 2025** ([European Commission, Data Act explained](https://digital-strategy.ec.europa.eu/en/policies/data-act-explained)). It sets requirements for vendors of smart contracts for the automated execution of data-sharing agreements. Article 36 lists them: robustness and access control, safe termination and interruption (a way to stop the contract executing transactions), data archiving and continuity (the transactional data, smart contract logic and code can be archived), access control at the governance and smart contract layers, and consistency with the terms of the data sharing agreement. The vendor, or failing one the person deploying the contract for others, carries out a conformity assessment and issues an EU declaration of conformity ([Article 36 text](https://www.eu-data-act.com/Data_Act_Article_36.html)).
- **The Data Governance Act** sets rules for data intermediation services: providers notify the competent authority before they start, may charge for facilitating data sharing but may not use the intermediated data for their own gain, such as selling it or building their own products from it, and must keep the intermediation service legally separate from any other services they offer ([European Commission, Data Governance Act explained](https://digital-strategy.ec.europa.eu/en/policies/data-governance-act-explained)). A marketplace that connects data holders and data users may count as one; your counsel decides.
- **Both may change.** The Commission's Digital Omnibus proposal of November 2025 would remove the Article 36 smart contract requirements and fold the Data Governance Act's intermediation rules into the Data Act, with mandatory registration for intermediaries removed ([Commission Q&A](https://digital-strategy.ec.europa.eu/en/faqs/digital-package); [CMS summary](https://cms.law/en/gbr/legal-updates/the-eu-s-digital-omnibus-simplification-consolidation-and-a-sharper-edge-on-compliance)). As of 10 December 2026 we found no adopted text for the data part of the package, so the current rules apply.

The licence contract above already has the parts Article 36 names: an emergency stop, role-based access control, events and code that can be archived, and a terms hash that ties each licence to its agreement. Whether your marketplace is in scope, and how the conformity assessment is done, is a legal question. We build to what counsel decides, and we design so the requirements can be dropped or tightened without a rebuild.

## Protocols and Ledgers We Build With

We choose the ledger and any protocol from who must be able to verify the records:

- **Public EVM networks and their layer 2s** for open marketplaces with stablecoin payments and wallets, where any buyer can check its licence. Fees and confidentiality of prices are the trade-offs.
- **Permissioned ledgers** for consortia where members are known and prices stay private. In Hyperledger Fabric, private data collections send private data only to authorised organisations, put only a hash on every peer's ledger, and can purge private data ([Fabric private data docs](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html)). Network setup is covered on our [Hyperledger Fabric network setup](/services/hyperledger-fabric-network-setup) page.
- **Existing data marketplace protocols** where their model fits yours. Ocean Protocol is the best-known example. Its history matters for anyone planning on its token: in March 2024 Fetch.ai, SingularityNET and Ocean launched the Artificial Superintelligence Alliance, consolidating the AGIX and OCEAN tokens into Fetch.ai's FET, and on 9 October 2025 the Ocean Protocol Foundation withdrew its directors and resigned as a member of the alliance ([The Block](https://www.theblock.co/post/373977/ocean-protocol-withdraws-from-artificial-superintelligence-alliance)). On 10 December 2026 its site lists Ocean Network, Ocean Nodes, Data NFTs, Datatokens and Compute-to-Data ([oceanprotocol.com](https://oceanprotocol.com/)). We have no relationship with Ocean Protocol or any project named on this page, and we do not recommend any token.

Payment in a stablecoin works for buyers who hold one; for buyers who do not, the platform can take card or bank payments off-chain and record the licence on-chain from the confirmed payment.

## When a Blockchain Is the Wrong Tool

- **One operator, trusted buyers.** If one company runs the marketplace, sets prices and settles disputes, a conventional database with signed audit logs is cheaper and easier to delete from. Our [blockchain vs traditional database](/comparison/blockchain-vs-traditional-database) comparison sets out the trade-offs.
- **Personal data as the product.** A marketplace whose main product is personal data about consumers needs a legal basis, consent design and data broker obligations first. A ledger adds risk, not value, until those are settled.
- **High-frequency streams.** Deliver streams off-chain and settle licences and payments in batches; do not write each message to a chain.
- **No shared verification need.** If no seller, buyer or member ever needs to check the record independently, the ledger is cost without benefit.

A ledger earns its place when several independent parties, such as consortium members, many sellers or regulators, need the same tamper-evident record of licences, versions and revenue shares.

## Mistakes We Correct

These are the errors we look for in any data marketplace design:

- **Access granted forever.** A `hasAccess` flag with no expiry, terms or revocation turns a licence into a perpetual right. Licences need a period, a terms hash and a revocation path.
- **"The blockchain enforces the licence."** It records the licence. Once a file is decrypted, only contracts, watermarking and audits limit reuse. Use compute-to-data where that is not enough.
- **Hashes of personal data on-chain.** A hash of personal data is still personal data, and a public chain cannot erase it. Keep personal data and its hashes off-chain.
- **One key server that holds every key.** Whoever controls it controls every dataset. Split key release, log every release, and use short-lived keys.
- **Data types as on-chain labels.** Writing a label such as "location history" on a public chain advertises what personal data a seller holds. Keep descriptive metadata off-chain.
- **Unchecked token transfers.** A bare `transferFrom` that ignores the return value can record a payment that never happened with some tokens. Use a safe transfer wrapper.
- **No emergency stop.** A marketplace with no way to stop new licences and key release cannot respond to a breach, and lacks the safe-termination mechanism the EU Data Act names.

## Who Does What

| Task | Us | You and your providers |
|---|---|---|
| Licence and payment contracts, key service, compute gateway, indexer, seller and buyer portals | We build them | You approve the design |
| Licence terms, data protection basis, DPIA, data broker status, Data Act and DGA scope | We build to what counsel decides | Your counsel and data protection officer |
| Seller and buyer verification, sanctions and country-of-concern screening | We integrate the checks | Your compliance team and identity provider |
| Dataset preparation, de-identification, consent records | We build the tools and checks | Data sellers, with their own counsel |
| Algorithm approval for compute-to-data | We build the approval workflow and output checks | Data sellers |
| Stablecoin and fiat payments | We integrate | Your payment provider or bank |
| Hosting, storage and keys | We set them up in your accounts | You own them |

We are an engineering firm, not a law firm, data protection officer or data intermediation service provider.

## How We Build It

You work with one project lead from discovery to launch and after. We work in four ways:

- **Full build:** licence contracts, key service, compute gateway, storage, indexer and portals, integrated with your identity, payment and storage providers.
- **Team extension:** our engineers join your team on contracts, key management or the compute environment.
- **Architecture only:** a written design of the ledger choice, the licence model, key release, the access models and the privacy design, for your team or vendor to build.
- **Takeover or rescue:** we review a data marketplace that is stuck (licences that never expire, personal data already on-chain, a key server nobody can audit) and fix or migrate it. Inherited code starts with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery:** who sells, who buys, what data, which access models, who must verify the record, and what counsel has decided about personal data and EU rules.
2. **Specification:** the licence model, the on-chain and off-chain split for every field, key release, algorithm approval, payments and the emergency stop, each with an owner.
3. **Build and integration:** contracts, key service, compute environment, storage, indexer and portals.
4. **Testing:** a full marketplace cycle in a test environment: a listing, a purchase, a new dataset version, an expired licence, a revocation, a paused market, a compute job with a blocked output, and a deletion request that produces a new version.
5. **Launch:** contracts are independently audited on a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process).
6. **After launch:** new dataset types, payment methods and rule changes go through the same review; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the contracts and admin keys, the storage accounts and the marketplace data throughout.

## Cost

Our [Web3 development cost guide](/cost/web3-development-cost) lists a Web3 marketplace (non-NFT) from $105,000 (published range $105,000–$255,000 including audit, 16–28 weeks). A data marketplace with licences, payments and download access sits near that starting point; compute-to-data, permissioned buyers and several storage back ends add to it. For a members-only data-sharing network across several organizations, our [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) lists a consortium network from $430,000 (published range $430,000–$840,000+ including audit, 36–52 weeks). These are starting points, not quotes, and they exclude legal work, data preparation and hosting. You get a written scope and estimate after a first call.

## Related

- [Healthcare data exchange blockchain](/services/healthcare-data-exchange-blockchain) for consent, record locators and audit trails between health organizations.
- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions) for permissioned networks across business processes.
- [Blockchain data sharing architecture](/blogs/blockchain-data-sharing-marketplace) for catalogs, licence policies, access grants, revocation and anchored audit logs.
- [Blockchain oracle integration](/process/blockchain-oracle-integration) for bringing outside data into smart contracts.
- [On-chain vs off-chain storage](/comparison/on-chain-vs-off-chain-storage) for where files and records should live.
- [Blockchain-based food traceability system design](/blogs/food-provenance-tracking-blockchain) for farm data ownership and controlled sharing in a food supply chain.
- [Agricultural data platforms for sustainability](/blogs/agricultural-data-platform-sustainability) for producer consent to share or sell farm data, and release rules that stop aggregates identifying a single farm.
- [Tokenized carbon credits](/blogs/tokenized-carbon-credits) for MRV evidence records and what a hash of a dataset can and cannot prove.
- [Enterprise blockchain governance](/process/enterprise-blockchain-governance) for consortium rules, membership and decision rights.
- [Smart contract development](/services/smart-contract-development) for the contracts on their own.
- [Hire a smart contract developer](/hire/hire-smart-contract-developer) if you need engineers on your own team.

## FAQ

### What is a blockchain data marketplace?

A platform where sellers list datasets, buyers pay for a licence, and a shared ledger records the listing, licence terms, payment and access grants. The data stays encrypted off-chain or in the seller's environment; the ledger gives sellers, buyers and auditors the same tamper-evident record of who may use which dataset version, on which terms and until when.

### How does a buyer get access to encrypted data stored off-chain?

After payment, a key service or compute gateway checks the licence contract. If the licence is valid, not revoked and the market is not paused, it releases a short-lived key or signed link, or runs an approved job. The buyer checks the file against the manifest hash recorded at listing.

### Can a blockchain stop a buyer reselling a dataset?

No. Once a file is decrypted it can be copied. The ledger makes the licence and payment record tamper-evident, which supports enforcement; watermarking can trace a leaked copy; and compute-to-data avoids handing over the raw file at all. Choose the access model by how much reuse risk the seller can accept.

### What is compute-to-data?

A pattern where the buyer's algorithm runs where the data sits and only results leave. Ocean Protocol's documentation describes it as letting data remain on-premise while third parties run specific compute tasks, with the data owner controlling which algorithms run. Approved algorithms, output checks and isolated runs are the parts that need care.

### Can personal data be sold through a blockchain data marketplace?

Only with a lawful basis and the obligations that come with it, such as consent, opt-outs, deletion and data broker rules, and never by putting the personal data or its hashes on-chain. The EDPB's 2026 guidelines strongly discourage personal data on blockchains. Prefer compute-to-data or aggregates, and have counsel review each dataset.

### Does the EU Data Act apply to data marketplace smart contracts?

It can. The Data Act applies since 12 September 2025, and Article 36 sets requirements for vendors of smart contracts that execute data sharing agreements: access control, safe termination, archiving and consistency with the agreement. The Commission's November 2025 Digital Omnibus proposal would remove Article 36; on 10 December 2026 it was not adopted.

### Is a data marketplace a data intermediation service under the Data Governance Act?

It may be. A service that connects data holders and data users can be a data intermediation service, which must notify the competent authority, may not use the intermediated data for its own gain and must keep the service legally separate from others. Counsel decides; the November 2025 omnibus proposal would change these rules.

### Do US rules restrict selling data to foreign buyers?

Yes, for some data. Since 8 April 2025 the DOJ rule at 28 CFR Part 202 bars US persons from data brokerage of bulk US sensitive personal data or government-related data with countries of concern or covered persons, and requires onward-transfer contract terms with other foreign buyers. Screen buyers before issuing licences.

### How do buyers check a dataset's quality before paying?

Through what the listing exposes: a schema and data dictionary, a free sample or synthetic preview, quality metrics the platform computes and signs (missing values, duplicates, freshness), and for sensitive data a trial compute job that returns only summary statistics. The seller cannot change these after listing, because their hash is in the manifest recorded on-chain.

### What happens if the data does not match the listing?

In a production build, payment stays in the contract for a short dispute window before the seller can withdraw it. If the file fails its hash check or the key is never released, the buyer is refunded automatically. If the file matches its hash but not its description, the platform's written dispute process decides, using the on-chain record of the terms and the delivery as evidence.

### Can a blockchain data marketplace sell real-time data streams?

Yes. The contract records that a buyer has paid through a given time or volume, and the gateway that serves the stream (sensor, IoT or market data) checks it continuously and cuts the feed when the subscription lapses. The stream itself never goes on the chain; only the subscription and payments do.

### Should we build on Ocean Protocol or our own contracts?

It depends on whether its datatoken and compute-to-data model fits your licence terms, buyers and token policy. Ocean left the ASI Alliance in October 2025, so check its current token and network status before committing. Custom contracts on an EVM network or a permissioned ledger give you full control. We have no relationship with Ocean Protocol.

### How much does a blockchain data marketplace cost?

Our Web3 development cost guide lists a Web3 marketplace (non-NFT) from $105,000 ($105,000–$255,000 including audit), and our enterprise blockchain cost guide a consortium network from $430,000 ($430,000–$840,000+). These are starting points, not quotes, and exclude legal work and data preparation. You get a written scope and estimate after a first call.

## Plan Your Data Marketplace

Tell us who will sell and buy, what kind of data it is, whether any of it is personal data, and who needs to verify the record. A solution architect will show you which parts belong on a ledger, which access model fits each dataset, and where a conventional database would do the job.

**[Book a Free Strategy Call](/contact)**
