import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-land-registry-development
// Images are written to public/images/blogs/blockchain-land-registry-development/.
// Diagrams only: no government logos, seals or coins. The parcel is fictional.
const K = "Guide · Land registry";

const heading = (y, size = 54) =>
  text(80, y, "Blockchain Land", { size, weight: 700 }) +
  text(80, y + 68, "Registry", { size, weight: 700, fill: C.amber });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

export default {
  slug: "blogs/blockchain-land-registry-development",
  contentDir: "blog-blockchain-land-registry-development-seo",
  images: [
    {
      file: "blockchain-land-registry-architecture.webp",
      placement: "Hero",
      alt: "Blockchain land registry architecture in seven layers: users and institutions, applications, identity and permission, land and map records, a permissioned ledger with fingerprints and approvals, private document storage, and integration with outside systems",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "Deeds, ownership records and title checks", {
          size: 23,
          fill: C.muted,
        });
        ["Apply", "Survey", "Review", "Approve"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        [
          ["Users and institutions", "Owners, registry, survey, courts"],
          ["Applications", "Citizen portal, examiner desk"],
          ["Identity and permission", "Who acts, and for whom"],
          ["Land and map records", "Register, GIS, survey files"],
          ["Permissioned ledger", "Fingerprints, approvals, holds"],
          ["Private storage", "Deeds, orders, identity papers"],
          ["Integration", "Tax, planning, lenders, courts"],
        ].forEach(([t, s], i) => {
          body += card(900, 118 + i * 93, 600, 82, t, s, i === 4);
        });
        return frame({ kicker: K, body });
      },
    },
    {
      file: "land-ownership-transfer-workflow.webp",
      placement: 'H2 "How a Property Transfer Works, Step by Step"',
      alt: "Land ownership transfer workflow: the owner and buyer apply, an examiner reviews identity, mortgages and holds, a different registrar approves, the register changes, and the ledger adds a new entry while the old entry stays",
      svg: () => {
        let body = "";
        [
          ["1. Application", "Owner and buyer apply"],
          ["2. Automatic checks", "Queue, mortgage, court hold"],
          ["3. Examiner review", "Identity, deed, consents"],
        ].forEach(([t, s], i) => {
          const x = 80 + i * 510;
          body += card(x, 190, 420, 130, t, s);
          if (i < 2) body += arrow(x + 420, 255, x + 498, 255);
        });
        body += arrow(1310, 320, 1310, 418);
        body += card(
          1100,
          430,
          420,
          130,
          "4. Registrar decides",
          "A second person",
          true,
        );
        body += arrow(1100, 495, 1022, 495);
        body += card(
          590,
          430,
          420,
          130,
          "5. Register changes",
          "Official record",
        );
        body += arrow(590, 495, 512, 495);
        body += card(
          80,
          430,
          420,
          130,
          "6. Ledger entry",
          "Proof of the decision",
        );
        body += text(80, 655, "What the parcel history shows afterwards:", {
          size: 21,
          fill: C.muted,
        });
        [
          ["Entry 1: first registration", "Previous owner, still readable"],
          ["Entry 2: transfer", "New owner, now current"],
          ["Later: a correction", "Replaces, never erases"],
        ].forEach(([t, s], i) => {
          const x = 80 + i * 510;
          body += card(x, 685, 420, 115, t, s);
          if (i < 2) body += arrow(x + 420, 742, x + 498, 742);
        });
        return frame({
          kicker: K,
          title: "People decide, the ledger remembers",
          body,
        });
      },
    },
    {
      file: "overlapping-parcels-valid-fingerprints.webp",
      placement: 'H2 "Maps, Surveys and Parcel Numbers"',
      alt: "Two neighboring land parcels, HR-1042 and HR-1043, overlap by 90 square meters although each survey file has a valid fingerprint; only a map comparison finds the conflict and sends it to a surveyor",
      svg: () => {
        let body = "";
        const rect = (x, w, stroke) =>
          `<rect x="${x}" y="230" width="${w}" height="360" fill="${stroke}" fill-opacity="0.12" stroke="${stroke}" stroke-width="3"/>`;
        body += rect(80, 420, C.muted) + rect(440, 420, C.amber);
        body += `<rect x="440" y="230" width="60" height="360" fill="${C.amber}" fill-opacity="0.55"/>`;
        body += text(130, 400, "HR-1042", { size: 28, weight: 700 });
        body += text(600, 400, "HR-1043", { size: 28, weight: 700 });
        body += text(330, 640, "Overlap: 90 square meters", {
          size: 23,
          fill: C.amber,
        });
        body += text(80, 690, "Not to scale. Fictional parcels.", {
          size: 17,
          fill: C.muted,
        });
        [
          ["Fingerprint check: HR-1042", "Valid"],
          ["Fingerprint check: HR-1043", "Valid"],
          ["Map comparison", "Conflict found"],
          ["Next step", "Surveyor and examiner"],
        ].forEach(([t, s], i) => {
          body += card(980, 200 + i * 145, 540, 110, t, s, i === 2);
        });
        body += arrow(1250, 600, 1250, 623);
        return frame({
          kicker: K,
          title: "A valid fingerprint can hide a boundary conflict",
          body,
        });
      },
    },
    {
      file: "og-blockchain-land-registry-development.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain land registry development: modernizing deeds, ownership records and title verification",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Deeds, ownership records and title checks", {
          size: 23,
          fill: C.muted,
        });
        ["Records", "Surveys", "Approvals"].forEach((l, i) => {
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
