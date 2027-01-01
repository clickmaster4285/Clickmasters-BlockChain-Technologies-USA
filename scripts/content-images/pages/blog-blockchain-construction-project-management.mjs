import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-construction-project-management
// Images are written to public/images/blogs/blockchain-construction-project-management/.
// Diagrams only. Amounts and states match the tested contract in the package's code/ folder.
const K = "Guide · Construction project management";

const heading = (y, size = 54) =>
  text(80, y, "Blockchain", { size, weight: 700 }) +
  text(80, y + 68, "in Construction", { size, weight: 700, fill: C.amber });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

const cap = (x, y, s) =>
  text(x, y, s, { size: 17, fill: C.muted, anchor: "middle" });

export default {
  slug: "blogs/blockchain-construction-project-management",
  contentDir: "blog-blockchain-construction-project-management-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-construction-platform-architecture.webp",
      placement: "Hero",
      alt: "Blockchain construction platform in seven parts: participant identity, project and work packages, document service, smart contracts, progress inspection, payment connection, and dashboard and audit reports",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "Milestones, payments and change orders", {
          size: 23,
          fill: C.muted,
        });
        ["Claim", "Inspect", "Approve", "Pay"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        [
          ["Participant identity", "Companies, people and roles"],
          ["Project and work packages", "Values and acceptance tests"],
          ["Document service", "Files stored off the ledger"],
          ["Smart contracts", "Claims, changes and payments"],
          ["Progress inspection", "Done by people on site"],
          ["Payment connection", "Bank instructions and returns"],
          ["Dashboard and audit reports", "Disputes and overdue items"],
        ].forEach(([t, s], i) => {
          body += card(900, 118 + i * 93, 600, 82, t, s, i === 3);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Claim review
    {
      file: "construction-milestone-verification-workflow.webp",
      placement: 'H2 "Blockchain Milestone Verification in 10 Steps"',
      alt: "Construction milestone verification workflow: a contractor claims 240,000 dollars of work to date and an independent inspector checks it; 200,000 is accepted and goes to the owner for approval, while 40,000 is disputed and stays open with a reason and report",
      svg: () => {
        let body = "";
        body += card(
          80,
          380,
          320,
          130,
          "Contractor claims",
          "$240,000 of work to date",
        );
        body += card(
          520,
          380,
          340,
          130,
          "Inspector checks",
          "Independent of the builder",
          true,
        );
        body += arrow(400, 445, 508, 445);
        [
          [240, "Owner approves", "$180,000 after 10% retainage"],
          [520, "Stays open", "Reason and report recorded"],
        ].forEach(([y, t, s]) => {
          body += card(1120, y, 400, 130, t, s);
        });
        body += arrow(860, 425, 1108, 305);
        body += arrow(860, 465, 1108, 585);
        body += cap(960, 322, "$200,000 accepted");
        body += cap(960, 582, "$40,000 disputed");
        return frame({
          kicker: K,
          title: "One failed test should not stop the whole claim",
          body,
        });
      },
    },
    // 3 ─ Payment states
    {
      file: "construction-subcontractor-payment-status.webp",
      placement:
        'H2 "Smart Contracts in Construction: How Payment Workflows Operate"',
      alt: "Construction payment status flow: a payment is authorized by the contract, sent through the bank, received by the main contractor and passed on to the subcontractor, who confirms it; a returned bank transfer goes back to authorized because the debt remains",
      svg: () => {
        let body = "";
        [
          ["Authorized", "Contract rules met"],
          ["Sent", "Bank has instruction"],
          ["Received", "Contractor has funds"],
          ["Passed on", "Subcontractor confirms"],
        ].forEach(([t, s], i) => {
          body += card(80 + i * 380, 300, 300, 130, t, s, i === 3);
          if (i < 3) body += arrow(380 + i * 380, 365, 448 + i * 380, 365);
        });
        body += card(460, 580, 300, 130, "Returned", "The debt remains");
        body += arrow(610, 430, 610, 568);
        body += arrow(460, 645, 240, 442);
        body += cap(270, 580, "correct and retry");
        return frame({
          kicker: K,
          title: "Authorized is not the same as paid",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-blockchain-construction-project-management.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain in construction project management: milestones, subcontractor payments and change orders",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Milestones, payments and change orders", {
          size: 23,
          fill: C.muted,
        });
        ["Verified progress", "Payment status", "Signed changes"].forEach(
          (l, i) => {
            body += pill(80 + i * 320, 400, l, { size: 15, w: 300 });
          },
        );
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
