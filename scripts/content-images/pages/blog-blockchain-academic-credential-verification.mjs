import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-academic-credential-verification
// Images are written to public/images/blogs/blockchain-academic-credential-verification/.
// Diagrams only: no university logos, seals or real certificates. Dates match the tested example in code/.
const K = "Guide · Academic credentials";

const heading = (y, size = 54) =>
  text(80, y, "Blockchain Credential", { size, weight: 700 }) +
  text(80, y + 68, "Verification", { size, weight: 700, fill: C.amber });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

export default {
  slug: "blogs/blockchain-academic-credential-verification",
  contentDir: "blog-blockchain-academic-credential-verification-seo",
  images: [
    // 1 ─ Hero
    {
      file: "academic-credential-verification-architecture.webp",
      placement: "Hero",
      alt: "Blockchain credential verification architecture: a university approves and signs awards, a shared registry stores issuer facts and dates, the graduate holds the diploma, and an employer checks it while records stay in the student system",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "Digital diplomas and transcripts that last", {
          size: 23,
          fill: C.muted,
        });
        ["Issue", "Share", "Check", "Correct"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        [
          ["Student record system", "Confirmed awards only"],
          ["University issuer", "Signing and two approvals"],
          ["Shared award registry", "Issuers, keys, dates"],
          ["Graduate", "Holds and shares the file"],
          ["Employer or university", "Checks and decides"],
          ["Status list", "Current, replaced, revoked"],
        ].forEach(([t, s], i) => {
          body += card(900, 140 + i * 105, 600, 90, t, s, i === 2);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Verification workflow
    {
      file: "digital-diploma-verification-workflow.webp",
      placement: 'H2 "How Digital Diploma Verification Works"',
      alt: "Digital diploma verification workflow in six steps: employer request, graduate consent, holder check, signature and issuer check, issue date and status check, then a decision by a person",
      svg: () => {
        let body = "";
        [
          ["1. Request", "Employer asks for the degree"],
          ["2. Consent", "Graduate approves"],
          ["3. Holder check", "One-time code is signed"],
        ].forEach(([t, s], i) => {
          const x = 80 + i * 510;
          body += card(x, 230, 420, 150, t, s);
          if (i < 2) body += arrow(x + 420, 305, x + 498, 305);
        });
        body += arrow(1310, 380, 1310, 528);
        body += card(
          1100,
          540,
          420,
          150,
          "4. Signature, issuer",
          "Unchanged, listed, allowed",
        );
        body += card(
          590,
          540,
          420,
          150,
          "5. Date, status",
          "Issued then, still current",
        );
        body += card(
          80,
          540,
          420,
          150,
          "6. Decision",
          "Made by a person",
          true,
        );
        body += arrow(1100, 615, 1022, 615);
        body += arrow(590, 615, 512, 615);
        return frame({
          kicker: K,
          title: "Checks by software, decision by a person",
          body,
        });
      },
    },
    // 3 ─ Stolen key
    {
      file: "stolen-diploma-signing-key-timeline.webp",
      placement: 'H2 "What Happens When a Signing Key Is Stolen?"',
      alt: "Timeline of a stolen diploma signing key: the June 2027 group stays good, the key is stolen on 1 February 2028, the June 2028 group is flagged for review, and a backdated fake fails because it is in no recorded group",
      svg: () => {
        let body = "";
        [
          ["June 2027", "Group issued"],
          ["1 February 2028", "Key stolen"],
          ["June 2028", "Group issued"],
        ].forEach(([t, s], i) => {
          const x = 80 + i * 510;
          body += card(x, 200, 420, 130, t, s, i === 1);
          if (i < 2) body += arrow(x + 420, 265, x + 498, 265);
        });
        body += arrow(290, 330, 290, 428);
        body += arrow(1310, 330, 1310, 428);
        body += card(
          80,
          440,
          420,
          130,
          "Still good",
          "Recorded before the theft",
        );
        body += card(1100, 440, 420, 130, "Flagged", "Review and replace");
        body += arrow(800, 330, 800, 628);
        body += card(
          540,
          640,
          520,
          140,
          "Fake with an old date",
          "Fails: in no recorded group",
        );
        return frame({
          kicker: K,
          title: "A recorded date separates real from fake",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-blockchain-academic-credential-verification.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain credential verification: digital diplomas, transcripts, corrections and revocation",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Digital diplomas and transcripts that last", {
          size: 23,
          fill: C.muted,
        });
        ["Stolen keys", "Corrections", "Closed schools"].forEach((l, i) => {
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
