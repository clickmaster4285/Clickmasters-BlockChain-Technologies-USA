/**
 * Explicit <title> values for pages whose automatic title would collide with
 * another page's, or would otherwise end mid-phrase.
 *
 * Titles are normally derived from each page's own title by `buildPageTitle`
 * in config/metadata.ts, which shortens long titles at natural breakpoints.
 * Some pages are near-duplicates of a page in another section (for example a
 * cost guide and a tool covering the same topic). Their titles differ only in
 * the part that has to be cut to stay within ~60 characters, so the automatic
 * titles come out identical. Each title below is written from that page's own
 * title / H1 and keeps the detail that tells the two pages apart.
 *
 * Most hand-written titles now live in config/title-overrides-2026.ts,
 * which takes precedence over this map.
 *
 * Values are used verbatim. Run `npm run check:titles` after a build to list
 * any new collisions.
 */
export const TITLE_OVERRIDES: Record<string, string> = {
  // Nonprofits: comparison article vs service page.
  "/services/blockchain-nonprofit-donor-engagement":
    "Blockchain for Nonprofits — Donor Engagement | ClickMasters",

  // Glossaries (the /glossary hub keeps "Blockchain Glossary").
  "/glossary/blockchain-glossary-essential":
    "Blockchain Glossary — 100 Essential Terms | ClickMasters",
  "/glossary/defi-protocol-terms-glossary":
    "DeFi Protocol Terms Glossary | ClickMasters",

  // Crypto exchange hiring: individual developer vs engineering team.
  "/hire/hire-crypto-exchange-engineering-team":
    "Hire a Crypto Exchange Engineering Team | ClickMasters",

  // Over 60 characters as written, shortened by hand so the title keeps its
  // keyword and the detail that sets the page apart (a plain cut lost it).
  "/news/solana-mobile-chapter2-2025":
    "Solana Mobile Chapter 2 and Mobile-First Web3 | ClickMasters",
};
