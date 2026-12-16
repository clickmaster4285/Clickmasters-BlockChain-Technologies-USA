import { C, frame, box, text, pill, rect, numCircle, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-property-records
// Images are written to public/images/blogs/blockchain-property-records/.
const K = "Guide · Blockchain Property Records";

export default {
  slug: "blogs/blockchain-property-records",
  contentDir: "blog-blockchain-property-records-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-property-records-hero.webp",
      placement: "Hero",
      alt: "Blockchain property records for real estate agents: a signed property document stays in secure storage while only its hash and a timestamp go on-chain; a hash match proves the file is unchanged, while ownership, liens and recording are still confirmed by the county record and a title search",
      svg: () => {
        let body = "";
        body += text(80, 220, "Blockchain property", { size: 54, weight: 700 });
        body += text(80, 286, "records", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 344, "What agents can verify on-chain", {
          size: 23,
          fill: C.muted,
        });
        body += text(80, 376, "and what still needs a title search", {
          size: 23,
          fill: C.muted,
        });
        [
          "Document integrity",
          "Timestamps",
          "Event history",
          "Audit trail",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 440 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(80, 680, "A hash proves sameness, not ownership.", {
          size: 19,
          fill: C.muted,
        });
        // Document → hash → chain
        body += rect(900, 160, 230, 290, {
          r: 14,
          fill: C.card,
          stroke: C.stroke,
        });
        body += text(925, 205, "Purchase", { size: 22, weight: 700 });
        body += text(925, 235, "agreement.pdf", { size: 18, fill: C.muted });
        [270, 300, 330, 360, 390].forEach((y, i) => {
          body += rect(925, y, i === 4 ? 110 : 180, 10, {
            r: 4,
            fill: C.card2,
            stroke: C.card2,
          });
        });
        body += arrow(1140, 305, 1220, 305);
        body += rect(1230, 240, 290, 130, {
          r: 14,
          fill: "#1f2033",
          stroke: C.amber,
          sw: 2,
        });
        body += text(1255, 285, "SHA-256 hash", {
          size: 22,
          weight: 700,
          fill: C.amber,
        });
        body += text(1255, 320, "9f2c…e71a", {
          size: 20,
          fill: C.text,
          mono: true,
        });
        body += text(1255, 350, "+ timestamp", { size: 16, fill: C.muted });
        body += arrow(1375, 375, 1375, 450);
        ["Block", "Block", "Block"].forEach((b, i) => {
          const x = 1170 + i * 120;
          body += rect(x, 460, 100, 70, {
            r: 10,
            fill: C.card,
            stroke: i === 2 ? C.amber : C.stroke,
            sw: 2,
          });
          body += text(x + 50, 502, b, {
            size: 16,
            anchor: "middle",
            fill: i === 2 ? C.amber : C.muted,
          });
        });
        body += rect(900, 590, 620, 120, {
          r: 14,
          fill: C.card,
          stroke: C.blue,
          sw: 2,
        });
        body += text(930, 637, "Still off-chain", {
          size: 22,
          weight: 700,
          fill: C.blue,
        });
        body += text(
          930,
          675,
          "County record · title search · identity checks",
          { size: 18, fill: C.muted },
        );
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Verification workflow
    {
      file: "blockchain-property-document-verification-workflow.webp",
      placement: 'H2 "How Blockchain Property Verification Works"',
      alt: "Blockchain property document verification in eight steps: a document is created or received, the original is stored securely, a SHA-256 hash is calculated, the hash and limited metadata are written to a blockchain, authorized parties get access, a later copy is hashed again, the two hashes are compared, and a mismatch shows the file has changed",
      svg: () => {
        let body = "";
        const steps = [
          ["Document received", "Signed agreement, payoff letter"],
          ["Original stored", "Encrypted, access-controlled"],
          ["Hash calculated", "SHA-256 of the final file"],
          ["Hash written on-chain", "Timestamp, type, deal ID only"],
          ["Access granted", "Agents, title, lender, client"],
          ["Copy hashed again", "The version someone holds later"],
          ["Hashes compared", "Registered vs current"],
          ["Match or mismatch", "Mismatch: find the right version"],
        ];
        steps.forEach(([t, s], i) => {
          const x = 80 + (i % 4) * 365;
          const y = 190 + Math.floor(i / 4) * 300;
          body += box(x, y, 335, 220, {
            kicker: `STEP ${i + 1}`,
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            top: true,
            accent: i === 3 || i === 6,
          });
          if (i % 4 !== 3) body += arrow(x + 337, y + 110, x + 363, y + 110);
        });
        body += text(
          80,
          820,
          "Personal data stays off-chain. Only the hash and minimal metadata are written.",
          { size: 19, fill: C.muted },
        );
        return frame({ kicker: K, title: "How a document check works", body });
      },
    },
    // 3 ─ Can vs cannot
    {
      file: "blockchain-can-cannot-verify-property.webp",
      placement: 'H2 "What Blockchain Can and Cannot Verify"',
      alt: "What blockchain can and cannot verify for property documents: it can show a file matches a registered hash, that a record existed at a given time, that the event history is unchanged and which key registered each step; it cannot show the document was legally valid, the signer had authority, the seller owns the property, no liens exist or the deed was properly recorded",
      svg: () => {
        let body = "";
        body += rect(80, 180, 690, 620, {
          r: 16,
          fill: C.card,
          stroke: C.green,
          sw: 2,
        });
        body += text(115, 235, "A blockchain record can show", {
          size: 26,
          weight: 700,
          fill: C.green,
        });
        [
          "File matches the registered hash",
          "Record existed at a given time",
          "Event history is unchanged",
          "Which key registered each step",
        ].forEach((l, i) => {
          body += text(115, 310 + i * 95, "✓", {
            size: 28,
            weight: 700,
            fill: C.green,
          });
          body += text(160, 310 + i * 95, l, { size: 23 });
        });
        body += rect(830, 180, 690, 620, {
          r: 16,
          fill: C.card,
          stroke: C.red,
          sw: 2,
        });
        body += text(865, 235, "It cannot show", {
          size: 26,
          weight: 700,
          fill: C.red,
        });
        [
          "The document was legally valid",
          "The signer had authority",
          "The seller owns the property",
          "No liens, judgments or taxes",
          "The deed was properly recorded",
          "No disputes or easements",
        ].forEach((l, i) => {
          body += text(865, 300 + i * 80, "✕", {
            size: 26,
            weight: 700,
            fill: C.red,
          });
          body += text(905, 300 + i * 80, l, { size: 22 });
        });
        body += text(
          80,
          850,
          "Right column: county record, title search, title insurance and legal review.",
          { size: 19, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "What a hash proves, and what it does not",
          body,
        });
      },
    },
    // 4 ─ vs title search
    {
      file: "blockchain-records-vs-title-search.webp",
      placement:
        'H2 "Blockchain Property Records vs Traditional Title Searches"',
      alt: "Four systems in a property transaction compared: the county recorder gives public notice and sets priority, the title search finds defects and liens, title insurance pays covered claims including certain forgery losses, and a blockchain document registry proves document integrity and timing but has no legal effect on its own",
      svg: () => {
        let body = "";
        const cols = [
          [
            "County recorder",
            "Official public index",
            "Public notice and priority",
            C.blue,
          ],
          [
            "Title search",
            "Examiner reviews history",
            "Finds liens and defects",
            C.blue,
          ],
          [
            "Title insurance",
            "Policy for owner or lender",
            "Pays covered claims",
            C.blue,
          ],
          [
            "Blockchain registry",
            "Hashes and events",
            "Integrity and timing only",
            C.amber,
          ],
        ];
        cols.forEach(([t, a, b, col], i) => {
          const x = 80 + i * 360;
          body += rect(x, 190, 330, 470, {
            r: 16,
            fill: i === 3 ? "#1f2033" : C.card,
            stroke: col,
            sw: 2,
          });
          body += text(x + 30, 250, t, { size: 25, weight: 700, fill: col });
          body += text(x + 30, 320, "WHAT IT IS", {
            size: 13,
            weight: 700,
            fill: C.muted,
            ls: 2,
          });
          body += text(x + 30, 355, a, { size: 20, maxWidth: 280 });
          body += text(x + 30, 450, "WHAT IT ESTABLISHES", {
            size: 13,
            weight: 700,
            fill: C.muted,
            ls: 2,
          });
          body += text(x + 30, 485, b, { size: 20, maxWidth: 280 });
          body += text(
            x + 30,
            610,
            i === 3 ? "Supports the others" : "Legally relied on",
            { size: 17, fill: i === 3 ? C.amber : C.muted },
          );
        });
        body += text(
          80,
          730,
          "Blockchain records add a shared, tamper-evident layer. They do not replace the other three.",
          { size: 21, fill: C.text },
        );
        return frame({
          kicker: K,
          title: "Four records, four different jobs",
          body,
        });
      },
    },
    // 5 ─ Architecture
    {
      file: "brokerage-document-verification-architecture.webp",
      placement: 'H2 "What a Blockchain Property Verification System Needs"',
      alt: "Brokerage document verification architecture: transaction management and e-signature platforms send executed documents to a hashing service; originals go to encrypted off-chain storage with role-based access, only hashes and minimal metadata go to the blockchain, and a verification page or API lets authorized agents, title officers, lenders and clients check a file",
      svg: () => {
        let body = "";
        body += box(80, 200, 360, 130, {
          title: "Transaction platform",
          sub: "e.g. dotloop API",
          titleSize: 23,
          subSize: 17,
        });
        body += box(80, 370, 360, 130, {
          title: "E-signature",
          sub: "e.g. DocuSign Connect",
          titleSize: 23,
          subSize: 17,
        });
        body += box(80, 540, 360, 130, {
          title: "Identity and roles",
          sub: "Verified users, offices",
          titleSize: 23,
          subSize: 17,
        });
        body += arrow(445, 265, 590, 400);
        body += arrow(445, 435, 590, 435);
        body += arrow(445, 605, 590, 470);
        body += box(600, 360, 360, 150, {
          title: "Hashing service",
          sub: "SHA-256 of final files · audit log",
          titleSize: 24,
          subSize: 17,
          accent: true,
        });
        body += arrow(965, 400, 1100, 270);
        body += arrow(965, 470, 1100, 600);
        body += rect(1110, 190, 410, 180, {
          r: 16,
          fill: C.card,
          stroke: C.blue,
          sw: 2,
        });
        body += text(1140, 240, "OFF-CHAIN", {
          size: 14,
          weight: 700,
          fill: C.blue,
          ls: 2,
        });
        body += text(1140, 280, "Encrypted document storage", {
          size: 22,
          weight: 700,
        });
        body += text(1140, 315, "Names, prices, accounts", {
          size: 17,
          fill: C.muted,
        });
        body += text(1140, 345, "Backups and retention rules", {
          size: 17,
          fill: C.muted,
        });
        body += rect(1110, 520, 410, 160, {
          r: 16,
          fill: "#1f2033",
          stroke: C.amber,
          sw: 2,
        });
        body += text(1140, 570, "ON-CHAIN", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        body += text(1140, 610, "Hash + timestamp + deal ID", {
          size: 22,
          weight: 700,
        });
        body += text(1140, 645, "No personal data", {
          size: 17,
          fill: C.muted,
        });
        body += box(600, 700, 920, 110, {
          title: "Verification page / API",
          sub: "Agents · title officers · lenders · clients check a file: match or mismatch",
          titleSize: 22,
          subSize: 17,
        });
        return frame({
          kicker: K,
          title: "A brokerage verification layer",
          body,
        });
      },
    },
    // 6 ─ OG
    {
      file: "og-blockchain-property-records.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain property records: what real estate agents can verify and what still needs a title search",
      svg: () => {
        let body = text(80, 210, "Blockchain property", {
          size: 56,
          weight: 700,
        });
        body += text(80, 278, "records", {
          size: 56,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          338,
          "What agents can verify, and what still needs a title search",
          { size: 21, fill: C.muted },
        );
        ["Document hashes", "Title search", "Audit trail"].forEach((l, i) => {
          body += pill(80 + i * 300, 400, l, { size: 15, w: 280 });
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
