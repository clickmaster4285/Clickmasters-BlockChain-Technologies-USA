import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain Advisory & Security";

/** Hub tile: icon-free card with a kicker, title, short line and the page it links to. */
function hubTile(x, y, w, h, kicker, title, sub, link, accent) {
  let s = box(x, y, w, h, { kicker, title, sub, align: "left", top: true, titleSize: 22, subSize: 16, pad: 22, accent });
  s += text(x + 22, y + h - 20, link, { size: 14, fill: C.amber, mono: true });
  return s;
}

/** Column board: labelled columns of cards. */
function board(cols, { top = 200, cardH = 150, colW = 460, gap = 30, x0 = 80 } = {}) {
  let body = "";
  cols.forEach((c, i) => {
    const x = x0 + i * (colW + gap);
    body += pill(x, top, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: colW, ls: 2 });
    c.items.forEach(([t, sub], j) => {
      body += box(x, top + 58 + j * (cardH + 16), colW, cardH, {
        title: t,
        sub,
        align: "left",
        titleSize: 21,
        subSize: 17,
        pad: 22,
        stroke: c.col,
        accent: c.accent && j === 0,
      });
    });
  });
  return body;
}

export default {
  slug: "blockchain-advisory-security",
  contentDir: "blockchain-advisory-security-seo",
  images: [
    // 1 ─ Hero: hub map of the six service areas
    {
      file: "blockchain-advisory-security-service-map.webp",
      placement: "Hero",
      alt: "Blockchain advisory and security services in six areas: strategy and feasibility, architecture and threat model review, testing and audit readiness, key management and operational security, monitoring and incident response, and compliance readiness, each with the page that covers it",
      svg: () => {
        let body = "";
        body += text(80, 200, "Advisory and security,", { size: 42, weight: 700 });
        body += text(80, 252, "from first decision to live system", { size: 42, weight: 700, fill: C.amber });
        body += text(80, 296, "Six areas of work. Each one has a page that covers it in depth.", { size: 20, fill: C.muted });
        const tiles = [
          ["DECIDE", "Strategy and feasibility", "Use a blockchain? Which platform and vendor?", "/services/blockchain-consulting"],
          ["DESIGN", "Architecture review", "Trust boundaries, admin roles, threat model", "/process/blockchain-architecture-design"],
          ["PREPARE", "Testing and audit readiness", "Invariants, fuzzing, audit package, fixes", "/process/smart-contract-audit-process"],
          ["PROTECT", "Keys and operational security", "Multisig, timelock, signers, vendor access", "/process/crypto-wallet-key-management", true],
          ["OPERATE", "Monitoring and incident response", "Alerts, runbook, tabletop, recovery", "/howto/how-to-set-up-blockchain-monitoring"],
          ["PROVE", "Compliance readiness", "Controls and evidence for your lawyers", "Covered on this page"],
        ];
        tiles.forEach(([k, t, sub, link, acc], i) => {
          const x = 80 + (i % 3) * 490;
          const y = 350 + Math.floor(i / 3) * 235;
          body += hubTile(x, y, 460, 205, k, t, sub, link, acc);
        });
        body += text(80, 850, "We do not audit our own code for launch. The independent audit comes from a separate firm.", { size: 17, fill: C.muted });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Where the money was lost in 2026
    {
      file: "blockchain-losses-2026-keys-vs-code.webp",
      placement: 'H2 "Where Blockchain Projects Lose Money in 2026"',
      alt: "Crypto losses in 2026: in the first half wallet compromise cost $444.5 million in 33 incidents and phishing $366.3 million in 63, against $151.6 million from code vulnerabilities across 204 incidents; $1.28 billion was lost across 255 incidents in the third quarter, led by about $387.5 million from Bitget; about $6.3 billion left Binance hot wallets on 29 October; October losses were $3.72 billion after frozen and returned funds",
      svg: () => {
        let body = "";
        body += pill(80, 190, "H1 2026 LOSSES BY CAUSE (CERTIK)", { size: 14, w: 760, ls: 2 });
        const bars = [
          ["Wallet compromise", 444.5, "$444.5M · 33 incidents", C.amber],
          ["Phishing", 366.3, "$366.3M · 63 incidents", C.amber],
          ["Code vulnerabilities", 151.6, "$151.6M · 204 incidents, the most frequent", C.blue],
        ];
        bars.forEach(([label, v, cap, col], i) => {
          const y = 270 + i * 140;
          body += text(80, y, label, { size: 22, weight: 700 });
          body += rect(80, y + 18, 760, 42, { r: 10, fill: "rgba(255,255,255,0.04)" });
          body += rect(80, y + 18, Math.round((v / 444.5) * 760), 42, { r: 10, fill: col, stroke: "none" });
          body += text(80, y + 90, cap, { size: 17, fill: C.muted });
        });
        body += text(80, 720, "Keys, devices and people caused most of the loss.\nCode flaws were the most common incident.", { size: 20, lh: 28 });
        body += pill(920, 190, "THE SECOND HALF OF 2026", { size: 14, w: 600, color: C.red, fill: "rgba(248,113,113,0.08)", ls: 2 });
        [
          ["Q3 2026: $1.28B", "255 incidents; largest was Bitget, about $387.5M"],
          ["29 Oct 2026: about $6.3B", "Binance hot wallets; Binance linked it to an engineer's compromised laptop", true],
          ["October 2026: $3.72B", "CertiK, after frozen and returned funds; 96 incidents"],
        ].forEach(([t, sub, acc], i) => {
          body += box(920, 248 + i * 150, 600, 132, { title: t, sub, align: "left", titleSize: 22, subSize: 16, pad: 22, accent: !!acc, stroke: acc ? undefined : "rgba(248,113,113,0.45)" });
        });
        body += text(920, 735, "Sources: CertiK H1 2026 report and dashboard (4 Dec 2026);\nCointelegraph (1 Oct 2026); BleepingComputer (30 Oct 2026).", { size: 15, fill: C.muted, lh: 22 });
        return frame({ kicker: K, title: "Where the money was lost in 2026", body });
      },
    },
    // 3 ─ Services by stage
    {
      file: "blockchain-advisory-security-by-stage.webp",
      placement: 'H2 "Find the Right Service in This Group"',
      alt: "Advisory and security services by stage: deciding with blockchain consulting, solutions and platform comparisons; designing with an architecture review; building with invariant and fuzz testing; preparing to launch with the audit process; running live with monitoring and incident response; and growing the team by hiring blockchain developers",
      svg: () =>
        frame({
          kicker: K,
          title: "Find the right service for your stage",
          subtitle: "Already live? Start with keys and monitoring: they protect the money at risk today.",
          body: timeline(
            [
              { kicker: "DECIDING", title: "Consulting", sub: "Plus solutions and platforms compared" },
              { kicker: "DESIGNING", title: "Architecture review", sub: "Threat model, keys, upgrades" },
              { kicker: "BUILDING", title: "Testing", sub: "Invariants, fuzzing, forks" },
              { kicker: "PRE-LAUNCH", title: "Audit process", sub: "Package, auditor, fixes", accent: true },
              { kicker: "LIVE", title: "Monitor + respond", sub: "Alerts, runbook, recovery" },
              { kicker: "GROWING", title: "Hire developers", sub: "Dedicated developer or team" },
            ],
            { y: 400, cardH: 190 },
          ),
        }),
    },
    // 4 ─ Build team vs auditor vs bounty
    {
      file: "audit-readiness-build-team-vs-independent-auditor.webp",
      placement: 'H2 "Smart Contract Security and Audit Readiness"',
      alt: "Who does what around a smart contract audit: the build team tests, documents, freezes the code, fixes findings and verifies the deployment; the independent auditor scopes, models threats, reviews the code and verifies fixes; a bug bounty covers live code after launch",
      svg: () => {
        let body = board(
          [
            {
              label: "BUILD TEAM",
              col: C.amber,
              accent: true,
              items: [
                ["Before", "Invariant, fuzz and fork tests; spec; frozen commit"],
                ["During", "Answer questions; fix and regression-test findings"],
                ["After", "Verify deployed code, roles and initializers"],
              ],
            },
            {
              label: "INDEPENDENT AUDITOR",
              col: C.blue,
              items: [
                ["Scope", "Named files at a named commit, agreed methods"],
                ["Review", "Threat model, manual and tool-assisted review"],
                ["Report", "Findings by severity; fixes verified"],
              ],
            },
            {
              label: "BUG BOUNTY",
              col: C.green,
              items: [
                ["When", "From launch, on live code, continuously"],
                ["Who", "Outside researchers, paid per valid report"],
                ["Cost", "Median critical payout $20,000 (Immunefi)"],
              ],
            },
          ],
          { top: 200, cardH: 150 },
        );
        body += text(80, 790, "We do not audit our own code for launch. Audit fees are paid to the audit firm.", { size: 19, maxWidth: 1440 });
        return frame({ kicker: K, title: "Who does what around a smart contract audit", body });
      },
    },
    // 5 ─ Key control layers
    {
      file: "blockchain-key-management-control-layers.webp",
      placement: 'H2 "Key Management, Custody and Operational Security"',
      alt: "Layers of key control for a blockchain system: multisig with hardware signers, a timelock on upgrades and sensitive changes, emergency roles limited to pausing, independent transaction checks before signing, and reviews of device, vendor and engineer access",
      svg: () => {
        let body = stack(
          [
            { title: "Multisig with hardware signers", sub: "No single key can upgrade, mint or move funds", kicker: "LAYER 1", tag: "ON-CHAIN" },
            { title: "Timelock on upgrades and sensitive changes", sub: "Users get time to exit before a change applies", kicker: "LAYER 2", tag: "ON-CHAIN" },
            { title: "Emergency roles limited to pausing", sub: "A stolen emergency key cannot move funds", kicker: "LAYER 3", tag: "ON-CHAIN" },
            { title: "Independent check of every transaction", sub: "Decode on a second tool, not only the wallet screen", kicker: "LAYER 4", tag: "PEOPLE", accent: true },
            { title: "Device, vendor and engineer access", sub: "Least privilege, isolated signer devices, access reviews", kicker: "LAYER 5", tag: "OPERATIONS" },
          ],
          { x: 80, y: 190, w: 960, h: 110, gap: 22 },
        );
        body += box(1090, 190, 430, 300, {
          kicker: "WHY",
          title: "Bybit, Drift, Binance",
          sub: "The largest losses of 2025–2026 came through signing interfaces, pre-signed approvals and an engineer's device, not contract bugs.",
          align: "left",
          top: true,
          titleSize: 24,
          subSize: 17,
          pad: 26,
          stroke: "rgba(248,113,113,0.55)",
        });
        body += box(1090, 512, 430, 280, {
          kicker: "REFERENCE",
          title: "CCSS v9.0 for custodians",
          sub: "Key generation, storage, use and compromise policies. We use it for findings; we are not a CCSS auditor.",
          align: "left",
          top: true,
          titleSize: 22,
          subSize: 17,
          pad: 26,
          stroke: "rgba(96,165,250,0.45)",
        });
        return frame({ kicker: K, title: "Five layers between a stolen key and your funds", body });
      },
    },
    // 6 ─ Incident response runbook
    {
      file: "blockchain-incident-response-runbook.webp",
      placement: 'H2 "Monitoring, Incident Response and Recovery"',
      alt: "Blockchain incident response in six steps: detect with on-chain alerts, verify the alert, contain by pausing and moving unaffected funds, communicate with SEAL 911, exchanges, issuers and users, recover contracts and keys, and review what failed",
      svg: () =>
        frame({
          kicker: K,
          title: "An incident runbook in six steps",
          subtitle: "Write it, name who decides, and rehearse it before you need it.",
          body:
            timeline(
              [
                { kicker: "MINUTES", title: "Detect", sub: "Outflows, role changes, upgrades, oracle moves" },
                { kicker: "MINUTES", title: "Verify", sub: "Real attack or false alarm?" },
                { kicker: "FIRST HOUR", title: "Contain", sub: "Pause; move unaffected funds", accent: true },
                { kicker: "FIRST HOUR", title: "Communicate", sub: "SEAL 911, exchanges, issuers, users" },
                { kicker: "DAYS", title: "Recover", sub: "Contracts, keys, infrastructure" },
                { kicker: "WEEKS", title: "Review", sub: "Root cause, fixes, re-review" },
              ],
              { y: 400, cardH: 200 },
            ) +
            text(80, 760, "Managed monitoring: about $1,000–$5,000 a month, or $10,000–$30,000 to build your own (our DeFi development cost guide).", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 7 ─ Compliance dates
    {
      file: "blockchain-security-compliance-dates.webp",
      placement: 'H2 "Compliance Readiness (Not Legal Advice)"',
      alt: "Security-related rules by date: NYDFS Part 500 amendments effective November 2023, EU DORA applying from January 2025, the MiCA transitional period ending July 2026, and the GENIUS Act taking effect in January 2027, alongside FinCEN custody rules and SOC 2 and CCSS evidence",
      svg: () => {
        let body = timeline(
          [
            { kicker: "NOV 2023", title: "NYDFS Part 500", sub: "Amended; 72-hour incident notice" },
            { kicker: "JAN 2025", title: "EU DORA applies", sub: "ICT risk, incidents, vendors" },
            { kicker: "JUL 2026", title: "MiCA transition ends", sub: "EU providers need authorization", accent: true },
            { kicker: "JAN 2027", title: "GENIUS Act", sub: "US payment stablecoin rules take effect" },
          ],
          { y: 360, cardH: 170 },
        );
        [
          ["Ongoing · US", "FinCEN: controlling users' funds can make you a money transmitter"],
          ["Ongoing · evidence", "SOC 2 reports and CCSS checklists for partners and banks"],
        ].forEach(([t, sub], i) => {
          body += box(80 + i * 730, 640, 710, 120, { title: t, sub, align: "left", titleSize: 21, subSize: 17, pad: 24, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "Rules that shape security controls",
          subtitle: "Current to 5 December 2026. Not legal advice: your counsel decides what applies.",
          body,
        });
      },
    },
    // 8 ─ Ten security checks
    {
      file: "blockchain-security-ten-checks.webp",
      placement: 'H2 "Ten Security Checks From First Idea to Live System"',
      alt: "Ten blockchain security checks in order: decide what must be on-chain, write the threat model and design admin control while designing; test against invariants, freeze and document, and get an independent audit while building; verify the deployment at launch; then secure the signers, monitor and rehearse, and reward reports and review every change while live",
      svg: () => {
        const groups = [
          { label: "DESIGN", col: C.blue, items: [["Decide what is on-chain", "Less code to defend"], ["Write the threat model", "Assets, attackers, entry points"], ["Design admin control", "Multisig, timelock, pause-only"]] },
          { label: "BUILD", col: C.amber, items: [["Test against invariants", "Fuzz on every change"], ["Freeze and document", "Commit, spec, known issues"], ["Independent audit", "Then fixes checked", true]] },
          { label: "LAUNCH", col: C.green, items: [["Verify the deployment", "Code, settings, roles match"]] },
          { label: "LIVE", col: C.red, items: [["Secure the signers", "Hardware, second check"], ["Monitor and rehearse", "Alerts, runbook, tabletop"], ["Bounty and re-review", "Every upgrade reviewed"]] },
        ];
        let body = "";
        let n = 0;
        const colW = 330, gap = 40;
        groups.forEach((g, gi) => {
          const x = 80 + gi * (colW + gap);
          body += pill(x, 190, g.label, { size: 15, color: g.col, fill: "rgba(255,255,255,0.03)", w: colW, ls: 2 });
          g.items.forEach(([t, sub, acc], j) => {
            n++;
            const y = 250 + j * 175;
            body += box(x, y, colW, 150, { title: t, sub, align: "left", top: true, titleSize: 21, subSize: 16, pad: 22, kicker: `CHECK ${n}`, stroke: g.col, accent: !!acc });
          });
        });
        body += text(80, 820, "Checks 1–3 cost least when done first; checks 8–10 never end.", { size: 19, fill: C.muted });
        return frame({ kicker: K, title: "Ten security checks from first idea to live system", body });
      },
    },
    // 9 ─ OG
    {
      file: "og-blockchain-advisory-security.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain advisory and security services: strategy, architecture review, audit readiness, key management and incident response",
      svg: () => {
        let body = text(80, 210, "Blockchain Advisory", { size: 50, weight: 700 });
        body += text(80, 274, "and Security Services", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 330, "Decide · Design · Test · Protect · Respond", { size: 22, fill: C.muted });
        ["Keys", "Audits", "Response"].forEach((l, i) => {
          body += box(80 + i * 200, 390, 180, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Architecture review", titleSize: 18 },
            { title: "Audit readiness", titleSize: 18 },
            { title: "Keys and monitoring", titleSize: 18, accent: true },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30 },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
