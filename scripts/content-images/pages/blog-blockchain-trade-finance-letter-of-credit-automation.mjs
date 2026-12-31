import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-trade-finance-letter-of-credit-automation
// Images are written to public/images/blogs/blockchain-trade-finance-letter-of-credit-automation/.
// Diagrams only: no bank logos, coins or real documents. Dates and quantities match the example in the article.
const K = "Guide · Letters of credit";

const heading = (y, size = 54) =>
  text(80, y, "Blockchain", { size, weight: 700 }) +
  text(80, y + 68, "Trade Finance", { size, weight: 700, fill: C.amber });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

export default {
  slug: "blogs/blockchain-trade-finance-letter-of-credit-automation",
  contentDir: "blog-blockchain-trade-finance-letter-of-credit-automation-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-trade-finance-architecture.webp",
      placement: "Hero",
      alt: "Blockchain trade finance architecture: exporter, importer, banks and carrier connect through an integration layer to a shared credit ledger, while documents stay in private storage and payment stays in the bank's own system",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "Letters of credit and digital documents", {
          size: 23,
          fill: C.muted,
        });
        ["Issue", "Present", "Examine", "Pay"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        [
          ["Exporter and importer", "Application and documents"],
          ["Banks", "Credit, examination, decision"],
          ["Carrier and certifiers", "Transport and certificates"],
          ["Integration layer", "Swift, ERP, trade systems"],
          ["Shared credit ledger", "Status, consent, deadlines"],
          ["Private document storage", "Original files and versions"],
          ["Bank payment system", "Moves the money"],
        ].forEach(([t, s], i) => {
          body += card(900, 118 + i * 93, 600, 82, t, s, i === 4);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Letter of credit workflow
    {
      file: "blockchain-letter-of-credit-workflow.webp",
      placement: 'H2 "What Smart Contracts Should Do in Trade Finance"',
      alt: "Blockchain letter of credit workflow: two officers issue the credit, the exporter presents documents, the ledger lists warnings and counts days, a bank examiner decides, and two officers approve the payment instruction",
      svg: () => {
        let body = "";
        [
          ["1. Issue", "Two bank officers"],
          ["2. Present", "Exporter sends documents"],
          ["3. Warnings", "Missing, late, too much"],
        ].forEach(([t, s], i) => {
          const x = 80 + i * 510;
          body += card(x, 200, 420, 130, t, s);
          if (i < 2) body += arrow(x + 420, 265, x + 498, 265);
        });
        body += arrow(1310, 330, 1310, 428);
        body += card(
          1100,
          440,
          420,
          130,
          "4. Bank examiner",
          "A person decides",
          true,
        );
        body += card(
          590,
          440,
          420,
          130,
          "5. Two approvals",
          "Prepare, then approve",
        );
        body += card(80, 440, 420, 130, "6. Payment", "Bank's own system pays");
        body += arrow(1100, 505, 1022, 505);
        body += arrow(590, 505, 512, 505);
        body += arrow(1310, 570, 1310, 648);
        body += card(1100, 660, 420, 120, "Refused", "One notice, all reasons");
        body += card(
          590,
          660,
          420,
          120,
          "Correct or waive",
          "The bank decides again",
        );
        body += arrow(1100, 720, 1022, 720);
        return frame({
          kicker: K,
          title: "Software warns, a bank officer decides",
          body,
        });
      },
    },
    // 3 ─ Document verification
    {
      file: "digital-trade-document-verification.webp",
      placement: 'H2 "Digital Trade Documents: What Needs to Be Checked"',
      alt: "Digital trade document verification in five separate questions: is it digital, is it unchanged, who issued it, who controls it, and has the bank authorized payment",
      svg: () => {
        let body = "";
        [
          ["1. Is it digital?", "A file exists", "Not proof it is genuine"],
          [
            "2. Is it unchanged?",
            "Fingerprint matches",
            "Not proof it is true",
          ],
          [
            "3. Who issued it?",
            "Signature is verified",
            "Not proof goods were checked",
          ],
          [
            "4. Who controls it?",
            "One controller at a time",
            "Depends on the law that applies",
          ],
          [
            "5. May the bank pay?",
            "Bank staff decide",
            "No file or code replaces this",
          ],
        ].forEach(([t, s, n], i) => {
          const y = 165 + i * 128;
          body += card(80, y, 620, 108, t, s, i === 4);
          body += arrow(700, y + 54, 788, y + 54);
          body += card(800, y, 720, 108, n);
        });
        return frame({
          kicker: K,
          title: "Five questions, five different answers",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-blockchain-trade-finance-letter-of-credit-automation.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain trade finance: letters of credit, digital trade documents and settlement workflows",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Letters of credit and digital trade documents", {
          size: 23,
          fill: C.muted,
        });
        ["Documents", "Deadlines", "Bank decisions"].forEach((l, i) => {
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
