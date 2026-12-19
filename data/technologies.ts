import rawTechnologies from "./technology";

type RawTechnology = {
  slug: string;
  title: string;
  excerpt?: string;
  category?: string;
  author?: string;
  readTime?: string;
  hero?: {
    badge?: string;
    title?: string;
    description?: string;
  };
  credibility?: string[];
  content?: Array<{
    type?: string;
    text?: string;
    items?: string[];
  }>;
  faqs?: Array<{
    question: string;
    answer: string;
  }>;
};

type TechnologyCard = {
  href: string;
  title: string;
};

type TechnologyDetail = {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  eyebrow: string;
  title: string;
  summary: string;
  description: string;
  highlights: Array<{
    label: string;
    value: string;
  }>;
  overview: string[];
  capabilities: string[];
  whyWeUseIt: Array<{
    title: string;
    description: string;
  }>;
  useCases: Array<{
    title: string;
    description: string;
  }>;
  strengths: string[];
  considerations: string[];
  process: Array<{
    title: string;
    description: string;
  }>;
  security: Array<{
    title: string;
    description: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  relatedTechnologies: TechnologyCard[];
  relatedServices: TechnologyCard[];
};

const shortNames: Record<string, string> = {
  "what-is-blockchain": "BC",
  "ethereum-blockchain-development": "ETH",
  "hyperledger-development": "HLF",
  "solana-development": "SOL",
  "polygon-blockchain-development": "POL",
  "arbitrum-development": "ARB",
  "base-blockchain-development": "BASE",
  "bnb-chain-development": "BNB",
  "avalanche-blockchain-development": "AVAX",
  "cosmos-blockchain-development": "ATOM",
  "immutable-x-development": "IMX",
  "polkadot-development": "DOT",
};

const displayNames: Record<string, string> = {
  "what-is-blockchain": "Blockchain",
  "ethereum-blockchain-development": "Ethereum",
  "hyperledger-development": "Hyperledger Fabric",
  "solana-development": "Solana",
  "polygon-blockchain-development": "Polygon",
  "arbitrum-development": "Arbitrum",
  "base-blockchain-development": "Base",
  "bnb-chain-development": "BNB Chain",
  "avalanche-blockchain-development": "Avalanche",
  "cosmos-blockchain-development": "Cosmos SDK",
  "immutable-x-development": "Immutable zkEVM",
  "polkadot-development": "Polkadot",
};

const relatedServices: TechnologyCard[] = [
  {
    title: "Blockchain Development",
    href: "/services/blockchain-development-services",
  },
  {
    title: "Smart Contract Development",
    href: "/services/smart-contract-development",
  },
  {
    // There is no standalone dApp service page; DeFi is the closest real one.
    title: "DeFi Development",
    href: "/services/defi-development-company",
  },
  {
    title: "Web3 Development",
    href: "/services/web3-development-company",
  },
];

function getName(entry: RawTechnology) {
  if (displayNames[entry.slug]) {
    return displayNames[entry.slug];
  }

  return entry.title
    .split("—")[0]
    .replace(/\bDevelopment\b.*$/i, "")
    .replace(/^What Is\s+/i, "")
    .replace(/\?.*$/, "")
    .trim();
}

function getShortName(entry: RawTechnology) {
  if (shortNames[entry.slug]) {
    return shortNames[entry.slug];
  }

  return getName(entry)
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 4)
    .toUpperCase();
}

function getTextBlocks(entry: RawTechnology) {
  return (entry.content ?? [])
    .filter((block) => block.text)
    .map((block) => block.text ?? "");
}

function getListItems(entry: RawTechnology) {
  return (entry.content ?? []).flatMap((block) => block.items ?? []);
}

function getHeadings(entry: RawTechnology) {
  return (entry.content ?? [])
    .filter((block) => block.type === "heading" && block.text)
    .map((block) => block.text ?? "");
}

function sentenceFrom(text: string) {
  return (
    text.split(/(?<=[.!?])\s+/).find((sentence) => sentence.length > 24) ?? text
  );
}

function makeOverview(entry: RawTechnology) {
  const textBlocks = getTextBlocks(entry);
  const overview = [entry.hero?.description, ...textBlocks].filter(
    Boolean,
  ) as string[];

  return overview.slice(0, 3);
}

function makeCapabilities(entry: RawTechnology) {
  const listItems = getListItems(entry);
  const credibility = entry.credibility ?? [];

  return [
    ...listItems,
    ...credibility.map((item) => `${item} implementation`),
  ].slice(0, 6);
}

function makeWhyWeUseIt(entry: RawTechnology) {
  const name = getName(entry);
  const credibility = entry.credibility ?? [];

  if (credibility.length > 0) {
    // One plain sentence per card, so the same line does not repeat four times.
    const notes = [
      `We confirm this applies to your project before we design anything on ${name}.`,
      "We measure it on a test network with your expected transaction volume.",
      "It shapes the security review and the launch checklist.",
      `We check it again after launch, as ${name} changes and your usage grows.`,
    ];
    return credibility.slice(0, 4).map((item, i) => ({
      title: item,
      description: notes[i],
    }));
  }

  return [
    {
      title: "Production fit",
      description:
        "We use this technology when its ecosystem, security and running costs suit what the product needs.",
    },
  ];
}

function makeUseCases(entry: RawTechnology) {
  const listItems = getListItems(entry);
  const headings = getHeadings(entry).filter(
    (heading) => !heading.endsWith(":"),
  );

  const source = listItems.length > 0 ? listItems : headings;

  return source.slice(0, 6).map((item) => ({
    title: item.split(":")[0].replace(/[.。]$/, ""),
    description: item.includes(":")
      ? item.split(":").slice(1).join(":").trim()
      : `A common reason teams choose ${getName(entry)}.`,
  }));
}

function makeHighlights(entry: RawTechnology) {
  return [
    {
      label: "Category",
      value: entry.category ?? "Technology",
    },
    {
      label: "Read time",
      value: entry.readTime ?? "Guide",
    },
    {
      label: "Focus",
      value: entry.credibility?.[0] ?? "Production systems",
    },
    {
      label: "Delivery",
      value: "Architecture to launch",
    },
  ];
}

function makeRelatedTechnologies(
  entry: RawTechnology,
  allEntries: RawTechnology[],
) {
  return allEntries
    .filter((item) => item.slug !== entry.slug)
    .slice(0, 4)
    .map((item) => ({
      title: getName(item),
      href: `/technologies/${item.slug}`,
    }));
}

export const technologies: TechnologyDetail[] = (
  rawTechnologies as RawTechnology[]
).map((entry, index, allEntries) => {
  const name = getName(entry);
  const overview = makeOverview(entry);
  const capabilities = makeCapabilities(entry);
  const useCases = makeUseCases(entry);
  const strengths = [...(entry.credibility ?? []), ...capabilities].slice(0, 6);

  return {
    slug: entry.slug,
    name,
    shortName: getShortName(entry),
    category: entry.category ?? "Technology",
    eyebrow: entry.hero?.badge ?? "Technology",
    title: entry.hero?.title ?? entry.title,
    summary: entry.excerpt ?? sentenceFrom(overview[0] ?? entry.title),
    description:
      entry.hero?.description ??
      entry.excerpt ??
      sentenceFrom(overview[0] ?? entry.title),
    highlights: makeHighlights(entry),
    overview: overview.length > 0 ? overview : [entry.excerpt ?? entry.title],
    capabilities:
      capabilities.length > 0
        ? capabilities
        : [
            `${name} architecture design`,
            `${name} application development`,
            `${name} production deployment`,
          ],
    whyWeUseIt: makeWhyWeUseIt(entry),
    useCases:
      useCases.length > 0
        ? useCases
        : [
            {
              title: `${name} applications`,
              description:
                "We design, build, connect and launch the application, with security checks at each step.",
            },
          ],
    strengths:
      strengths.length > 0
        ? strengths
        : [
            "Production-ready architecture",
            "Security-first implementation",
            "Long-term maintainability",
          ],
    considerations: [
      "Plan the security model, the audit scope and the monitoring before launch.",
      "Test nodes, wallets, indexers and outside APIs under the load you expect in production.",
      "Write down how upgrades work, who approves them and who maintains the system.",
    ],
    process: [
      {
        title: "Discovery and fit",
        description:
          "We confirm what the product must do, how users move through it, how many transactions it will handle, its security limits and the systems it must connect to.",
      },
      {
        title: "Architecture",
        description:
          "We plan the contracts, the backend, the infrastructure and how data moves between them, plus the test plan and the environments we deploy to.",
      },
      {
        title: "Implementation",
        description:
          "Our engineers build the system, connect it to your tools, test it and document it.",
      },
      {
        title: "Launch and support",
        description:
          "We deploy it, watch it, tune it and support it after release.",
      },
    ],
    security: [
      {
        title: "Threat modeling",
        description:
          "We review the design for who holds the keys and funds, who can do what, which outside services it relies on, and how someone could misuse it.",
      },
      {
        title: "Testing",
        description:
          "Before release we test each part alone, the parts together, unusual inputs, and that old bugs have not come back.",
      },
      {
        title: "Audit readiness",
        description:
          "We prepare smart contracts and critical infrastructure for an independent security audit where one is needed.",
      },
      {
        title: "Monitoring",
        description:
          "Live systems get dashboards, alerts, an incident response plan and a routine for maintenance.",
      },
    ],
    faqs: entry.faqs ?? [],
    relatedTechnologies: makeRelatedTechnologies(entry, allEntries),
    relatedServices: relatedServices.slice(index % 2, (index % 2) + 3),
  };
});

export default technologies;
