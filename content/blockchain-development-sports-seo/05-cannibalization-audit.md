# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.**

Checked 9 December 2026: `data/industries.js`, `data/services.ts`, all registered content pages (`scripts/content-pages/pages.mjs`), `config/content-redirects.json`, and slugs in howtos, comparisons, case studies, hire, costs, process, listicles, news.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/industries/blockchain-development-sports` | Does not exist (no sports entry in `data/industries.js`) | No twin. Unlike the healthcare/finance/etc. `/services` pages, this one is not a 301 candidate |
| `/industries/blockchain-development-media` | Mentions "sports and media brands" issuing fan passes (one line) and fan tokens in a music/film context | Different sector. Media keeps music, film, royalties and non-sports live events; this page owns sports. Cross-link both ways recommended (see below) |
| `/services/nft-development-company` | Contract work for collections, passes, tickets | Different intent (generic NFT build vs sports sector). This page links to it for contract work and keeps "NFT" out of title and H1 |
| `/industries/blockchain-development-gaming`, `/services/gamefi-development-company` | Fantasy games using collectibles (Sorare) | Mentioned as related only |
| `/howto/how-to-build-blockchain-loyalty-program` | Rewards and points | Linked for loyalty; this page does not target "loyalty program" |
| `/case-studies/case-study-nft-ticketing-music-festival` | NFT ticketing | Music festival, not sports. **Not linked**: its title claims "$47,200 in resale royalties and zero fake tickets" and it is not labelled illustrative (owner decision, see file 10) |
| `/process/nft-royalty-mechanics` | Royalties | Linked from the ticketing section |
| `/services/asset-tokenization-platform` | Team equity tokens | Linked for regulated equity only |

## Keyword ownership

| Keyword | Owner |
|---|---|
| blockchain for sports, blockchain in sports, fan tokens (sports), sports ticketing on blockchain, memorabilia authentication | **This page** |
| NFT development | NFT service page |
| media and entertainment blockchain | Media industry page |
| blockchain gaming / GameFi | Gaming pages |
| NFT royalties | Royalty process page |
| loyalty program build | Loyalty how-to |

## Inbound links

Before: no page links to `/services/blockchain-development-sports` except the `/services` listing (data/services.ts card).

Recommended (not applied, to avoid editing other packages without review): the media industry page line "Artists, studios and sports and media brands issue passes…" could link "sports" fan passes to this page with the anchor "blockchain for sports". Owner to approve.

## Duplicate entries

`data/services.ts` has one `blockchain-development-sports` entry (checked). It is shadowed by the content page once registered; the file is not edited.
