import { C, frame, box, text, rect, pill, arrow, timeline } from "../lib.mjs";

const K = "Case study · Blockchain settlement";

export default {
  slug: "case-studies",
  contentDir: "case-study-blockchain-settlement-financial-services-seo",
  images: [
    {
      file: "settlement-annual-cost-before-after.webp",
      placement: 'H2 "The Client and the Problem"',
      alt: "Annual cost of 2,200 monthly cross-border vendor payments before and after blockchain settlement: wire fees fell from $1,188,000 to $2,112, reconciliation staff from $476,000 to $60,000 and working capital float from $394,000 to zero, while compliance tooling ($48,000) and network infrastructure ($84,000) were added; total $2,058,000 to $194,112",
      svg: () => {
        const rows = [
          ["Wire fees", 1188000, 2112],
          ["Reconciliation staff", 476000, 60000],
          ["Working capital float", 394000, 0],
          ["AML and compliance tooling", 0, 48000],
          ["Network infrastructure", 0, 84000],
        ];
        const fmt = (v) => "$" + v.toLocaleString("en-US");
        const x0 = 480, maxW = 820, sc = maxW / 1188000;
        let body = pill(80, 180, "BEFORE: CORRESPONDENT WIRES", { size: 14, w: 330, color: C.red, fill: "rgba(248,113,113,0.08)", ls: 1.5 });
        body += pill(470, 180, "AFTER: FABRIC + USDC", { size: 14, w: 260, color: C.green, fill: "rgba(52,211,153,0.08)", ls: 1.5 });
        rows.forEach(([label, b, a], i) => {
          const y = 250 + i * 104;
          body += text(80, y + 34, label, { size: 22, weight: 600 });
          const bw = Math.max(b * sc, 4), aw = Math.max(a * sc, 4);
          body += rect(x0, y + 8, bw, 32, { fill: "rgba(248,113,113,0.55)", stroke: C.red, r: 6 });
          body += text(x0 + bw + 14, y + 32, fmt(b), { size: 19, fill: C.red, weight: 700 });
          body += rect(x0, y + 48, aw, 32, { fill: "rgba(52,211,153,0.55)", stroke: C.green, r: 6 });
          body += text(x0 + aw + 14, y + 72, fmt(a), { size: 19, fill: C.green, weight: 700 });
        });
        body += box(80, 772, 1180, 76, { title: "Total: $2,058,000 → $194,112 a year · saving $1,863,888", titleSize: 26, accent: true, align: "left", pad: 28 });
        return frame({ kicker: K, title: "Where the annual cost went, before and after", body });
      },
    },
    {
      file: "settlement-fabric-network-usdc.webp",
      placement: 'H3 "Network design"',
      alt: "Settlement network design: the client submits payment instructions to a private Hyperledger Fabric network shared with 6 anchor receiving banks, 3 correspondent banks and a read-only auditor node; a trusted oracle links Fabric to USDC transfers on Polygon, which pay the receiving banks",
      svg: () => {
        let body = box(560, 250, 480, 200, { kicker: "PRIVATE LEDGER", title: "Hyperledger Fabric network", sub: "Payment instructions, invoices and vendor data stay among members", titleSize: 26, subSize: 18, accent: true });
        body += box(80, 280, 380, 140, { title: "Client", sub: "Submits instructions, runs the endorsing peer", titleSize: 24, subSize: 17 });
        body += box(1140, 210, 380, 130, { title: "6 anchor receiving banks", sub: "Confirm receipt, credit vendors", titleSize: 22, subSize: 17 });
        body += box(1140, 370, 380, 130, { title: "3 correspondent banks", sub: "Corridors without a direct bank", titleSize: 22, subSize: 17 });
        body += box(80, 480, 380, 130, { title: "Auditor node", sub: "Read-only access to every record", titleSize: 22, subSize: 17, dash: "8 6" });
        body += box(560, 530, 480, 110, { title: "Trusted oracle service", sub: "Writes the confirmed USDC transfer hash to Fabric", titleSize: 22, subSize: 16 });
        body += box(560, 700, 480, 110, { kicker: "SETTLEMENT ASSET", title: "USDC on Polygon", titleSize: 24, stroke: C.green });
        body += arrow(466, 350, 552, 350, { label: "instruction", ly: -14 });
        body += arrow(1046, 320, 1132, 280);
        body += arrow(1046, 400, 1132, 430);
        body += arrow(466, 545, 552, 440, { color: C.muted, dash: "6 6" });
        body += arrow(800, 524, 800, 458, { both: true });
        body += arrow(800, 694, 800, 646);
        body += arrow(1046, 755, 1250, 508, { color: C.green, label: "USDC to receiving bank", lfill: C.green, lx: 130, ly: 40 });
        return frame({ kicker: K, title: "Two ledgers: private records, public settlement", body });
      },
    },
    {
      file: "settlement-payment-flow-4-minutes.webp",
      placement: 'H3 "Payment flow"',
      alt: "Payment flow in about 4 minutes: the accounts payable system creates an instruction, an integration layer submits it to Fabric, chaincode validates vendor, limits and screening, USDC moves on Polygon, the oracle confirms and Fabric records settlement, and a webhook lets the ERP reconcile automatically",
      svg: () => {
        const steps = [
          { title: "AP instruction", sub: "Accounts payable system creates the payment" },
          { title: "Submit", sub: "Integration layer sends it to Fabric" },
          { title: "Validate", sub: "Chaincode checks vendor, limits, screening", accent: true },
          { title: "Transfer USDC", sub: "On Polygon to the receiving bank" },
          { title: "Record", sub: "Oracle confirms; Fabric stores the hash" },
          { title: "Reconcile", sub: "Webhook updates the ERP automatically" },
        ];
        let body = timeline(steps, { y: 320, cardH: 160 });
        body += box(80, 640, 700, 120, { title: "Settled on-chain, recorded on Fabric", sub: "Designed to replace multi-day correspondent wires", titleSize: 28, subSize: 19, accent: true, align: "left", pad: 28 });
        body += box(820, 640, 440, 120, { title: "$0.08", sub: "network fee per payment, was $45", titleSize: 30, subSize: 18, stroke: C.green });
        return frame({ kicker: K, title: "From payment instruction to reconciled entry", body });
      },
    },
  ],
};
