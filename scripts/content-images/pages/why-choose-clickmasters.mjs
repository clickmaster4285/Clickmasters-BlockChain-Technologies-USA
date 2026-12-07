import { C, frame, box, text, pill, rect, timeline } from "../lib.mjs";

const K = "Why Choose ClickMasters";

export default {
  slug: "why-choose-clickmasters",
  contentDir: "why-choose-clickmasters-seo",
  images: [
    // 1 ─ Hero
    {
      file: "why-choose-clickmasters-hub.webp",
      placement: "Hero",
      alt: "Why choose ClickMasters: engineers who plan before they code, security built into every build with an independent audit, full ownership of code and keys, and one project lead from discovery to post-launch support, each with a way to check it",
      svg: () => {
        let body = "";
        body += text(80, 236, "Reasons you can", { size: 50, weight: 700 });
        body += text(80, 296, "check", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Every reason comes with a test you can\nrun before you sign, including when\nwe are not the right fit.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + keys"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 260 });
        });
        const rows = [
          ["Engineers from the first call", "Check: who is on the call"],
          ["Security + independent audit", "Check: sample threat model"],
          ["You own code, wallets, multisig", "Check: proposal terms"],
          ["One lead, scope to support", "Check: lead named in proposal"],
        ];
        rows.forEach(([t, s], i) => {
          const y = 160 + i * 132;
          body += rect(700, y, 840, 110, { r: 14, stroke: i === 0 ? C.amber : C.stroke });
          body += text(732, y + 48, t, { size: 23, weight: 700 });
          body += text(732, y + 84, s, { size: 17, fill: C.green });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Seven reasons
    {
      file: "seven-reasons-teams-choose-clickmasters.webp",
      heading: "Seven Reasons Teams Choose ClickMasters",
      placement: 'H2 "Seven Reasons Teams Choose ClickMasters"',
      alt: "Seven reasons teams choose ClickMasters, each with a check: engineers and architects do the work; security in every build plus an independent audit; you own repositories, deployer wallets and multisig; one project lead from discovery to support; published price ranges; honest advice including don't build; sourced, dated information with illustrative examples labelled",
      svg: () => {
        let body = "";
        const r = [
          ["Engineers and architects do the work", "Who is on the first call?"],
          ["Security in every build + independent audit", "Ask for a sample threat model"],
          ["You own repos, deployer wallets, multisig", "Read the ownership terms"],
          ["One project lead, discovery to support", "Is the lead named?"],
          ["Published price ranges", "Read the cost guides first"],
          ["We'll tell you if you don't need a blockchain", "Ask what 'stop' looks like"],
          ["Sourced, dated information", "Check any guide's sources"],
        ];
        body += text(160, 196, "REASON", { size: 13, weight: 700, fill: C.muted, ls: 2 });
        body += text(1000, 196, "HOW TO CHECK IT", { size: 13, weight: 700, fill: C.green, ls: 2 });
        r.forEach(([a, b], i) => {
          const y = 214 + i * 82;
          body += rect(80, y, 1440, 68, { r: 12, stroke: i === 0 ? C.amber : C.stroke });
          body += text(112, y + 43, String(i + 1), { size: 22, weight: 700, fill: C.amber });
          body += text(160, y + 43, a, { size: 21, weight: 700 });
          body += text(1000, y + 43, b, { size: 19, fill: C.green });
        });
        return frame({ kicker: K, title: "Seven reasons, seven checks", body });
      },
    },
    // 3 ─ Options
    {
      file: "clickmasters-vs-freelancers-outsourcers-auditors-in-house.webp",
      heading: "How ClickMasters Compares With Your Other Options",
      placement: 'H2 "How ClickMasters Compares With Your Other Options"',
      alt: "How ClickMasters compares with the alternatives: a freelance developer suits small, well-defined changes; a large generalist outsourcer suits big conventional programmes; a security audit firm reviews finished code but does not build it; in-house hiring suits long-term ownership but takes time; ClickMasters fits when contracts, keys and audits are the core risk and you need the system built and audit-ready",
      svg: () => {
        let body = "";
        const opts = [
          ["Freelance developer", "Best: small, defined change", "Risk: one person, no cover"],
          ["Generalist outsourcer", "Best: big conventional software", "Risk: team new to blockchain"],
          ["Audit firm", "Best: independent review", "Limit: does not build or operate"],
          ["In-house hiring", "Best: long-term ownership", "Limit: slow to hire seniors"],
        ];
        opts.forEach(([t, a, b], i) => {
          const x = 80 + i * 365;
          body += rect(x, 200, 340, 240, { r: 16 });
          body += text(x + 26, 254, t, { size: 23, weight: 700 });
          body += text(x + 26, 320, a, { size: 17, fill: C.green, maxWidth: 290, lh: 24 });
          body += text(x + 26, 400, b, { size: 17, fill: C.red, maxWidth: 290, lh: 24 });
        });
        body += box(80, 500, 1440, 170, {
          title: "ClickMasters fits when…",
          sub: "contracts, keys and audits are the core risk, and you need the system built,\naudit-ready and supported. You still hire an independent auditor.",
          titleSize: 26,
          subSize: 19,
          accent: true,
          align: "left",
          pad: 36,
        });
        return frame({ kicker: K, title: "How we compare with your other options", body });
      },
    },
    // 4 ─ After contact
    {
      file: "what-happens-when-you-contact-clickmasters.webp",
      heading: "What Happens When You Get in Touch",
      placement: 'H2 "What Happens When You Get in Touch"',
      alt: "What happens when you contact ClickMasters: a strategy call with a solution architect; discovery and planning with architecture, threat model and key plan; a written scope and estimate tied to the planning documents; then build, independent audit and staged launch, with the same team supporting it afterwards",
      svg: () =>
        frame({
          kicker: K,
          title: "What happens when you get in touch",
          body: timeline(
            [
              { title: "Strategy call", sub: "Solution architect;\nwe say if a blockchain\ndoesn't fit", accent: true },
              { title: "Discovery + planning", sub: "Network, architecture,\nthreat model,\nkey plan" },
              { title: "Scope + estimate", sub: "Written, tied to\nthe planning\ndocuments" },
              { title: "Build, audit, launch", sub: "Quality gates,\nindependent audit,\nsame team after" },
            ],
            { y: 320, cardH: 190 },
          ),
        }),
    },
    // 5 ─ OG
    {
      file: "og-why-choose-clickmasters.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Why choose ClickMasters: seven reasons you can check before you sign",
      svg: () => {
        let body = text(80, 220, "Why Choose", { size: 54, weight: 700 });
        body += text(80, 286, "ClickMasters", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Seven reasons you can check before you sign", { size: 22, fill: C.muted });
        ["Engineers first", "Independent audit", "You own it", "One lead", "Honest scope"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 230, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 215 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
