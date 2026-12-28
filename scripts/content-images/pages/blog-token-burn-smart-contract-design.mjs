import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/token-burn-smart-contract-design
// Images are written to public/images/blogs/token-burn-smart-contract-design/.
// Diagrams only: no protocol logos. Figures match the tested example in the
// article (1,000,000-token fixed supply; 100 sent to a dead address, 100 burned).
const K = "Guide · Token Burn Smart Contract Design";

export default {
  slug: "blogs/token-burn-smart-contract-design",
  contentDir: "blog-token-burn-smart-contract-design-seo",
  images: [
    // 1 ─ Hero
    {
      file: "token-burn-smart-contract-design-hero.webp",
      alt: "Token burn smart contract design: a burn source, a trigger, limits the contract enforces, the burn itself and an event, with three outcomes compared: burn() lowers totalSupply, a dead-address transfer leaves totalSupply unchanged, and a locked treasury only changes how circulating supply is defined",
      placement: "Hero",
      svg: () => {
        let body = "";
        body += text(80, 200, "Token burn", { size: 54, weight: 700 });
        body += text(80, 266, "smart contract design", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "Supply accounting, access control and governance",
          { size: 23, fill: C.muted },
        );
        ["Source", "Trigger", "Limits", "Burn", "Event"].forEach((l, i) => {
          body += pill(80 + i * 140, 530, l, { size: 15, w: 124 });
        });
        body += text(80, 480, "Only one of these changes totalSupply().", {
          size: 19,
          fill: C.muted,
        });
        const rows = [
          ["burn(amount)", "totalSupply falls; Transfer to address(0)", true],
          [
            "transfer to 0x…dEaD",
            "totalSupply unchanged; balance still visible",
            false,
          ],
          [
            "held in a locked treasury",
            "totalSupply unchanged; excluded only by definition",
            false,
          ],
        ];
        rows.forEach(([t, s, a], i) => {
          body += box(900, 150 + i * 190, 600, 150, {
            title: t,
            sub: s,
            titleSize: 22,
            subSize: 16,
            accent: a,
          });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Three outcomes with numbers
    {
      file: "burn-vs-dead-address-vs-circulating.webp",
      placement: 'H2 "Burned, Sent to a Dead Address, or Out of Circulation"',
      alt: "Worked example on a 1,000,000-token fixed supply: after 100 tokens go to the dead address, totalSupply is still 1,000,000 and the dead address holds 100; after a holder burns 100, totalSupply is 999,900; circulating supply of 800 is an off-chain figure, totalSupply minus the dead-address and treasury balances",
      svg: () => {
        let body = "";
        const cols = [
          ["Start", "totalSupply 1,000,000", "Treasury 999,000 · holder 1,000"],
          [
            "Holder sends 100 to 0x…dEaD",
            "totalSupply 1,000,000",
            "Dead address now holds 100. Nothing was destroyed.",
          ],
          [
            "Holder calls burn(100)",
            "totalSupply 999,900",
            "Balance removed. Transfer(holder, address(0), 100) emitted.",
          ],
        ];
        cols.forEach(([t, k, s], i) => {
          const x = 80 + i * 490;
          if (i) body += arrow(x - 44, 330, x - 8, 330);
          body += box(x, 220, 430, 220, {
            kicker: `STEP ${i + 1}`,
            title: t,
            subKicker: k,
            sub: s,
            titleSize: 22,
            subSize: 16,
            accent: i === 2,
            top: true,
          });
        });
        body += box(80, 500, 1410, 170, {
          kicker: "OFF-CHAIN DEFINITION",
          title:
            "Circulating supply = totalSupply − dead address − treasury = 800",
          sub: "No contract call returns circulating supply. Publish which addresses you exclude, and why.",
          titleSize: 24,
          subSize: 17,
        });
        return frame({
          kicker: K,
          title: "Burned, sent to a dead address, or out of circulation",
          body,
        });
      },
    },
    // 3 ─ Architectures
    {
      file: "token-burn-architectures.webp",
      placement:
        'H2 "Burn Architectures: Who Triggers the Burn and What Pays for It"',
      alt: "Four burn architectures compared by source, trigger and the limit the contract should enforce: manual burns by a holder or treasury multisig; fee burns from fees collected in the token, triggered by anyone and capped per epoch; buyback-and-burn spending revenue in another asset, triggered by a keeper with size, cooldown and oracle-based minimum output limits; and revenue-funded burns set by a governance vote through a timelock",
      svg: () => {
        let body = "";
        const hdr = ["Source", "Trigger", "Limit in the contract"];
        hdr.forEach(
          (h, i) =>
            (body += text(470 + i * 370, 220, h.toUpperCase(), {
              size: 14,
              weight: 700,
              fill: C.amber,
              ls: 2,
            })),
        );
        const rows = [
          [
            "Manual burn",
            "Holder or treasury tokens",
            "The holder, or a multisig",
            "Only own balance or allowance",
          ],
          [
            "Fee burn",
            "Fees collected in the token",
            "Anyone, any time",
            "Cap per epoch, ceiling fixed at deploy",
          ],
          [
            "Buyback-and-burn",
            "Revenue in another asset",
            "A keeper role",
            "Size, cooldown, oracle-based minOut",
          ],
          [
            "Revenue-funded",
            "Treasury or fee switch",
            "Governance vote",
            "Timelock delay, published budget",
          ],
        ];
        rows.forEach(([n, a, b, c], i) => {
          const y = 250 + i * 135;
          body += box(80, y, 350, 110, {
            title: n,
            titleSize: 22,
            accent: i === 2,
          });
          [a, b, c].forEach(
            (v, j) =>
              (body += box(470 + j * 370, y, 340, 110, {
                sub: v,
                subSize: 17,
              })),
          );
        });
        return frame({
          kicker: K,
          title: "Burn architectures: who triggers it and what pays for it",
          body,
        });
      },
    },
    // 4 ─ Governance and monitoring
    {
      file: "token-burn-governance-and-monitoring.webp",
      placement: 'H2 "Governance: Who Can Change the Burn"',
      alt: "Control and monitoring of a burn system: a governance vote queues a change in a timelock, which alone holds the governor role and can change parameters within ceilings fixed at deployment; a keeper role can only trigger buybacks inside those limits; anyone can trigger fee burns; every burn emits an event with the amount and the supply after it, which an indexer reconciles against totalSupply and publishes on a supply page with alerts for mismatches",
      svg: () => {
        let body = "";
        body += box(80, 220, 320, 120, {
          title: "Governance vote",
          sub: "Proposal with exact parameters",
          titleSize: 21,
          subSize: 15,
        });
        body += arrow(400, 280, 460, 280);
        body += box(460, 220, 320, 120, {
          title: "Timelock",
          sub: "Delay before execution; holds GOVERNOR_ROLE",
          titleSize: 21,
          subSize: 15,
          accent: true,
        });
        body += arrow(780, 280, 840, 280);
        body += box(840, 220, 360, 120, {
          title: "Parameters",
          sub: "Cap, cooldown, slippage — within deployed ceilings",
          titleSize: 21,
          subSize: 15,
        });
        body += box(80, 400, 700, 120, {
          title: "Callers",
          sub: "Keeper role: triggers buybacks, cannot change limits · Anyone: triggers a capped fee burn",
          titleSize: 21,
          subSize: 15,
        });
        body += arrow(780, 460, 840, 460);
        body += arrow(1020, 340, 1020, 400);
        body += box(840, 400, 360, 120, {
          title: "Burn contract",
          sub: "Checks limits, burns, emits event",
          titleSize: 21,
          subSize: 15,
          accent: true,
        });
        body += arrow(1020, 520, 1020, 590);
        body += box(840, 590, 360, 120, {
          title: "Event",
          sub: "amount, epoch, totalSupplyAfter",
          titleSize: 21,
          subSize: 15,
          subMono: true,
        });
        body += arrow(840, 650, 780, 650);
        body += box(460, 590, 320, 120, {
          title: "Indexer",
          sub: "Sum of events = drop in totalSupply?",
          titleSize: 21,
          subSize: 15,
        });
        body += arrow(460, 650, 400, 650);
        body += box(80, 590, 320, 120, {
          title: "Supply page + alerts",
          sub: "Publish definitions; alert on mismatch",
          titleSize: 21,
          subSize: 15,
        });
        body += box(1250, 220, 270, 490, {
          kicker: "RULE",
          title: "Limits live in the contract",
          sub: "A keeper bot or a multisig can be wrong or compromised. The contract should refuse a burn or buyback outside its limits, whoever calls it.",
          titleSize: 21,
          subSize: 16,
          top: true,
        });
        return frame({
          kicker: K,
          title: "Governance and monitoring for a burn system",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-token-burn-smart-contract-design.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Token burn smart contract design: supply accounting, access control and governance",
      svg: () => {
        let body = text(80, 200, "Token burn", { size: 54, weight: 700 });
        body += text(80, 266, "smart contract design", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "Supply accounting, access control and governance",
          { size: 22, fill: C.muted },
        );
        ["totalSupply", "Access control", "Governance"].forEach((l, i) => {
          body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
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
