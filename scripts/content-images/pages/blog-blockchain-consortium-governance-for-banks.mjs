import { C, frame, box, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/blockchain-consortium-governance-for-banks
// Images are written to public/images/blogs/blockchain-consortium-governance-for-banks/.
const K = "Guide · Blockchain Consortium Governance for Banks";

export default {
  slug: "blogs/blockchain-consortium-governance-for-banks",
  contentDir: "blog-blockchain-consortium-governance-for-banks-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-consortium-governance-for-banks-hero.webp",
      placement: "Hero",
      alt: "Blockchain consortium governance for banks: several member banks share one network through a governing body that sets decision rights, membership, validator, upgrade, privacy, incident and exit rules, while each bank stays accountable to its own supervisor",
      svg: () => {
        let body = "";
        body += text(80, 220, "Blockchain consortium", { size: 54, weight: 700 });
        body += text(80, 286, "governance for banks", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 344, "Operating models, decision rights", { size: 23, fill: C.muted });
        body += text(80, 376, "and risk controls for shared networks", { size: 23, fill: C.muted });
        ["Decision rights", "Validators", "Upgrades", "Exit planning"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 440 + Math.floor(i / 2) * 56, l, { size: 15, w: 280 });
        });
        body += text(80, 680, "Accountability stays with each bank.", { size: 19, fill: C.muted });
        body += rect(930, 170, 520, 110, { r: 16, fill: "#1f2033", stroke: C.amber, sw: 2 });
        body += text(960, 220, "Governing body", { size: 26, weight: 700, fill: C.amber });
        body += text(960, 254, "Rulebook · votes · changes", { size: 18, fill: C.muted });
        body += rect(930, 380, 520, 90, { r: 16, fill: C.card, stroke: C.blue, sw: 2 });
        body += text(960, 435, "Shared ledger", { size: 25, weight: 700 });
        body += `<path d="M 1190 282 l 0 96" stroke="${C.amber}" stroke-width="2.5" stroke-dasharray="4 5"/>`;
        ["Bank A", "Bank B", "Bank C"].forEach((b, i) => {
          const x = 900 + i * 200;
          body += rect(x, 580, 170, 120, { r: 14, fill: C.card });
          body += text(x + 30, 630, b, { size: 22, weight: 700 });
          body += text(x + 30, 666, "Own supervisor", { size: 14, fill: C.muted });
          body += `<path d="M ${x + 85} 578 L 1190 472" stroke="${C.muted}" stroke-width="2" stroke-dasharray="4 5"/>`;
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Operating models
    {
      file: "bank-blockchain-network-operating-models.webp",
      placement: 'H2 "Common Operating Models for Bank Blockchain Networks"',
      alt: "Five operating models for bank blockchain networks: a single-bank network with clear accountability, a jointly governed consortium with shared control, a third-party operated network with specialist operations but vendor concentration risk, an industry utility with a neutral regulated operator, and hybrid models that combine elements and need precise role definitions",
      svg: () => {
        let body = "";
        const models = [
          ["Single-bank network", "One bank owns and runs it", "Clear accountability"],
          ["Jointly governed consortium", "Members own the entity", "Shared control, slower votes"],
          ["Third-party operated", "Operator runs it under contract", "Watch concentration risk"],
          ["Industry utility", "Regulated infrastructure operator", "Neutral, longer setup"],
          ["Hybrid", "Mixed ownership and operation", "Write roles precisely"],
        ];
        models.forEach(([t, s, w], i) => {
          const y = 180 + i * 128;
          body += numCircle(114, y + 50, i + 1);
          body += rect(170, y, 1350, 100, { r: 14, fill: C.card, stroke: i === 1 ? C.amber : undefined, sw: 2 });
          body += text(200, y + 45, t, { size: 25, weight: 700 });
          body += text(200, y + 78, s, { size: 18, fill: C.muted });
          body += text(1000, y + 60, w, { size: 20, fill: C.amber });
        });
        return frame({ kicker: K, title: "Five operating models for bank networks", body });
      },
    },
    // 3 ─ Responsibilities
    {
      file: "bank-consortium-responsibility-allocation.webp",
      placement: 'H2 "Who Owns and Operates the Network: Allocating Responsibilities"',
      alt: "Allocating responsibilities in a bank blockchain consortium across seven roles: the governing body, participating banks, the network operator, validator node operators, infrastructure providers, smart contract administrators, and security and audit, each with named duties written into the rulebook",
      svg: () => {
        let body = "";
        const roles = [
          ["Governing body", "Rulebook, members, major changes"],
          ["Participating banks", "Own nodes, keys, compliance"],
          ["Network operator", "Operations, onboarding, releases"],
          ["Validator operators", "Consensus nodes, key protection"],
          ["Infrastructure", "Hosting, HSMs, connectivity"],
          ["Contract admins", "Approved upgrades, multi-party"],
        ];
        roles.forEach(([t, s], i) => {
          const x = 80 + (i % 3) * 485;
          const y = 180 + Math.floor(i / 3) * 210;
          body += box(x, y, 455, 170, { title: t, sub: s, titleSize: 25, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 620, 1425, 140, { r: 16, fill: "#16301f", stroke: C.green, sw: 2 });
        body += text(110, 674, "Security and audit across every role", { size: 25, weight: 700, fill: C.green });
        body += text(110, 716, "Independent reviews, penetration tests, audit access to logs and records", { size: 19, fill: C.muted });
        body += text(80, 830, "Name the entity for each role, and record conflicts when one firm holds several.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Who does what in a bank consortium", body });
      },
    },
    // 4 ─ Upgrade governance
    {
      file: "consortium-blockchain-upgrade-governance.webp",
      placement: 'H2 "Smart Contract and Protocol Upgrade Governance"',
      alt: "Consortium blockchain upgrade governance in six steps: proposal, technical and security review, approval at an agreed threshold, authorized deployment, version compatibility, and post-change review with supervisory notification where required; a separate emergency path lets a small group pause or patch, followed by mandatory review by the full governing body",
      svg: () => {
        let body = "";
        const steps = [
          ["Proposal", "Member, operator or committee"],
          ["Review", "Code review, audit, staging test"],
          ["Approval", "Threshold set by change type"],
          ["Deployment", "Named keys, agreed window"],
          ["Compatibility", "Versions and member systems"],
          ["Post-change review", "Notify supervisors if required"],
        ];
        steps.forEach(([t, s], i) => {
          const x = 80 + (i % 3) * 485;
          const y = 180 + Math.floor(i / 3) * 210;
          body += box(x, y, 455, 170, { kicker: `STEP ${i + 1}`, title: t, sub: s, titleSize: 25, subSize: 18, top: true, accent: i === 2 });
        });
        body += rect(80, 620, 1425, 150, { r: 16, fill: C.card, stroke: C.amber, sw: 2 });
        body += text(110, 674, "Emergency path", { size: 25, weight: 700, fill: C.amber });
        body += text(110, 716, "A small group can pause or patch; the full governing body reviews every emergency change afterwards", { size: 19, fill: C.text });
        body += text(80, 836, "Tested rollback for every release.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "How upgrades get approved", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-consortium-governance-for-banks.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain consortium governance for banks: operating models and risk controls for shared networks",
      svg: () => {
        let body = text(80, 210, "Blockchain consortium", { size: 56, weight: 700 });
        body += text(80, 278, "governance for banks", { size: 56, weight: 700, fill: C.amber });
        body += text(80, 338, "Operating models and risk controls for shared networks", { size: 21, fill: C.muted });
        ["Decision rights", "Validators", "Exit planning"].forEach((l, i) => {
          body += pill(80 + i * 300, 400, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
