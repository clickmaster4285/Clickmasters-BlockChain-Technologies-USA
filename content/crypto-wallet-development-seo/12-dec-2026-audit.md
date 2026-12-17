# Crypto Wallet Development — SEO and accuracy audit, 12 December 2026

Target (unchanged): https://clickmastersblockchaintechnologies.com/services/crypto-wallet-development
Source: 06-new-crypto-wallet-development-content.md → data/content-pages/crypto-wallet-development.json

## 1. What was found

The page was already technically strong. Its specific problems:
- **Ownership claim.** The trust strip said "You own the code, keys and accounts", which is wrong for non-custodial, MPC, multisig and embedded designs. The "Your keys, your code" bullet had the same problem.
- **"One accountable project lead".** This claim is unverified; it was removed here, as it was on the NFT page.
- **FROST and EdDSA wording.** One bullet said "Threshold Schnorr and EdDSA protocols, such as FROST", as if FROST were generic EdDSA. RFC 9591 defines specific ciphersuites, and its secp256k1 suite is not BIP-340.
- **"A single audited contract" for the EntryPoint.** Several EntryPoint versions (v0.6–v0.9) are deployed, and audit statements differ by version.
- **Mobile key storage.** The page said StrongBox and the Secure Enclave can't do Ed25519. That is true for StrongBox and the Secure Enclave, but Android 13+ (KeyMint 2) supports Curve25519 signing in the TEE on some devices.
- **Solana expiry.** It was stated as "150 slots". The documented rule is the age of the recent blockhash (about 150 blocks).
- **Browser extension row.** The row's content was a CONFIRM marker, which is stripped at build, so it rendered with an empty cell.
- **Missing content:**
  - no comparison of engagement types;
  - no deliverables list;
  - no breakdown of who controls what in each model;
  - no distinction between internal review and independent audit;
  - no chain-specific transaction detail.
- **No links** to the how-to guide or the key-management process page.
- **On-page navigation.** The page has two "On this page" blocks: a mobile `<details>` and a desktop aside. Only one is visible at each width (checked at 390, 768 and 1440px), so they are intentional responsive variants and were not changed.

## 2. Keyword mapping

No search-volume, difficulty or GSC data was available: Ubersuggest needs re-authorisation and GSC isn't connected. Mapping is by intent only.

| Keyword group | Owner |
|---|---|
| crypto wallet development, crypto wallet development company, cryptocurrency wallet development, custom / multi-chain / non-custodial / custodial / MPC / smart contract / ERC-4337 / enterprise / embedded wallet development, crypto wallet integration | This service page |
| crypto wallet development cost | /cost/crypto-wallet-development-cost |
| how to build a crypto wallet | /howto/how-to-build-crypto-wallet |
| private key management, institutional crypto custody | /process/crypto-wallet-key-management |
| hardware wallet integration | /services/hardware-wallet-integration |
| crypto wallet recovery (social) | /services/social-recovery-wallet |
| crypto wallet security (testing) | /blogs/crypto-wallet-security-testing-checklist (new) |

## 3. Competitors (reviewed 12 Dec 2026)

| Site | Result |
|---|---|
| RedDuck (redduck.io/services/wallet-development) | Read. Covers non-custodial, ERC-4337, multisig/threshold, hardware wallets and EVM/Bitcoin/Solana. Gives MVP and full timelines but no prices. Makes unverifiable claims ($1.7B secured, audit score). Doesn't explain bundler/paymaster dependency or who controls recovery. |
| BitAzure | DNS failure. Not reviewed. |
| TrustChange | Connection refused. Not reviewed. |
| LeewayHertz | Wallet URL redirects to an image asset. Not reviewed. |
| Antier | Wallet URL serves an image, not HTML. Not reviewed. |

Gaps this page now covers that RedDuck does not:
- who signs and who recovers in each custody model;
- engagement types with their dependencies;
- review types (internal vs independent);
- a deliverables list.

## 4. Cross-domain: software.clickmasters.pk

https://software.clickmasters.pk/blockchain-and-web3/crypto-wallet-development:
- **Title and H1:** title "Crypto Wallet Development Services in Pakistan | ClickMasters"; H1 "Crypto Wallet Development Services".
- **Pricing:** published in AUD (architecture A$4k–8k; embedded wallet A$8k–22k).
- **Links:** none to this domain.
- **Claims:** placeholder counters ("0+ Years", "0% satisfaction") sit next to "12+ years / 300+ projects / 98% retention".
- **Not checked:** canonical and robots could not be read through the fetch tool.

Recommended ownership (not implemented; needs owner approval):
- **This domain** owns the broad US/international commercial intent ("crypto wallet development company", custody-model and multi-chain terms).
- **The sister page** keeps a distinct regional angle: Pakistan and Australia, the packaged AUD pricing, and embedded-wallet MVPs. Its body should match that angle; today it targets the USA, Europe, Canada and Australia.
- **Neither page should be canonicalised or redirected** to the other without a deliberate decision.
- **Fix the counters.** The sister page's placeholder counters should be fixed or removed; that site isn't in this repo.
- **Cross-link.** Consider one cross-link from the sister page to this page for enterprise and custodial work.

## 5. Changes made

### Service page (06 source)
- **Trust strip:** now reads "Source code ownership set in your contract / Custody model decided before any code / Written scope and estimate / Support after launch".
- **Derivation:** paths differ between wallets, and SLIP-0010 allows only hardened derivation for Ed25519. Added a link to the how-to guide.
- **New H2 "Which Wallet Engagement Fits Your Project":**
  - a 10-row table covering buyer, custody model, deliverables and dependencies;
  - a note on operating duties;
  - a "Build or integrate?" paragraph on when an embedded provider is enough.
- **New H3 "Who owns what in each model":** a 6-row table (who signs, who runs the infrastructure, who controls recovery, what happens on a provider change) and a statement that nobody but the user holds keys in a non-custodial design.
- **MPC section:**
  - FROST/Ed25519 corrected;
  - Taproot/BIP-340 separated out;
  - a "confirm the scheme per chain" bullet;
  - an HSM-vs-MPC distinction.
- **ERC-4337:** now covers validateUserOp, handleOps and EntryPoint versions; passkey verification now cites EIP-7951 (Fusaka) and RIP-7212; EIP-7702 is dated to Pectra (May 2025), with the leaked-key caveat.
- **Solana:** the expiry wording was corrected.
- **Mobile:** Secure Enclave (P-256 only), StrongBox (no secp256k1) and Android 13+ Curve25519 are stated accurately; the security-table row was updated.
- **Browser extension row:** removed.
- **Security section:**
  - a link to the key-management guide;
  - insider-risk controls and the lost-signer threat;
  - incident response;
  - a link to the new blog;
  - a new H3 "Internal review is not an independent audit", with 7 review types and a statement that independent work is quoted separately.
- **Transaction infrastructure:** Bitcoin, EVM and Solana specifics; idempotent withdrawals; reorg-aware crediting.
- **Process:** a new H3 "What You Receive" listing 8 deliverables.
- **Cost section:** the CONFIRM note was replaced with a consistent pointer to the cost guide.
- **Why Choose:** "Your keys, your code" became "Clear ownership", and the project-lead claim was removed.
- **Unchanged:** title, meta description, H1, URL, schema types and the 21 FAQs.

### Cost guide (data/costs.ts, crypto-wallet-development-cost)
- **Unverified claims removed:**
  - "since 2022", "1,000+ projects" and "every wallet independently security audited";
  - "delivered for institutional clients".
- **Lead figure:** now says $17,000 to match the table (it said $15,000).
- **Table note:** the audit column is the independent firm's fee, and third-party running costs are excluded.
- **Regulatory text:**
  - now based on FIN-2019-G001's hosted/unhosted distinction, with state licences and the NY BitLicense mentioned;
  - "operating illegally… $1 million per violation day" was replaced with FinCEN's own registration statement plus a not-legal-advice line;
  - the custodial-classification FAQ was rewritten the same way.
- **Key management:**
  - the unsourced "$500K" threshold removed;
  - "minimum appropriate" for HSM removed;
  - "MPC is the highest-security model" (and the Anchorage mention) removed;
  - the HSM vs MPC FAQ now says they address different failure modes.
- **Solana:** "requires Rust SDK" corrected.
- **Case study:** became "Illustrative Scope Example". The client, FinCEN and SEC references, audit findings, examination outcome and incident history were removed. The cost lines were kept and labelled illustrative.
- **Audit FAQ:** an internal review is not an independent audit.
- **Price ranges are unchanged.** They have not been verified against approved pricing; see owner decisions.

### Related pages
- **/process/crypto-wallet-key-management:**
  - removed the "risk hierarchy" and the "professional / institutional standard" labels;
  - removed the "$1M" threshold and the Anchorage claim;
  - the HSM cost delta now matches the cost guide ($50k–$120k).
- **/howto/how-to-build-crypto-wallet** (rendered entry, id 16):
  - cost ranges aligned with the cost guide;
  - the "keys stored in Secure Enclave" claim corrected to an encrypted seed under a hardware-protected key;
  - Android Keystore limits stated.

## 6. Owner decisions needed
- **Pricing:** confirm the cost guide's ranges against approved pricing.
- **Case study:** if the HSM custodial case study was a real engagement, provide the evidence and publication approval; otherwise it stays illustrative.
- **Delivery model:**
  - does ClickMasters implement threshold signatures in-house, or only integrate providers?
  - named audit partners, if any;
  - which networks it commits to;
  - whether it does ramp integrations;
  - whether it builds browser-extension wallets.
- **Sister domain:** the strategy in section 4.
- **Duplicate how-to entry:** the second, unrendered `how-to-build-crypto-wallet` entry in data/howtos.js (id 31) still contains "custodial = FinCEN MSB" wording. It is unreachable, but should be removed or corrected.
- **Still open from earlier pages:**
  - "since 2022 / 1,000+" in other cost guides and in the blog author line;
  - the DeFi price confirmation;
  - the $28M case-study H1;
  - the overlap between the choose-company blog and the /howto and /resources pages.
