# 09 On-page SEO and internal links

## Metadata

- **SEO title:** Staking Smart Contracts: Reward Distribution | ClickMasters (59 characters, 533px; limits are 60 and 561px)
- **Meta description:** 151 characters (see `registration.json`)
- **H1:** Staking Smart Contracts: Reward Distribution That Stays Correct at Any Size
- **URL:** /services/defi-staking-distribution-architecture (unchanged)
- **Breadcrumb:** Home › Services › Staking Smart Contracts

## Heading tree

H2s, with their H3s listed under them:

- What a Staking Contract Has to Get Right
- Three Ways to Distribute Staking Rewards
- How the Reward-Per-Token Accumulator Works
- What Each Pattern Costs in Gas
- Five Accounting Bugs We Test For
  - 1. Rewards that round to zero
  - 2. Leftover rewards stranded by integer division
  - 3. Rewards for time when nobody is staked
  - 4. Fee-on-transfer and other non-standard tokens
  - 5. Owing rewards you do not have
- The Fixed Accumulator in Code
- Merkle Rewards for Complex or Cross-Chain Programs
- Reward Economics: Emissions, Funding and Schedules
- Security, Admin Controls and Audits
- Tax and Legal Questions
- How We Build It
- Cost
- Related
- FAQ (7 H3 questions)
- Plan Your Staking Contract

## Internal links (outbound)

- /services/defi-development-company
- /services/vetoken-governance-economics
- /services/defi-vesting-attack-vectors
- /services/defi-yield-strategy-optimization
- /services/smart-contract-design-patterns
- /services/smart-contract-upgrade-patterns
- /services/blockchain-post-launch-support
- /process/smart-contract-audit-process
- /tools/blockchain-technical-due-diligence
- /cost/defi-development-cost
- /blogs/how-to-scope-a-defi-protocol-mvp
- /contact

## Inbound links

These already exist and keep working (the URL is unchanged):

- /services/defi-development-company (twice);
- content/cosmos-sdk-appchain-seo (once).

The /services listing card now shows the new title and excerpt (`data/services.ts` listing fields updated).

## Schema

From the content-page template:

- Service;
- BreadcrumbList;
- FAQPage (7 questions).
