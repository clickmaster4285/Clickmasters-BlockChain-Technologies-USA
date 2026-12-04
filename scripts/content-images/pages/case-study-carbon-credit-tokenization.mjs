import { C, frame, box, text, pill, arrow } from "../lib.mjs";

const K = "Case study · Carbon credit tokenization";

export default {
  slug: "case-studies",
  contentDir: "case-study-carbon-credit-tokenization-seo",
  images: [
    {
      file: "carbon-registry-standards-timeline.webp",
      placement: 'H2 "Where Tokenization Stands With the Major Standards"',
      alt: "Timeline of standards positions on carbon credit tokens: November 2021 Verra says unauthorized tokens are not recognized as its credits; May 2022 Verra bans tokens created from retired credits; August to November 2022 Verra consults on immobilizing live credits to back tokens; September 2022 Gold Standard consults on conditions for written consent; 2023 to 2024 ICVCM Core Carbon Principles require registry tracking and no double counting",
      svg: () => {
        const items = [
          ["Nov 2021", "Verra", "Unauthorized tokens are not recognized as Verra credits"],
          ["May 2022", "Verra", "Bans tokens created from retired credits"],
          ["Aug–Nov 2022", "Verra", "Consults on immobilizing live credits to back tokens"],
          ["Sep 2022", "Gold Standard", "Written consent required; consults on conditions"],
          ["2023–2024", "ICVCM", "Core Carbon Principles: registry tracking, no double counting"],
        ];
        const y = 340;
        let body = `<line x1="100" y1="${y}" x2="1500" y2="${y}" stroke="${C.amber}" stroke-width="3" stroke-opacity="0.6"/>`;
        items.forEach(([d, who, what], i) => {
          const cx = 230 + i * 285;
          body += `<circle cx="${cx}" cy="${y}" r="12" fill="${C.bg2}" stroke="${C.amber}" stroke-width="3"/>`;
          body += text(cx, y - 40, d, { size: 24, weight: 700, anchor: "middle", fill: C.amber });
          body += box(cx - 130, y + 50, 260, 230, { kicker: who.toUpperCase(), title: what, titleSize: 21, top: true, pad: 20, accent: i === 1 });
        });
        body += text(80, 740, "Common thread: a token is trusted only if the issuing registry controls it.", { size: 21, fill: C.muted });
        return frame({ kicker: K, title: "How the standards treat carbon tokens", body });
      },
    },
    {
      file: "carbon-registry-token-lifecycle.webp",
      placement: 'H2 "The Design: ERC-1155 Credits With On-Chain Retirement"',
      alt: "Carbon credit token lifecycle on Polygon: the registry verifies a project and mints ERC-1155 tokens, one token ID per project vintage and one token per tonne of CO2e with the verification report hash in metadata; verified holders transfer them in about 30 seconds; retirement burns the tokens and records beneficiary, purpose and date",
      svg: () => {
        const steps = [
          ["1 · Verify", "Registry verifies the project vintage"],
          ["2 · Issue", "Mint ERC-1155: 1 token = 1 tCO₂e, one ID per vintage"],
          ["3 · Transfer", "Between verified accounts in about 30 seconds"],
          ["4 · Retire", "Tokens burned; beneficiary, purpose and date recorded"],
        ];
        let body = "";
        steps.forEach(([t, s], i) => {
          const x = 80 + i * 370;
          body += box(x, 240, 330, 200, { title: t, sub: s, titleSize: 26, subSize: 19, accent: i === 3 });
          if (i < 3) body += arrow(x + 336, 340, x + 364, 340);
        });
        body += box(80, 530, 680, 190, { title: "Token metadata", sub: "Project ID · methodology · vintage · verifier · SHA-256 hash of the verification report", align: "left", titleSize: 22, subSize: 19, pad: 28, stroke: C.blue });
        body += box(840, 530, 680, 190, { title: "Retired means gone", sub: "A burned token cannot be sold or retired again. No tokens are ever created from retired credits.", align: "left", titleSize: 22, subSize: 19, pad: 28, stroke: C.green });
        return frame({ kicker: K, title: "A credit's life on the registry", body });
      },
    },
    {
      file: "carbon-registry-double-count-before-after.webp",
      placement: 'H3 "How on-chain retirement stops double counting"',
      alt: "Before and after: in the database registry credit status was updated by hand and the same credits were sold twice in three incidents in the prior year; on the token registry a credit sits in one account at a time and retirement burns it, with zero double-counting incidents since launch",
      svg: () => {
        let body = pill(80, 200, "DATABASE REGISTRY", { size: 15, w: 680, ls: 2, color: C.red, fill: "rgba(248,113,113,0.08)" });
        body += pill(840, 200, "TOKEN REGISTRY", { size: 15, w: 680, ls: 2, color: C.green, fill: "rgba(52,211,153,0.08)" });
        const left = [["Credit status", "Database rows updated by hand"], ["Sale recorded", "Can be recorded twice before transfer completes"], ["Prior year", "3 double-counting incidents"]];
        const right = [["Credit status", "Token in exactly one account"], ["Sale recorded", "Transfer moves the token; it cannot be in two accounts"], ["Since launch", "0 double-counting incidents"]];
        left.forEach(([t, s], i) => (body += box(80, 260 + i * 160, 680, 140, { title: t, sub: s, align: "left", titleSize: 20, subSize: 22, pad: 28, stroke: i === 2 ? C.red : undefined })));
        right.forEach(([t, s], i) => (body += box(840, 260 + i * 160, 680, 140, { title: t, sub: s, align: "left", titleSize: 20, subSize: 22, pad: 28, stroke: i === 2 ? C.green : undefined, accent: i === 2 })));
        body += arrow(770, 410, 830, 410);
        body += text(80, 790, "Limit: this stops double selling inside one registry, not double issuance by another program.", { size: 19, fill: C.muted });
        return frame({ kicker: K, title: "Why the same credit can no longer be sold twice", body });
      },
    },
  ],
};
