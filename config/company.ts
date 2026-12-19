/**
 * Company facts — single source of truth (Dec 2026 authenticity audit).
 *
 * Every company-level claim the site makes (founding year, project count,
 * team, locations, clients, partners, awards) should come from, or be checked
 * against, this file. Each fact records where it comes from and whether it has
 * been independently verified.
 *
 * Rules:
 * - Never add a number here that the company has not supplied in writing.
 * - `status: "verified"` = confirmed by the company in writing. Visible copy
 *   and structured data may use it.
 * - `status: "owner-stated"` = supplied by the company (brand guide) but not
 *   confirmed. Visible copy may repeat it; structured data only emits facts
 *   whose status is "verified".
 * - Wording: "Founded in 2022" and "1,000+ projects delivered". Never
 *   "1,000+ blockchain projects" (the count is company-wide) and never an
 *   "N years of experience" figure. 2014 is outdated and must not be used.
 * - `null` = the company has not stated this. Do not publish a figure for it.
 *
 * See md/BLOCKCHAIN_COMPANY_AUTHENTICITY_AUDIT.md for the evidence and the open
 * questions for the company.
 */

export type FactStatus = "verified" | "owner-stated" | "unverified";

export interface CompanyFact<T> {
  value: T;
  status: FactStatus;
  source: string;
}

const BRAND_GUIDE = "md/CLICKMASTERS_CONTENT_STYLE_GUIDE.md §1 Brand Foundation";
const CONFIRMED_2026_12_15 =
  "Company confirmation, 15 Dec 2026 (replaces the outdated 2014 brand-guide year)";

export const company = {
  /** Brand name used in the header, schema and titles. */
  brandName: "ClickMasters",
  /** Full trading name used in the brand guide. */
  tradingName: "ClickMasters Blockchain Technologies",
  /** Owner-confirmed 19 Dec 2026. */
  legalName: "ClickMasters",

  foundingYear: {
    value: 2022,
    status: "verified",
    source: CONFIRMED_2026_12_15,
  } as CompanyFact<number>,

  /** Display form used in copy ("1,000+ projects delivered"). */
  projectsDelivered: {
    value: "1,000+",
    status: "verified",
    source: CONFIRMED_2026_12_15,
  } as CompanyFact<string>,

  coreIndustries: {
    value: ["finance", "real estate", "enterprise"],
    status: "owner-stated",
    source: BRAND_GUIDE,
  } as CompanyFact<string[]>,

  /** Market focus — NOT an office location. Do not write "US-based". */
  geographicFocus: {
    value: "United States",
    status: "owner-stated",
    source: BRAND_GUIDE,
  } as CompanyFact<string>,

  /**
   * Parent business. This site is the blockchain practice of ClickMasters
   * (clickmasters.pk). Owner-confirmed 19 Dec 2026: the AI Automation and UK
   * AI sites are sister practices of the same parent, founded by Amjad Khan.
   * The 1,000+ project count is the group-wide figure.
   *
   * `id` is the @id clickmasters.pk gives its own Organization node, so the
   * nodes on all four sites join up. `sameAs` and `address` are the parent's
   * own published profiles and office (clickmasters.pk footer and JSON-LD, as
   * also used by the AI Automation site). They describe the parent, so they go
   * on parentOrganization only, never on this practice's node. There is no
   * US office.
   */
  parentOrganization: {
    value: {
      id: "https://clickmasters.pk#Organization",
      name: "ClickMasters",
      url: "https://clickmasters.pk/",
      founder: "Amjad Khan",
      sameAs: [
        "https://www.facebook.com/clickmasterspvtltd",
        "https://www.linkedin.com/company/clickmasters-digital-marketing-agency/",
        "https://www.youtube.com/@clickmastersofficial",
        "https://www.pinterest.com/Clickmasters00/",
      ],
      address: {
        streetAddress: "Main PWD Rd, PWD Housing Society Sector A PWD Society",
        addressLocality: "Islamabad",
        addressRegion: "Islamabad Capital Territory",
        postalCode: "45710",
        addressCountry: "PK",
      },
    },
    status: "verified",
    source:
      "Owner approval, 19 Dec 2026 (parent, founder and sister practices); profiles and address as published by clickmasters.pk",
  } as CompanyFact<{
    id: string;
    name: string;
    url: string;
    founder: string;
    sameAs: string[];
    address: Record<string, string>;
  }>,

  /**
   * The other specialist practices of the same parent (owner-confirmed 19 Dec
   * 2026). Each has its own services; this site does not offer them. `id` is
   * the @id each site gives its own Organization node (checked 19 Dec 2026).
   */
  sisterPractices: [
    {
      name: "ClickMasters AI Automation",
      url: "https://clickmastersaiautomation.com/",
      id: "https://clickmastersaiautomation.com/#organization",
      focus: "AI workflow automation and AI agents for business",
    },
    {
      name: "ClickMasters Artificial Intelligence Company",
      url: "https://clickmastersartificialintelligencecompany.co.uk/",
      id: "https://clickmastersartificialintelligencecompany.co.uk/#organization",
      focus: "AI software development for UK businesses",
    },
  ],

  // Not stated by the company — publish no figure until supplied.
  clientCount: null,
  countriesServed: null,
  teamSize: null,
  minimumEngineerExperienceYears: null,
  /**
   * Office address, owner-confirmed 19 Dec 2026 ("PWD Paris Shopping Mall,
   * 4th floor"). Used in the Organization schema, the footer and /contact.
   * Locality, region and postal code are the PWD Housing Society area of
   * Islamabad, the same as the parent's published address. Not a US office.
   */
  officeAddress: {
    value: {
      streetAddress: "4th Floor, Paris Shopping Mall, PWD Housing Society",
      addressLocality: "Islamabad",
      addressRegion: "Islamabad Capital Territory",
      postalCode: "45710",
      addressCountry: "PK",
      display: "4th Floor, Paris Shopping Mall, PWD, Islamabad, Pakistan",
    },
    status: "verified",
    source: "Owner confirmation, 19 Dec 2026",
  } as CompanyFact<{
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
    display: string;
  }>,
  awards: [] as string[],
  certifications: [] as string[],
  /** Named clients with permission to be listed. None supplied. */
  namedClients: [] as string[],
  /** Real, permission-cleared case studies. All current ones are illustrative. */
  verifiedCaseStudies: [] as string[],

  /** Technology partnerships confirmed by the company (8 Dec 2026). */
  partnerships: {
    value: [
      "Trail of Bits",
      "Certora",
      "Cooley LLP",
      "AWS",
      "Alchemy",
      "Magic & Privy",
      "Fireblocks",
      "Chainlink",
      "OpenZeppelin",
    ],
    status: "owner-stated",
    source: "Company confirmation, 8 Dec 2026 (the /partners pages)",
  } as CompanyFact<string[]>,
} as const;

/** "Since 2022" — for copy that needs the founding year. */
export const SINCE_FOUNDING = `Since ${company.foundingYear.value}`;
/** "Founded in 2022" */
export const FOUNDED_LABEL = `Founded in ${company.foundingYear.value}`;
/** "1,000+ projects delivered" */
export const PROJECTS_LABEL = `${company.projectsDelivered.value} projects delivered`;
