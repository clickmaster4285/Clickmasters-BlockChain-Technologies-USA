# 01 — Page Audit

> **Status 8 Dec 2026 (later the same day):** full package written (02–11) and registered as a content page at the same URL; see README and file 10. The dead duplicate entry noted below is no longer in `data/services.ts`.

**Audited:** 8 December 2026, from source: the two `data/services.ts` entries plus the generic service template `app/service/[...slug]/page.tsx`. The live page was not fetched for this package (the local dev server was not used). Line numbers are from the committed working copy (`git status` clean at the start of the audit).

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "asset-tokenization-multi-tranche-architecture"` in `data/services.ts`, rendered by the generic service template. Not a registered content page |
| Duplicate entries | **Two identical entries**: lines 2268–2312 (renders, first match) and 2978–3022 (dead copy). `diff` of the two 45-line blocks returns no difference |
| Title | Override in `config/title-overrides-2026.ts` lines 383–384: "Multi-Tranche Tokenization Contracts \| Clickmasters" |
| Meta description | No entry in `config/description-overrides.ts`; excerpt-derived from the first section ("Sophisticated tokenized real estate funds use multi-tranche structures (similar to traditional CMBS) …") |
| Canonical / robots | Self-canonical; indexable; in the services sitemap (no key in `config/content-redirects.json`) |
| H1 | "Asset Tokenization Smart Contract Architecture — Multi-Tranche Real Estate Fund" (does not match the override title, which drops "real estate") |
| Schema | `Article`, `FAQPage`, `BreadcrumbList` on a `/services/` URL |
| Body | Three sections: a one-sentence intro, "Tranche Types" (equity / mezzanine / senior with target returns), and a ~100-line Solidity block "Multi-Tranche Smart Contract". Plus the template's generic deliverables / timeline / estimate blocks. About 120 words of prose |
| FAQs | One: "Are multi-tranche tokenized real estate funds more complex to regulate than single-tranche?" |
| Sources | None |
| `internalLinks` (not rendered) | `/real-estate-tokenization-platform/`, `/asset-tokenization-platform/`, `/debt-tokenization-platform/` (old URL format; the last has no page) |
| Nav | No nav item |
| Offer | None. No ClickMasters process, deliverables or engagement model beyond the template blocks |

## Claims in the legacy copy

| Legacy item | Problem |
|---|---|
| "Typical target return: 12-18% IRR" (equity), "8-12%" (mezzanine), "5-7%" (senior) | **Unsourced and undated.** Return figures next to a securities product read as a return expectation. Remove; describe risk order and payment priority instead |
| "Legal structuring for multi-tranche offerings typically costs 2-3x more than single-tranche" | Unsourced cost multiple. Remove, or state qualitatively ("more documents: subordination terms, per-tranche disclosures") |
| "similar to traditional CMBS" | Loose analogy; acceptable only if explained (sequential-pay waterfall), otherwise drop |
| "each tranche may have different investor eligibility requirements … and potentially different securities exemptions" | Reasonable and hedged. Keep the idea; a rewrite should add that every tranche interest is a security and name the exemption question for counsel, without legal conclusions |
| "Sophisticated tokenized real estate funds use multi-tranche structures" | Unsourced generalisation; no example given |

No NDA, fixed-price, award, client-name, 24/7 or uptime claims.

## Code sample (`MultiTrancheRealEstateFund`)

Not labelled illustrative. Problems:

1. **Does not compile as shown:** `onlyPropertyManager` modifier, the `IERC20Tranche` interface and the `IERC20` import are not defined.
2. **Money never reaches the tranche tokens.** USDC is pulled into the fund contract, then `distributeIncome(payment)` / `distributePrincipal(payment)` are called on the tranche tokens without transferring or approving any USDC.
3. **No arrears.** A coupon shortfall in one month is not carried forward, so senior holders silently lose unpaid coupon when rent is short.
4. **Principal is never reduced.** `distributeSaleProceeds` pays `totalValue` as principal and never records repayment, so a refinance followed by a sale pays principal twice; accrued unpaid coupon is not paid before principal.
5. **No loss allocation.** "Equity bears first losses" is stated, but nothing writes down tranche balances when proceeds fall short; later coupons still accrue on the original `totalValue`.
6. **Priority is implicit.** Payment order depends on array index; the `priority` field is unused.
7. **Coupon maths:** `totalValue * bps / 10000 / 12` ignores day-count conventions and outstanding balance, which the pillar page (`/services/asset-tokenization-platform`, "Private Credit and Debt") says a coupon engine must define.
8. **Single key controls all cash.** One `propertyManager` address; no multisig, timelock, pause or role separation. `propertyValue` is declared and never used, so there is no NAV.
9. Plain `transferFrom` without `SafeERC20`.

## Topic coverage elsewhere

| Topic | Where | Depth |
|---|---|---|
| Tranches as partitions or separate tokens, off-chain waterfall, distribution contract | `/services/asset-tokenization-platform` "Private Credit and Debt" (one bullet, 08 md line 130) | One sentence; links here "For tranche contract design" (line 133) |
| Coupon engine, default and acceleration states | Same section, lines 127–129 | Bullets |
| ERC-1400 partitions for tranches; ERC-7540 async redemptions | Same page, token-standard table (~202) and FAQ (~646) | One mention each |
| REIT / fund structures | `/services/real-estate-tokenization-platform` row "REIT or fund" (line 75); links here | One row |
| Private credit token and fund NAV | Legacy `/services/private-credit-tokenization` (`data/services.ts` 8134–8177, unaudited; unsourced "$1.7T AUM") | Code, no tranching |

No registered page explains a tranche waterfall (payment order, arrears, write-downs, triggers) or how it maps to contracts. The site has assigned the keyword "multi-tranche tokenization" to this URL in three earlier packages (see file 05 §1).

## Decision

**Distinct. Keep the URL; replace the content with a full package.** Delete the dead duplicate (2978–3022) now. See file 05.
