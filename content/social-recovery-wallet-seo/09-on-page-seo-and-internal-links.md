# 09 — On-Page SEO and Internal Links

## Metadata

| Field | Value | Check |
|---|---|---|
| Title | Social Recovery Wallet Development \| Clickmasters | 49 chars; `check-titles` 0 over 60 / 0 over 561px |
| Description | Social recovery wallet development: guardians who can replace a lost key but not spend, recovery delays, Safe and ERC-7579 modules, and EIP-7702 limits. | 152 chars |
| H1 | Social Recovery Wallet Development: Guardians, Recovery Delays and Smart Accounts | Primary keyword first |
| URL | /services/social-recovery-wallet | Unchanged |
| Canonical / OG | Page path; `og-social-recovery-wallet.webp` (1200×630) | Render-checked |

## Heading tree (content H2s as rendered)

1. How a Social Recovery Wallet Works *(diagram)*
2. What Social Recovery Protects Against, and What It Does Not *(diagram; hero CTA anchor)*
3. Choosing Guardians and the Threshold
4. The Recovery Delay: How Long, and Who Can Cancel
5. Recovery Architectures: Custom Account, Safe, ERC-7579 or EIP-7702 *(diagram)* — H3 The EIP-7702 limit
6. A Guardian Recovery Account in Solidity
7. Passkeys, Recovery Keys and Other Signers
8. ERC-4337 Details That Affect Recovery
9. Mistakes We Correct
10. Who Does What
11. How We Build It
12. Cost
13. Related (rendered by the template as "Related services and guides")
14. FAQ (10 H3 questions)
15. Plan Your Wallet Recovery

Primary keyword placement: title, H1, meta, first sentence, H2 1–2, FAQ 1, image alts.

## Internal links (all live; `seo-validate --static` 0 failed)

| Destination | Anchor(s) | Where |
|---|---|---|
| /services/crypto-wallet-development | crypto wallet development services; Crypto wallet development | Key points; Related |
| /services/biometric-wallet-authentication | biometric wallet authentication; Biometric wallet authentication | Key points; Passkeys H2; Related |
| /services/hardware-wallet-integration | hardware wallet integration | Passkeys H2; Related |
| /services/crypto-wallet-push-notifications | crypto wallet push notifications | Delay H2 |
| /services/web3-mobile-app-development | Web3 mobile app development | Related |
| /process/crypto-wallet-key-management | Crypto wallet key management | Related |
| /comparison/multisig-vs-hardware-vs-mpc-wallet | Multisig vs hardware vs MPC wallet | Related |
| /comparison/custodial-vs-non-custodial-wallet | Custodial vs non-custodial wallet | Related |
| /process/smart-contract-audit-process | smart contract audit process | How We Build It |
| /services/blockchain-post-launch-support | blockchain maintenance and support | How We Build It |
| /tools/blockchain-technical-due-diligence | blockchain technical due diligence | How We Build It |
| /cost/web3-development-cost | Web3 development cost | Cost |
| /cost/crypto-wallet-development-cost | Crypto wallet development cost | Cost |
| /contact | Book a Free Strategy Call | Hero, closing |

13 internal destinations plus /contact. Dead legacy `internalLinks` (`/web3-account-abstraction/`, `/bip39-hd-wallet-architecture/`) are gone from the rendered page.

## Inbound links

Existing and unchanged: wallet hub (2×), biometric page (2×), `/solution`, how-to keyword supplement (file 05 §2). No new inbound edits made (other pages not edited).

## External links (13)

EIPs 4337, 7579, 7702, 7851, 7951; ethereum.org EIP-7702; Vitalik Buterin's blog; Safe Help Center; Candide docs; OpenZeppelin docs; ZK Email docs; FIDO Alliance; eth-infinitism releases. All 200 to `curl` except fidoalliance.org (403 bot block; read via fetcher).

## Schema

FAQPage (10 Questions) and one BreadcrumbList, emitted by the content-page template; verified in the render check.
