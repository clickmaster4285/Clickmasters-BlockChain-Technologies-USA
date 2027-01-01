import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-automotive-vehicle-history-management
// Images are written to public/images/blogs/blockchain-automotive-vehicle-history-management/.
// Diagrams only. Figures match the tests in the package's code/ folder.
const K = "Guide · Vehicle history records";

const heading = (y, size = 54) =>
  text(80, y, "Blockchain", { size, weight: 700 }) +
  text(80, y + 68, "Vehicle History", { size, weight: 700, fill: C.amber });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

export default {
  slug: "blogs/blockchain-automotive-vehicle-history-management",
  contentDir: "blog-blockchain-automotive-vehicle-history-management-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-vehicle-history-architecture.webp",
      placement: "Hero",
      alt: "Blockchain vehicle history platform in seven layers: vehicle identity, participant registry, ledger and contracts, document store, access service, integration layer, and portals and history check",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "Maintenance, repair and ownership records", {
          size: 23,
          fill: C.muted,
        });
        ["Identify", "Sign", "Correct", "Share"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        [
          ["Vehicle identity", "One record, one physical car"],
          ["Participant registry", "Approved workshops"],
          ["Ledger and contracts", "Signed entries and disputes"],
          ["Document store", "Encrypted, off the ledger"],
          ["Access service", "Who sees which fields"],
          ["Integration layer", "Dealer, workshop and fleet"],
          ["Portals and history check", "Owners and buyers"],
        ].forEach(([t, s], i) => {
          body += card(900, 118 + i * 93, 600, 82, t, s, i === 2);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Record path
    {
      file: "vehicle-maintenance-record-verification.webp",
      placement: 'H2 "Recording Maintenance and Repairs"',
      alt: "Vehicle maintenance record path: a workshop closes and signs a job, the contract checks the shop, work type, date and duplicate job number, and the entry is recorded; the invoice stays in an encrypted store, and later corrections link to the original entry",
      svg: () => {
        let body = "";
        [
          ["Workshop signs", "Job, mileage, date"],
          ["Contract checks", "Shop, type, duplicate"],
          ["Entry recorded", "Original is kept"],
        ].forEach(([t, s], i) => {
          body += card(80 + i * 550, 230, 340, 130, t, s, i === 1);
          if (i < 2) body += arrow(420 + i * 550, 295, 618 + i * 550, 295);
        });
        body += card(
          80,
          530,
          340,
          130,
          "Invoice and photos",
          "Encrypted, off the ledger",
        );
        body += arrow(250, 360, 250, 518);
        body += card(
          1180,
          530,
          340,
          130,
          "Correction",
          "Links to the original",
        );
        body += arrow(1350, 360, 1350, 518);
        body += card(
          630,
          530,
          340,
          130,
          "Buyer view",
          "Corrected value and status",
        );
        body += arrow(1180, 595, 982, 595);
        return frame({
          kicker: K,
          title: "From closed job to checkable record",
          body,
        });
      },
    },
    // 3 ─ Rollback
    {
      file: "odometer-rollback-conflict.webp",
      placement: 'H2 "Odometer Fraud: Why Simple Rules Fail"',
      alt: "Odometer rollback example: two early readings of 98,000 and 112,000 are true, then the odometer is rolled back and three later readings of 71,000, 74,000 and 79,000 are false, so a majority rule would choose the wrong side and an inspection is needed",
      svg: () => {
        let body = "";
        [
          ["98,000", "True"],
          ["112,000", "True"],
          ["71,000", "False"],
          ["74,000", "False"],
          ["79,000", "False"],
        ].forEach(([t, s], i) => {
          body += card(80 + i * 298, 250, 248, 130, t, s, i < 2);
          if (i < 4) body += arrow(328 + i * 298, 315, 370 + i * 298, 315);
        });
        body += text(651, 226, "Rolled back here", {
          size: 19,
          fill: C.amber,
          anchor: "middle",
        });
        body += card(
          80,
          540,
          546,
          130,
          "2 readings support the truth",
          "A majority rule rejects them",
        );
        body += card(
          676,
          540,
          844,
          130,
          "3 readings support the fraud",
          "Flag the conflict and inspect the car",
        );
        return frame({
          kicker: K,
          title: "The majority of readings can be wrong",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-blockchain-automotive-vehicle-history-management.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain vehicle history: architecture for maintenance, repair and ownership records",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Maintenance, repair and ownership records", {
          size: 23,
          fill: C.muted,
        });
        ["Vehicle identity", "Signed records", "Buyer checks"].forEach(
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
