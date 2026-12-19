// Generates one 4K cover image per case study (public/images/case-studies/<slug>.webp
// plus a -1920 copy). Usage: node scripts/content-images/case-studies.mjs
// Layout keeps text inside a safe area so the 16:8 hero and 16:10 card crops
// (object-cover) never cut it.
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { C, frame, box, text, pill, arrow } from "./lib.mjs";
import { writeAvifVariants, writeWebpFallback } from "./avif.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const outDir = path.join(root, "public", "images", "case-studies");

// [slug, tag, headline (\n for 2 lines), flow steps, metrics [value, label]]
const studies = [
  ["case-study-defi-protocol-launch-arbitrum", "DeFi · Arbitrum", "Yield vault launch\non Arbitrum",
    ["Vault contracts", "External audit", "3-of-5 Safe", "Mainnet"], [["ERC-4626", "vault standard"], ["3-of-5", "Safe governance"], ["48-hour", "upgrade timelock"]]],
  ["case-study-tokenized-real-estate-fund", "Real estate · Tokenization", "Tokenized multifamily\nfund under Reg D",
    ["KYC onboarding", "Security token", "Cap table", "Rent payouts"], [["Reg D", "506(c) offering"], ["KYC", "investor onboarding"], ["On-chain", "cap table"]]],
  ["case-study-nft-loyalty-program-retail", "Retail · NFT loyalty", "NFT loyalty for a\n14-location restaurant group",
    ["Customer wallet", "Loyalty NFT", "Visit check-in", "Rewards"], [["ERC-1155", "three loyalty tiers"], ["Social login", "no seed phrase"], ["Polygon", "low-fee network"]]],
  ["case-study-blockchain-settlement-financial-services", "Financial services · Settlement", "Cross-border settlement\nfor a payments firm",
    ["Payment order", "Fabric network", "USDC on Polygon", "Receiving bank"], [["Fabric", "permissioned ledger"], ["USDC", "settlement leg"], ["Illustrative", "scenario"]]],
  ["case-study-real-estate-tokenization", "Real estate · Tokenization", "Mixed-use property\ntokenized under Reg D",
    ["Investor KYC", "Security token", "Subscription", "USDC payouts"], [["Security token", "single property"], ["KYC", "investor onboarding"], ["USDC", "distributions"]]],
  ["case-study-supply-chain-blockchain-pharma", "Supply chain · Pharma", "DSCSA lot-level\ntraceability",
    ["Manufacturer", "Distributor", "Pharmacy", "FDA query"], [["DSCSA", "lot-level records"], ["Fabric", "permissioned"], ["Recall", "drill built in"]]],
  ["case-study-smart-contract-escrow-real-estate", "Real estate · Smart contracts", "Smart contract escrow\nfor commercial real estate",
    ["Buyer deposit", "Escrow contract", "Conditions met", "Release funds"], [["Escrow", "smart contract"], ["Conditions", "checked on-chain"], ["CRE", "transactions"]]],
  ["case-study-gamefi-tokenomics-bear-market", "GameFi · Tokenomics", "Dual-token economy\nfor a mobile RPG",
    ["Play rewards", "Utility token", "Compulsory sinks", "Governance token"], [["Dual-token", "economy"], ["Compulsory", "token sinks"], ["Stress-tested", "bear-market design"]]],
  ["case-study-stablecoin-payroll-protocol", "Financial services · Payroll", "USDC payroll for\ninternational contractors",
    ["Payroll file", "Batch contract", "USDC on chain", "Contractor wallet"], [["USDC", "contractor payroll"], ["Batch", "one-transaction pay run"], ["Illustrative", "scenario"]]],
  ["case-study-defi-lending-protocol", "DeFi · Lending", "Lending protocol\non Arbitrum",
    ["Economic model", "Stress tests", "Audit", "Staged launch"], [["Stress tests", "before launch"], ["Audit", "recommended pre-launch"], ["Staged", "launch caps"]]],
  ["case-study-blockchain-government-procurement", "Government · Procurement", "Procurement audit trail\non Hyperledger Fabric",
    ["Bid submitted", "Sealed on ledger", "Evaluation", "Auditor view"], [["Sealed bids", "on the ledger"], ["Auditor", "read-only view"], ["Fabric", "permissioned"]]],
  ["case-study-supply-chain-transparency-coffee", "Supply chain · Coffee", "Single-origin coffee\ntraceability",
    ["Farm lot", "Roaster", "Origin registry", "QR on the bag"], [["QR", "consumer check"], ["Origin", "per lot"], ["Polygon", "low-fee network"]]],
  ["case-study-nft-ticketing-music-festival", "Entertainment · NFT ticketing", "NFT tickets for a\nmusic festival",
    ["Primary sale", "ERC-1155 ticket", "Resale market", "Gate scan"], [["ERC-1155", "tickets"], ["Royalty", "on resale"], ["Resale cap", "anti-scalping"]]],
  ["case-study-cross-border-payment-blockchain", "Financial services · Payments", "US–Philippines\npayment rail",
    ["US payer", "USDC on Polygon", "Local off-ramp", "Contractor"], [["USDC", "on Polygon"], ["Local", "off-ramp partner"], ["Illustrative", "scenario"]]],
  ["case-study-luxury-goods-authentication-blockchain", "Luxury goods · Authentication", "Digital passport for\nleather goods",
    ["NFC chip", "Passport NFT", "Owner transfer", "Resale check"], [["NFC + NFT", "per item"], ["Owner", "transfer record"], ["Resale", "authenticity check"]]],
  ["case-study-carbon-credit-tokenization", "Climate · Tokenization", "Carbon credit registry\nwith on-chain retirement",
    ["Verification", "ERC-1155 credit", "Trading", "Retirement"], [["ERC-1155", "credits"], ["On-chain", "retirement"], ["Registry", "verification link"]]],
  ["case-study-clinical-trial-blockchain", "Healthcare · Clinical trials", "21 CFR Part 11\naudit trails",
    ["Trial site", "Data capture", "Fabric ledger", "FDA request"], [["Part 11", "audit trail design"], ["Fabric", "permissioned"], ["PHI", "kept off-chain"]]],
  ["case-study-manufacturing-supply-chain-blockchain", "Supply chain · Automotive", "Parts traceability\nacross a supplier network",
    ["Supplier", "Fabric network", "Manufacturer", "Auditor"], [["Fabric", "shared supplier ledger"], ["Part-level", "trace records"], ["Auditor", "read access"]]],
  ["case-study-defi-yield-aggregator", "DeFi · Yield", "Yield aggregator\non Arbitrum",
    ["Deposits", "Strategies", "Harvest", "Compounding"], [["Strategies", "pluggable"], ["Harvest", "race condition tested"], ["Audit", "recommended pre-launch"]]],
  ["case-study-token-launch-dao-governance", "DeFi · Token launch", "Governance token\nlaunch and DAO",
    ["Tokenomics", "Vesting", "Airdrop", "Governance"], [["Vesting", "on-chain schedules"], ["Airdrop", "sybil filtering"], ["DAO", "governance"]]],
];

function svgFor([, tag, headline, flow, metrics], i) {
  const X0 = 150, X1 = 1450; // safe area
  let body = pill(X0, 120, tag.toUpperCase(), { size: 15, w: 520, ls: 2 });
  headline.split("\n").forEach((l, k) => {
    body += text(X0, 236 + k * 62, l, { size: 52, weight: 700, fill: k ? C.amber : C.text });
  });
  // Flow
  const n = flow.length, gap = 56, w = (X1 - X0 - gap * (n - 1)) / n, y = 380, h = 108;
  flow.forEach((s, k) => {
    const x = X0 + k * (w + gap);
    body += box(x, y, w, h, { title: s, titleSize: 22, accent: k === 0 });
    if (k < n - 1) body += arrow(x + w + 6, y + h / 2, x + w + gap - 6, y + h / 2);
  });
  // Metrics
  const mw = (X1 - X0 - 40) / 3;
  metrics.forEach(([v, l], k) => {
    body += box(X0 + k * (mw + 20), 560, mw, 170, { title: v, sub: l, titleSize: 44, subSize: 19, stroke: k === 0 ? C.amber : undefined });
  });
  return frame({ body, brandInset: 70 });
}

await fs.mkdir(outDir, { recursive: true });
for (const [i, s] of studies.entries()) {
  const svg = svgFor(s, i);
  for (const [width, suffix] of [[3840, ""], [1920, "-1920"]]) {
    await sharp(Buffer.from(svg), { density: 96 * (width / 1600) })
      .resize(width, Math.round((width * 900) / 1600))
      .webp({ lossless: true, effort: 6 })
      .toFile(path.join(outDir, `${s[0]}${suffix}.webp`));
  }
  // AVIF copies and the near-lossless -1280 WebP the cover component serves.
  await writeAvifVariants(path.join(outDir, `${s[0]}.webp`), { force: true });
  await writeWebpFallback(path.join(outDir, `${s[0]}.webp`), { force: true });
  // Social share image (1200x630): headline and the first two figures.
  const [, tag, headline, , metrics] = s;
  let og = pill(80, 150, tag.toUpperCase(), { size: 14, w: 460, ls: 2 });
  headline.split("\n").forEach((l, k) => {
    og += text(80, 250 + k * 56, l, { size: 46, weight: 700, fill: k ? C.amber : C.text });
  });
  metrics.slice(0, 2).forEach(([v, l], k) => {
    og += box(80 + k * 360, 400, 340, 130, { title: v, sub: l, titleSize: 34, subSize: 16, accent: k === 0 });
  });
  await sharp(Buffer.from(frame({ w: 1200, h: 630, kicker: "Illustrative case study", body: og })))
    .resize(1200, 630)
    .webp({ quality: 82, effort: 6, smartSubsample: true })
    .toFile(path.join(outDir, `og-${s[0]}.webp`));
  const kb = ((await fs.stat(path.join(outDir, `${s[0]}.webp`))).size / 1024).toFixed(0);
  console.log(`${s[0]}.webp 3840x2160 ${kb} KB`);
}
