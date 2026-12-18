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
  /** Full trading name used in the brand guide. Legal entity name not supplied. */
  tradingName: "Clickmasters Blockchain Technologies",
  legalName: null,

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

  // Not stated by the company — publish no figure until supplied.
  clientCount: null,
  countriesServed: null,
  teamSize: null,
  minimumEngineerExperienceYears: null,
  officeAddress: null,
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
