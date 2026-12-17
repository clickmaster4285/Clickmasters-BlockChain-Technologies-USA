# 09 — On-Page SEO and Internal Links

**Prepared:** 10 December 2026.

## Metadata

| Field | Value |
|---|---|
| SEO title (57 chars, passes check-titles px limit) | Brownsville Blockchain Development Company \| Clickmasters (rule 10 primary form) |
| Meta description (149 chars) | Remote blockchain development for Brownsville ship recyclers: one shared record per vessel, hazardous materials to scrap steel sale. No local office. |
| H1 | Blockchain Development Company for Brownsville: Ship Recycling Records, From Hazardous Materials to Scrap Steel Sale |
| URL | /services/blockchain-development-company-brownsville (unchanged) |
| Breadcrumb | Home › Services › Blockchain Development in Brownsville |
| Canonical | Self |

## Heading tree

- H1 (above)
  - H2 Where Blockchain Fits in the Brownsville Economy (economy diagram; hero anchor target `#where-blockchain-fits-in-the-brownsville-economy`)
  - H2 How We Work Remotely With Brownsville Teams
  - H2 One Vessel, One Record From Arrival to Last Scrap Load (flow diagram)
  - H2 Hazardous Materials, Hot Work and Scrap Lots: What the Record Holds
  - H2 Federal, International and Texas Rules That Shape the Design (rules diagram)
  - H2 When a Yard System or Shared Folder Is the Better Choice
  - H2 Mistakes We Correct
  - H2 Who Does What
  - H2 How We Build It
  - H2 Cost
  - H2 Related (rendered inside the template's "Related services and guides" block)
  - H2 FAQ (10 × H3)
  - H2 Plan Your Ship Recycling Record

## Internal links (all live, canonical)

| Target | Anchor context |
|---|---|
| /contact | Hero and closing CTA |
| /services/blockchain-development-company-winston-salem | Economy table (health care row) and Related |
| /tools/blockchain-technical-due-diligence | Takeover or rescue |
| /services/hyperledger-fabric-network-setup | Specification step |
| /process/blockchain-architecture-design | Specification step |
| /process/enterprise-blockchain-governance | Specification step |
| /process/smart-contract-audit-process | Launch step |
| /services/blockchain-post-launch-support | After launch |
| /cost/enterprise-blockchain-cost | Cost (twice) and Related |
| /industries/blockchain-development-supply-chain | Related (owner of traceability head terms) |
| /industries/blockchain-development-logistics | Related |
| /services/enterprise-blockchain-solutions | Related |
| /services/blockchain-consulting | Related |
| 15 city pages (Corpus Christi, Laredo, Savannah … Fort Collins) | Related; the two Texas pages first |

27 internal pages including /contact, plus the hero anchor. No link to `/locations/*` (no Texas page rendered). `seo-validate --static` confirmed every internal link resolves.

## External links (primary, dated)

bls.gov (EAG), data.bls.gov QCEW CSV ×2 (Cameron County, US), comptroller.texas.gov, environment.ec.europa.eu, brownsvillecic.com, starbase.texas.gov, ecfr.gov ×7 (29 CFR 1915.4, 1915.7, 1915.14, 1915.1001, part 1915; 40 CFR 761.97, 761.207), imo.org, treatydatabase.overheid.nl, govinfo.gov (46 U.S.C. 57102 notes), dir.texas.gov. All answered on 10 Dec 2026 (file 06); bls.gov returns 403 to plain curl but was read with the fetcher and the BLS API the same day.

## Schema

Template output only: FAQPage (10 questions), one BreadcrumbList, site Organization/WebSite and Service. **No LocalBusiness, no address, no geo** (rule 3). The legacy `schema: ["LocalBusiness", …]` in `data/services.ts` is shadowed by the content page.
