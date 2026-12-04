import { C, frame, box, text, pill, arrow } from "../lib.mjs";

const K = "Case study · Real estate tokenization";

export default {
  slug: "case-studies",
  contentDir: "case-study-real-estate-tokenization-seo",
  images: [
    {
      file: "re-token-spv-structure.webp",
      placement: 'H2 "Legal Structure: Delaware LLC and Rule 506(c)"',
      alt: "Legal structure of a $5 million real estate tokenization: a mixed-use property with $310,000 net operating income is owned by a Delaware LLC SPV, whose equity is split into 5,000 membership units at $1,000 each, held as tokens by 340 investors; Rule 506(c) allows public advertising, requires every buyer to be accredited and verified, and requires a Form D within 15 days of the first sale",
      svg: () => {
        const layers = [
          ["Mixed-use property", "$5M · $310,000 NOI · 6.2% cap rate"],
          ["Delaware LLC (SPV)", "Owns the property"],
          ["5,000 membership units", "100% of LLC equity · $1,000 each"],
          ["340 token holders", "Verified accredited investors"],
        ];
        let body = "";
        layers.forEach(([t, s], i) => {
          const y = 190 + i * 165;
          body += box(80, y, 760, 125, { title: t, sub: s, titleSize: 28, subSize: 21, align: "left", pad: 32, accent: i === 3 });
          if (i < 3) body += arrow(460, y + 131, 460, y + 159);
        });
        body += pill(960, 190, "RULE 506(c) CONDITIONS", { size: 15, w: 340, ls: 2, color: C.green, fill: "rgba(52,211,153,0.08)" });
        const rules = [
          ["Advertising allowed", "General solicitation is permitted"],
          ["Accredited buyers only", "Each buyer verified through Parallel Markets"],
          ["Form D notice", "Filed within 15 days after the first sale"],
        ];
        rules.forEach(([t, s], i) => (body += box(960, 250 + i * 190, 560, 160, { title: t, sub: s, titleSize: 24, subSize: 20, align: "left", pad: 28, stroke: C.green })));
        return frame({ kicker: K, title: "Property, SPV, units, investors", body });
      },
    },
    {
      file: "re-token-traditional-vs-tokenized.webp",
      placement: 'H2 "Results: Traditional Raise vs Tokenized Offering"',
      alt: "Traditional raise compared with the tokenized offering for a $5 million property: minimum investment $250,000 vs $1,000; 8 to 15 investors vs 340; 60 to 90 days to close vs 22 days to full subscription; quarterly distributions in 3 business days at an estimated $12,600 vs 4 minutes at about $12 in network fees",
      svg: () => {
        let body = pill(80, 190, "TRADITIONAL RAISE (ESTIMATE)", { size: 15, w: 680, ls: 2, color: C.red, fill: "rgba(248,113,113,0.08)" });
        body += pill(840, 190, "TOKENIZED OFFERING (RESULT)", { size: 15, w: 680, ls: 2, color: C.green, fill: "rgba(52,211,153,0.08)" });
        const rows = [
          ["Minimum investment", "$250,000", "$1,000"],
          ["Investors", "8–15 institutions", "340 investors"],
          ["Time to close", "60–90 days", "22 days to fully subscribed"],
          ["Quarterly distribution", "3 business days · $12,600", "4 minutes · about $12 in fees"],
        ];
        rows.forEach(([t, a, b], i) => {
          const y = 250 + i * 150;
          body += box(80, y, 680, 130, {});
          body += box(840, y, 680, 130, { stroke: C.green, accent: i === 1 });
          [[80, a], [840, b]].forEach(([x, v]) => {
            body += text(x + 32, y + 46, t.toUpperCase(), { size: 15, weight: 700, fill: C.muted, ls: 2 });
            body += text(x + 32, y + 98, v, { size: 32, weight: 600 });
          });
          body += arrow(768, y + 65, 832, y + 65);
        });
        return frame({ kicker: K, title: "Traditional raise vs tokenized offering", body });
      },
    },
  ],
};
