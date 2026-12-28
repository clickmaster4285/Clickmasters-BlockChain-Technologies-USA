import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/solidity-access-control
// Images are written to public/images/blogs/solidity-access-control/.
// Diagrams only. Roles and limits match the tested PayoutVault example.
const K = "Guide · Solidity Access Control";

const heading = (y) =>
  text(80, y, "Solidity", { size: 58, weight: 700 }) +
  text(80, y + 70, "access control", {
    size: 58,
    weight: 700,
    fill: C.amber,
  });

export default {
  slug: "blogs/solidity-access-control",
  contentDir: "blog-solidity-access-control-seo",
  images: [
    // 1 ─ Hero
    {
      file: "solidity-access-control-hero.webp",
      placement: "Hero",
      alt: "Solidity access control: four questions for every privileged function, who may call it, with what values, when, and for how long",
      svg: () => {
        let body = heading(230);
        body += text(80, 364, "Design, limit and test every permission", {
          size: 23,
          fill: C.muted,
        });
        ["Roles", "Limits", "Expiry", "Tests"].forEach((l, i) => {
          body += pill(80 + i * 165, 530, l, { size: 15, w: 145 });
        });
        [
          ["Who may call it?", "A role named after one job"],
          ["With what values?", "Ceilings and approved lists"],
          ["When?", "While unpaused, or after a delay"],
          ["For how long?", "Until a date, if access is temporary"],
        ].forEach(([t, s], i) => {
          body += box(900, 140 + i * 155, 600, 128, {
            title: t,
            sub: s,
            titleSize: 25,
            subSize: 18,
            accent: i === 0,
          });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Escalation
    {
      file: "role-admin-privilege-escalation.webp",
      placement: 'H2 "Role Hierarchies and Hidden Privilege Escalation"',
      alt: "Role admin privilege escalation compared with a revoke-only design: when the security role is the admin of the minter role, a stolen security key can grant itself the minter role and mint; when security only has an emergency revoke function, the same key can remove roles but its attempt to grant one is refused",
      svg: () => {
        let body = "";
        [
          [
            190,
            "SECURITY IS THE ROLE ADMIN",
            "Grants itself MINTER_ROLE",
            "grantRole succeeds",
            "Mints tokens",
            "Every check passed",
            C.red,
          ],
          [
            510,
            "SECURITY CAN ONLY REVOKE",
            "Tries to grant a role",
            "grantRole reverts",
            "Can only remove roles",
            "The admin restores them",
            undefined,
          ],
        ].forEach(([y, label, t1, s1, t2, s2, stroke]) => {
          body += text(80, y, label, {
            size: 17,
            weight: 700,
            fill: C.amber,
            ls: 2,
          });
          body += box(80, y + 30, 400, 160, {
            title: "Stolen security key",
            sub: "hasRole(MINTER_ROLE) is false",
            titleSize: 24,
            subSize: 17,
          });
          body += arrow(480, y + 110, 588, y + 110);
          body += box(600, y + 30, 400, 160, {
            title: t1,
            sub: s1,
            titleSize: 24,
            subSize: 17,
          });
          body += arrow(1000, y + 110, 1108, y + 110);
          body += box(1120, y + 30, 400, 160, {
            title: t2,
            sub: s2,
            titleSize: 24,
            subSize: 17,
            stroke,
            accent: !stroke,
          });
        });
        return frame({
          kicker: K,
          title: "A role admin can grant as well as revoke",
          body,
        });
      },
    },
    // 3 ─ Vault roles
    {
      file: "payout-vault-role-limits.webp",
      placement: 'H2 "Limiting What a Valid Role Can Do"',
      alt: "Role limits in a payout vault: the operator pays approved payees up to the daily limit, the limit manager sets that limit below a fixed ceiling, the pauser can only pause, security can only revoke roles, and the default admin approves payees, grants roles and unpauses behind a multisig and delay",
      svg: () => {
        let body = "";
        [
          ["ROLE", 80],
          ["CAN DO", 480],
          ["STOPPED BY", 1010],
        ].forEach(([h, x]) => {
          body += text(x, 200, h, {
            size: 15,
            weight: 700,
            fill: C.amber,
            ls: 2,
          });
        });
        [
          ["Operator", "Pay suppliers", "Approved payees and daily limit"],
          [
            "Limit manager",
            "Change the daily limit",
            "Ceiling fixed at deploy",
          ],
          ["Pauser", "Pause payments", "Cannot unpause"],
          ["Security", "Revoke roles", "Cannot grant roles"],
          [
            "Default admin",
            "Approve payees, grant roles, unpause",
            "Multisig and delay (your setup)",
          ],
        ].forEach(([r, can, stop], i) => {
          const y = 222 + i * 116;
          body += box(80, y, 370, 96, {
            title: r,
            titleSize: 23,
            accent: i === 4,
          });
          body += box(480, y, 500, 96, { sub: can, subSize: 20 });
          body += box(1010, y, 510, 96, { sub: stop, subSize: 20 });
        });
        return frame({
          kicker: K,
          title: "What each stolen key could and could not do",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-solidity-access-control.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Solidity access control: how to design and test smart contract permissions",
      svg: () => {
        let body = heading(200);
        body += text(80, 336, "Design and test smart contract permissions", {
          size: 23,
          fill: C.muted,
        });
        ["Roles", "Limits", "Permission tests"].forEach((l, i) => {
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
