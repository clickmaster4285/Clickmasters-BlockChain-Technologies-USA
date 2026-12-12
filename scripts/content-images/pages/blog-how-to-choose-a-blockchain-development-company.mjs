import { C, frame, box, arrow, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/how-to-choose-a-blockchain-development-company
// Images are written to public/images/blogs/how-to-choose-a-blockchain-development-company/.
const K = "Guide · Choosing a Blockchain Development Company";

export default {
  slug: "blogs/how-to-choose-a-blockchain-development-company",
  contentDir: "blog-how-to-choose-a-blockchain-development-company-seo",
  images: [
    // 1 ─ Hero
    {
      file: "how-to-choose-a-blockchain-development-company-hero.webp",
      placement: "Hero",
      alt: "How to choose a blockchain development company: write a brief, shortlist vendors whose work you can verify, check architecture thinking, security and audit arrangements, ownership of code and keys, operations and commercial terms, score every vendor on one weighted checklist, then run a paid discovery phase",
      svg: () => {
        let body = "";
        body += text(80, 210, "How to choose a", { size: 50, weight: 700 });
        body += text(80, 272, "blockchain development", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 334, "company", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 390, "A technical buyer's checklist", {
          size: 22,
          fill: C.muted,
        });
        ["Evidence", "Security", "Ownership", "Scorecard"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 450 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          660,
          "Ask for evidence, not promises.\nUse it on every vendor, including us.",
          {
            size: 18,
            lh: 27,
            fill: C.muted,
          },
        );
        const steps = [
          ["Write one brief", "Same brief to every vendor"],
          ["Shortlist on evidence", "Contracts, code, reports you can check"],
          [
            "Check the five areas",
            "Architecture · security · ownership · ops · terms",
          ],
          [
            "Score on one scorecard",
            "Weighted; security and ownership highest",
          ],
          ["Run paid discovery", "Before committing to a full build"],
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
    // 2 ─ Ownership at handover
    {
      file: "blockchain-vendor-handover-ownership.webp",
      placement: 'H2 "Step 7: Confirm Code Ownership, Admin Keys and Handover"',
      alt: "What your organization should control at the end of a blockchain development project: source code and IP, repositories and CI, deployer accounts, admin and upgrade roles in your multisig behind a timelock, cloud, RPC and monitoring accounts, domains and hosting, third-party API keys and documentation; the vendor is one signer or a revocable role, never the only key holder",
      svg: () => {
        let body = "";
        const items = [
          ["SOURCE CODE AND IP", "Assigned to you in the contract"],
          ["REPOSITORIES AND CI", "Your organization owns them"],
          ["DEPLOYER ACCOUNTS", "Your keys, or retired after deploy"],
          ["ADMIN AND UPGRADE ROLES", "Your multisig, behind a timelock"],
          ["CLOUD, RPC, MONITORING", "Accounts in your name"],
          ["DOMAINS AND HOSTING", "Registrar and hosting are yours"],
          ["THIRD-PARTY API KEYS", "Listed and held by you"],
          ["DOCUMENTATION", "Architecture, runbooks, tests"],
        ];
        items.forEach(([k, t], i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          body += box(80 + col * 520, 170 + row * 140, 490, 120, {
            kicker: k,
            title: t,
            titleSize: 19,
            accent: k === "ADMIN AND UPGRADE ROLES",
          });
        });
        body += rect(1140, 170, 390, 540, {
          r: 18,
          stroke: C.amber,
          sw: 2,
          fill: "#1a1f33",
          filter: "glow",
        });
        body += text(1335, 230, "THE VENDOR", {
          size: 14,
          weight: 700,
          fill: C.amber,
          anchor: "middle",
          ls: 2,
        });
        body += text(1335, 300, "One signer on", {
          size: 24,
          weight: 700,
          anchor: "middle",
        });
        body += text(1335, 336, "your multisig,", {
          size: 24,
          weight: 700,
          anchor: "middle",
        });
        body += text(1335, 372, "or a role you", {
          size: 24,
          weight: 700,
          anchor: "middle",
        });
        body += text(1335, 408, "can revoke", {
          size: 24,
          weight: 700,
          anchor: "middle",
        });
        body += text(1335, 500, "Never the only", {
          size: 22,
          fill: C.red,
          weight: 700,
          anchor: "middle",
        });
        body += text(1335, 534, "key holder", {
          size: 22,
          fill: C.red,
          weight: 700,
          anchor: "middle",
        });
        body += text(1335, 620, "Agree it in writing", {
          size: 17,
          fill: C.muted,
          anchor: "middle",
        });
        body += text(1335, 650, "before work starts", {
          size: 17,
          fill: C.muted,
          anchor: "middle",
        });
        body += text(
          80,
          836,
          "At handover you should be able to run, audit, change or hand over the system without the vendor.",
          {
            size: 16,
            fill: C.muted,
          },
        );
        return frame({
          kicker: K,
          title: "What your organization should control at handover",
          body,
        });
      },
    },
    // 3 ─ Scorecard
    {
      file: "blockchain-vendor-evaluation-scorecard.webp",
      placement: 'H2 "A Vendor Evaluation Scorecard"',
      alt: "Weighted scorecard for evaluating blockchain development companies: security engineering and audit arrangements 20%, feasibility and architecture 15%, verified smart contract experience 15%, ownership and key governance 15%, full-stack and integration 10%, operations and support 10%, commercial terms 10%, communication and team 5%; score each 1 to 5, and treat a 1 or 2 in security or ownership as disqualifying",
      svg: () => {
        let body = "";
        const rows = [
          ["Security engineering and audit", 20, true],
          ["Feasibility and architecture", 15],
          ["Verified smart contract experience", 15],
          ["Ownership and key governance", 15, true],
          ["Full-stack and integration", 10],
          ["Operations and support", 10],
          ["Commercial terms", 10],
          ["Communication and team", 5],
        ];
        rows.forEach(([label, w, key], i) => {
          const y = 160 + i * 74;
          body += text(80, y + 34, label, {
            size: 21,
            weight: key ? 700 : 500,
            fill: key ? C.amber : C.text,
          });
          body += rect(560, y + 12, 800, 30, { r: 8, fill: C.card });
          body += rect(560, y + 12, w * 40, 30, {
            r: 8,
            fill: key ? C.amber : C.blue,
          });
          body += text(1390, y + 36, w + "%", { size: 22, weight: 700 });
        });
        body += text(
          80,
          790,
          "Score each criterion 1–5, multiply by the weight and add up. A 1 or 2 in security or ownership disqualifies",
          {
            size: 17,
            fill: C.muted,
          },
        );
        body += text(
          80,
          818,
          "a vendor for value-bearing contracts unless the contract fixes it. Adjust weights to your project.",
          {
            size: 17,
            fill: C.muted,
          },
        );
        return frame({ kicker: K, title: "A weighted vendor scorecard", body });
      },
    },
    // 4 ─ OG
    {
      file: "og-how-to-choose-a-blockchain-development-company.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to choose a blockchain development company: evidence, questions, red flags, ownership and a weighted scorecard",
      svg: () => {
        let body = text(80, 200, "How to choose a", { size: 54, weight: 700 });
        body += text(80, 266, "blockchain development company", {
          size: 46,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "A technical buyer's checklist", {
          size: 22,
          fill: C.muted,
        });
        ["Evidence", "Questions", "Red flags", "Scorecard"].forEach((l, i) => {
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
