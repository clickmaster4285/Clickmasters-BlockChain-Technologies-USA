import { C, frame, box, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/web3-app-development-timeline
// Images are written to public/images/blogs/web3-app-development-timeline/.
const K = "Guide · Web3 App Development Timeline";

export default {
  slug: "blogs/web3-app-development-timeline",
  contentDir: "blog-web3-app-development-timeline-seo",
  images: [
    // 1 ─ Hero
    {
      file: "web3-app-development-timeline-hero.webp",
      placement: "Hero",
      alt: "How long it takes to build a Web3 app: a few weeks for a Web3 feature in an existing app, 4 to 10 weeks for a proof of concept, 2 to 4 months for an MVP, 4 to 9 months for a production launch with an independent audit, and 6 to 12 months or more for DeFi, regulated or multi-chain platforms",
      svg: () => {
        let body = "";
        body += text(80, 210, "How long does it take", { size: 50, weight: 700 });
        body += text(80, 272, "to build a Web3 app?", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 330, "Timeline by phase and scope", {
          size: 22,
          fill: C.muted,
        });
        ["Scope", "Phases", "Audit", "Checklist"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 400 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          640,
          "Planning ranges, not quotes.\nThe audit schedule decides most launches.",
          { size: 18, lh: 27, fill: C.muted },
        );
        const tiers = [
          ["Web3 feature in an existing app", "A few weeks"],
          ["Proof of concept", "4–10 weeks"],
          ["MVP on testnet or low limits", "2–4 months"],
          ["Production with independent audit", "4–9 months"],
          ["DeFi, regulated or multi-chain", "6–12+ months"],
        ];
        tiers.forEach(([t, s], i) => {
          const y = 150 + i * 116;
          body += numCircle(890, y + 44, i + 1);
          body += rect(940, y, 560, 92, {
            r: 14,
            fill: C.card,
            stroke: i === 2 ? C.amber : undefined,
            sw: 2,
          });
          body += text(968, y + 40, t, { size: 21, weight: 700 });
          body += text(968, y + 72, s, { size: 17, fill: C.amber });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Timelines by scope (bars)
    {
      file: "web3-app-timeline-by-project-scope.webp",
      placement: 'H2 "Web3 App Timelines by Project Scope"',
      alt: "Web3 app timelines by project scope on a scale of months: Web3 feature in an existing app about half a month to one and a half months, proof of concept 1 to 2.5 months, MVP 2 to 4 months, mobile Web3 app 2.5 to 4 months, production platform with an independent audit 4 to 9 months, DeFi, regulated or multi-chain platform 6 to 12 months or more",
      svg: () => {
        let body = "";
        const x0 = 600,
          x1 = 1480,
          max = 12;
        const xm = (m) => x0 + ((x1 - x0) * m) / max;
        for (let m = 0; m <= 12; m += 2) {
          body += `<line x1="${xm(m)}" y1="200" x2="${xm(m)}" y2="790" stroke="${C.stroke}" stroke-width="1" stroke-dasharray="3 6"/>`;
          body += text(xm(m), 190, m === 0 ? "0" : `${m} mo`, {
            size: 15,
            fill: C.muted,
            anchor: "middle",
          });
        }
        const rows = [
          ["Web3 feature in an existing app", 0.5, 1.5, false],
          ["Proof of concept", 1, 2.5, false],
          ["MVP (testnet or low limits)", 2, 4, true],
          ["Mobile Web3 app", 2.5, 4, false],
          ["Production with independent audit", 4, 9, false],
          ["DeFi, regulated or multi-chain", 6, 12, false],
        ];
        rows.forEach(([name, a, b, hi], i) => {
          const y = 220 + i * 92;
          body += text(80, y + 42, name, { size: 20, weight: 700 });
          body += rect(xm(a), y + 14, xm(b) - xm(a), 44, {
            r: 22,
            fill: hi ? C.amber : C.amberDim,
            stroke: C.amber,
            sw: 2,
          });
          if (i === rows.length - 1)
            body += text(xm(12) - 10, y + 44, "12+", {
              size: 16,
              weight: 700,
              fill: C.text,
              anchor: "end",
            });
        });
        body += text(
          80,
          835,
          "Indicative planning ranges, not quotes. They grow with contracts, chains, integrations and non-EVM languages.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Typical timelines by project scope",
          body,
        });
      },
    },
    // 3 ─ Illustrative 16-week schedule (Gantt)
    {
      file: "web3-mvp-16-week-schedule.webp",
      placement: 'H2 "An Illustrative 16-Week MVP Schedule"',
      alt: "Illustrative 16-week Web3 MVP schedule with overlapping phases: discovery in weeks 1 to 2, architecture and UX in weeks 2 to 4, smart contracts in weeks 3 to 8, frontend, backend and indexer in weeks 4 to 11, internal testing and code freeze in weeks 9 to 10, independent audit in weeks 11 to 13, testnet beta in weeks 11 to 15, fixes and re-check in weeks 14 to 15, and mainnet launch in week 16; the audit slot is requested in week 1",
      svg: () => {
        let body = "";
        const x0 = 520,
          x1 = 1500,
          W = 16;
        const xw = (w) => x0 + ((x1 - x0) * (w - 1)) / W;
        for (let w = 1; w <= 16; w++) {
          body += text((xw(w) + xw(w + 1)) / 2, 190, String(w), {
            size: 14,
            fill: C.muted,
            anchor: "middle",
          });
          body += `<line x1="${xw(w)}" y1="200" x2="${xw(w)}" y2="800" stroke="${C.stroke}" stroke-width="1" stroke-opacity="0.6"/>`;
        }
        body += text(x0 - 20, 190, "Week", {
          size: 14,
          fill: C.muted,
          anchor: "end",
        });
        const rows = [
          ["Discovery and scope", 1, 2, C.blue],
          ["Architecture and UX", 2, 4, C.blue],
          ["Smart contracts", 3, 8, C.amber],
          ["Frontend, backend, indexer", 4, 11, C.amber],
          ["Testing and code freeze", 9, 10, C.green],
          ["Independent audit", 11, 13, C.red],
          ["Testnet beta", 11, 15, C.green],
          ["Fixes and re-check", 14, 15, C.red],
          ["Mainnet launch", 16, 16, C.amber],
        ];
        rows.forEach(([name, a, b, col], i) => {
          const y = 212 + i * 64;
          body += text(80, y + 32, name, { size: 19, weight: 700 });
          body += rect(xw(a) + 3, y + 10, xw(b + 1) - xw(a) - 6, 34, {
            r: 10,
            fill: col,
            stroke: col,
            sw: 1,
          });
        });
        // audit slot marker in week 1
        body += text(xw(1) + 6, 812 + 18, "▲ audit slot requested in week 1", {
          size: 15,
          fill: C.red,
          weight: 700,
        });
        body += text(
          80,
          860,
          "Illustration for a focused MVP on one EVM chain: not a quote or a guarantee.",
          { size: 15, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "An illustrative 16-week MVP schedule",
          body,
        });
      },
    },
    // 4 ─ The four clocks of an audit
    {
      file: "smart-contract-audit-timeline-stages.webp",
      placement: 'H2 "How Long Does a Smart Contract Audit Take?"',
      alt: "The four parts of a smart contract audit timeline: booking lead time of weeks to a couple of months, so contact auditors during design; the review, from days for a small contract to weeks or more for a large protocol; the fix window, usually about two weeks; and the auditor's re-check of the fixes, with a second review if findings require redesign",
      svg: () => {
        let body = "";
        const steps = [
          [
            "Booking lead time",
            "Weeks to a couple of months. Contact auditors during design.",
          ],
          [
            "The review",
            "Days for a small contract; weeks or more for a large protocol.",
          ],
          [
            "Fix window",
            "Your team fixes findings. Usually about two weeks.",
          ],
          [
            "Re-check",
            "The auditor reviews fixes. Redesign can mean a second review.",
          ],
        ];
        steps.forEach(([t, s], i) => {
          const x = 80 + i * 365;
          body += box(x, 250, 340, 300, {
            kicker: `STAGE ${i + 1}`,
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 18,
            top: true,
            accent: i === 0,
          });
          body += text(x + 170, 515, ["Weeks–months", "Days–weeks+", "~2 weeks", "After fixes"][i], { size: 30, weight: 700, fill: C.amber, anchor: "middle" });
          if (i < 3)
            body += `<path d="M ${x + 345} 400 l 15 0" stroke="${C.amber}" stroke-width="3"/>`;
        });
        body += rect(80, 620, 1440, 110, { r: 14, fill: C.card });
        body += text(
          110,
          665,
          "Freeze one commit before the review. Changes after the freeze need another review.",
          { size: 20, weight: 700 },
        );
        body += text(
          110,
          705,
          "Automated scanners and AI tools help before an audit, but they do not replace one.",
          { size: 18, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "An audit has four clocks, not one",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-web3-app-development-timeline.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How long does it take to build a Web3 app? Timeline by phase and scope",
      svg: () => {
        let body = text(80, 200, "How long does it take", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "to build a Web3 app?", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "Timeline by phase and scope", {
          size: 22,
          fill: C.muted,
        });
        ["Scope", "Phases", "Audit", "Checklist"].forEach((l, i) => {
          body += pill(80 + i * 250, 390, l, { size: 15, w: 230 });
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
