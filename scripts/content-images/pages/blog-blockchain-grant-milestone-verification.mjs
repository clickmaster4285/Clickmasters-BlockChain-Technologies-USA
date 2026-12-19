import { C, frame, box, text, pill, arrow, path, rect } from "../lib.mjs";

// Blog post: /blogs/blockchain-grant-milestone-verification
// Images are written to public/images/blogs/blockchain-grant-milestone-verification/.
// Diagrams only: no funder, agency or software logos.
const K = "Guide · Grant Milestone Verification";

export default {
  slug: "blogs/blockchain-grant-milestone-verification",
  contentDir: "blog-blockchain-grant-milestone-verification-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-grant-milestone-verification-hero.webp",
      placement: "Hero",
      alt: "Blockchain grant milestone verification: a grantee submits a versioned evidence bundle, two of three reviewers approve it off-chain, a dispute window passes and only then does the payment contract release the milestone",
      svg: () => {
        let body = "";
        body += text(80, 200, "Grant milestone", { size: 52, weight: 700 });
        body += text(80, 264, "verification", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "Evidence, reviewers, disputes and release", {
          size: 23,
          fill: C.muted,
        });
        [
          "Versioned evidence",
          "Reviewer quorum",
          "Dispute window",
          "Separate release",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          560,
          "The ledger records decisions. People verify the work.",
          {
            size: 19,
            fill: C.muted,
          },
        );
        body += box(1000, 150, 440, 110, {
          title: "Evidence bundle · v2",
          sub: "Manifest hash recorded on-chain",
          titleSize: 24,
          subSize: 17,
        });
        ["Reviewer A ✓", "Reviewer B ✓", "Reviewer C"].forEach((t, i) => {
          const x = 1000 + i * 150;
          body += box(x, 340, 140, 90, {
            title: t,
            titleSize: 17,
            accent: i < 2,
          });
          body += arrow(1220, 264, x + 70, 336);
        });
        body += box(1000, 500, 440, 90, {
          title: "Dispute window: 7 days",
          sub: "No challenge raised",
          titleSize: 21,
          subSize: 16,
        });
        body += arrow(1220, 434, 1220, 496);
        body += box(1000, 660, 440, 90, {
          title: "Finance releases $35,000",
          sub: "Once only, by a separate role",
          titleSize: 21,
          subSize: 16,
          accent: true,
        });
        body += arrow(1220, 594, 1220, 656);
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Lifecycle
    {
      file: "grant-milestone-verification-lifecycle.webp",
      placement: 'H2 "The Milestone Lifecycle, From Award to Closeout"',
      alt: "Grant milestone lifecycle: award, evidence submission, automated checks, reviewer approval or rejection, resubmission of a new evidence version after rejection, dispute window after approval, dispute resolution with full, partial or no approval, release by finance, and closeout or cancellation with a refund to the funder; suspension can pause any stage",
      svg: () => {
        let body = "";
        const B = (x, y, t, s, o = {}) =>
          box(x, y, 300, 110, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 15,
            ...o,
          });
        const row1 = [
          ["1 · Award", "Milestones, evidence, rules"],
          ["2 · Evidence submitted", "Manifest hash, version n"],
          ["3 · Automated checks", "Complete, in range, consistent"],
          ["4 · Review", "Approve or reject version n"],
        ];
        row1.forEach(([t, s], i) => {
          const x = 80 + i * 380;
          body += B(x, 215, t, s);
          if (i < 3) body += arrow(x + 304, 270, x + 376, 270);
        });
        // Rejection loop back to submission
        body += path(
          [
            [1290, 215],
            [1290, 190],
            [610, 190],
            [610, 211],
          ],
          { color: C.red, dash: "6 5" },
        );
        body += text(
          700,
          180,
          "Rejected → corrected evidence as version n + 1; old approvals stop counting",
          {
            size: 15,
            fill: C.red,
          },
        );
        body += path(
          [
            [1370, 329],
            [1370, 362],
            [230, 362],
            [230, 392],
          ],
          {},
        );
        body += text(260, 352, "Approval rule met (for example 2 of 3)", {
          size: 15,
          fill: C.muted,
        });
        const row2 = [
          ["5 · Dispute window", "Reviewers may challenge"],
          ["6 · Resolution", "Full, partial or reject"],
          ["7 · Release", "Finance role, once only"],
          ["8 · Closeout", "Refund unreleased funds"],
        ];
        row2.forEach(([t, s], i) => {
          const x = 80 + i * 380;
          body += B(x, 396, t, s, i === 2 ? { accent: true } : {});
          if (i < 3) body += arrow(x + 304, 451, x + 376, 451);
        });
        body += text(
          80,
          560,
          "No dispute raised: the window closes and step 6 is skipped.",
          {
            size: 16,
            fill: C.muted,
          },
        );
        body += rect(80, 620, 1440, 150, {
          r: 16,
          fill: C.bg1,
          stroke: C.stroke,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(110, 658, "AT ANY STAGE", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        body += text(
          110,
          696,
          "Suspend: pause submissions, approvals and releases while an issue is investigated",
          { size: 17, fill: C.text },
        );
        body += text(
          110,
          730,
          "Cancel: unreleased milestones are cancelled and the balance returns to the funder",
          { size: 17, fill: C.text },
        );
        return frame({ kicker: K, title: "From award to closeout", body });
      },
    },
    // 3 ─ Evidence architecture
    {
      file: "grant-milestone-evidence-architecture.webp",
      placement: 'H2 "Designing the Evidence Package"',
      alt: "Grant milestone evidence architecture: reports, enrolment records, site visit notes, photos and expense summaries stay in an access-controlled document store; a salted manifest lists each file and its hash; only the manifest hash, its version and reviewer decisions are recorded on the ledger, and personal data never goes on-chain",
      svg: () => {
        let body = "";
        body += text(80, 196, "OFF-CHAIN: DOCUMENT STORE (ACCESS-CONTROLLED)", {
          size: 14,
          weight: 700,
          fill: C.blue,
          ls: 2,
        });
        const files = [
          ["Signed report", "report.pdf"],
          ["Enrolment summary", "Contains personal data"],
          ["Site visit notes", "Field monitor"],
          ["Expense summary", "Reconciled to ledger"],
        ];
        files.forEach(([t, s], i) => {
          body += box(80, 215 + i * 120, 360, 100, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 15,
          });
          body += arrow(444, 265 + i * 120, 556, 400);
        });
        body += box(560, 300, 420, 200, {
          title: "Manifest · version 2",
          sub: "File list, each file's hash, type, milestone ID, random salt",
          titleSize: 23,
          subSize: 16,
        });
        body += arrow(984, 400, 1096, 400, { color: C.green });
        body += text(1000, 385, "hash", { size: 15, fill: C.green });
        body += rect(1100, 215, 420, 470, {
          r: 16,
          fill: C.bg1,
          stroke: C.stroke,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(1130, 255, "ON-CHAIN", {
          size: 14,
          weight: 700,
          fill: C.green,
          ls: 2,
        });
        [
          "Manifest hash",
          "Evidence version",
          "Reviewer approvals",
          "Rejection reason hash",
          "Dispute decision hash",
          "Release event",
        ].forEach((l, i) => {
          body += pill(1130, 280 + i * 62, l, { size: 15, w: 360 });
        });
        body += text(
          80,
          760,
          "The hash proves the files have not changed since review. It does not prove they are true.",
          { size: 19, fill: C.text, maxWidth: 1400 },
        );
        body += text(
          80,
          800,
          "Personal data stays off the ledger, even encrypted.",
          {
            size: 17,
            fill: C.muted,
          },
        );
        return frame({ kicker: K, title: "What is stored where", body });
      },
    },
    // 4 ─ State machine
    {
      file: "grant-milestone-state-machine.webp",
      placement: 'H2 "Smart Contract Architecture: A Milestone State Machine"',
      alt: "Milestone contract state machine: Pending to Submitted when the grantee submits evidence; Submitted to Approved when reviewer quorum is reached or to Rejected on rejection; Rejected back to Submitted on resubmission; Approved or Rejected to Disputed when challenged; Disputed to Approved or Rejected by the resolver; Approved to Released by the finance role after the dispute window; any state except Released to Cancelled by the program admin",
      svg: () => {
        let body = "";
        const S = (x, y, t, s, o = {}) =>
          box(x, y, 240, 96, {
            title: t,
            sub: s,
            titleSize: 22,
            subSize: 14,
            ...o,
          });
        body += S(80, 300, "Pending", "Awaiting evidence");
        body += S(440, 300, "Submitted", "Version n under review");
        body += S(800, 300, "Approved", "Window open");
        body += S(1200, 300, "Released", "Final", { accent: true });
        body += S(440, 560, "Rejected", "Reason hash recorded");
        body += S(800, 560, "Disputed", "Resolver decides");
        body += S(1200, 560, "Cancelled", "Refund to funder");
        body += arrow(324, 348, 436, 348);
        body += text(330, 330, "grantee", { size: 14, fill: C.muted });
        body += arrow(684, 336, 796, 336);
        body += text(694, 320, "quorum", { size: 14, fill: C.muted });
        body += arrow(1044, 348, 1196, 348, { color: C.green });
        body += text(1052, 330, "finance, after window", {
          size: 14,
          fill: C.green,
        });
        body += arrow(540, 400, 540, 556, { color: C.red });
        body += text(400, 480, "reviewer rejects", { size: 14, fill: C.red });
        body += arrow(600, 556, 600, 400);
        body += text(612, 480, "new version", { size: 14, fill: C.muted });
        body += arrow(900, 400, 900, 556);
        body += text(912, 470, "challenge in window", {
          size: 14,
          fill: C.muted,
        });
        body += arrow(684, 608, 796, 608);
        body += text(690, 594, "grantee", { size: 14, fill: C.muted });
        body += path(
          [
            [800, 640],
            [740, 640],
            [740, 672],
            [684, 672],
          ],
          { color: C.red },
        );
        body += text(500, 700, "resolver rejects", { size: 14, fill: C.red });
        body += path(
          [
            [1044, 590],
            [1100, 590],
            [1100, 380],
            [1048, 380],
          ],
          { color: C.green },
        );
        body += text(1110, 480, "resolver: full", { size: 14, fill: C.green });
        body += text(1110, 500, "or partial", { size: 14, fill: C.green });
        body += text(1200, 700, "Program admin: any state", {
          size: 14,
          fill: C.muted,
        });
        body += text(1200, 720, "except Released", { size: 14, fill: C.muted });
        body += text(
          80,
          790,
          "Every other transition is refused. Released and Cancelled are final.",
          {
            size: 19,
            fill: C.text,
          },
        );
        return frame({ kicker: K, title: "One milestone, seven states", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-grant-milestone-verification.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain grant milestone verification: evidence attestation, disputes and conditional fund release",
      svg: () => {
        let body = text(80, 200, "Grant milestone", { size: 54, weight: 700 });
        body += text(80, 266, "verification", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Evidence, disputes and conditional release", {
          size: 22,
          fill: C.muted,
        });
        ["Evidence hashes", "Reviewer quorum", "Dispute window"].forEach(
          (l, i) => {
            body += pill(80 + i * 300, 390, l, { size: 15, w: 280 });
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
