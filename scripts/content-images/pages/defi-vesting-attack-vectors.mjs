import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Service page: /services/defi-vesting-attack-vectors
// Images are written to public/images/defi-vesting-attack-vectors/. Diagrams only.
const K = "Token Vesting Security";

const heading = (y, size = 54) =>
  text(80, y, "Token vesting contract", { size, weight: 700 }) +
  text(80, y + 68, "security review", {
    size,
    weight: 700,
    fill: C.amber,
  });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

const HERO_ALT =
  "Token vesting contract schedule for a four-year grant of 1,000,000 tokens with a one-year cliff: nothing can be claimed on day 364, 250,000 tokens are vested on day 365, 500,000 on day 730 and the full amount on day 1,460";
const FAIL_ALT =
  "Where token vesting contracts have failed, from reported incidents: an unprotected init function at DAO Maker in 2021, missing input validation at Hedgey in 2024 with 44.7 million dollars lost, misused owner rights on the DxSale legacy locker in 2026, and a share accounting error in the UNCX shared vesting pool in October 2026";
const VECTORS_ALT =
  "Twelve attack vectors for a token vesting contract in four groups: access (open initialiser, single owner key, owner reaching locked tokens), accounting (revoke taking vested tokens, shared pool shares, rounding), inputs and tokens (missing input checks, fee and rebasing tokens, top-ups after start) and calls (reentrancy on release, griefing by outsiders, transfer of the grant)";

export default {
  slug: "defi-vesting-attack-vectors",
  contentDir: "defi-vesting-attack-vectors-seo",
  images: [
    {
      file: "token-vesting-contract-security-hero.webp",
      placement: "Hero",
      alt: HERO_ALT,
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "Attack vectors, reviews and safer builds", {
          size: 23,
          fill: C.muted,
        });
        ["Review", "Tests", "Build"].forEach((l, i) => {
          body += pill(80 + i * 200, 530, l, { size: 15, w: 180 });
        });
        body += card(
          900,
          130,
          600,
          120,
          "Day 364: nothing to claim",
          "Four-year grant, one-year cliff",
        );
        body += card(
          900,
          320,
          600,
          120,
          "Day 365: 250,000 vested",
          "A quarter of 1,000,000 tokens",
        );
        body += card(
          900,
          510,
          600,
          120,
          "Day 730: 500,000 vested",
          "Linear release after the cliff",
        );
        body += card(
          900,
          700,
          600,
          120,
          "Day 1,460: fully vested",
          "The balance should reach zero",
          true,
        );
        body += arrow(1200, 250, 1200, 308);
        body += arrow(1200, 440, 1200, 498);
        body += arrow(1200, 630, 1200, 688);
        return frame({ kicker: K, body });
      },
    },
    {
      file: "token-vesting-contract-failures-causes.webp",
      placement: 'H2 "Token Vesting Contract Failures: What the Record Shows"',
      alt: FAIL_ALT,
      svg: () => {
        const rows = [
          ["2021: DAO Maker", "An init function\nanyone could call"],
          ["2024: Hedgey", "Missing input check\n$44.7M lost"],
          ["2026: DxSale locker", "Owner rights used\nto backdate unlocks"],
          ["2026: UNCX pool", "Share accounting\nerror", true],
        ];
        let body = "";
        rows.forEach(([t, s, a], i) => {
          body += card(80 + i * 365, 250, 345, 210, t, s, a);
        });
        body += card(
          80,
          570,
          1440,
          130,
          "No listed incident came from a moved timestamp",
          "Access control, keys, accounting and input checks caused the losses",
        );
        return frame({
          kicker: K,
          title: "Where vesting contracts have failed",
          body,
        });
      },
    },
    {
      file: "token-vesting-contract-twelve-attack-vectors.webp",
      placement: 'H2 "Twelve Attack Vectors for a Token Vesting Contract"',
      alt: VECTORS_ALT,
      svg: () => {
        const rows = [
          [
            "Access",
            "1. Open initialiser\n2. Single owner key\n3. Owner reaches locked tokens",
          ],
          [
            "Accounting",
            "4. Revoke takes vested tokens\n5. Shared pool shares\n7. Rounding",
          ],
          [
            "Inputs and tokens",
            "6. Missing input checks\n8. Fee and rebasing tokens\n9. Top-ups after start",
          ],
          [
            "Calls",
            "10. Reentrancy on release\n11. Griefing by outsiders\n12. Transfer of the grant",
          ],
        ];
        let body = "";
        rows.forEach(([t, s], i) => {
          body += card(80 + i * 365, 230, 345, 280, t, s, i === 0);
        });
        body += card(
          80,
          590,
          1440,
          130,
          "Each vector needs a test that tries it",
          "A check without a test is only an opinion",
        );
        return frame({
          kicker: K,
          title: "Twelve attack vectors in four groups",
          body,
        });
      },
    },
    {
      file: "og-defi-vesting-attack-vectors.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Token vesting contract security: attack vectors, reviews and safer builds",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Attack vectors, reviews and safer builds", {
          size: 23,
          fill: C.muted,
        });
        ["Twelve attack vectors", "Tested checks", "Review or build"].forEach(
          (l, i) => {
            body += pill(80 + i * 320, 400, l, { size: 15, w: 300 });
          },
        );
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain · Service",
          body,
        });
      },
    },
  ],
};
