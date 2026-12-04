import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for Legal Services";

/** Card with numbered badge and labelled text sections, stacked top-down. */
function sectionCard(x, y, w, h, n, title, sections) {
  let s = rect(x, y, w, h, { r: 18 });
  s += numCircle(x + 46, y + 46, n, { r: 22 });
  s += text(x + 84, y + 54, title, { size: 24, weight: 700, maxWidth: w - 110, lh: 30 });
  let cy = y + 140;
  for (const [label, body, col] of sections) {
    s += text(x + 28, cy, label.toUpperCase(), { size: 14, weight: 700, fill: col ?? C.amber, ls: 2 });
    const t = text(x + 28, cy + 32, body, { size: 19, fill: C.text, maxWidth: w - 56, lh: 27 });
    s += t;
    cy += 32 + (t.match(/<tspan/g) || []).length * 27 + 34;
  }
  return s;
}

export default {
  slug: "blockchain-development-legal",
  contentDir: "blockchain-development-legal-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-legal-records-architecture.webp",
      placement: "Hero",
      alt: "Legal blockchain stack: law firms, legal tech vendors and legal departments on top; their document management and e-signature systems keeping documents off-chain; a ledger holding only salted hashes, escrow conditions and DAO governance records; and counsel, licensed escrow holders and courts who rely on the records",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for legal services", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 368, "Document attestation, evidence records,\nescrow logic and DAO legal wrappers, with\nclient documents kept off-chain.", {
          size: 20,
          fill: C.muted,
          lh: 29,
        });
        ["Attestation", "Evidence records", "Escrow records", "DAO wrappers"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Firms, legal tech, legal departments", sub: "Matters, signatures, evidence, entities", kicker: "WHO USES THE RECORDS" },
            { title: "DMS and e-signature systems", sub: "Documents and identities stay here", kicker: "OFF-CHAIN" },
            { title: "Ledger", sub: "Salted hashes, conditions, governance", kicker: "ON-CHAIN · PROOFS ONLY", accent: true },
            { title: "Counsel, escrow holders, courts", sub: "Decide, hold funds, certify", kicker: "WHO RELIES ON THEM" },
          ],
          { x: 820, y: 170, w: 700, h: 120, gap: 40, arrows: false },
        );
        for (let i = 0; i < 3; i++) {
          const gy = 170 + (i + 1) * 120 + i * 40;
          body += arrow(1460, gy + 6, 1460, gy + 34, { both: true, sw: 2.2 });
        }
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Program status
    {
      file: "legal-blockchain-programs-status-board.webp",
      placement: 'H2 "What Happened to Legal Blockchain Programs"',
      alt: "Legal blockchain programs by status in December 2026: Kleros, Propy with title companies and Uniswap's DUNA operating; Clause absorbed by DocuSign, OpenLaw rebranded, the Global Legal Blockchain Consortium inactive and Ooki DAO shut down by court order",
      svg: () => {
        const cols = [
          {
            label: "OPERATING",
            col: C.green,
            items: [
              ["Kleros", "Decentralized arbitration; 2026 updates"],
              ["Propy", "Title and escrow via title companies"],
              ["Uniswap DUNI", "Wyoming DUNA adopted, Sep 2025"],
            ],
          },
          {
            label: "ABSORBED, PIVOTED OR STOPPED",
            col: C.red,
            items: [
              ["Clause; OpenLaw", "To DocuSign 2021; to Tribute Labs 2021"],
              ["Legal Blockchain Consortium", "No activity found since about 2019"],
              ["Ooki DAO", "No entity; court-ordered shutdown, 2023"],
            ],
          },
          {
            label: "WHAT LASTED",
            col: C.blue,
            items: [
              ["Inside legal institutions", "E-sign vendors, title firms, clerks"],
              ["A legal entity first", "DAO LLC or DUNA, then code"],
              ["Records, not replacements", "Proof for courts and counsel"],
            ],
          },
        ];
        let body = "";
        cols.forEach((c, i) => {
          const x = 80 + i * 490;
          body += pill(x, 200, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: 460, ls: 2 });
          c.items.forEach(([t, sub], j) => {
            body += box(x, 258 + j * 183, 460, 165, {
              title: t,
              sub,
              align: "left",
              titleSize: 22,
              subSize: 18,
              pad: 24,
              stroke: c.col === C.red ? C.stroke : c.col,
            });
          });
        });
        body += text(80, 826, "Status checked 4 December 2026. Not an endorsement of any company or product.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1400,
        });
        return frame({ kicker: K, title: "Legal blockchain programs: what is running", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "legal-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in Legal Blockchain Projects"',
      alt: "Three failure modes of legal blockchain projects: treating the smart contract as the escrow agent, putting client confidences on a public chain, and a DAO without a legal wrapper or with contracts that do not match it",
      svg: () => {
        const cards = [
          [
            "The smart contract as escrow agent",
            [
              ["What happens", "Code holds client money alone."],
              ["Result", "Licensing and trust-account breaches.", C.red],
              ["Prevention", "Licensed holder or firm controls keys.", C.green],
            ],
          ],
          [
            "Client confidences on a public chain",
            [
              ["What happens", "Documents or metadata written on-chain."],
              ["Result", "Permanent disclosure; Rule 1.6 risk.", C.red],
              ["Prevention", "Salted hashes only; DMS keeps files.", C.green],
            ],
          ],
          [
            "A DAO without a matching wrapper",
            [
              ["What happens", "No entity, or code differs from articles."],
              ["Result", "Partnership claims; Ooki-style order.", C.red],
              ["Prevention", "Contracts built to the filed articles.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 250, 460, 500, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in legal blockchain projects", body });
      },
    },
    // 4 ─ Attestation flow
    {
      file: "legal-document-attestation-flow.webp",
      placement: 'H2 "How Blockchain Document Attestation Works, Step by Step"',
      alt: "Seven steps of blockchain document attestation: finalise the document; hash it locally with a salt; batch hashes into a Merkle tree; anchor the root on a ledger; store the proof with the matter; verify with open tools; certify under FRE 902(13) or 902(14)",
      svg: () =>
        frame({
          kicker: K,
          title: "How blockchain document attestation works",
          subtitle: "The document never leaves the firm. Only a fingerprint is anchored.",
          body:
            timeline(
              [
                { kicker: "DMS OR E-SIGN", title: "Finalise", sub: "Final document or packet" },
                { kicker: "LOCAL", title: "Hash", sub: "SHA-256 with a salt" },
                { kicker: "SERVICE", title: "Batch", sub: "Merkle tree of hashes" },
                { kicker: "LEDGER", title: "Anchor", sub: "Root written; time recorded", accent: true },
                { kicker: "MATTER FILE", title: "Store proof", sub: "Hash, salt, Merkle path" },
                { kicker: "ANY PARTY", title: "Verify", sub: "Open tools, no vendor" },
                { kicker: "LITIGATION", title: "Certify", sub: "FRE 902(13)/(14) or state law" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "The weak points are the first and last steps: the right file must be hashed, and a qualified person must certify the process.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 5 ─ On-chain vs off-chain
    {
      file: "legal-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Legal blockchain reference architecture: what goes on-chain and what stays off-chain for documents, signatures, evidence, escrow, DAO governance and reporting",
      svg: () => {
        const rows = [
          ["Documents", "Salted hashes, Merkle roots, tx IDs", "Documents, drafts, privileged files"],
          ["Signatures", "Hash of signed packet; signer addresses", "Identity, consent, e-sign audit trail"],
          ["Evidence", "Hashes of each custody event", "Evidence files, custody forms, notes"],
          ["Escrow", "Condition status, approvals, releases", "Agreement, funds with licensed holder"],
          ["DAO governance", "Proposals, votes, contract identifiers", "Articles, operating agreement, members"],
          ["Reporting", "—", "Certifications, filings, bar records"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · PUBLIC AND PERMANENT", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · FIRM AND COUNSEL SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 0 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "A ledger cannot be erased. Client documents and identities stay in your systems.",
          body,
        });
      },
    },
    // 6 ─ Rules by date
    {
      file: "legal-blockchain-us-rules-by-date.webp",
      placement: 'H2 "US Regulatory and Legal Requirements"',
      alt: "Rules affecting legal blockchain projects by date: the ESIGN Act in June 2000, FRE 902(13) and 902(14) in December 2017, Wyoming DAO LLCs in July 2021, the Ooki DAO judgment in June 2023, the Wyoming DUNA Act in July 2024, the Lido DAO ruling in November 2024 and the DUNA amendment in July 2026",
      svg: () =>
        frame({
          kicker: K,
          title: "US rules and rulings, by date",
          subtitle: "Current to 4 December 2026. Not legal advice; confirm with your counsel.",
          body:
            timeline(
              [
                { kicker: "JUN 2000", title: "ESIGN Act", sub: "E-signatures and records" },
                { kicker: "DEC 2017", title: "FRE 902(13)/(14)", sub: "Certified records; hashes" },
                { kicker: "JUL 2021", title: "Wyoming", sub: "DAO LLC law" },
                { kicker: "JUN 2023", title: "Ooki DAO", sub: "Default judgment" },
                { kicker: "JUL 2024", title: "Wyoming DUNA", sub: "100+ member nonprofits", accent: true },
                { kicker: "NOV 2024", title: "Lido DAO", sub: "Partnership claim proceeds" },
                { kicker: "JUL 2026", title: "DUNA amended", sub: "Below 100 members" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "Escrow licensing, trust-account opinions and confidentiality duties apply throughout. None of these rules requires a blockchain.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "legal-blockchain-five-stage-delivery-method.webp",
      placement: 'H2 "The BRIEF Delivery Method"',
      alt: "Five-stage legal blockchain delivery: brief the matter and rules; review fit and architecture; implement; evaluate in a pilot; follow through",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, each ending with a document counsel can review",
          body:
            timeline(
              [
                { kicker: "WEEKS 1–3", title: "Brief the matter", sub: "Matter and Rules Map" },
                { kicker: "WEEKS 2–7", title: "Review fit", sub: "Fit and Architecture Assessment, with a no-build option" },
                { kicker: "6–24 WEEKS", title: "Implement", sub: "Release, verification guide, controls", accent: true },
                { kicker: "6–12 WEEKS", title: "Evaluate in a pilot", sub: "Review report and pilot results" },
                { kicker: "ONGOING", title: "Follow through", sub: "Runbook, certification template" },
              ],
              { y: 420, cardH: 170 },
            ) +
            text(80, 730, "Each stage can end with a written decision not to continue. Your counsel joins at stage 1.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-legal.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for legal services: document attestation, evidence records, escrow logic with licensed holders and DAO legal wrappers",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Legal Services", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Attestation · Evidence · Escrow · DAOs", { size: 22, fill: C.muted });
        ["Law firms", "Legal tech", "Legal depts"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Documents (off-chain)", titleSize: 18 },
            { title: "Hashes and proofs", titleSize: 18, accent: true },
            { title: "Courts and counsel", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
