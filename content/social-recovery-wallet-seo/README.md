# Social Recovery Wallet (service page): SEO Content Package

**Page:** https://clickmastersblockchaintechnologies.com/services/social-recovery-wallet (URL unchanged)
**Prepared:** 10 December 2026
**Status:** cannibalization decision (distinct; no live page targets "social recovery wallet"; no 301), then the full package. Registered (`scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, title and description overrides) and built (15 sections, 10 FAQs), replacing the legacy `data/services.ts` entry at the same URL (that file is untouched). `seo-validate --static` (787/0/0), `check-titles` and `tsc` pass. **Render-checked** on this repo's running dev server (port 3001, left running). Not committed or deployed.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | Legacy state and errors (non-compiling contract; with the import it cannot work: no constructor, stale approvals, single-use recovery; misleading "guardians cannot steal" FAQ; unsourced 27% and 24–72 h; Argent claims; dead links) |
| `02-competitor-research.md` | 3 queries; product docs, glossaries, standards, vendor blogs (typical ≈ 40); gaps |
| `03-keyword-research.md` | Primary "social recovery wallet"; passkey, wallet-hub, key-management terms kept off; must-not-target list |
| `04-audience-and-search-intent.md` | Segments (wallet teams, fintech, EOA migrations, Safe/7579 teams, security reviewers, stuck projects) |
| `05-cannibalization-audit.md` | **Decision: distinct, keep**; twin check across services, process, comparisons, howtos, hire, industries, costs, registered pages, redirects |
| `06-fact-check-and-evidence.md` | Buterin 2021 post, EIP-4337/7579/7093/7702/7851/7951, ethereum.org 7702 quote, EntryPoint v0.9, Safe Help Center, Candide, OpenZeppelin, ZK Email, FIDO, Fusaka; compiled sketch; legacy claims removed |
| `07-content-strategy.md` | Positioning, split from related pages, outline |
| **`08-recommended-page-draft.md`** | **Metadata, owner-confirm items, plus a body identical to file 11** |
| `09-on-page-seo-and-internal-links.md` | Metadata, heading tree, 13 internal destinations, inbound links, schema |
| `10-images.md` | Images and alt text (generated) |
| `10-quality-review.md` | Verification incl. render check, **SEO score 29 → 91** (typical competitor ~40), owner confirmations, problems on other pages |
| `11-page-content.md` | Build source |
| `registration.json` | `PAGES` entry |

Images: `scripts/content-images/pages/social-recovery-wallet.mjs` → `public/images/social-recovery-wallet/` (`node scripts/content-images/generate.mjs social-recovery-wallet`).

## Metadata

- **SEO title (49):** Social Recovery Wallet Development | Clickmasters (was the 80-character legacy title)
- **Meta description (152):** Social recovery wallet development: guardians who can replace a lost key but not spend, recovery delays, Safe and ERC-7579 modules, and EIP-7702 limits.
- **H1:** Social Recovery Wallet Development: Guardians, Recovery Delays and Smart Accounts

## Key decisions

1. **Keep, not redirect** (file 05): no live page owns the head keyword; the wallet hub and the biometric page already delegate guardian recovery here.
2. **Threat model first:** social recovery fixes a lost key, not a stolen one; a threshold of guardians can take over after the delay; alerts and transfer limits matter.
3. **Dated delay defaults** from Safe{Wallet} (28 days) and Candide (3/7/14 days) replace the unsourced "24–72 hours".
4. **Four architectures** (custom ERC-4337, Safe module, ERC-7579 module, EIP-7702) with the 7702 limit quoted from ethereum.org and EIP-7851 marked Draft.
5. **Corrected code:** compiled `GuardianRecoveryAccount` on OpenZeppelin 5.4 (per-key approvals, epochs, repeatable recovery), labelled illustrative and not audited.
6. **No invented proof:** no clients, no lost-coin statistic, costs copied from the cost guides and labelled as starting points.

## Owner to confirm

Social recovery work and "takeover or rescue" as services; no relationship with named vendors; cost starting points; legal review of inheritance and guardian-service wording; showing a 7-day delay in the sketch.

## Problems found elsewhere

- Legacy `data/services.ts` entry and two `md/` sources still hold the broken contract and the 27% claim (shadowed).
- Wallet hub: "guardians … cannot move funds themselves" needs a qualifier.
- `data/technology.js` (~596) calls Coinbase's smart wallet recovery "social recovery".
- `data/glossary.js` cites the v0.6 EntryPoint address; `data/md-services.js` has conflicting unsourced ERC-4337 gas figures.
