import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain Architecture Design";

/** Card with numbered badge and labelled text sections, stacked top-down. */
function sectionCard(x, y, w, h, n, title, sections) {
  let s = rect(x, y, w, h, { r: 18 });
  s += numCircle(x + 46, y + 46, n, { r: 22 });
  s += text(x + 84, y + 54, title, { size: 24, weight: 700, maxWidth: w - 110, lh: 30 });
  let cy = y + 140;
  for (const [label, body, col] of sections) {
    s += text(x + 28, cy, label.toUpperCase(), { size: 14, weight: 700, fill: col ?? C.amber, ls: 2 });
    const t = text(x + 28, cy + 32, body, { size: 19, fill: C.text, maxWidth: w - 56, lh: 27 });
    s += t;
    cy += 32 + (t.match(/<tspan/g) || []).length * 27 + 34;
  }
  return s;
}

/** Three-column comparison rows: label | left | right. */
function rowsTable(rows, leftLabel, rightLabel, accentRow = -1) {
  let body = "";
  body += pill(360, 192, leftLabel, { size: 14, w: 560, ls: 2 });
  body += pill(960, 192, rightLabel, { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
  rows.forEach(([layer, l, r], i) => {
    const y = 246 + i * 92;
    body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
    body += box(360, y, 560, 80, { sub: l, subSize: 17, align: "left", pad: 22, accent: i === accentRow });
    body += box(960, y, 560, 80, { sub: r, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
  });
  return body;
}

/** Column board: labelled columns of cards. */
function board(cols, top = 200, cardH = 165) {
  let body = "";
  cols.forEach((c, i) => {
    const x = 80 + i * 490;
    body += pill(x, top, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: 460, ls: 2 });
    c.items.forEach(([t, sub], j) => {
      body += box(x, top + 58 + j * (cardH + 18), 460, cardH, {
        title: t,
        sub,
        align: "left",
        titleSize: 22,
        subSize: 18,
        pad: 24,
        stroke: c.col === C.red ? C.stroke : c.col,
        accent: c.accent && j === 0,
      });
    });
  });
  return body;
}


/** Horizontal bar list. */
function bars(items, x, y, w, max, step = 118) {
  let s = "";
  items.forEach(([label, v, cap, col], i) => {
    const yy = y + i * step;
    s += text(x, yy, label, { size: 21, weight: 700 });
    s += rect(x, yy + 14, w, 32, { r: 10, fill: "rgba(255,255,255,0.04)" });
    s += rect(x, yy + 14, Math.max(8, Math.round((v / max) * w)), 32, { r: 10, fill: col ?? C.amber, stroke: "none" });
    s += text(x, yy + 72, cap, { size: 17, fill: C.muted });
  });
  return s;
}

export default {
  slug: "blockchain-architecture-design",
  contentDir: "blockchain-architecture-design-seo",
  images: [
    {
      file: "blockchain-architecture-design-system-layers.webp",
      placement: "Hero",
      alt: "Blockchain architecture design: five layers of a blockchain application (contracts, data and indexing, off-chain services, client and wallets, keys and operations), designed through decision records, a threat model and a build plan",
      svg: () => {
        let body = "";
        body += text(80, 250, "Blockchain architecture", { size: 44, weight: 700 });
        body += text(80, 304, "built for production", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 358, "Chain, data, keys, upgrades and infrastructure\ndecided and written down before code,\nso any team or auditor can build from it.", { size: 20, fill: C.muted, lh: 29 });
        ["Decision records", "C4 diagrams", "Threat model", "Key and role matrix", "Data map", "Build plan"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 480 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Client and wallets", sub: "Web, mobile, wallet connection, signing checks", kicker: "USERS" },
            { title: "Off-chain services", sub: "Identity, notifications, compliance, admin tools", kicker: "SERVICES" },
            { title: "Data and indexing", sub: "Indexer, RPC providers, storage", kicker: "DATA ACCESS" },
            { title: "Contracts", sub: "Assets, rules, roles, upgrade policy", kicker: "ON-CHAIN", accent: true },
            { title: "Keys and operations", sub: "Multisig, timelock, monitoring, runbooks", kicker: "CONTROL" },
          ],
          { x: 820, y: 170, w: 700, h: 108, gap: 18, arrows: false },
        );
        return frame({ kicker: K, body });
      },
    },
    {
      file: "blockchain-losses-by-cause-h1-2026.webp",
      placement: 'H2 "Why Most Blockchain Losses Are Architecture Failures"',
      alt: "Crypto losses in the first half of 2026 by cause, according to CertiK: wallet compromise $444.5 million, phishing $366.3 million and code vulnerabilities $151.6 million; TRM Labs found infrastructure and operational compromises were about 15% of incidents but about 76% of the $972 million stolen",
      svg: () => {
        let body = pill(80, 200, "H1 2026 · LOSSES BY CAUSE (CERTIK)", { size: 14, w: 900, ls: 2 });
        body += bars(
          [
            ["Wallet compromise", 444.5, "$444.5M across 33 incidents"],
            ["Phishing", 366.3, "$366.3M across 63 incidents"],
            ["Code vulnerabilities", 151.6, "$151.6M across 204 incidents", C.blue],
          ],
          80, 310, 900, 444.5, 150,
        );
        body += box(1060, 260, 460, 240, { title: "76% of value", sub: "TRM Labs: infrastructure and operational compromises were about 15% of H1 2026 incidents but about 76% of the $972M stolen.", align: "left", titleSize: 26, subSize: 18, pad: 28, accent: true });
        body += box(1060, 530, 460, 200, { title: "What it means", sub: "Keys, signing tools, front ends and configuration need as much design as contracts.", align: "left", titleSize: 24, subSize: 19, pad: 28 });
        body += text(80, 760, "Sources: CertiK Hack3d H1 2026; TRM Labs H1 2026. Category definitions differ between the two reports.", { size: 17, fill: C.muted, maxWidth: 1440 });
        return frame({ kicker: K, title: "Most losses came from keys and operations", body });
      },
    },
    {
      file: "blockchain-architecture-failures-2024-2026-timeline.webp",
      placement: 'H2 "Three Failure Modes in Blockchain Architecture"',
      alt: "Architecture failures 2024–2026: WazirX about $230 million in July 2024 through a shared multisig; Radiant Capital about $50 million in October 2024 through malware on signers' devices; Bybit about $1.5 billion in February 2025 through an altered wallet interface; an AWS outage in October 2025 degrading RPC providers; Drift about $280 million in April 2026 through an admin takeover; Kelp DAO about $292 million in April 2026 through a single bridge verifier",
      svg: () =>
        frame({
          kicker: K,
          title: "Architecture failures, 2024–2026",
          subtitle: "Keys, interfaces, providers and verifiers, not contract bugs.",
          body:
            timeline(
              [
                { kicker: "JUL 2024", title: "WazirX", sub: "~$230M · shared multisig" },
                { kicker: "OCT 2024", title: "Radiant", sub: "~$50M · signer malware" },
                { kicker: "FEB 2025", title: "Bybit", sub: "~$1.5B · altered interface", accent: true },
                { kicker: "OCT 2025", title: "AWS outage", sub: "RPC providers degraded" },
                { kicker: "APR 2026", title: "Drift", sub: "~$280M · admin takeover" },
                { kicker: "APR 2026", title: "Kelp DAO", sub: "~$292M · one verifier" },
              ],
              { y: 420, cardH: 170 },
            ) +
            text(80, 720, "Sources: TechCrunch, Radiant, FBI, Infura status, The Block, LayerZero. Amounts are reported estimates.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    {
      file: "blockchain-application-layers.webp",
      placement: 'H2 "The Layers of a Blockchain Application"',
      alt: "Layers of a blockchain application and the decisions for each: contracts (contract map, roles, invariants, upgrade policy); data and indexing (indexer choice, reorg handling, freshness); off-chain services (what may never block users' funds); client and wallets (wallet types, account abstraction, signing checks); keys and operations (multisig thresholds, timelocks, monitoring, runbooks)",
      svg: () =>
        frame({
          kicker: K,
          title: "Five layers, and the decisions in each",
          body: rowsTable(
            [
              ["Contracts", "Assets and rules", "Contract map, roles, invariants, upgrades"],
              ["Data and indexing", "Queryable chain data", "Indexer, reorgs, freshness"],
              ["Off-chain services", "Identity, alerts, compliance", "Never block users' exits"],
              ["Client and wallets", "Apps and wallet connection", "Account type, signing checks"],
              ["Keys and operations", "Admin, deploys, monitoring", "Multisig, timelock, runbooks"],
            ],
            "WHAT IT DOES",
            "DECISIONS WE MAKE",
            4,
          ),
        }),
    },
    {
      file: "blockchain-network-choice-table.webp",
      placement: 'H2 "Choosing the Network"',
      alt: "Choosing a network: Ethereum mainnet for high-value assets and deep liquidity; Ethereum layer 2s for consumer apps and payments with a median fee of about 0.16 cents in November 2026; Solana for high-throughput trading and payments; app-specific chains for custom fees, throughput or governance; permissioned networks for regulated firms sharing records",
      svg: () =>
        frame({
          kicker: K,
          title: "Choosing the network",
          subtitle: "Start where your users, assets and liquidity are.",
          body: rowsTable(
            [
              ["Ethereum mainnet", "High-value assets, settlement, DeFi", "Higher fees per transaction"],
              ["Ethereum L2", "Consumer apps, payments; ~0.16¢ median fee", "Check each rollup's stage"],
              ["Solana", "High-throughput trading, payments", "Rust, different account model"],
              ["App-specific chain", "Own fees, throughput, governance", "You run validators and bridges"],
              ["Permissioned", "Regulated firms, known members", "Member governance is the hard part"],
            ],
            "GOOD FOR",
            "WATCH FOR",
            1,
          ),
        }),
    },
    {
      file: "blockchain-data-placement-on-chain-off-chain.webp",
      placement: 'H2 "Data Placement and Privacy"',
      alt: "Data placement: balances, ownership and positions on-chain with an indexed copy off-chain; business rules in contracts; personal data never on-chain, at most a salted hash, kept in an encrypted database that can be deleted; documents stored off-chain with a hash on-chain; analytics in a warehouse fed by the indexer",
      svg: () =>
        frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "Personal data never goes on-chain. A salted hash is the most it leaves behind.",
          body: rowsTable(
            [
              ["Balances, ownership", "Yes", "Indexed copy for queries"],
              ["Business rules", "In contracts", "Docs and tests"],
              ["Personal data", "Never; at most a salted hash", "Encrypted, deletable database"],
              ["Documents, media", "Hash or content ID", "IPFS, Arweave or storage"],
              ["Analytics", "No", "Warehouse fed by the indexer"],
            ],
            "ON-CHAIN",
            "OFF-CHAIN",
            2,
          ),
        }),
    },
    {
      file: "blockchain-admin-signing-flow.webp",
      placement: 'H2 "Wallets, Accounts and Keys"',
      alt: "Admin signing flow: a change is proposed, each signer decodes and simulates it on an independent tool, hardware signers in a multisig approve it, it waits in a timelock while monitoring alerts on the queued change, and only then executes; a guardian can only pause",
      svg: () =>
        frame({
          kicker: K,
          title: "How a privileged change should reach the chain",
          subtitle: "A multisig is only as safe as what signers check before they sign.",
          body:
            timeline(
              [
                { kicker: "PROPOSE", title: "Change drafted", sub: "Upgrade or parameter" },
                { kicker: "VERIFY", title: "Decode, simulate", sub: "On an independent tool", accent: true },
                { kicker: "APPROVE", title: "Multisig", sub: "Hardware signers" },
                { kicker: "WAIT", title: "Timelock", sub: "Users can exit" },
                { kicker: "WATCH", title: "Monitoring", sub: "Alerts on the queue" },
                { kicker: "EXECUTE", title: "On-chain", sub: "Guardian can only pause" },
              ],
              { y: 420, cardH: 170 },
            ),
        }),
    },
    {
      file: "blockchain-infrastructure-defaults.webp",
      placement: 'H2 "Indexing, RPC and Infrastructure"',
      alt: "Infrastructure defaults: at least two independent RPC providers with health-checked failover; dedicated or archive nodes only for throughput, trace calls, latency or compliance; a subgraph or a self-hosted indexer such as Ponder, Envio or SQD; content-addressed storage with hashes on-chain; monitoring with OpenZeppelin Monitor, Tenderly or Hypernative after Defender's shutdown in July 2026",
      svg: () => {
        let body = board([
          { label: "READ AND WRITE", col: C.amber, accent: true, items: [["Two or more RPC providers", "Health-checked failover; integrity, not only uptime"], ["Dedicated nodes when needed", "Throughput, trace, latency or compliance"]] },
          { label: "DATA", col: C.blue, items: [["Indexer", "Subgraph, or Ponder, Envio, SQD"], ["Storage", "IPFS or Arweave with hashes on-chain"]] },
          { label: "OPERATIONS", col: C.green, items: [["Monitoring", "OpenZeppelin Monitor, Tenderly, Hypernative"], ["Runbooks", "Pause, rotate keys, fail over"]] },
        ], 210, 180);
        body += text(80, 730, "OpenZeppelin Defender shut down on 1 July 2026. The Graph's hosted service ended on 12 June 2024.", { size: 17, fill: C.muted, maxWidth: 1440 });
        body += text(80, 775, "100,000 simple RPC calls a day costs about $40 a month on a pay-as-you-go plan. Size by throughput, not calls.", { size: 19, fill: C.text, maxWidth: 1440 });
        return frame({ kicker: K, title: "Indexing, RPC and infrastructure defaults", body });
      },
    },
    {
      file: "blockchain-architecture-deliverables.webp",
      placement: 'H2 "What You Receive"',
      alt: "Architecture deliverables: architecture decision records, C4 system diagrams, a STRIDE threat model, a data map, a key and role matrix, an infrastructure plan with costs, a test and audit plan, and a build plan with an estimate",
      svg: () => {
        let body = board([
          { label: "DECISIONS", col: C.amber, accent: true, items: [["Decision records", "Context, options, reasons"], ["C4 diagrams", "Context, containers, components"]] },
          { label: "RISK", col: C.blue, items: [["Threat model", "Trust boundaries, STRIDE"], ["Key and role matrix", "Holder, threshold, delay"]] },
          { label: "DELIVERY", col: C.green, items: [["Data map and infra plan", "Where data lives; monthly costs"], ["Test, audit and build plan", "Invariants, scope, estimate"]] },
        ], 210, 180);
        body += text(80, 760, "Written so another team, an auditor or a board can use them.", { size: 19, fill: C.text, maxWidth: 1440 });
        return frame({ kicker: K, title: "What you receive", body });
      },
    },
    {
      file: "blockchain-architecture-frame-method.webp",
      placement: 'H2 "The FRAME Delivery Method"',
      alt: "Five-stage architecture delivery: frame requirements; risks and threat model; architecture options with decision records; model and prove the riskiest parts; execution plan with test, audit and build estimate",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages from requirements to build plan",
          body: timeline(
            [
              { kicker: "3–5 DAYS", title: "Frame", sub: "Goals, assets, constraints" },
              { kicker: "3–5 DAYS", title: "Risks", sub: "Threats, privileged roles" },
              { kicker: "1–3 WEEKS", title: "Architecture options", sub: "Decision records, C4", accent: true },
              { kicker: "1–2 WEEKS", title: "Model and prove", sub: "Prototypes, cost model" },
              { kicker: "3–5 DAYS", title: "Execution plan", sub: "Test, audit, estimate" },
            ],
            { y: 420, cardH: 170 },
          ),
        }),
    },
    {
      file: "og-blockchain-architecture-design.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain architecture design: chain, data, keys, upgrades and infrastructure, documented before code",
      svg: () => {
        let body = text(80, 220, "Blockchain", { size: 54, weight: 700 });
        body += text(80, 286, "Architecture Design", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Chain · Data · Keys · Upgrades", { size: 22, fill: C.muted });
        ["Decide", "Threat-model", "Plan"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 1 });
        });
        body += stack(
          [
            { title: "Client and wallets", titleSize: 18 },
            { title: "Contracts", titleSize: 18, accent: true },
            { title: "Keys and operations", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30 },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
