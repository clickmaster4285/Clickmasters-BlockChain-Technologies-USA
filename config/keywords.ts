/**
 * Meta keywords for every page.
 *
 * `createMetadata` calls `buildKeywords`, so every route gets a
 * `<meta name="keywords">` tag without each page having to define one:
 *
 * 1. Keywords a page passes explicitly (e.g. cost pages) come first.
 * 2. Hub / static pages use the curated lists in PAGE_KEYWORDS.
 * 3. Detail pages get keywords derived from their title, URL slug and the
 *    section they live in (service, hire, locations, glossary, ...), using
 *    the search phrasing people actually use for that kind of page
 *    ("hire solidity developer", "blockchain development company in miami",
 *    "what is a merkle tree").
 *
 * Listing filter / pagination URLs (/news/page/3, /tools/category/x) reuse
 * their hub's keywords.
 */

const MAX_KEYWORDS = 10;
const BRAND = "ClickMasters";

/** Curated keywords for hub and static pages, keyed by path. */
export const PAGE_KEYWORDS: Record<string, string[]> = {
  "/": [
    "blockchain development company",
    "blockchain development services",
    "smart contract development",
    "web3 development company",
    "dapp development",
    "defi development company",
    "nft marketplace development",
    "enterprise blockchain solutions",
    "custom blockchain development",
    "hire blockchain developers",
  ],
  "/about": [
    "about ClickMasters",
    "blockchain development agency",
    "blockchain development team",
    "web3 development company",
    "blockchain consulting firm",
    "smart contract developers",
    "trusted blockchain partner",
  ],
  "/contact": [
    "contact blockchain developers",
    "blockchain development quote",
    "hire blockchain development company",
    "web3 project consultation",
    "defi development inquiry",
    "nft project development",
    "blockchain consultation",
  ],
  "/services": [
    "blockchain development services",
    "blockchain services",
    "smart contract development services",
    "web3 development services",
    "defi development services",
    "crypto exchange development",
    "tokenization services",
    "crypto wallet development",
    "blockchain consulting services",
    "enterprise blockchain services",
  ],
  "/solution": [
    "blockchain solutions",
    "enterprise blockchain solutions",
    "blockchain use cases",
    "defi solutions",
    "tokenization solutions",
    "crypto payment solutions",
    "web3 solutions",
    "blockchain solutions for business",
  ],
  "/hire": [
    "hire blockchain developers",
    "hire smart contract developers",
    "hire solidity developers",
    "hire web3 developers",
    "dedicated blockchain developers",
    "blockchain developers for hire",
    "hire rust blockchain developers",
    "blockchain staff augmentation",
  ],
  "/locations": [
    "blockchain development company usa",
    "blockchain developers near me",
    "local blockchain development company",
    "us blockchain development services",
    "web3 development company usa",
    "blockchain consulting usa",
  ],
  "/industries": [
    "blockchain by industry",
    "industry blockchain solutions",
    "blockchain in finance",
    "blockchain in healthcare",
    "blockchain in supply chain",
    "blockchain in real estate",
    "enterprise blockchain use cases",
  ],
  "/technologies": [
    "blockchain technologies",
    "blockchain platforms",
    "ethereum development",
    "solana development",
    "hyperledger development",
    "polygon development",
    "layer 2 development",
    "blockchain tech stack",
  ],
  "/partners": [
    "blockchain technology partners",
    "blockchain partner program",
    "smart contract audit partners",
    "blockchain ecosystem partners",
    "web3 integration partners",
  ],
  "/process": [
    "blockchain development process",
    "smart contract development process",
    "blockchain project lifecycle",
    "smart contract audit process",
    "blockchain architecture design",
    "dapp development process",
  ],
  "/tools": [
    "blockchain tools",
    "free blockchain tools",
    "web3 developer tools",
    "token launch checklist",
    "blockchain project planning tools",
    "crypto tools",
  ],
  "/templates": [
    "blockchain templates",
    "smart contract templates",
    "blockchain project templates",
    "whitepaper template",
    "blockchain scope document template",
  ],
  "/calculators": [
    "blockchain calculators",
    "gas fee calculator",
    "defi yield calculator",
    "crypto calculators",
    "blockchain cost calculator",
  ],
  "/cost": [
    "blockchain development cost",
    "smart contract development cost",
    "how much does blockchain development cost",
    "dapp development cost",
    "nft marketplace development cost",
    "crypto exchange development cost",
    "blockchain app pricing",
  ],
  "/faqs": [
    "blockchain faqs",
    "blockchain development questions",
    "smart contract faqs",
    "web3 faqs",
    "defi faqs",
    "blockchain questions and answers",
  ],
  "/glossary": [
    "blockchain glossary",
    "blockchain terms",
    "crypto glossary",
    "web3 glossary",
    "defi terms explained",
    "blockchain terminology",
    "blockchain dictionary",
  ],
  "/howto": [
    "blockchain how to guides",
    "blockchain tutorials",
    "smart contract tutorial",
    "how to build a dapp",
    "web3 development guide",
    "how to launch a token",
  ],
  "/listicles": [
    "best blockchain platforms",
    "top blockchain tools",
    "top blockchain development companies",
    "best web3 tools",
    "blockchain rankings",
  ],
  "/news": [
    "blockchain news",
    "crypto news",
    "web3 news",
    "defi news",
    "blockchain industry updates",
    "blockchain regulation news",
  ],
  "/comparison": [
    "blockchain comparison",
    "blockchain platform comparison",
    "ethereum vs solana",
    "public vs private blockchain",
    "layer 1 vs layer 2",
    "blockchain vs database",
  ],
  "/case-studies": [
    "blockchain case studies",
    "blockchain success stories",
    "smart contract case study",
    "defi case study",
    "blockchain project portfolio",
    "web3 case studies",
  ],
  "/resources": [
    "blockchain resources",
    "blockchain guides",
    "blockchain whitepapers",
    "web3 learning resources",
    "blockchain content library",
  ],
};

type SectionRule = (topic: string, slug: string) => string[];

const plural = (phrase: string) => (/s$/.test(phrase) ? phrase : `${phrase}s`);

/**
 * Search-intent phrasings per section. `topic` is the page title's lead
 * phrase, `slug` the last URL segment as words (both lower case).
 */
const SECTION_RULES: Record<string, SectionRule> = {
  service: (topic, slug) => [
    slug,
    topic,
    `${slug} services`,
    `${slug} company`,
    `custom ${slug}`,
    "blockchain development services",
  ],
  solution: (topic, slug) => [slug, topic, `${slug} solutions`],
  hire: (topic, slug) => {
    const role = slug.replace(/^hire\s+/, "");
    if (!/^hire\s/.test(slug))
      return [slug, topic, "hire blockchain developers"];
    return [
      `hire ${role}`,
      `hire ${plural(role)}`,
      `${plural(role)} for hire`,
      `dedicated ${role}`,
      `freelance ${role}`,
      topic,
      "hire blockchain developers",
    ];
  },
  locations: (topic, slug) => {
    const place = slug.replace(/^blockchain development\s+/, "");
    return [
      `blockchain development company ${place}`,
      `blockchain development ${place}`,
      `blockchain developers ${place}`,
      `blockchain company in ${place}`,
      `web3 development ${place}`,
      `smart contract developers ${place}`,
      topic,
    ];
  },
  industries: (topic, slug) => {
    const industry = slug.replace(/^blockchain development\s+/, "");
    return [
      `blockchain in ${industry}`,
      `blockchain for ${industry}`,
      `${industry} blockchain solutions`,
      `blockchain development ${industry}`,
      `${industry} blockchain use cases`,
      topic,
    ];
  },
  technologies: (topic, slug) => [
    slug,
    topic,
    `${slug} development`,
    `${slug} developers`,
    `${slug} development company`,
  ],
  partners: (topic, slug) => {
    const partner = slug.replace(/^partners?\s+/, "");
    return [
      `${partner} partner`,
      partner,
      topic,
      "blockchain technology partners",
    ];
  },
  process: (topic, slug) => [
    slug,
    topic,
    `${slug} process`,
    `${slug} steps`,
    `${slug} best practices`,
  ],
  tools: (topic, slug) => [slug, topic, `free ${slug}`, `${slug} online`],
  calculators: (topic, slug) => {
    const name = slug.replace(/^tools\s+/, "");
    return [name, topic, `free ${name}`, `${name} online`];
  },
  templates: (topic, slug) => [
    slug,
    topic,
    `${slug} template`,
    `free ${slug} template`,
  ],
  cost: (topic, slug) => [
    slug,
    topic,
    `${slug.replace(/\s+(?:cost|pricing|price)$/, "")} pricing`,
    `how much does ${slug.replace(/\s+(?:cost|pricing|price)$/, "")} cost`,
  ],
  faqs: (topic, slug) => [
    `${slug} faq`,
    `${slug} questions`,
    topic,
    `${slug} questions and answers`,
  ],
  glossary: (topic, slug) => [
    topic,
    `what is ${topic}`,
    `${topic} meaning`,
    `${topic} definition`,
    slug,
    "blockchain glossary",
  ],
  howto: (topic, slug) => [topic, slug, `${slug} guide`, `${slug} tutorial`],
  listicles: (topic, slug) => [topic, slug],
  news: (topic, slug) => [topic, slug, "blockchain news"],
  comparison: (topic, slug) => {
    const keywords = [topic, slug];
    const [first, b] = slug.split(/\s+vs\s+/);
    let a = first;
    if (a && b) {
      // "public vs private blockchain" → a = "public blockchain"
      const aWords = a.split(" ");
      const bWords = b.split(" ");
      if (aWords.length < bWords.length) {
        a = [...aWords, ...bWords.slice(aWords.length)].join(" ");
      }
      keywords.push(
        `${a} vs ${b} comparison`,
        `difference between ${a} and ${b}`,
        `${b} vs ${a}`,
      );
    }
    return keywords;
  },
  "case-studies": (topic, slug) => [
    topic,
    `${slug} case study`,
    slug,
    "blockchain case study",
  ],
  resources: (topic, slug) => [topic, slug, `${slug} guide`],
};

/** Title → its lead phrase, lower case: "Ethereum Gas Calculator — ..." → "ethereum gas calculator". */
function titleTopic(title: string) {
  return title
    .replace(/^H1:\s*/i, "")
    .replace(/\s+\|\s+Page \d+ of \d+$/i, "")
    .replace(
      /\s*(?:\||—|–|-)\s*clickmasters(?: blockchain technologies)?\s*$/i,
      "",
    )
    .split(/\s[—–|]\s|:\s|\s-\s|\?\s/)[0]
    .replace(/[?!.]+$/, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function slugWords(segment: string) {
  return decodeURIComponent(segment)
    .replace(/[-_]+/g, " ")
    .trim()
    .toLowerCase();
}

function normalizeKeyword(keyword: string) {
  return keyword.replace(/\s+/g, " ").trim();
}

/** Case-insensitive de-duplication; drops blanks and overly long phrases. */
function uniqueKeywords(keywords: string[]) {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of keywords) {
    const keyword = normalizeKeyword(raw);
    const key = keyword.toLowerCase();
    if (!keyword || keyword.length > 70 || seen.has(key)) continue;
    seen.add(key);
    result.push(keyword);
  }
  return result;
}

const LISTING_SUFFIX = /\/(?:category|letter|search|page)\/.*$/i;

export function buildKeywords({
  title,
  path,
  keywords = [],
}: {
  title: string;
  path: string;
  keywords?: string[];
}) {
  const normalizedPath =
    "/" + path.replace(/^\/+|\/+$/g, "").replace(LISTING_SUFFIX, "");
  const cleanPath =
    normalizedPath === "/" ? "/" : normalizedPath.replace(/\/$/, "");

  const curated = PAGE_KEYWORDS[cleanPath];
  if (curated) {
    return uniqueKeywords([...keywords, ...curated, BRAND]).slice(
      0,
      MAX_KEYWORDS + 2,
    );
  }

  const segments = cleanPath.split("/").filter(Boolean);
  const section = segments[0] ?? "";
  const slug = slugWords(segments[segments.length - 1] ?? "");
  const topic = titleTopic(title) || slug;
  const rule = SECTION_RULES[section];
  const derived = rule
    ? rule(topic, slug)
    : [topic, slug, "blockchain development"];

  return uniqueKeywords([...keywords, ...derived, BRAND]).slice(
    0,
    MAX_KEYWORDS + 2,
  );
}
