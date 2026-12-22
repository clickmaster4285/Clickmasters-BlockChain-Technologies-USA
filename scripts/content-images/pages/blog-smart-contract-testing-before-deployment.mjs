import { C, frame, box, text, pill, arrow, rect } from "../lib.mjs";

// Blog post: /blogs/smart-contract-testing-before-deployment
// Images are written to public/images/blogs/smart-contract-testing-before-deployment/.
// Diagrams only. Results shown are from the article's own test runs (Hardhat 3.25, 22 Dec 2026).
const K = "Guide · Smart Contract Testing Before Deployment";

export default {
  slug: "blogs/smart-contract-testing-before-deployment",
  contentDir: "blog-smart-contract-testing-before-deployment-seo",
  images: [
    // 1 ─ Hero
    {
      file: "smart-contract-testing-before-deployment-hero.webp",
      placement: "Hero",
      alt: "Smart contract testing before deployment: a vesting contract moves through unit tests, fuzz tests, invariant tests, static analysis, a mainnet fork test, a deployment script test and release gates before mainnet",
      svg: () => {
        let body = "";
        body += text(80, 200, "Smart contract testing", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "before deployment", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 324, "One contract, every stage, real results.", {
          size: 23,
          fill: C.muted,
        });
        ["Unit and fuzz", "Invariants", "Fork tests", "Release gates"].forEach(
          (l, i) => {
            body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
              size: 15,
              w: 310,
            });
          },
        );
        body += text(
          80,
          560,
          "Each technique catches what the last one missed.",
          {
            size: 19,
            fill: C.muted,
          },
        );
        const stages = [
          "Specification",
          "Unit tests",
          "Fuzz tests",
          "Invariant tests",
          "Static analysis",
          "Fork tests",
          "Deploy script test",
          "Release gates",
        ];
        stages.forEach((s, i) => {
          const y = 110 + i * 82;
          body += box(1000, y, 420, 62, {
            title: s,
            titleSize: 18,
            accent: i === stages.length - 1,
          });
          if (i < stages.length - 1)
            body += arrow(1210, y + 63, 1210, y + 81, { color: C.amber });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Spec to test plan
    {
      file: "specification-to-test-plan.webp",
      placement: "Step 1: Turn the Specification Into Testable Properties",
      alt: "Smart contract test plan: each rule in the vesting specification maps to a property and to the technique that can check it, from boundary unit tests to invariant tests, fork tests and a deployment script test",
      svg: () => {
        let body = "";
        const rows = [
          ["Nothing before the cliff", "Unit test at the boundary"],
          ["Vesting never goes backwards", "Fuzz test"],
          ["Revoke never takes vested tokens", "Invariant: solvency"],
          ["No tokens created or lost", "Invariant: conservation"],
          ["Works with the real token", "Mainnet fork test"],
          ["Deployment matches the plan", "Deployment script test"],
        ];
        body += text(80, 200, "RULE IN THE SPECIFICATION", {
          size: 14,
          weight: 700,
          fill: C.blue,
          ls: 2,
        });
        body += text(980, 200, "TECHNIQUE THAT CHECKS IT", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        rows.forEach(([r, t], i) => {
          const y = 222 + i * 96;
          body += box(80, y, 620, 76, {
            title: r,
            titleSize: 19,
            stroke: C.blue,
          });
          body += arrow(704, y + 38, 974, y + 38, { color: C.amber });
          body += box(980, y, 540, 76, {
            title: t,
            titleSize: 19,
            accent: i === 2,
          });
        });
        return frame({
          kicker: K,
          title: "Write the test plan from the specification",
          body,
        });
      },
    },
    // 3 ─ Invariant result
    {
      file: "invariant-caught-refund-bug.webp",
      placement: "Step 4: Invariant Tests for Call Sequences",
      alt: "Invariant testing result: with a planted refund bug, the token conservation invariant passed while the solvency invariant failed on a two-call sequence of moving time forward and then revoking, and unit and fuzz tests also passed",
      svg: () => {
        let body = "";
        body += box(80, 190, 1440, 100, {
          kicker: "PLANTED BUG",
          title: "refund = total − released   (should be total − vested)",
          titleSize: 22,
        });
        const res = [
          [
            "Unit and fuzz tests",
            "Passed",
            C.green,
            "No test revoked after time passed",
          ],
          [
            "Invariant: tokens conserved",
            "Passed",
            C.green,
            "Tokens went to the wrong party, none were lost",
          ],
          [
            "Invariant: solvent",
            "Failed",
            C.red,
            "Counterexample: warp(), then revoke()",
          ],
        ];
        res.forEach(([t, r, col, sub], i) => {
          const x = 80 + i * 490;
          body += rect(x, 340, 450, 300, {
            fill: "rgba(255,255,255,0.02)",
            stroke: col,
          });
          body += text(x + 225, 400, t, {
            size: 21,
            weight: 600,
            anchor: "middle",
          });
          body += text(x + 225, 480, r.toUpperCase(), {
            size: 40,
            weight: 700,
            fill: col,
            anchor: "middle",
          });
          body += text(x + 225, 560, sub, {
            size: 17,
            fill: C.muted,
            anchor: "middle",
            maxWidth: 400,
          });
        });
        body += text(
          800,
          720,
          "The invariant you choose decides which bugs your suite can see.",
          { size: 21, weight: 600, anchor: "middle" },
        );
        return frame({
          kicker: K,
          title: "Conservation passed. Solvency caught the bug.",
          body,
        });
      },
    },
    // 4 ─ Release gates
    {
      file: "smart-contract-release-gates.webp",
      placement: "Testnet Rehearsal and Release Gates",
      alt: "Smart contract release gates before mainnet: specification coverage, test suites, static analysis, fork tests, deployment rehearsal, test quality, independent audit and operations, each with evidence that can be checked",
      svg: () => {
        let body = "";
        const gates = [
          ["Specification coverage", "Every rule has a test"],
          ["Test suites", "Unit, fuzz, invariant in CI"],
          ["Static analysis", "Findings fixed or explained"],
          ["Fork tests", "Real tokens, pinned block"],
          ["Deployment rehearsal", "Production script, dry run"],
          ["Test quality", "Coverage plus mutation results"],
          ["Independent audit", "Fixes covered by regression tests"],
          ["Operations", "Monitoring and owners ready"],
        ];
        gates.forEach(([t, s], i) => {
          const x = 80 + (i % 4) * 365;
          const y = 220 + Math.floor(i / 4) * 230;
          body += box(x, y, 335, 170, {
            kicker: `GATE ${i + 1}`,
            title: t,
            sub: s,
            titleSize: 21,
            subSize: 16,
            accent: i === 6,
            top: true,
          });
        });
        body += text(800, 820, "Evidence someone can check, not a promise.", {
          size: 19,
          fill: C.muted,
          anchor: "middle",
        });
        return frame({
          kicker: K,
          title: "Release gates before mainnet",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-smart-contract-testing-before-deployment.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Smart contract testing before deployment: a worked test plan from specification to mainnet",
      svg: () => {
        let body = text(80, 200, "Smart contract testing", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "before deployment", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "A worked test plan from specification to mainnet",
          {
            size: 22,
            fill: C.muted,
          },
        );
        ["Fuzz and invariants", "Fork tests", "Release gates"].forEach(
          (l, i) => {
            body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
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
