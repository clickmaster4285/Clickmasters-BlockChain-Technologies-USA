import { C, frame, box, arrow, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/smart-contract-admin-keys-multisig-governance
// Images are written to public/images/blogs/smart-contract-admin-keys-multisig-governance/.
const K = "Guide · Smart Contract Admin Keys";

export default {
  slug: "blogs/smart-contract-admin-keys-multisig-governance",
  contentDir: "blog-smart-contract-admin-keys-multisig-governance-seo",
  images: [
    // 1 ─ Hero
    {
      file: "smart-contract-admin-keys-multisig-governance-hero.webp",
      placement: "Hero",
      alt: "Smart contract admin keys and multisig governance: list every privileged power, separate roles by impact, hold high-impact roles in a multisig behind a timelock, keep a narrow fast pause role, secure and verify signers, and hand admin control from the deployer to your organisation with an on-chain-verified record",
      svg: () => {
        let body = "";
        body += text(80, 210, "Smart contract", { size: 50, weight: 700 });
        body += text(80, 272, "admin keys and", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 334, "multisig governance", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 390, "A practical security guide", {
          size: 22,
          fill: C.muted,
        });
        ["Roles", "Multisig", "Timelock", "Handover"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 450 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          660,
          "No single correct threshold or delay.\nSet them from your threat model.",
          { size: 18, lh: 27, fill: C.muted },
        );
        const steps = [
          ["List every privileged power", "Function, role, holder, reason"],
          [
            "Separate roles by impact",
            "Upgrade · mint · funds · params · pause",
          ],
          ["Multisig behind a timelock", "For high-impact roles, with alerts"],
          ["Narrow, fast pause role", "Can pause; cannot move funds"],
          ["Hand over and verify", "Deployer ends with no powers"],
        ];
        steps.forEach(([t, s], i) => {
          const y = 150 + i * 116;
          body += numCircle(890, y + 44, i + 1);
          body += rect(940, y, 560, 92, {
            r: 14,
            fill: C.card,
            stroke: i === 4 ? C.amber : undefined,
            sw: 2,
          });
          body += text(968, y + 40, t, { size: 21, weight: 700 });
          body += text(968, y + 72, s, { size: 16, fill: C.muted });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Role separation architecture
    {
      file: "smart-contract-admin-roles-multisig-timelock.webp",
      placement: 'H2 "Timelocks: Giving Users and Monitors Time to React"',
      alt: "Example separation of smart contract admin roles: a high-threshold core multisig proposes upgrades, minting, fund movements and parameter changes through a timelock with a delay that monitors watch and a canceller can stop; a separate low-threshold guardian can pause immediately but cannot move funds, upgrade or grant roles; the deployer account ends with no roles",
      svg: () => {
        let body = "";
        body += box(80, 170, 400, 150, {
          kicker: "CORE MULTISIG",
          title: "High threshold, e.g. 4-of-7",
          titleSize: 20,
          accent: true,
        });
        body += arrow(480, 245, 600, 245);
        body += box(600, 170, 400, 150, {
          kicker: "TIMELOCK",
          title: "Delay set by impact",
          titleSize: 20,
        });
        body += arrow(1000, 245, 1120, 245);
        body += box(1120, 170, 400, 150, {
          kicker: "HIGH-IMPACT POWERS",
          title: "Upgrade · mint · funds · params",
          titleSize: 19,
        });
        body += box(600, 380, 400, 130, {
          kicker: "CANCELLER + MONITORING",
          title: "Alerts on every scheduled call",
          titleSize: 18,
        });
        body += arrow(800, 380, 800, 320);
        body += box(80, 590, 400, 150, {
          kicker: "GUARDIAN",
          title: "Low threshold, reachable 24/7",
          titleSize: 19,
        });
        body += arrow(480, 665, 1120, 665);
        body += box(1120, 590, 400, 150, {
          kicker: "PAUSE ONLY",
          title: "No delay · cannot move funds",
          titleSize: 19,
          accent: true,
        });
        body += text(780, 640, "immediate", {
          size: 16,
          fill: C.muted,
          anchor: "middle",
        });
        body += text(
          80,
          820,
          "Example only: thresholds and delays depend on value at risk, signer independence and response time. Deployer account: no roles after launch.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Separate admin roles by impact",
          body,
        });
      },
    },
    // 3 ─ Handover
    {
      file: "smart-contract-admin-key-handover.webp",
      placement:
        'H2 "Handing Admin Keys From the Development Team to Your Organisation"',
      alt: "Six steps to hand smart contract admin keys from a development team to your organisation: agree the target setup in writing, grant roles to the multisig or timelock in the deployment script, transfer remaining roles with two-step transfers, renounce every deployer role, verify every role holder on-chain, and record addresses, roles, transaction hashes and signer sign-off",
      svg: () => {
        let body = "";
        const steps = [
          ["Agree the target setup", "Roles, holders, thresholds, delays"],
          [
            "Deploy with the target in mind",
            "Grant roles in the deploy script",
          ],
          ["Transfer remaining roles", "Two-step transfers where supported"],
          ["Renounce deployer roles", "The deployer ends with no powers"],
          ["Verify on-chain", "Read every role holder and owner"],
          ["Record the handover", "Addresses, roles, tx hashes, sign-off"],
        ];
        steps.forEach(([t, s], i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const x = 80 + col * 740;
          const y = 170 + row * 190;
          body += numCircle(x + 30, y + 60, i + 1);
          body += rect(x + 80, y, 620, 120, {
            r: 14,
            fill: C.card,
            stroke: i === 3 ? C.amber : undefined,
            sw: 2,
          });
          body += text(x + 110, y + 52, t, { size: 23, weight: 700 });
          body += text(x + 110, y + 88, s, { size: 17, fill: C.muted });
        });
        body += text(
          80,
          810,
          "If the developer stays a signer, they are one of several and never enough to meet the threshold alone.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Handing admin keys to your organisation",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-smart-contract-admin-keys-multisig-governance.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Smart contract admin keys and multisig governance: roles, thresholds, timelocks, pause guardians and handover",
      svg: () => {
        let body = text(80, 200, "Smart contract admin keys", {
          size: 50,
          weight: 700,
        });
        body += text(80, 266, "and multisig governance", {
          size: 46,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "A practical security guide", {
          size: 22,
          fill: C.muted,
        });
        ["Roles", "Thresholds", "Timelocks", "Handover"].forEach((l, i) => {
          body += pill(80 + i * 250, 390, l, { size: 15, w: 230 });
        });
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain · Guide",
          body,
        });
      },
    },
  ],
};
