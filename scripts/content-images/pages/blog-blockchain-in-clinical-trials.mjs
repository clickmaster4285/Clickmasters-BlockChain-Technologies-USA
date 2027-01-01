import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-in-clinical-trials
// Images are written to public/images/blogs/blockchain-in-clinical-trials/.
// Diagrams only: no company or agency logos. The trial shown is fictional.
const K = "Guide · Clinical trials";

const heading = (y, size = 54) =>
  text(80, y, "Blockchain in", { size, weight: 700 }) +
  text(80, y + 68, "Clinical Trials", { size, weight: 700, fill: C.amber });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

export default {
  slug: "blogs/blockchain-in-clinical-trials",
  contentDir: "blog-blockchain-in-clinical-trials-seo",
  images: [
    {
      file: "blockchain-in-clinical-trials-overview.webp",
      placement: "Hero",
      alt: "Blockchain in clinical trials: sponsor, ethics board, research sites and CRO share a permissioned ledger with protocol versions, approvals and keyed fingerprints, while clinical data and signed forms stay in private systems",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "The right protocol version at every site", {
          size: 23,
          fill: C.muted,
        });
        ["Publish", "Approve", "Train", "Start"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        [
          ["Sponsor", "Protocol and form versions"],
          ["Ethics board", "Decision for each site"],
          ["Research sites", "Training, start dates, visits"],
          ["CRO", "Compares copies with the history"],
          ["Permissioned ledger", "Versions, dates, fingerprints"],
          ["Private clinical systems", "Patient data and signed forms"],
          ["Audit view", "Read only"],
        ].forEach(([t, s], i) => {
          body += card(900, 118 + i * 93, 600, 82, t, s, i === 4);
        });
        return frame({ kicker: K, body });
      },
    },
    {
      file: "clinical-trial-ledger-architecture.webp",
      placement: 'H2 "Architecture: What Goes on the Ledger?"',
      alt: "Clinical trial architecture: sponsor, ethics board, research sites and CRO connect to private clinical systems that hold patient data, signed forms and keys; only version numbers, decisions, dates and keyed fingerprints pass to the permissioned blockchain, which feeds a read-only audit view",
      svg: () => {
        let body = "";
        ["Sponsor", "Ethics board", "Research sites", "CRO"].forEach((l, i) => {
          body += card(80 + i * 365, 180, 335, 80, l);
          body += arrow(247 + i * 365, 260, 247 + i * 365, 312);
        });
        body += card(
          80,
          325,
          1430,
          130,
          "Private clinical systems",
          "Patient data, signed forms and secret keys stay here (EDC and eTMF)",
        );
        body += arrow(795, 455, 795, 548);
        body += text(830, 510, "Only fingerprints, versions and dates pass", {
          size: 20,
          fill: C.muted,
        });
        body += card(
          80,
          560,
          1430,
          110,
          "Permissioned blockchain",
          "Protocol versions, approvals, start dates, corrections, flags",
          true,
        );
        body += arrow(795, 670, 795, 718);
        body += card(
          80,
          730,
          1430,
          90,
          "Audit view",
          "Read only, for monitors and inspectors",
        );
        return frame({
          kicker: K,
          title: "Patient data stays out of the ledger",
          body,
        });
      },
    },
    {
      file: "protocol-amendment-three-sites-timeline.webp",
      placement: 'H2 "How a Protocol Amendment Moves Through the System"',
      alt: "Timeline of one protocol amendment at three fictional sites over 50 days: site A starts version 2 on day 12, site B on day 40, and site C is approved on day 20 but stays on version 1 because staff are not trained",
      svg: () => {
        const x0 = 300;
        const px = (d) => x0 + d * 24;
        let body = "";
        [0, 10, 20, 30, 40, 50].forEach((d) => {
          body += text(px(d) - 28, 215, `Day ${d}`, {
            size: 19,
            fill: C.muted,
          });
        });
        [
          ["Site A", 12],
          ["Site B", 40],
          ["Site C", 50],
        ].forEach(([n, d], i) => {
          const y = 250 + i * 160;
          body += text(80, y + 62, n, { size: 28, weight: 700 });
          body += card(px(0), y, d * 24 - 6, 105, "Version 1");
          if (d < 50)
            body += card(px(d), y, (50 - d) * 24, 105, "Version 2", "", true);
        });
        body += text(
          px(0),
          718,
          "Site C: approved on day 20, but staff are not trained yet.",
          { size: 21, fill: C.muted },
        );
        body += text(
          px(0),
          760,
          "On day 30, version 1 is correct at sites B and C and wrong at site A.",
          { size: 21, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "One amendment, three start dates",
          body,
        });
      },
    },
    {
      file: "og-blockchain-in-clinical-trials.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain in clinical trials: keeping every site on the right protocol version",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "The right protocol version at every site", {
          size: 23,
          fill: C.muted,
        });
        ["Versions", "Consent", "Data history"].forEach((l, i) => {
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
