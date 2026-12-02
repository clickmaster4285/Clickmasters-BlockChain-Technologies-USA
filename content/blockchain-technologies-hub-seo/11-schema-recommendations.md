# 11 — Schema Recommendations

## 1. Current structured data on `/technologies` (verified 2 Dec 2026)

`Organization` and `WebSite` (site-wide), `BreadcrumbList` (Home › Technologies) and `ImageObject`. There is no `CollectionPage` or `ItemList`. The guides carry `Organization`, `WebSite`, `BreadcrumbList` and `FAQPage`, with **no date properties**.

## 2. Suitable types

| Type | Use? | Why |
|---|---|---|
| **CollectionPage** | Yes | The hub is a curated collection of technology guides |
| **ItemList** (as `mainEntity`) | Yes | Mirrors the visible cards in order, each pointing to its guide URL |
| **BreadcrumbList** | Yes (keep) | Matches the visible breadcrumb |
| `dateModified` on CollectionPage | Yes, once "Last reviewed" is visible | Must match the visible date |
| **TechArticle** for each guide | Recommended **on the guides** (not the hub) after they are fixed and dated | Guides are technical explanations; requires a real author or publisher and real dates |
| **FAQPage** | No | The hub has no FAQ. Google has stopped showing FAQ rich results for all sites (since 7 May 2026) |
| **SoftwareApplication / Product** | No | Platforms are third-party technologies, not ClickMasters products |
| **Review / AggregateRating / Offer** | No | None verified |

No rich result is guaranteed for this page type. The markup describes the page for search engines and AI systems.

## 3. Recommended JSON-LD

Only visible facts are included. The `dateModified` value must equal the visible "Last reviewed" date. The conditional Immutable item is **excluded** until CONFIRM-3 is resolved. If it is confirmed, insert it after Polygon PoS (position 7), renumber the later items, and set `numberOfItems` to 11. The JSON has been validated.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://clickmastersblockchaintechnologies.com/technologies#webpage",
      "url": "https://clickmastersblockchaintechnologies.com/technologies",
      "name": "Blockchain Platforms Compared: How to Choose",
      "description": "Compare Ethereum, layer 2s, Solana, appchain frameworks and Hyperledger Fabric on security, finality, fees and tooling, and learn how to choose for your project.",
      "inLanguage": "en-US",
      "dateModified": "2026-12-02",
      "isPartOf": { "@id": "https://clickmastersblockchaintechnologies.com/#website" },
      "publisher": { "@id": "https://clickmastersblockchaintechnologies.com/#organization" },
      "breadcrumb": { "@id": "https://clickmastersblockchaintechnologies.com/technologies#breadcrumb" },
      "mainEntity": { "@id": "https://clickmastersblockchaintechnologies.com/technologies#platform-guides" }
    },
    {
      "@type": "ItemList",
      "@id": "https://clickmastersblockchaintechnologies.com/technologies#platform-guides",
      "name": "Blockchain platform guides",
      "itemListOrder": "https://schema.org/ItemListUnordered",
      "numberOfItems": 10,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Ethereum", "url": "https://clickmastersblockchaintechnologies.com/technologies/ethereum-blockchain-development" },
        { "@type": "ListItem", "position": 2, "name": "Base", "url": "https://clickmastersblockchaintechnologies.com/technologies/base-blockchain-development" },
        { "@type": "ListItem", "position": 3, "name": "Arbitrum", "url": "https://clickmastersblockchaintechnologies.com/technologies/arbitrum-development" },
        { "@type": "ListItem", "position": 4, "name": "Solana", "url": "https://clickmastersblockchaintechnologies.com/technologies/solana-development" },
        { "@type": "ListItem", "position": 5, "name": "BNB Chain", "url": "https://clickmastersblockchaintechnologies.com/technologies/bnb-chain-development" },
        { "@type": "ListItem", "position": 6, "name": "Polygon PoS", "url": "https://clickmastersblockchaintechnologies.com/technologies/polygon-blockchain-development" },
        { "@type": "ListItem", "position": 7, "name": "Cosmos SDK", "url": "https://clickmastersblockchaintechnologies.com/technologies/cosmos-blockchain-development" },
        { "@type": "ListItem", "position": 8, "name": "Avalanche (C-Chain and Avalanche L1s)", "url": "https://clickmastersblockchaintechnologies.com/technologies/avalanche-blockchain-development" },
        { "@type": "ListItem", "position": 9, "name": "Polkadot (Polkadot SDK)", "url": "https://clickmastersblockchaintechnologies.com/technologies/polkadot-development" },
        { "@type": "ListItem", "position": 10, "name": "Hyperledger Fabric", "url": "https://clickmastersblockchaintechnologies.com/technologies/hyperledger-development" }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://clickmastersblockchaintechnologies.com/technologies#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://clickmastersblockchaintechnologies.com/" },
        { "@type": "ListItem", "position": 2, "name": "Technologies", "item": "https://clickmastersblockchaintechnologies.com/technologies" }
      ]
    }
  ]
}
```

`ItemListUnordered` is used because the page states that the order is not a ranking.

## 4. Implementation requirements

| Item | Owner |
|---|---|
| Replace the hub JSON-LD with the graph above, keeping the site-wide `@id`s | Developer |
| Keep the ItemList in sync with the visible cards. Remove items for platforms the client doesn't confirm (CONFIRM-2). Add Immutable only if CONFIRM-3 is approved | Developer + client |
| Update `dateModified` whenever the visible "Last reviewed" date changes | Developer / editor |
| Add `<lastmod>` to sitemap-technology.xml | Developer |
| On guides, after fixes: add TechArticle with real `datePublished`/`dateModified` and the publisher `@id`. Don't invent authors | Developer + client |
| Validate at https://validator.schema.org/ | Developer |
