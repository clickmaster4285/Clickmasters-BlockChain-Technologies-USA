import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Web3 & Digital Assets";

/** Card with numbered badge and labelled text sections, stacked top-down. */
function sectionCard(x, y, w, h, n, title, sections, o = {}) {
  let s = rect(x, y, w, h, { r: 18, stroke: o.accent ? C.amber : C.stroke, sw: o.accent ? 2 : 1.5 });
  s += numCircle(x + 42, y + 44, n, { r: 20 });
  s += text(x + 76, y + 52, title, { size: 22, weight: 700, maxWidth: w - 96, lh: 27 });
  let cy = y + 128;
  for (const [label, body, col] of sections) {
    s += text(x + 24, cy, label.toUpperCase(), { size: 13, weight: 700, fill: col ?? C.amber, ls: 2 });
    const t = text(x + 24, cy + 28, body, { size: 17, fill: C.text, maxWidth: w - 48, lh: 24 });
    s += t;
    cy += 28 + (t.match(/<tspan/g) || []).length * 24 + 26;
  }
  return s;
}

/** Column board: labelled columns of cards. */
function board(cols, top = 200, cardH = 165, colW = 460, gap = 30) {
  let body = "";
  cols.forEach((c, i) => {
    const x = 80 + i * (colW + gap);
    body += pill(x, top, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: colW, ls: 2 });
    c.items.forEach(([t, sub], j) => {
      body += box(x, top + 58 + j * (cardH + 18), colW, cardH, {
        title: t,
        sub,
        align: "left",
        titleSize: 22,
        subSize: 17,
        pad: 24,
        stroke: c.col,
        accent: c.accent && j === 0,
      });
    });
  });
  return body;
}

export default {
  slug: "web3-digital-assets",
  contentDir: "web3-digital-assets-seo",
  images: [
    // 1 ─ Hero: hub and spokes
    {
      file: "web3-digital-assets-hub-map.webp",
      placement: "Hero",
      alt: "Web3 and digital asset development hub: tokens, stablecoin payments, NFTs, tokenized real-world assets, wallets and custody, exchanges, dApps and DeFi all connect to one digital asset product built around keys, compliance and security",
      svg: () => {
        let body = "";
        body += text(80, 250, "Web3 and digital", { size: 46, weight: 700 });
        body += text(80, 306, "asset development", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 362, "Issue, hold, move and trade assets on a\nblockchain, with custody, compliance and\nsecurity designed first.", {
          size: 20,
          fill: C.muted,
          lh: 29,
        });
        ["Custody designed first", "Audit before real funds", "Dated US and EU rules", "You own code and keys"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 490 + Math.floor(i / 2) * 56, l, { size: 15, w: 280 });
        });
        const cx = 1150,
          cy = 500;
        const spokes = [
          ["Tokens", -90],
          ["Stablecoin payments", -45],
          ["NFTs", 0],
          ["Tokenized RWAs", 45],
          ["DeFi", 90],
          ["Exchanges", 135],
          ["Wallets & custody", 180],
          ["DApps & Web3 apps", 225],
        ];
        const rx = 300,
          ry = 270;
        spokes.forEach(([label, deg]) => {
          const a = (deg * Math.PI) / 180;
          const x = cx + rx * Math.cos(a),
            y = cy + ry * Math.sin(a);
          body += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${C.amber}" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="4 6"/>`;
          body += box(x - 105, y - 34, 210, 68, { title: label, titleSize: 18, pad: 12 });
        });
        body += box(cx - 125, cy - 80, 250, 160, {
          kicker: "ONE PRODUCT",
          title: "Your digital asset",
          sub: "Contracts, keys, compliance and apps",
          titleSize: 22,
          subSize: 14.5,
          accent: true,
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Which service
    {
      file: "web3-digital-assets-which-service.webp",
      placement: 'H2 "Find the Right Web3 or Digital Asset Service"',
      alt: "Which Web3 and digital asset service you need: launch a token, issue NFTs, let users hold assets, build a dApp, build a full Web3 product, run an exchange, tokenize real-world assets, or build a DeFi protocol, each with the page to read next and a typical starting range",
      svg: () => {
        const rows = [
          ["Launch a token", "How to launch a token", "from $10K"],
          ["Issue NFTs or run a marketplace", "NFT marketplace development", "from $14K"],
          ["Let users hold and send assets", "Crypto wallet development", "from $47K"],
          ["Build an app users connect a wallet to", "DApp development", "from $52K"],
          ["Build or add Web3 to a full product", "Web3 development", "from $17K"],
          ["Run a trading venue", "Crypto exchange development", "from $70K"],
          ["Tokenize funds, property or credit", "Asset tokenization platform", "from $110K"],
          ["Build lending, swaps or a stablecoin protocol", "DeFi development", "from $90K"],
        ];
        let body = "";
        body += pill(80, 182, "YOU WANT TO…", { size: 14, w: 640, ls: 2 });
        body += pill(780, 182, "GO TO", { size: 14, w: 480, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        body += pill(1300, 182, "TYPICAL START", { size: 14, w: 220, color: C.green, fill: "rgba(52,211,153,0.08)", ls: 2 });
        rows.forEach(([want, go, from], i) => {
          const y = 232 + i * 76;
          body += box(80, y, 640, 64, { title: want, titleSize: 19, align: "left", pad: 22 });
          body += arrow(726, y + 32, 772, y + 32, { sw: 2.2 });
          body += box(780, y, 480, 64, { title: go, titleSize: 19, align: "left", pad: 22, stroke: "rgba(96,165,250,0.5)" });
          body += box(1300, y, 220, 64, { title: from, titleSize: 19, pad: 12, stroke: "rgba(52,211,153,0.45)" });
        });
        body += text(80, 870, "Totals include an independent audit; token = contract only, legal and liquidity extra. From our cost guides, Dec 2026. Not quotes.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Which service do you need?", body, titleSize: 40 });
      },
    },
    // 3 ─ Market snapshot
    {
      file: "digital-asset-market-december-2026.webp",
      placement: 'H2 "The Digital Asset Market in December 2026"',
      alt: "Digital asset market in December 2026: about $279.5 billion of dollar stablecoins on 4 December 2026, led by USDT at about $172 billion and USDC at about $69 billion; tokenized real-world assets of $41.4 billion distributed and $467.2 billion represented on 5 December 2026, with tokenized Treasury funds about $14.3 billion; NFT market value about $2.5 billion in December 2025, 72% below its January 2025 peak of $9.2 billion, and below $1.5 billion by February 2026",
      svg: () => {
        let body = board(
          [
            {
              label: "STABLECOINS · DEFILLAMA",
              col: C.amber,
              accent: true,
              items: [
                ["About $279.5B", "Dollar stablecoins, 4 Dec 2026, down from ~$302B a year earlier"],
                ["USDT ~$172B · USDC ~$69B", "Peak ~$312B on 17 May 2026"],
              ],
            },
            {
              label: "TOKENIZED ASSETS · RWA.XYZ",
              col: C.blue,
              items: [
                ["$41.4B distributed", "Transferable between wallets, 5 Dec 2026"],
                ["$467.2B represented", "Recorded on-chain, held inside platforms; Treasury funds ~$14.3B distributed"],
              ],
            },
            {
              label: "NFTS · COINGECKO",
              col: C.green,
              items: [
                ["About $2.5B", "NFT market value, December 2025"],
                ["Below $1.5B by Feb 2026", "72% off the $9.2B Jan 2025 peak by Dec 2025"],
              ],
            },
          ],
          210,
          190,
        );
        body += text(80, 740, "Sources: DefiLlama (4 Dec 2026); RWA.xyz (5 Dec 2026); CoinGecko via Cointelegraph (25 Dec 2025 and 6 Feb 2026).", {
          size: 17,
          fill: C.muted,
          maxWidth: 1440,
        });
        body += text(80, 785, "Ask which measure a tokenization figure uses: distributed and represented differ more than tenfold.", {
          size: 19,
          fill: C.text,
          maxWidth: 1440,
        });
        return frame({ kicker: K, title: "The digital asset market, December 2026", body });
      },
    },
    // 4 ─ Reference architecture
    {
      file: "digital-asset-reference-architecture.webp",
      placement: 'H2 "Six Layers of Every Digital Asset Product"',
      alt: "Six layers of a digital asset product: asset contracts, keys and custody, compliance, application, data and reporting, and markets and liquidity, with typical choices for each",
      svg: () =>
        frame({
          kicker: K,
          title: "Six layers every digital asset product needs",
          body: stack(
            [
              { kicker: "01 · ASSET CONTRACTS", title: "ERC-20, ERC-721/1155, ERC-3643, SPL, Token-2022", tag: "ON-CHAIN" },
              { kicker: "02 · KEYS AND CUSTODY", title: "Self-custody, smart accounts, MPC, HSM, multisig + timelock", tag: "DECIDE FIRST", accent: true },
              { kicker: "03 · COMPLIANCE", title: "KYC, sanctions screening, transfer allowlists, travel rule", tag: "ON + OFF" },
              { kicker: "04 · APPLICATION", title: "Web and mobile apps, admin console, APIs", tag: "MOST EFFORT" },
              { kicker: "05 · DATA", title: "Indexer, database, accounting and tax exports", tag: "OFF-CHAIN" },
              { kicker: "06 · MARKETS AND LIQUIDITY", title: "DEX pools, listings, market makers, redemption", tag: "CAPITAL" },
            ],
            { x: 80, y: 170, w: 1440, h: 98, gap: 14, arrows: false },
          ),
        }),
    },
    // 5 ─ Custody models
    {
      file: "digital-asset-custody-models.webp",
      placement: 'H2 "Custody Decides Most of the Risk and Regulation"',
      alt: "Four custody models for digital assets: non-custodial wallet, smart account, custodial with MPC or HSM, and qualified third-party custodian, with who holds the keys, the main risk and the US licensing signal for each",
      svg: () => {
        const cards = [
          [
            "Non-custodial wallet",
            [
              ["Keys", "The user"],
              ["Good for", "Consumer wallets, dApps, NFT apps"],
              ["Main risk", "Lost keys, malicious signatures", C.red],
              ["US signal", "Unhosted wallet software: generally not money transmission", C.green],
            ],
          ],
          [
            "Smart account",
            [
              ["Keys", "The user, with recovery and limits"],
              ["Good for", "Mainstream onboarding, sponsored fees"],
              ["Main risk", "Contract bugs, recovery design", C.red],
              ["US signal", "As non-custodial, if you never control funds", C.green],
            ],
          ],
          [
            "Custodial: MPC or HSM",
            [
              ["Keys", "Your company"],
              ["Good for", "Exchanges, fintech apps, institutions"],
              ["Main risk", "Insider and infrastructure compromise", C.red],
              ["US signal", "Hosted wallets: generally money transmission", C.amber],
            ],
            true,
          ],
          [
            "Qualified custodian",
            [
              ["Keys", "A regulated custodian"],
              ["Good for", "Tokenized securities, funds, treasuries"],
              ["Main risk", "Integration and operational dependency", C.red],
              ["US signal", "Custodian is licensed; you keep your duties", C.blue],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs, acc], i) => {
          body += sectionCard(80 + i * 365, 200, 345, 560, i + 1, t, secs, { accent: acc });
        });
        body += text(80, 810, "FinCEN guidance (2019). States add their own licenses, e.g. New York BitLicense, California DFAL.", { size: 17, fill: C.muted, maxWidth: 1440 });
        return frame({ kicker: K, title: "Custody decides most of the risk and regulation", body });
      },
    },
    // 6 ─ Losses
    {
      file: "digital-asset-losses-by-cause-2026.webp",
      placement: 'H2 "Security: Where Digital Asset Losses Come From"',
      alt: "Digital asset losses in the first half of 2026 by cause: wallet compromise $444.5 million, phishing $366.3 million and code vulnerabilities $151.6 million; exchanges as targets: Bybit about 44% of $3.4 billion stolen in 2025 and Bitget about $387.5 million in the third quarter of 2026, which Bitget said began with a flaw in a third-party security product",
      svg: () => {
        let body = "";
        body += pill(80, 200, "LOSSES BY CAUSE · H1 2026 (CERTIK)", { size: 14, w: 700, ls: 2 });
        const bars = [
          ["Wallet compromise", 444.5, "$444.5M"],
          ["Phishing", 366.3, "$366.3M"],
          ["Code vulnerabilities", 151.6, "$151.6M · 204 incidents, the most frequent"],
        ];
        bars.forEach(([label, v, cap], i) => {
          const y = 280 + i * 140;
          body += text(80, y, label, { size: 22, weight: 700 });
          body += rect(80, y + 20, 700, 44, { r: 10, fill: "rgba(255,255,255,0.04)" });
          body += rect(80, y + 20, Math.round((v / 444.5) * 700), 44, { r: 10, fill: i === 2 ? C.blue : C.amber, stroke: "none" });
          body += text(80, y + 92, cap, { size: 18, fill: C.muted });
        });
        body += text(80, 735, "Keys and people caused most of the loss.", { size: 20, fill: C.text });
        body += pill(880, 200, "EXCHANGES AND CUSTODIANS AS TARGETS", { size: 14, w: 640, color: C.red, fill: "rgba(248,113,113,0.08)", ls: 2 });
        body += box(880, 258, 640, 120, { title: "Bybit, February 2025", sub: "About 44% of $3.4B+ stolen in 2025 (Chainalysis)", align: "left", titleSize: 22, subSize: 18, pad: 24 });
        body += box(880, 396, 640, 120, { title: "Bitget, Q3 2026: about $387.5M", sub: "Bitget says: third-party security product flaw, forged withdrawals", align: "left", titleSize: 22, subSize: 18, pad: 24 });
        body += box(880, 534, 640, 200, {
          title: "What to build in",
          sub: "Custody design first · multisig + timelock on admin powers · fuzz and invariant tests · independent audit · vendor review · monitoring and a bounty",
          align: "left",
          titleSize: 22,
          subSize: 18,
          pad: 24,
          accent: true,
        });
        return frame({ kicker: K, title: "Where digital asset losses come from", body });
      },
    },
    // 7 ─ Rules timeline
    {
      file: "digital-asset-rules-us-eu-timeline.webp",
      placement: 'H2 "US and EU Rules for Digital Assets, December 2026"',
      alt: "US and EU digital asset rules by date: MiCA stablecoin rules from June 2024 and in full from December 2024; GENIUS Act signed July 2025; SEC and CFTC five-category taxonomy March 2026; MiCA transitional period ended July 2026; SEC Regulation Crypto Assets proposed August 2026; CLARITY Act failed a Senate vote September 2026; GENIUS Act effective January 2027",
      svg: () =>
        frame({
          kicker: K,
          title: "US and EU digital asset rules, by date",
          subtitle: "Current to 5 December 2026. Not legal advice; take these questions to counsel.",
          body:
            timeline(
              [
                { kicker: "JUN 2024", title: "MiCA", sub: "Stablecoin rules apply" },
                { kicker: "DEC 2024", title: "MiCA", sub: "Applies in full" },
                { kicker: "JUL 2025", title: "GENIUS Act", sub: "Signed into law" },
                { kicker: "MAR 2026", title: "SEC + CFTC", sub: "Five-category taxonomy", accent: true },
                { kicker: "JUL 2026", title: "MiCA", sub: "Transition ends; CASPs need authorization" },
                { kicker: "AUG 2026", title: "Reg Crypto Assets", sub: "Proposed, not adopted" },
                { kicker: "SEP 2026", title: "CLARITY Act", sub: "Senate vote fails 49–50" },
                { kicker: "JAN 2027", title: "GENIUS Act", sub: "Takes effect" },
              ],
              { y: 360, cardH: 200 },
            ) +
            text(80, 700, "Holding customers' assets can trigger FinCEN and state licenses. Tokenized securities stay securities in the US and fall under MiFID II in the EU.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 8 ─ Project phases (same names and lengths as /process)
    {
      file: "web3-digital-asset-project-phases.webp",
      placement: 'H2 "How a Digital Asset Project Runs"',
      alt: "Six phases of a digital asset project: discovery and feasibility in 1 to 3 weeks; architecture and threat modeling in 2 to 8 weeks; an optional proof of concept in 3 to 6 weeks; build and test in 2 to 6 months; independent audit and guarded launch in 3 to 10 weeks; then ongoing operations",
      svg: () =>
        frame({
          kicker: K,
          title: "Six phases, each ending with a go or no-go decision",
          body:
            timeline(
              [
                { kicker: "1–3 WEEKS", title: "Discovery", sub: "Asset, keys, jurisdictions" },
                { kicker: "2–8 WEEKS", title: "Architecture", sub: "Custody, threat model, quote", accent: true },
                { kicker: "3–6 WEEKS", title: "Proof", sub: "Optional: riskiest part only" },
                { kicker: "2–6 MONTHS", title: "Build and test", sub: "Contracts, apps, testnet" },
                { kicker: "3–10 WEEKS", title: "Audit and launch", sub: "Frozen code, caps, multisig" },
                { kicker: "ONGOING", title: "Operations", sub: "Monitoring, upgrades" },
              ],
              { y: 420, cardH: 170 },
            ) +
            text(80, 730, "No real funds before the independent audit. Discovery can end with advice to use a provider, or no blockchain at all.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 9 ─ OG
    {
      file: "og-web3-digital-assets.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Web3 and digital asset development: tokens, stablecoins, NFTs, wallets, exchanges and tokenization",
      svg: () => {
        let body = text(80, 210, "Web3 & Digital Asset", { size: 50, weight: 700 });
        body += text(80, 274, "Development", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 330, "Tokens · Stablecoins · NFTs · Tokenization", { size: 22, fill: C.muted });
        ["Wallets", "Exchanges", "dApps"].forEach((l, i) => {
          body += box(80 + i * 200, 390, 180, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Asset contracts", titleSize: 18 },
            { title: "Keys and custody", titleSize: 18, accent: true },
            { title: "Apps and markets", titleSize: 18 },
          ],
          { x: 780, y: 150, w: 340, h: 84, gap: 30 },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
