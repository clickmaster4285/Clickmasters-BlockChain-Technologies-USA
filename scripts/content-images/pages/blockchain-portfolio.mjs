import { C, frame, box, text, pill, rect } from "../lib.mjs";

const K = "Blockchain Development Portfolio";

export default {
  slug: "blockchain-portfolio",
  contentDir: "blockchain-portfolio-seo",
  images: [
    {
      file: "blockchain-development-portfolio-product-types.webp",
      placement: "Hero",
      alt: "Eight blockchain product types in the Clickmasters portfolio: DeFi protocols, NFT platforms, wallets, DAO and governance tooling, tokenization platforms, payment rails, enterprise ledgers and game economies",
      svg: () => {
        const tiles = [
          ["DeFi protocols", "Lending, vaults, yield"],
          ["NFT platforms", "Ticketing, loyalty, authentication"],
          ["Wallets", "Non-custodial, multi-chain"],
          ["DAO and governance", "Voting, timelocks, treasury"],
          ["Tokenization", "Real estate, funds, carbon credits"],
          ["Payment rails", "Stablecoin settlement, payroll"],
          ["Enterprise ledgers", "Hyperledger Fabric networks"],
          ["Game economies", "Tokens and on-chain items"],
        ];
        let body = text(80, 250, "8 product types", { size: 44, weight: 700 });
        body += text(80, 304, "we design and build", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 358, "Each linked to the client case studies\nwhere we built it.", { size: 20, fill: C.muted, lh: 29 });
        body += text(80, 480, "Public chains and permissioned networks.\nSecurity review before every mainnet release.", { size: 20, fill: C.text, lh: 29 });
        tiles.forEach(([t, s], i) => {
          const col = i % 2, row = Math.floor(i / 2);
          body += box(760 + col * 390, 180 + row * 150, 370, 130, { title: t, sub: s, titleSize: 22, subSize: 16, accent: i === 0 });
        });
        return frame({ kicker: K, body });
      },
    },
    {
      file: "blockchain-portfolio-concept-builds-architecture.webp",
      placement: 'H2 "Concept Builds"',
      alt: "Architecture of four concept builds: lending protocol (markets, interest rate model, liquidation, oracle circuit breaker), NFT marketplace (ERC-721 and ERC-1155 with ERC-2981 royalties, IPFS metadata, gasless relayer), non-custodial wallet (on-device keys, transaction simulation, hardware wallet bridge, EVM and Solana adapters) and DAO governance suite (Governor, timelock, Safe multisig treasury)",
      svg: () => {
        const cols = [
          { label: "LENDING PROTOCOL", col: C.amber, items: [["Contracts", "Markets, rate model, liquidation"], ["Oracle", "Chainlink feed + circuit breaker"], ["Off-chain", "Indexer, liquidation bots, risk view"]] },
          { label: "NFT MARKETPLACE", col: C.blue, items: [["Contracts", "ERC-721 / 1155, ERC-2981 royalties"], ["Storage", "Metadata on IPFS"], ["Off-chain", "Gasless relayer, search index"]] },
          { label: "NON-CUSTODIAL WALLET", col: C.green, items: [["Keys", "Generated and encrypted on device"], ["Signing", "Simulation before every signature"], ["Chains", "Hardware wallets, EVM, Solana"]] },
          { label: "DAO GOVERNANCE", col: C.amber, items: [["Contracts", "Vote token, Governor, timelock"], ["Treasury", "Safe multisig for spending"], ["Off-chain", "Proposal UI, vote indexer"]] },
        ];
        let body = "";
        cols.forEach((c, i) => {
          const x = 80 + i * 370;
          body += pill(x, 200, c.label, { size: 14, color: c.col, fill: "rgba(255,255,255,0.03)", w: 350, ls: 2 });
          c.items.forEach(([t, s], j) => {
            body += box(x, 258 + j * 160, 350, 142, { title: t, sub: s, align: "left", titleSize: 21, subSize: 17, pad: 22, stroke: c.col, accent: j === 0 && i === 0 });
          });
        });
        body += text(80, 780, "Design references used in discovery, not client products. Client work is in the case studies.", { size: 18, fill: C.muted, maxWidth: 1440 });
        return frame({ kicker: K, title: "Four concept builds, by layer", body });
      },
    },
    {
      file: "blockchain-portfolio-chains-and-networks.webp",
      placement: 'H2 "Chains and Networks"',
      alt: "Networks used across the portfolio: Arbitrum for DeFi protocols, Polygon for payments, ticketing, loyalty and tokenized assets, Ethereum mainnet for high-value assets and authentication, Hyperledger Fabric for permissioned networks between companies, and Solana for wallet support",
      svg: () => {
        const rows = [
          ["Arbitrum", "DeFi protocols that need Ethereum security with lower fees", C.blue],
          ["Polygon", "Payments, ticketing, loyalty, tokenized assets", C.amber],
          ["Ethereum mainnet", "High-value assets and authentication records", C.blue],
          ["Hyperledger Fabric", "Permissioned networks between companies or agencies", C.green],
          ["Solana and others", "Wallet support; projects that need its throughput", C.amber],
        ];
        let body = "";
        rows.forEach(([n, u, col], i) => {
          const y = 200 + i * 108;
          body += box(80, y, 420, 90, { title: n, titleSize: 23, align: "left", pad: 26, stroke: col, accent: i === 0 });
          body += box(520, y, 1000, 90, { title: u, titleSize: 20, align: "left", pad: 26 });
        });
        body += text(80, 780, "Chosen in the architecture phase from the users, assets, fees and trust involved.", { size: 18, fill: C.muted, maxWidth: 1440 });
        return frame({ kicker: K, title: "Which network, for what", body });
      },
    },
    {
      file: "how-to-evaluate-blockchain-portfolio-checklist.webp",
      placement: 'H2 "How to Evaluate a Blockchain Portfolio"',
      alt: "Five checks for any blockchain development portfolio: contract addresses with verified source code, the audit report on the audit firm's site, a reference call with a similar client, which parts the vendor built, and a demo on testnet or production",
      svg: () => {
        const items = [
          ["Contract addresses", "Verified source code on a block explorer"],
          ["Audit report", "On the audit firm's own site"],
          ["Reference call", "With a client who had a similar project"],
          ["Who built what", "Design, contracts, frontend and audit"],
          ["A demo", "On a testnet or in production"],
        ];
        let body = "";
        items.forEach(([t, s], i) => {
          const col = i % 2, row = Math.floor(i / 2);
          const x = 80 + col * 740, y = 200 + row * 170;
          body += box(x, y, 700, 150, { title: t, sub: s, align: "left", titleSize: 23, subSize: 18, pad: 30, accent: i === 0 });
          body += rect(x + 620, y + 50, 44, 44, { r: 10, fill: "rgba(52,211,153,0.12)", stroke: C.green });
          body += text(x + 642, y + 82, "✓", { size: 26, weight: 700, fill: C.green, anchor: "middle" });
        });
        body += text(820, 680, "A portfolio is a claim.\nAsk every vendor for the same evidence.", { size: 22, fill: C.muted, lh: 32 });
        return frame({ kicker: K, title: "Five checks for any blockchain portfolio", body });
      },
    },
    {
      file: "og-blockchain-portfolio.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development portfolio: DeFi, NFT, wallets, DAO, tokenization and enterprise ledgers",
      svg: () => {
        let body = text(80, 220, "Blockchain", { size: 54, weight: 700 });
        body += text(80, 286, "Development Portfolio", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "8 product types · 20 client case studies", { size: 22, fill: C.muted });
        ["DeFi", "NFT", "Wallets", "DAO", "Tokenization", "Enterprise"].forEach((l, i) => {
          body += box(80 + (i % 3) * 230, 400 + Math.floor(i / 3) * 80, 210, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
