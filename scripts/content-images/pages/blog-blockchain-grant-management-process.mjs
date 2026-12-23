import { C, frame, box, text, pill, arrow, path, sequence } from "../lib.mjs";

// Blog post: /blogs/blockchain-grant-management-process
// Images are written to public/images/blogs/blockchain-grant-management-process/.
// Diagrams only: no vendor logos. The sequence diagram is the article's
// fictional "Larkspur Education Fund" example.
const K = "Guide · Grant Management";

export default {
  slug: "blogs/blockchain-grant-management-process",
  contentDir: "blog-blockchain-grant-management-process-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-grant-management-process-hero.webp",
      placement: "Hero",
      alt: "The grant management process with a blockchain record: applications and reviews stay in the grant system, while approved budgets, awards, payment approvals, payments and closeout are recorded as events that funders and auditors can check; evidence of impact still comes from people and documents, not the ledger",
      svg: () => {
        let body = "";
        body += text(80, 200, "The grant management", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "process, on a ledger", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "Budgets, awards, approvals, payments and closeout",
          { size: 22, fill: C.muted },
        );
        ["Allocate", "Approve", "Pay", "Reconcile", "Close"].forEach((l, i) => {
          body += pill(80 + i * 150, 380, l, { size: 15, w: 136 });
        });
        body += text(
          80,
          486,
          "A payment record proves money moved, not that the work was done.",
          { size: 19, fill: C.muted },
        );
        body += text(
          80,
          522,
          "Applicant and beneficiary data stays off-chain.",
          { size: 19, fill: C.muted },
        );
        body += box(940, 150, 300, 90, {
          title: "Program budget",
          sub: "Restricted lines",
          titleSize: 22,
          subSize: 15,
        });
        body += box(940, 320, 300, 90, {
          title: "Award",
          sub: "Ceiling + agreement hash",
          titleSize: 22,
          subSize: 15,
          accent: true,
        });
        body += box(940, 490, 300, 90, {
          title: "Payment",
          sub: "Approved, then executed",
          titleSize: 22,
          subSize: 15,
        });
        body += arrow(1090, 244, 1090, 316);
        body += arrow(1090, 414, 1090, 486);
        body += box(1290, 150, 230, 430, {
          kicker: "EVENT LOG",
          title: "Funders and auditors read it",
          sub: "Budgets set, awards created, payments approved and executed, awards closed",
          titleSize: 19,
          subSize: 15,
          dash: "6 6",
        });
        body += box(940, 650, 580, 90, {
          kicker: "OFF-CHAIN",
          title: "Applications · reviews · evidence · accounting ledger",
          titleSize: 19,
          dash: "6 6",
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Lifecycle
    {
      file: "grant-management-process-lifecycle.webp",
      placement: 'H2 "The Grant Management Process, Stage by Stage"',
      alt: "Grant management process flow chart in ten stages: program design and budget, applicant registration and due diligence, application and review, approval and award, grant agreement, milestones, evidence review, payment authorization and execution, reporting and reconciliation, closeout and unused funds. Stages marked as people decide include due diligence, review, evidence review and disputes; stages marked as contract enforces include budget limits, award ceilings, approval thresholds and payment records",
      svg: () => {
        let body = "";
        const stages = [
          ["1", "Program design", "Budget lines, restrictions, terms", "rule"],
          [
            "2",
            "Due diligence",
            "Registration, eligibility, screening",
            "human",
          ],
          [
            "3",
            "Application + review",
            "Scoring, conflicts of interest",
            "human",
          ],
          ["4", "Approval + award", "Award recorded against a line", "rule"],
          ["5", "Grant agreement", "Signed off-chain, hash recorded", "both"],
          ["6", "Milestones", "Amounts, evidence, deadlines", "both"],
          ["7", "Evidence review", "Reviewers accept or reject", "human"],
          ["8", "Payment", "Approvals, threshold, execution", "rule"],
          [
            "9",
            "Report + reconcile",
            "Events → accounting, funder reports",
            "both",
          ],
          ["10", "Closeout", "Final report, unused funds", "both"],
        ];
        stages.forEach(([n, t, s, kind], i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const x = 80 + col * 292;
          const y = 220 + row * 250;
          body += box(x, y, 262, 170, {
            kicker: `STAGE ${n}`,
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 15,
            accent: kind === "rule",
            dash: kind === "human" ? "6 6" : undefined,
          });
          body += text(
            x + 14,
            y + 200,
            kind === "rule"
              ? "Contract enforces"
              : kind === "human"
                ? "People decide"
                : "People decide, ledger records",
            {
              size: 14,
              fill: kind === "rule" ? C.amber : C.muted,
              weight: 600,
            },
          );
          if (col < 4) body += arrow(x + 264, y + 85, x + 290, y + 85);
        });
        body += path(
          [
            [1490, 390],
            [1490, 446],
            [211, 446],
            [211, 466],
          ],
          { color: C.muted },
        );
        body += arrow(211, 446, 211, 466, { color: C.muted });
        body += text(
          80,
          760,
          "Solid amber: rules a contract can enforce. Dashed: judgements people make, which the ledger can only record.",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "The grant management process, stage by stage",
          subtitle:
            "Ten stages from program design to closeout, and where automation stops",
          body,
        });
      },
    },
    // 3 ─ On-chain / off-chain architecture
    {
      file: "grant-program-on-chain-off-chain-architecture.webp",
      placement: 'H2 "What Goes On-Chain and What Stays Off-Chain"',
      alt: "Grant program architecture: the grant portal, review workspace, document store, identity and sanctions screening, and the accounting system stay off-chain and hold personal and financial detail; the program contract on the ledger holds budget lines, award ceilings, agreement and evidence hashes, approval records, payment events and closeout events; a payment rail pays recipients in stablecoins or through a bank or payment partner; an indexer feeds funder dashboards and reconciliation into the general ledger",
      svg: () => {
        let body = "";
        body += text(80, 214, "OFF-CHAIN · personal and financial detail", {
          size: 15,
          weight: 700,
          fill: C.muted,
          ls: 2,
        });
        const off = [
          ["Grant portal", "Applications, profiles, attachments"],
          ["Review workspace", "Scores, conflicts, decisions"],
          ["Document store", "Agreements, evidence, reports"],
          ["Due diligence", "Identity, eligibility, sanctions"],
        ];
        off.forEach(([t, s], i) => {
          body += box(80 + i * 365, 234, 335, 110, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 15,
            dash: "6 6",
          });
        });
        body += arrow(800, 350, 800, 410);
        body += text(814, 386, "hashes + decisions", {
          size: 15,
          fill: C.muted,
          weight: 500,
        });
        body += box(80, 414, 1440, 150, {
          kicker: "ON-CHAIN · program contract",
          title:
            "Budget lines · award ceilings · agreement and evidence hashes · approvals · payment events · closeout",
          sub: "Rules it enforces: budget covered by funds held, award ≤ line, two approvals above a threshold, no self-approval, pause, unused funds return",
          titleSize: 21,
          subSize: 16,
          accent: true,
        });
        body += arrow(400, 568, 400, 626);
        body += text(414, 604, "payment", {
          size: 15,
          fill: C.muted,
          weight: 500,
        });
        body += arrow(1200, 568, 1200, 626);
        body += text(1214, 604, "events", {
          size: 15,
          fill: C.muted,
          weight: 500,
        });
        body += box(80, 630, 640, 110, {
          title: "Payment rail",
          sub: "Stablecoin to recipient wallet, or bank / payment partner instruction",
          titleSize: 20,
          subSize: 15,
        });
        body += box(880, 630, 640, 110, {
          title: "Indexer → dashboards + accounting",
          sub: "Funder views, reconciliation to the general ledger and fund classes",
          titleSize: 20,
          subSize: 15,
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle:
            "The ledger carries commitments and payments; documents and people's data stay in your systems",
          body,
        });
      },
    },
    // 4 ─ Sequence
    {
      file: "grant-program-hypothetical-sequence.webp",
      placement: 'H2 "A Hypothetical Grant Program, Step by Step"',
      alt: "Sequence diagram of the fictional Larkspur Education Fund example: the fund sets a restricted school-meals budget line; applicants apply through the portal and reviewers score them; an award is recorded with the agreement hash and three milestones; the school submits milestone evidence; two reviewers accept it; the program officer requests the tranche, approvers approve and the treasury executes the payment; events feed the funder dashboard and accounting; at closeout the unpaid balance returns to the budget line or to the donor under the agreement",
      svg: () => {
        const parts = [
          { id: "fund", label: "Larkspur Fund", sub: "Program + finance" },
          {
            id: "portal",
            label: "Grant portal",
            sub: "Applications, evidence",
          },
          {
            id: "school",
            label: "Grantee",
            sub: "Partner school",
            accent: true,
          },
          {
            id: "chain",
            label: "Program contract",
            sub: "Budget, awards, pay",
          },
          { id: "books", label: "Accounting", sub: "Ledger + dashboard" },
        ];
        const msgs = [
          {
            from: "fund",
            to: "chain",
            label: "1 · Program + restricted budget line",
          },
          { from: "school", to: "portal", label: "2 · Proposal + documents" },
          {
            from: "portal",
            self: true,
            label: "3 · Due diligence + review scores",
          },
          {
            from: "fund",
            to: "chain",
            label: "4–5 · Award + agreement hash + milestones",
          },
          { from: "school", to: "portal", label: "6 · Milestone evidence" },
          {
            from: "fund",
            to: "portal",
            label: "7 · Two reviewers accept (or reject)",
            dash: "6 6",
            color: C.muted,
          },
          {
            from: "fund",
            to: "chain",
            label: "8 · Request, approve, execute tranche",
            color: C.green,
          },
          {
            from: "chain",
            to: "school",
            label: "Payment to grantee",
            color: C.green,
          },
          {
            from: "chain",
            to: "books",
            label: "9 · Events → reconciliation + reports",
          },
          {
            from: "fund",
            to: "chain",
            label: "10 · Close award, release or return unused",
            color: C.amber,
          },
        ];
        let body = sequence(parts, msgs, {
          x0: 210,
          x1: 1390,
          y: 180,
          rowH: 52,
          headH: 76,
        });
        body += text(
          80,
          840,
          "Fictional organisations · illustrative amounts and rules · no applicant or beneficiary data on any ledger",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Hypothetical flow: a restricted education grant",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-grant-management-process.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "The grant management process on blockchain: allocation, disbursement, reconciliation and closeout",
      svg: () => {
        let body = text(80, 200, "The grant management", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "process, on a ledger", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "Allocation, disbursement, reconciliation, closeout",
          { size: 22, fill: C.muted },
        );
        ["Budgets", "Payments", "Audit trail"].forEach((l, i) => {
          body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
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
