import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-insurance-claims-automation
// Images are written to public/images/blogs/blockchain-insurance-claims-automation/.
// Diagrams only. The payment gates match the tested contract in the package's code/ folder.
const K = "Guide · Insurance claims automation";

const heading = (y, size = 54) =>
  text(80, y, "Blockchain Insurance", { size, weight: 700 }) +
  text(80, y + 68, "Claims Automation", { size, weight: 700, fill: C.amber });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

const cap = (x, y, s) =>
  text(x, y, s, { size: 17, fill: C.muted, anchor: "middle" });

export default {
  slug: "blogs/blockchain-insurance-claims-automation",
  contentDir: "blog-blockchain-insurance-claims-automation-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-insurance-claims-automation-hero.webp",
      placement: "Hero",
      alt: "Blockchain insurance claims platform in seven parts: policy connector, claims intake, evidence store, verification services, oracle layer, claims contract, and payment and audit connectors",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "From policy terms to a checked payout", {
          size: 23,
          fill: C.muted,
        });
        ["Evidence", "Rules", "Review", "Payout"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        [
          ["Policy connector", "Agreed terms and dates"],
          ["Claims intake", "People, partners and APIs"],
          ["Evidence store", "Documents stay off-chain"],
          ["Verification services", "Identity and duplicates"],
          ["Oracle layer", "Signed outside data"],
          ["Claims contract", "Rules, status and approvals"],
          ["Payment and audit", "Instructions and matching"],
        ].forEach(([t, s], i) => {
          body += card(900, 118 + i * 93, 600, 82, t, s, i === 5);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Claim route
    {
      file: "insurance-claim-decision-flow.webp",
      placement: 'H2 "How an Automated Claim Moves Through the System"',
      alt: "Insurance claim decision flow: a claim and outside data enter the rule check; if every rule passes the claim is approved, otherwise it goes to a person who approves or denies it with a reason; only approved claims continue to the payment checks",
      svg: () => {
        let body = "";
        body += card(80, 230, 320, 130, "Claim and evidence", "Fingerprinted");
        body += card(80, 530, 320, 130, "Outside data", "Signed by sources");
        body += card(520, 380, 300, 130, "Rule check", "Pass or review", true);
        body += arrow(400, 310, 510, 420);
        body += arrow(400, 580, 510, 470);
        body += card(960, 230, 240, 130, "Approved", "By rule or person");
        body += card(960, 530, 240, 130, "Person decides", "Reason required");
        body += arrow(820, 420, 950, 320);
        body += arrow(820, 470, 950, 570);
        body += cap(855, 340, "pass");
        body += cap(835, 565, "unclear");
        body += arrow(1080, 530, 1080, 372);
        body += text(1096, 456, "approve", { size: 17, fill: C.muted });
        body += card(1310, 230, 210, 130, "Payment", "Final checks");
        body += arrow(1200, 295, 1298, 295);
        body += card(1310, 530, 210, 130, "Denied", "In writing");
        body += arrow(1200, 595, 1298, 595);
        return frame({
          kicker: K,
          title: "Code can approve. Only a person can deny.",
          body,
        });
      },
    },
    // 3 ─ Payment gates
    {
      file: "smart-contract-payout-gates.webp",
      placement: 'H2 "Smart Contract Settlement and Automated Payouts"',
      alt: "Four gates before an insurance payout: the claim is payable, the review period is over, a loss statement is on file and sanctions clearance is recent; the contract then sends one instruction, the bank pays, and the bank reference is matched back to the claim",
      svg: () => {
        let body = "";
        [
          ["1 · Payable", "Amount calculated"],
          ["2 · Review over", "Three days, no stop"],
          ["3 · Loss on file", "Statement recorded"],
          ["4 · Cleared", "Screened within a day"],
        ].forEach(([t, s], i) => {
          body += card(80 + i * 373, 230, 320, 130, t, s);
          if (i < 3) body += arrow(400 + i * 373, 295, 443 + i * 373, 295);
        });
        body += card(1199, 530, 320, 130, "Instruction", "Sent once", true);
        body += arrow(1359, 360, 1359, 518);
        body += card(
          640,
          530,
          320,
          130,
          "Bank payment",
          "Outside the contract",
        );
        body += arrow(1199, 595, 972, 595);
        body += card(80, 530, 320, 130, "Matched", "Bank reference recorded");
        body += arrow(640, 595, 412, 595);
        return frame({
          kicker: K,
          title: "Four gates before one payment instruction",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-blockchain-insurance-claims-automation.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain insurance claims automation: smart contract architecture, verification and payouts",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Architecture, verification and payouts", {
          size: 23,
          fill: C.muted,
        });
        ["Policy rules", "Oracle data", "Checked payouts"].forEach((l, i) => {
          body += pill(80 + i * 320, 400, l, { size: 15, w: 300 });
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
