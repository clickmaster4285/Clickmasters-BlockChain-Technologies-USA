import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for Media & Entertainment";

/** Card with numbered badge and labelled text sections, stacked top-down. */
function sectionCard(x, y, w, h, n, title, sections) {
  let s = rect(x, y, w, h, { r: 18 });
  s += numCircle(x + 46, y + 46, n, { r: 22 });
  s += text(x + 84, y + 54, title, { size: 24, weight: 700, maxWidth: w - 110, lh: 30 });
  let cy = y + 140;
  for (const [label, body, col] of sections) {
    s += text(x + 28, cy, label.toUpperCase(), { size: 14, weight: 700, fill: col ?? C.amber, ls: 2 });
    const t = text(x + 28, cy + 32, body, { size: 19, fill: C.text, maxWidth: w - 56, lh: 27 });
    s += t;
    cy += 32 + (t.match(/<tspan/g) || []).length * 27 + 34;
  }
  return s;
}

export default {
  slug: "blockchain-development-media",
  contentDir: "blockchain-development-media-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-media-rights-royalty-architecture.webp",
      placement: "Hero",
      alt: "Media and entertainment blockchain stack: artists, writers, labels, publishers and fans on top; a shared ledger of signed splits, statement fingerprints, payouts, tickets and provenance records; a matching and integration layer for DDEX statements, collecting societies and ticketing; and each company's royalty, rights and ticketing systems holding the detail",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for media & entertainment", { size: 44, weight: 700, fill: C.amber });
        body += text(
          80,
          368,
          "Signed splits, traceable payouts,\nprovenance and fan access, with rates\nand usage kept in each company's systems.",
          { size: 20, fill: C.muted, lh: 29 },
        );
        ["Royalty splits", "Rights records", "Content provenance", "Fans and ticketing"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Artists, writers, labels, fans", sub: "Check splits, statements, tickets, origin", kicker: "WHO CHECKS THE RECORD" },
            { title: "Shared ledger", sub: "Signed splits, statement hashes, payouts, tokens", kicker: "ON-CHAIN · NO RATES OR USAGE", accent: true },
            { title: "Matching and integration", sub: "DDEX statements, MLC and PROs, ticketing, payments", kicker: "INTEGRATION" },
            { title: "Royalty and rights systems", sub: "Contracts, usage data, payee and fan details", kicker: "MASTER RECORDS · OFF-CHAIN" },
          ],
          { x: 820, y: 170, w: 700, h: 120, gap: 40, arrows: false },
        );
        for (let i = 0; i < 3; i++) {
          const gy = 170 + (i + 1) * 120 + i * 40;
          body += arrow(1460, gy + 6, 1460, gy + 34, { both: true, sw: 2.2 });
        }
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Program status
    {
      file: "media-blockchain-programs-status-board.webp",
      placement: 'H2 "What Happened to Media Blockchain Programs"',
      alt: "Media blockchain and rights programs by status in December 2026: The MLC, OPEN Ticketing, Audius as the Open Audio Protocol and C2PA Content Credentials operating; Royal, Sound.xyz and Recur wound down or shut; what lasted worked with rights bodies, used familiar products and sold access rather than speculation",
      svg: () => {
        const cols = [
          {
            label: "OPERATING",
            col: C.green,
            items: [
              ["The MLC", "Blanket licence since 2021; no blockchain"],
              ["C2PA Content Credentials", "Provenance standard v2.3; no blockchain"],
              ["OPEN Ticketing, Audius", "Ledger behind a normal app or protocol"],
            ],
          },
          {
            label: "WOUND DOWN OR SHUT",
            col: C.red,
            items: [
              ["Royal", "Royalty-share marketplace wound down"],
              ["Sound.xyz", "Music NFTs in maintenance mode"],
              ["Recur (Paramount)", "Collectibles platform shut, Aug 2023"],
            ],
          },
          {
            label: "WHAT LASTED",
            col: C.blue,
            items: [
              ["Work with rights bodies", "MLC, PROs and labels stay in the loop"],
              ["Familiar products", "Fans see tickets and presales, not tokens"],
              ["Access over speculation", "Investment-style tokens mostly closed"],
            ],
          },
        ];
        let body = "";
        cols.forEach((c, i) => {
          const x = 80 + i * 490;
          body += pill(x, 200, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: 460, ls: 2 });
          c.items.forEach(([t, sub], j) => {
            body += box(x, 258 + j * 183, 460, 165, {
              title: t,
              sub,
              align: "left",
              titleSize: 22,
              subSize: 18,
              pad: 24,
              stroke: c.col === C.red ? C.stroke : c.col,
            });
          });
        });
        body += text(80, 826, "Status checked 3 December 2026. Some statuses are press-reported, as noted on the page.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1400,
        });
        return frame({ kicker: K, title: "Media blockchain programs: what is running", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "media-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in Media Blockchain Projects"',
      alt: "Three failure modes of media blockchain projects: paying out fast on wrong rights data, selling a security by accident with fan or royalty tokens, and building collectibles or passes on a platform that later shuts down",
      svg: () => {
        const cards = [
          [
            "Paying out fast on wrong rights data",
            [
              ["What happens", "A writer is missing or a share is claimed twice."],
              ["Result", "The wrong people are paid, instantly.", C.red],
              ["Prevention", "Signed splits on ISRC and ISWC; dispute holds.", C.green],
            ],
          ],
          [
            "Selling a security by accident",
            [
              ["What happens", "Tokens promise royalties or a return."],
              ["Result", "SEC action, as with two 2023 NFT sellers.", C.red],
              ["Prevention", "Access, not returns; counsel for revenue.", C.green],
            ],
          ],
          [
            "Building on a platform that disappears",
            [
              ["What happens", "Passes live on one vendor's marketplace."],
              ["Result", "Fans hold tokens nobody supports.", C.red],
              ["Prevention", "Open standards; contracts the owner controls.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 250, 460, 500, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in media blockchain projects", body });
      },
    },
    // 4 ─ Royalty flow
    {
      file: "music-royalty-stream-to-split-flow.webp",
      placement: 'H2 "How a Royalty Payment Moves from Stream to Split"',
      alt: "Seven steps of a royalty payment: register recordings, works and signed splits; receive revenue and statements from distributors, The MLC or PROs; match statement lines; record the statement fingerprint; split by contract; pay by bank or stablecoin; report and audit",
      svg: () =>
        frame({
          kicker: K,
          title: "How a royalty payment moves from stream to split",
          subtitle: "The weak points are the split data and matching usage to it.",
          body:
            timeline(
              [
                { kicker: "ONCE", title: "Register", sub: "ISRC, ISWC, signed split sheet" },
                { kicker: "SOURCE", title: "Receive", sub: "Distributor, MLC, PRO statement" },
                { kicker: "PLATFORM", title: "Match", sub: "Lines to works; hold disputes" },
                { kicker: "LEDGER", title: "Record", sub: "Statement fingerprint and totals", accent: true },
                { kicker: "CONTRACT", title: "Split", sub: "Shares, recoupment rules" },
                { kicker: "PAYEES", title: "Pay", sub: "Bank or stablecoin; tax data" },
                { kicker: "ANY PARTY", title: "Report and audit", sub: "Trace to the source" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "Usage data and rates stay with the label or publisher. The ledger holds signed splits, fingerprints and totals.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 5 ─ On-chain vs off-chain
    {
      file: "media-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Media blockchain reference architecture: what goes on-chain and what stays off-chain for works and recordings, splits and agreements, usage and revenue, payouts, fan passes and tickets, and provenance",
      svg: () => {
        const rows = [
          ["Works, recordings", "ISRC, ISWC, registration hash, holder keys", "Audio, artwork, full metadata, certificates"],
          ["Splits, agreements", "Signed percentages, versions, contract hash", "Contracts, advances, recoupment terms"],
          ["Usage, revenue", "Statement fingerprint, period, totals", "Line-level usage data from services"],
          ["Payouts", "Calculated shares, payment references", "Bank details, tax IDs, 1099 data"],
          ["Passes, tickets", "Ownership, transfer rules, access status", "Fan identity, cards, seat maps"],
          ["Provenance", "Fingerprints, signer and time", "Content, edit history, source files"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · NO RATES OR USAGE", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · EACH COMPANY'S SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 1 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "The ledger holds what several parties must agree on. Rates, usage and fan data stay private.",
          body,
        });
      },
    },
    // 6 ─ Rules by date
    {
      file: "media-blockchain-us-rules-by-date.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "Rules affecting media blockchain projects by date: The MLC blanket licence from January 2021, SEC NFT settlements in August and September 2023, the FTC live-event ticket fee rule in May 2025, the GENIUS Act in July 2025, the SEC crypto asset release in March 2026, AI labelling rules from August 2026 and the 15.35% mechanical rate in 2027",
      svg: () =>
        frame({
          kicker: K,
          title: "US rules, by date",
          subtitle: "Current to 3 December 2026. Not legal advice; confirm with your counsel.",
          body:
            timeline(
              [
                { kicker: "JAN 2021", title: "The MLC", sub: "Blanket mechanical licence" },
                { kicker: "AUG–SEP 2023", title: "SEC", sub: "First NFT settlements" },
                { kicker: "MAY 2025", title: "FTC fee rule", sub: "All-in ticket prices" },
                { kicker: "JUL 2025", title: "GENIUS Act", sub: "Payment stablecoins" },
                { kicker: "MAR 2026", title: "SEC release", sub: "Collectibles vs securities", accent: true },
                { kicker: "AUG 2026", title: "AI labelling", sub: "EU AI Act, California" },
                { kicker: "2027", title: "Mechanicals", sub: "15.35% streaming rate" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "None of these rules requires a blockchain. They set the licences, offerings, prices and payments a design must respect.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "media-blockchain-five-stage-delivery-method.webp",
      placement: 'H2 "The SCORE Delivery Method"',
      alt: "Five-stage media blockchain delivery: scope rights and revenue; choose standards and architecture; onboard rights holders and build; run a pilot; expand and maintain",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, each ending with a document your team can review",
          body:
            timeline(
              [
                { kicker: "WEEKS 1–3", title: "Scope rights", sub: "Rights and Revenue Map" },
                { kicker: "WEEKS 2–7", title: "Choose standards", sub: "Fit and Architecture Assessment, with a no-build option" },
                { kicker: "8–24 WEEKS", title: "Onboard and build", sub: "Tested release and integration test report", accent: true },
                { kicker: "ONE CYCLE", title: "Run a pilot", sub: "Review report, parallel statement run" },
                { kicker: "ONGOING", title: "Expand and maintain", sub: "Operations Runbook, reconciliations" },
              ],
              { y: 420, cardH: 170 },
            ) +
            text(80, 730, "Each stage can end with a written decision not to continue. Royalty pilots run in parallel with existing statements.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-media.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for media and entertainment: royalty splits, rights records, content provenance and fan access, with rates and usage kept off-chain",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Media", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Royalties · Rights · Provenance · Fans", { size: 22, fill: C.muted });
        ["Labels", "Publishers", "Studios"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Artists and fans", titleSize: 18 },
            { title: "Shared ledger", titleSize: 18, accent: true },
            { title: "Royalty systems", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
