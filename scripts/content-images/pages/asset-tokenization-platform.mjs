import {
  C,
  frame,
  box,
  arrow,
  text,
  timeline,
  pill,
  rect,
  path,
  sequence,
  numCircle,
} from "../lib.mjs";

const K = "Asset Tokenization Platform";

/** Coloured status tag (green on-chain, blue off-chain, amber hybrid). */
const TAG = {
  on: [C.green, "rgba(52,211,153,0.12)"],
  off: [C.blue, "rgba(96,165,250,0.12)"],
  hy: [C.amber, C.amberDim],
  red: [C.red, "rgba(248,113,113,0.12)"],
};
function tag(x, y, label, kind, o = {}) {
  const [color, fill] = TAG[kind];
  return pill(x, y, label, { size: o.size ?? 13, color, fill, w: o.w, anchor: o.anchor });
}
const tagW = (label, size = 13) => label.length * size * 0.62 + 30;

export default {
  slug: "asset-tokenization-platform",
  contentDir: "asset-tokenization-platform-seo",
  images: [
    // 1. HERO
    {
      file: "asset-tokenization-platform-development-hero.webp",
      placement: "Hero (under the H1 “Asset Tokenization Platform Development Company”)",
      alt: "Asset tokenization platform linking legal structure, verified investors, compliance rules, ownership register and cash flows",
      svg: () => {
        let body = "";
        body += text(80, 262, "Not just a token.", { size: 42, weight: 700 });
        body += text(80, 314, "A whole platform.", {
          size: 42,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          364,
          "Five parts that must stay in agreement for the life of the asset.",
          { size: 19, fill: C.muted, maxWidth: 520, lh: 27 },
        );
        body += text(80, 460, "ASSET CLASSES", {
          size: 13,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        const classes = [
          "Real estate",
          "Fund interests",
          "Private credit",
          "Commodities",
          "Infrastructure",
        ];
        classes.forEach((c, i) => {
          const col = i % 2,
            r = Math.floor(i / 2);
          body += box(80 + col * 260, 482 + r * 74, 240, 58, {
            title: c,
            titleSize: 18,
            pad: 12,
          });
        });
        body += text(
          80,
          760,
          "We build the software. Counsel and licensed partners keep their roles.",
          { size: 16, fill: C.muted, maxWidth: 500, lh: 23 },
        );
        // hub
        body += box(950, 450, 280, 130, {
          kicker: "ONE SYSTEM",
          title: "Tokenization platform",
          titleSize: 23,
          accent: true,
        });
        const nodes = [
          [950, 222, 280, 100, "Legal structure", "SPV, fund or note issuer"],
          [660, 465, 222, 100, "Verified investors", "KYC, AML, eligibility"],
          [1298, 465, 222, 100, "Compliance rulebook", "Enforced on every transfer"],
          [700, 680, 300, 100, "Ownership register", "Chain and books reconciled"],
          [1180, 680, 300, 100, "Cash-flow engine", "Distributions, redemptions"],
        ];
        nodes.forEach(([x, y, w, h, t, s]) => {
          body += box(x, y, w, h, { title: t, sub: s, titleSize: 19, subSize: 15, pad: 12 });
        });
        body += arrow(1090, 328, 1090, 444, { both: true });
        body += arrow(888, 515, 944, 515, { both: true });
        body += arrow(1236, 515, 1292, 515, { both: true });
        body += arrow(1010, 586, 900, 674, { both: true });
        body += arrow(1170, 586, 1290, 674, { both: true });
        return frame({
          kicker: K,
          title: "Asset tokenization platform development",
          body,
        });
      },
    },
    // 2. SEVEN LAYERS
    {
      file: "asset-tokenization-platform-architecture.webp",
      placement: "Under H2 “What an Asset Tokenization Platform Actually Does”",
      alt: "Seven-layer asset tokenization platform architecture from legal structure and identity to contracts, registers and APIs",
      svg: () => {
        const layers = [
          ["1. Asset and legal", "SPV, fund or note issuer · offering documents · valuations · title and custody agreements", "OFF-CHAIN · HASHES ON-CHAIN", "off"],
          ["2. Identity and eligibility", "KYC/KYB · AML and sanctions screening · accreditation · tax forms · eligibility claims", "CLAIMS ON-CHAIN", "hy"],
          ["3. Token and compliance contracts", "Permissioned token · identity registry · compliance modules · agent roles · factory", "ON-CHAIN", "on"],
          ["4. Register and records", "Cap table · transfer-agent interface · event indexer · reconciliation jobs", "HYBRID", "hy"],
          ["5. Servicing", "Distributions · NAV updates · subscriptions · redemptions · corporate actions · reporting", "HYBRID", "hy"],
          ["6. Custody and wallets", "Issuer and agent keys in MPC, HSM or multisig · custodial, MPC or smart-account wallets", "KEYS OFF · ACCOUNTS ON", "hy"],
          ["7. Channels and integrations", "Issuer, investor and admin portals · REST APIs and webhooks · payment rails · connectors", "OFF-CHAIN APPS", "off"],
        ];
        let body = "";
        const y0 = 172,
          h = 84,
          gap = 12;
        layers.forEach(([t, s, tg, kind], i) => {
          const y = y0 + i * (h + gap);
          body += rect(80, y, 1440, h, {
            fill: i === 2 ? "#1f2033" : C.card,
            stroke: i === 2 ? C.amber : C.stroke,
            sw: i === 2 ? 2 : 1.5,
            filter: i === 2 ? "glow" : undefined,
          });
          body += text(108, y + 36, t, { size: 22, weight: 600, fill: i === 2 ? C.amber : C.text });
          body += text(108, y + 64, s, { size: 16.5, fill: C.muted });
          const w = 280;
          body += tag(1520 - 28 - w, y + h / 2 - 14.5, tg, kind, { w });
        });
        return frame({
          kicker: K,
          title: "The token contract is one layer of seven",
          body,
        });
      },
    },
    // 3. ON-CHAIN / OFF-CHAIN
    {
      file: "tokenization-on-chain-off-chain-data.webp",
      placement: "Under H2 “What Lives On-Chain and What Stays Off-Chain”",
      alt: "Tokenization data map: personal data and legal documents stay off-chain; claims, hashes and balances go on-chain",
      svg: () => {
        let body = "";
        const lx = 80,
          rx = 980,
          cw = 540;
        body += tag(lx, 176, "OFF-CHAIN · ENCRYPTED, ACCESS-CONTROLLED", "off", { size: 14 });
        body += tag(rx, 176, "ON-CHAIN · SHARED LEDGER", "on", { size: 14 });
        const rows = [
          ["Personal data", "Passports, proof of address, accreditation evidence, tax forms", "claim only", "Eligibility claim", "“Passed KYC with provider X, valid until date Y”. No personal data"],
          ["Legal documents", "Offering memorandum, subscription agreements, SPV documents, valuations", "hash + URI", "Document hash and URI", "Proves which version applied at issuance"],
          ["Distribution and NAV calculations", "Owned by the fund administrator or servicer", "settle / publish", "Payments and NAV publication", "Makes payment and publication verifiable"],
        ];
        rows.forEach(([lt, ls, mid, rt, rs], i) => {
          const y = 236 + i * 128;
          body += box(lx, y, cw, 108, { title: lt, sub: ls, align: "left", pad: 24, titleSize: 21, subSize: 15.5, stroke: "rgba(96,165,250,0.45)" });
          body += arrow(lx + cw + 6, y + 54, rx - 8, y + 54, { label: mid, ly: -14, lsize: 16, lfill: C.amber });
          body += box(rx, y, cw, 108, { title: rt, sub: rs, align: "left", pad: 24, titleSize: 21, subSize: 15.5, stroke: "rgba(52,211,153,0.5)" });
        });
        const y4 = 236 + 3 * 128;
        body += box(lx, y4, cw, 108, {
          title: "Why keep it off-chain?",
          sub: "Personal data must stay erasable and confidential. Immutable public ledgers can't provide that",
          align: "left",
          pad: 24,
          titleSize: 21,
          subSize: 15.5,
          dash: "6 6",
        });
        body += box(rx, y4, cw, 108, {
          title: "Balances, transfers, freezes, locks",
          sub: "The part a shared ledger does best",
          align: "left",
          pad: 24,
          titleSize: 21,
          subSize: 15.5,
          accent: true,
        });
        body += rect(lx, 760, 1440, 62, { fill: C.amberDim, stroke: C.amber, dash: "7 6", r: 12 });
        body += text(800, 798, "The official register of holders is a legal decision, documented up front", {
          size: 19,
          weight: 600,
          anchor: "middle",
        });
        return frame({
          kicker: K,
          title: "What lives on-chain and what stays off-chain",
          body,
        });
      },
    },
    // 4. LIFECYCLE
    {
      file: "tokenized-asset-lifecycle.webp",
      placement: "Under H2 “The Tokenized Asset Lifecycle, End to End”",
      alt: "Nine-stage tokenized asset lifecycle from asset onboarding and issuance to distributions and redemption",
      svg: () => {
        const steps = [
          ["Asset onboarding", "Captures asset data, documents and valuations; hashes documents"],
          ["Legal structuring", "Stores the chosen structure as machine-readable configuration"],
          ["Token issuance", "Deploys token and compliance stack from audited templates"],
          ["Investor onboarding", "Identity, AML and eligibility checks; on-chain claims"],
          ["Subscription & allocation", "Collects subscriptions and payments; mints to eligible wallets"],
          ["Ownership records", "Indexes events, reconciles with the register, flags breaks"],
          ["Asset servicing", "Publishes NAV, valuations and reports; runs corporate actions"],
          ["Distributions", "Calculates entitlements at a record date; pays stablecoin or fiat"],
          ["Transfers, redemption, maturity", "Enforces transfer rules; redeems; burns tokens; final payments"],
        ].map(([title, sub], i) => ({ title, sub, accent: i >= 2 && i <= 4 }));
        let body = timeline(steps, { y: 470, alternate: true });
        const brk = (x1, x2, label, col) =>
          `<path d="M${x1},722 L${x1},736 L${x2},736 L${x2},722" stroke="${col}" stroke-width="2.5" fill="none"/>` +
          text((x1 + x2) / 2, 770, label, { size: 17, weight: 600, anchor: "middle", fill: col });
        body += brk(452, 860, "Stages 3–5: where most projects start", C.amber);
        body += brk(884, 1436, "Stages 6–9: where most operational work happens", C.blue);
        body += text(800, 822, "We design all nine stages before writing any contract code.", {
          size: 17,
          fill: C.muted,
          anchor: "middle",
        });
        return frame({
          kicker: K,
          title: "The tokenized asset lifecycle in nine stages",
          body,
        });
      },
    },
    // 5. ISSUANCE ARCHITECTURE
    {
      file: "erc-3643-token-issuance-architecture.webp",
      placement: "Under H2 “Token Issuance Architecture”",
      alt: "ERC-3643 issuance: factory deploys token, identity registry, trusted issuers, claim topics and modular compliance",
      svg: () => {
        let body = "";
        // roles
        body += box(500, 186, 450, 112, { kicker: "ROLE", title: "Owner", sub: "Configures the token · changes behind a timelock", titleSize: 21, subSize: 15, pad: 14 });
        body += box(1010, 186, 510, 112, { kicker: "ROLE", title: "Agents", sub: "Mint, burn, freeze, forced transfer, recovery, pause", titleSize: 21, subSize: 15, pad: 14 });
        body += arrow(690, 302, 690, 354, { label: "configures", lx: 52, ly: 4 });
        body += path([[1265, 302], [1265, 328], [830, 328], [830, 354]]);
        body += text(1050, 320, "operate", { size: 15, fill: C.muted, anchor: "middle", weight: 500 });
        // left column
        body += box(80, 186, 340, 112, { title: "Approved asset configuration", sub: "Structured asset data drives deployment", titleSize: 19, subSize: 15, pad: 14 });
        body += arrow(250, 302, 250, 356);
        body += box(80, 360, 340, 150, { kicker: "FACTORY PATTERN", title: "Token factory", sub: "Audited templates deployed per asset with parameters, not rewritten", titleSize: 21, subSize: 15, pad: 16 });
        body += arrow(424, 435, 494, 435, { label: "deploys", ly: -12 });
        // token
        body += box(500, 360, 380, 150, { kicker: "ERC-3643", title: "Token contract", sub: "ERC-20 compatible · checks registry and compliance before every transfer", accent: true, titleSize: 23, subSize: 15, pad: 18 });
        // compliance
        body += arrow(886, 435, 974, 435, { label: "canTransfer", ly: -12 });
        body += box(980, 360, 540, 150, { title: "Modular compliance contract", sub: "Holds the offering's rules as pluggable modules", titleSize: 21, subSize: 15.5 });
        body += rect(980, 536, 540, 150, { fill: "rgba(21,31,54,0.55)", dash: "6 6" });
        body += text(1004, 568, "RULE MODULES", { size: 13, weight: 700, fill: C.amber, ls: 2 });
        const mods = [["Country restrictions", "Max balance"], ["Holder caps", "Lock-ups", "Transfer limits"]];
        mods.forEach((r, ri) => {
          let x = 1004;
          r.forEach((m) => {
            const w = tagW(m, 15);
            body += pill(x, 588 + ri * 46, m, { size: 15, w });
            x += w + 12;
          });
        });
        body += arrow(1250, 514, 1250, 532, { sw: 2 });
        // identity side
        body += arrow(690, 514, 690, 596, { label: "isVerified", lx: 50, ly: 4 });
        body += box(500, 600, 380, 190, { title: "Identity registry + storage", sub: "Maps each wallet to an on-chain identity. Shared storage: verified once, hold many assets", titleSize: 20, subSize: 15, pad: 18 });
        body += box(80, 560, 340, 110, { title: "Trusted issuers registry", sub: "Which KYC providers or agents may sign which claims", titleSize: 18.5, subSize: 14.5, pad: 14 });
        body += box(80, 690, 340, 110, { title: "Claim topics registry", sub: "Which claims each token requires", titleSize: 18.5, subSize: 14.5, pad: 14 });
        body += arrow(496, 640, 424, 615, { color: C.muted, sw: 2 });
        body += arrow(496, 750, 424, 745, { color: C.muted, sw: 2 });
        // warning
        body += box(980, 710, 540, 90, { title: "Attach compliance modules before the first mint", sub: "Modules only count activity after they are attached", titleSize: 18, subSize: 15, stroke: "rgba(248,113,113,0.6)", fill: "#1d1a2a", pad: 14 });
        return frame({
          kicker: K,
          title: "What gets deployed for an ERC-3643 token",
          body,
        });
      },
    },
    // 6. TOKEN STANDARDS
    {
      file: "security-token-standards-erc-3643-erc-1400-comparison.webp",
      placement: "Under H2 “Choosing a Token Standard: ERC-3643, ERC-1400, ERC-20 and Newer Options”",
      alt: "Security token standards compared: ERC-3643, ERC-1400, ERC-20, ERC-7943, ERC-7540 and ERC-721/1155 status and best fit",
      svg: () => {
        const cards = [
          ["ERC-3643 (T-REX)", "Final", "on", "Regulated securities where every holder must be verified", "More contracts to operate; investors need an on-chain identity", true],
          ["ERC-1400 family", "Never finalized", "red", "Partitions within one token: tranches, share classes", "Implementations differ; a design pattern, not interoperability"],
          ["ERC-20 (plain)", "Final", "on", "Settlement assets such as stablecoins; non-security tokens", "No identity, transfer rules or recovery. Not for securities alone"],
          ["ERC-7943 (uRWA)", "Final", "on", "A common interface DeFi protocols and venues can query", "Interface only; defines no identity or rules"],
          ["ERC-7540", "Final", "on", "Fund units with dealing cycles, NAV strikes, redemption queues", "Fulfilment logic and NAV source are yours to secure"],
          ["ERC-721 / ERC-1155", "Final", "on", "Single indivisible assets, per-property series, receipts", "No compliance built in; pair with allow-lists or ERC-7943"],
        ];
        let body = "";
        body += rect(80, 176, 1440, 62, { fill: C.amberDim, stroke: C.amber, r: 12 });
        body += text(104, 215, "OUR DEFAULT", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        body += text(250, 215, "ERC-3643 for regulated securities on EVM · ERC-7540 for fund dealing · ERC-7943 where DeFi integration matters", { size: 18, weight: 600 });
        const w = 460,
          h = 268,
          g = 30;
        cards.forEach(([name, st, kind, fit, watch, acc], i) => {
          const x = 80 + (i % 3) * (w + g),
            y = 262 + Math.floor(i / 3) * (h + 24);
          body += rect(x, y, w, h, {
            fill: acc ? "#1f2033" : C.card,
            stroke: acc ? C.amber : C.stroke,
            sw: acc ? 2 : 1.5,
            filter: acc ? "glow" : undefined,
          });
          body += text(x + 24, y + 46, name, { size: 24, weight: 700, fill: acc ? C.amber : C.text });
          const tw = tagW(st, 13);
          body += tag(x + w - 24 - tw, y + 24, st, kind, { w: tw });
          body += text(x + 24, y + 92, "BEST FIT", { size: 12.5, weight: 700, fill: C.green, ls: 2 });
          body += text(x + 24, y + 118, fit, { size: 16.5, maxWidth: w - 48, lh: 22 });
          body += text(x + 24, y + 184, "WATCH OUT FOR", { size: 12.5, weight: 700, fill: C.red, ls: 2 });
          body += text(x + 24, y + 210, watch, { size: 16, maxWidth: w - 48, fill: C.muted, lh: 22 });
        });
        return frame({
          kicker: K,
          title: "Choosing a token standard for tokenized assets",
          body,
        });
      },
    },
    // 7. TRANSFER FLOW
    {
      file: "erc-3643-permissioned-transfer-flow.webp",
      placement: "Under H2 “Permissioned Transfers and Compliance Rules”",
      alt: "ERC-3643 permissioned transfer: token checks isVerified and canTransfer before balances update, or the transfer reverts",
      svg: () => {
        const parts = [
          { id: "s", label: "Sender", sub: "or a venue or agent" },
          { id: "t", label: "Token contract", sub: "ERC-3643", accent: true },
          { id: "i", label: "Identity registry", sub: "On-chain identities" },
          { id: "c", label: "Compliance contract", sub: "Rule modules" },
        ];
        const msgs = [
          { from: "s", to: "t", label: "transfer(to, amount)" },
          { from: "t", to: "i", label: "isVerified(receiver)" },
          { from: "i", self: true, label: "Claims present, trusted, unexpired?" },
          { from: "i", to: "t", label: "verified", dash: "6 5", color: C.green, lcolor: C.green },
          { from: "t", to: "c", label: "canTransfer(from, to, amount)" },
          { from: "c", self: true, label: "Runs each attached module" },
          { from: "c", to: "t", label: "allowed", dash: "6 5", color: C.green, lcolor: C.green },
          { from: "t", self: true, label: "Balances update", color: C.green },
          { from: "t", to: "c", label: "Records transfer: counters stay accurate" },
        ];
        let body = sequence(parts, msgs, { y: 172, rowH: 56 });
        body += rect(80, 790, 820, 44, { fill: "rgba(248,113,113,0.1)", stroke: "rgba(248,113,113,0.6)", r: 10 });
        body += text(102, 818, "If any check fails, the transfer reverts and nothing changes.", { size: 17, weight: 600, fill: C.red });
        return frame({
          kicker: K,
          title: "How a permissioned transfer is checked",
          body,
        });
      },
    },
    // 8. DISTRIBUTIONS
    {
      file: "tokenized-asset-distribution-payment-flow.webp",
      placement: "Under H3 “Distributions” (in “Distributions, Corporate Actions and Redemptions”)",
      alt: "Tokenized asset distributions: record-date snapshot, off-chain calculation, approval, then push, claim, reinvest or fiat",
      svg: () => {
        let body = "";
        const top = [
          ["Record-date snapshot", "Checkpointed balances or an indexer snapshot at a block or timestamp"],
          ["Off-chain calculation", "Net of fees, withholding and reserves"],
          ["Approval", "By the issuer or administrator"],
        ];
        top.forEach(([t, s], i) => {
          const x = 80 + i * 500;
          body += numCircle(x + 30, 248, i + 1, { r: 18 });
          body += box(x + 62, 188, 378, 120, { title: t, sub: s, titleSize: 20, subSize: 15, align: "left", pad: 20, accent: i === 2 });
          if (i < 2) body += arrow(x + 444, 248, x + 494, 248);
        });
        // bus
        const cx = [252, 617, 982, 1347];
        body += path([[1251, 312], [1251, 356]], { noHead: true });
        body += `<line x1="${cx[0]}" y1="356" x2="${cx[3]}" y2="356" stroke="${C.amberSoft}" stroke-width="2.5"/>`;
        cx.forEach((x) => (body += arrow(x, 356, x, 396)));
        const methods = [
          ["Push", "Contract pays each holder in batches", "Suits small holder bases", "One failing recipient can stall a batch: needs retry and skip"],
          ["Pull (claim)", "Merkle root of entitlements published; holders claim with a proof", "Scales to large holder bases", "Claimants pay gas; eligibility re-checked at claim"],
          ["Reinvestment", "New tokens minted instead of paying cash", "Used by some tokenized money-market funds", "Requires minting to eligible holders"],
          ["Fiat", "Paid through the paying agent's bank rails", "Platform provides the entitlement file", "Plus reconciliation of payments"],
        ];
        methods.forEach(([t, how, good, note], i) => {
          const x = 80 + i * 365;
          body += rect(x, 400, 345, 290, { fill: C.card });
          body += text(x + 22, 442, t, { size: 22, weight: 700, fill: C.amber });
          body += text(x + 22, 478, how, { size: 16, maxWidth: 300, lh: 22 });
          body += text(x + 22, 556, good, { size: 15.5, maxWidth: 300, fill: C.green, lh: 21 });
          body += text(x + 22, 618, note, { size: 15, maxWidth: 300, fill: C.muted, lh: 21 });
        });
        body += text(80, 738, "WATCH OUT FOR", { size: 13, weight: 700, fill: C.red, ls: 2 });
        ["Stablecoin issuer blacklists", "Frozen wallets", "Rounding dust", "Withholding tax by jurisdiction"].forEach((w, i) => {
          const tw = tagW(w, 15);
          const xs = [80, 368, 556, 762];
          body += tag(xs[i], 756, w, "red", { size: 15, w: tw });
        });
        return frame({
          kicker: K,
          title: "How distributions reach token holders",
          body,
        });
      },
    },
    // 9. WHO DOES WHAT
    {
      file: "tokenization-regulatory-roles-who-does-what.webp",
      placement: "Under H3 “Who does what” (in “Regulation: What Software Can and Cannot Do”)",
      alt: "Who does what in a tokenization project: counsel, broker-dealer, transfer agent, custodian, venue and the software builder",
      svg: () => {
        const rows = [
          ["Legal structure and offering exemption", "Securities counsel", "Implements the resulting rules"],
          ["Issuing and offering the securities", "The issuer, often with a placement agent", "Builds the issuance software"],
          ["Soliciting investors, effecting transactions", "Registered broker-dealer (or funding portal for Reg CF)", "Integrates their workflows"],
          ["Investor verification (KYC/AML, accreditation)", "Licensed operator, issuer or verification provider", "Integrates providers, records results"],
          ["Official securityholder record", "Transfer agent or registrar, or the issuer where permitted", "Builds register software and interfaces"],
          ["Custody of investors' assets", "Qualified custodian, broker-dealer, bank or trust company", "Integrates custody platforms"],
          ["Organised secondary trading", "Licensed venue (ATS, MTF, recognised market operator)", "Builds venue connectivity"],
          ["Building and maintaining the platform", "ClickMasters", "Our service"],
        ];
        const cols = [80, 620, 1160];
        let body = "";
        ["FUNCTION", "WHO PERFORMS IT", "CLICKMASTERS' ROLE"].forEach((h, i) =>
          (body += text(cols[i] + 22, 192, h, { size: 14, weight: 700, fill: C.amber, ls: 2 })),
        );
        rows.forEach(([f, who, role], r) => {
          const y = 210 + r * 76;
          const last = r === rows.length - 1;
          body += rect(80, y, 1440, 66, {
            fill: last ? "#1f2033" : r % 2 ? "rgba(21,31,54,0.4)" : "rgba(21,31,54,0.8)",
            stroke: last ? C.amber : "transparent",
            sw: 2,
            r: 12,
          });
          body += text(cols[0] + 22, y + 33, f, { size: 18, weight: 600, maxWidth: 500, vcenter: true, lh: 22 });
          body += text(cols[1] + 22, y + 33, who, { size: 17, maxWidth: 500, vcenter: true, lh: 22, fill: last ? C.amber : C.text, weight: last ? 700 : 400 });
          body += text(cols[2] + 22, y + 33, role, { size: 17, maxWidth: 330, vcenter: true, lh: 22, fill: last ? C.text : C.muted, weight: last ? 700 : 400 });
        });
        return frame({
          kicker: K,
          title: "Who does what in a regulated tokenization project",
          body,
        });
      },
    },
    // 10. OG
    {
      file: "og-asset-tokenization-platform-development.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Asset tokenization platform development by ClickMasters: ERC-3643 tokens, KYC, registers and distributions",
      svg: () => {
        let body = text(80, 236, "Asset Tokenization", { size: 54, weight: 700 });
        body += text(80, 302, "Platform Development", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 356, "ERC-3643 tokens · KYC · Registers · Distributions", { size: 21, fill: C.muted });
        ["Real estate", "Funds", "Private credit"].forEach(
          (l, i) => (body += box(80 + i * 196, 404, 180, 60, { title: l, titleSize: 18, accent: i === 0, pad: 10 })),
        );
        const layers = ["Asset and legal", "Identity and eligibility", "Token and compliance", "Register and records", "Servicing", "Custody and wallets", "Channels and APIs"];
        layers.forEach((l, i) => {
          const y = 120 + i * 58;
          body += rect(790, y, 330, 48, {
            fill: i === 2 ? "#1f2033" : C.card,
            stroke: i === 2 ? C.amber : C.stroke,
            sw: i === 2 ? 2 : 1.5,
            r: 10,
          });
          body += text(810, y + 31, `${i + 1}`, { size: 16, weight: 700, fill: C.amber });
          body += text(838, y + 31, l, { size: 17, weight: 600, fill: i === 2 ? C.amber : C.text });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
