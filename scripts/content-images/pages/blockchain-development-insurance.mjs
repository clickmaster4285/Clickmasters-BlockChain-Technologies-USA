import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for Insurance";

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
  slug: "blockchain-development-insurance",
  contentDir: "blockchain-development-insurance-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-insurance-shared-ledger-architecture.webp",
      placement: "Hero",
      alt: "Insurance blockchain stack: policy, claims and billing systems hold policyholder data, an integration layer adds oracles and sanctions screening, and a shared ledger records triggers, claim status and ceded entries",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for insurance", { size: 44, weight: 700, fill: C.amber });
        body += text(
          80,
          368,
          "A shared record of triggers, claims and\nsettlements between carriers, reinsurers\nand brokers, with policyholder data kept\nin your own systems.",
          { size: 20, fill: C.muted, lh: 29 },
        );
        ["Parametric products", "Claims data exchange", "Subrogation", "Reinsurance accounts"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 260, 530 + Math.floor(i / 2) * 56, l, { size: 15, w: 240 });
        });
        body += stack(
          [
            { title: "Counterparties", sub: "Carriers, reinsurers, brokers, capital providers", kicker: "WHO SHARES THE RECORD" },
            { title: "Shared ledger", sub: "Trigger readings, claim status, ceded entries, payment status", kicker: "ON-CHAIN · NO PERSONAL DATA", accent: true },
            { title: "Integration layer", sub: "Oracles, APIs, sanctions screening, payment hub", kicker: "INTEGRATION" },
            { title: "Your core systems", sub: "Policy administration, claims, billing, reinsurance accounting", kicker: "OFF-CHAIN · YOUR SYSTEMS" },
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
    // 2 ─ Running vs pivoted vs closed
    {
      file: "insurance-blockchain-networks-running-pivoted-closed.webp",
      placement: 'H2 "Where Insurance Blockchain Runs Today, and What Closed"',
      alt: "Insurance blockchain networks by status: RiskStream RAPID X, State Farm and USAA subrogation, and tokenized reinsurance running; Insurwave pivoted; B3i and AXA fizzy closed",
      svg: () => {
        const cols = [
          {
            label: "RUNNING",
            col: C.green,
            items: [
              ["RiskStream RAPID X", "Auto claims data exchange between US insurers; production launch February 2026"],
              ["State Farm and USAA", "Subrogation payments on a shared ledger in production since January 2021"],
              ["Tokenized reinsurance", "OnRe (formerly Nayms), Oxbridge Re, Schroders Capital with Hannover Re"],
            ],
          },
          {
            label: "PIVOTED OR NO RECENT UPDATE",
            col: C.amber,
            items: [
              ["Insurwave", "Marine insurance platform live from 2018; acquired in 2021, now marketed as exposure management"],
              ["Lemonade coalition", "Parametric farm cover in Kenya with Etherisc; last public update May 2025"],
            ],
          },
          {
            label: "CLOSED",
            col: C.red,
            items: [
              ["B3i", "Reinsurance consortium formed 2016; insolvent July 2022 after failed funding rounds"],
              ["AXA fizzy", "Flight-delay cover on public Ethereum, 2017; sales stopped November 2019"],
            ],
          },
        ];
        let body = "";
        cols.forEach((c, i) => {
          const x = 80 + i * 490;
          body += pill(x, 200, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: 460, ls: 2 });
          const n = c.items.length;
          const bh = n === 3 ? 165 : 220;
          c.items.forEach(([t, sub], j) => {
            body += box(x, 258 + j * (bh + 18), 460, bh, {
              title: t,
              sub,
              align: "left",
              titleSize: 22,
              subSize: 18,
              pad: 24,
              stroke: c.col === C.amber ? C.stroke : c.col,
            });
          });
        });
        body += text(80, 826, "Pattern: networks that carry money already moving between companies keep running; those without volume or buyers closed.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1240,
        });
        return frame({ kicker: K, title: "What is running, what pivoted, what closed", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "insurance-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in Insurance Blockchain Projects"',
      alt: "Three failure modes of insurance blockchain projects: a network without enough participants, a parametric product that does not sell or pays the wrong amount, and treating the smart contract as the policy",
      svg: () => {
        const cards = [
          [
            "Not enough participants",
            [
              ["What happens", "A consortium builds a working platform, but too few counterparties use it."],
              ["Example", "B3i placed its first bound contract in April 2022 and closed in July 2022.", C.red],
              ["Prevention", "Name first-cycle users, funding and the cost replaced before building.", C.green],
            ],
          ],
          [
            "A product that misfires",
            [
              ["What happens", "Parametric cover does not reach buyers, or the index misses real losses."],
              ["Example", "AXA stopped selling fizzy in 2019; basis risk affects every index product.", C.red],
              ["Prevention", "Test demand, back-test the trigger and disclose basis risk.", C.green],
            ],
          ],
          [
            "Code treated as the policy",
            [
              ["What happens", "Licensing, filed forms, claims rules and sanctions checks are skipped."],
              ["Effect", "Wrong data or a code defect pays the wrong party or amount.", C.red],
              ["Prevention", "The filed policy governs; screening and a dispute step sit before payment.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 235, 460, 480, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in insurance blockchain projects", body });
      },
    },
    // 4 ─ Parametric payout flow
    {
      file: "parametric-insurance-payout-flow-oracle-screening.webp",
      placement: 'H2 "How a Parametric Payout Works, Step by Step"',
      alt: "Seven steps of a parametric insurance payout: filed policy, policy record on the ledger, oracle reading, trigger calculation, policy and sanctions checks, payment, and a shared view for reinsurers",
      svg: () =>
        frame({
          kicker: K,
          title: "How a parametric payout works",
          subtitle: "The ledger records the trigger and the calculation. Licensing, screening and payment follow your controls.",
          body: timeline(
            [
              { kicker: "POLICY", title: "Filed policy issued", sub: "Licensed insurer or surplus lines; index and fallback named" },
              { kicker: "LEDGER", title: "Policy record", sub: "Pseudonymous ID, trigger and payout schedule only" },
              { kicker: "ORACLE", title: "Reading delivered", sub: "Agreed data source, timestamp and signature" },
              { kicker: "CONTRACT", title: "Trigger calculated", sub: "Amount recorded, or a dispute if sources disagree", accent: true },
              { kicker: "CLAIMS SYSTEM", title: "Checks", sub: "Policy in force, payee confirmed, OFAC screening" },
              { kicker: "PAYMENT", title: "Funds move", sub: "Bank transfer or permitted stablecoin; reference recorded" },
              { kicker: "REINSURERS", title: "Shared view", sub: "Same reading and amount for recoveries" },
            ],
            { y: 360, cardH: 215 },
          ) + text(80, 705, "Basis risk: the index can trigger without a loss, or miss a real one. The policy must say so in plain language.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 5 ─ On-chain vs off-chain
    {
      file: "insurance-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Insurance blockchain reference architecture: what goes on-chain and what stays off-chain for parties, policies, trigger data, claims, payments and reinsurance",
      svg: () => {
        const rows = [
          ["Parties", "Member company IDs, roles, signing keys", "Names, addresses, SSNs, licence numbers"],
          ["Policy", "Pseudonymous policy ID, form version fingerprint, trigger terms", "Filed form, declarations, underwriting file"],
          ["Trigger data", "Source ID, reading, time, signed oracle report", "Raw datasets and vendor licences"],
          ["Claims", "Keyed claim fingerprint, status events, agreed amounts", "Adjuster notes, photos, repair and medical records"],
          ["Payments", "Instruction ID, amount, status, screening reference", "Bank details and screening detail"],
          ["Reinsurance", "Treaty ID, ceded entries, settlement and collateral status", "Full bordereaux and contract wording"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · NO PERSONAL DATA", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · YOUR SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 2 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "The ledger shares facts several companies must agree on. Policyholder data stays in your systems.",
          body,
        });
      },
    },
    // 6 ─ Regulatory dates
    {
      file: "insurance-blockchain-regulation-dates-naic-sec-genius.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "US rules for insurance blockchain projects by date: McCarran-Ferguson 1945, NAIC data security model 2017, NAIC AI bulletin 2023, New York parametric law 2024, NYDFS Part 500 phase-in 2025, SEC tokenized securities statement 2026, GENIUS Act in effect by January 2027",
      svg: () =>
        frame({
          kicker: K,
          title: "Insurance rules and the dates that matter",
          subtitle: "Current to 3 December 2026. Not legal advice; confirm with your counsel.",
          body: timeline(
            [
              { kicker: "1945", title: "McCarran-Ferguson", sub: "States regulate the business of insurance" },
              { kicker: "OCT 2017", title: "NAIC data security model", sub: "72-hour notice; 28 jurisdictions by Oct 2026" },
              { kicker: "DEC 2023", title: "NAIC AI bulletin", sub: "30 jurisdictions by Nov 2026" },
              { kicker: "DEC 2024", title: "New York parametric law", sub: "Weather parametric cover; excess line placement", accent: true },
              { kicker: "1 NOV 2025", title: "NYDFS Part 500", sub: "Last phased cybersecurity requirements" },
              { kicker: "28 JAN 2026", title: "SEC staff statement", sub: "Token format does not change securities law" },
              { kicker: "BY 18 JAN 2027", title: "GENIUS Act", sub: "Payment stablecoins from permitted issuers only" },
            ],
            { y: 360, cardH: 215 },
          ) + text(80, 705, "NAIC models apply only where a state adopts them. Check each state where your policyholders live.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "insurance-blockchain-five-stage-delivery-method.webp",
      placement: 'H2 "The COVER Delivery Method"',
      alt: "Five-stage insurance blockchain delivery: coverage and obligations map, operating-model fit, verified data and ledger architecture, engineering and integration, review and parallel run before go-live",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, each ending with a document your teams can review",
          body: timeline(
            [
              { kicker: "WEEKS 1–3", title: "Coverage and obligations", sub: "Coverage and Obligations Register" },
              { kicker: "WEEKS 2–5", title: "Operating-model fit", sub: "Fit Assessment, with a written no-go option" },
              { kicker: "WEEKS 4–8", title: "Data and architecture", sub: "Solution Architecture, Trigger Data Specification, Network Rulebook" },
              { kicker: "WEEKS 8–20", title: "Engineering and integration", sub: "Tested release, Integration Test Report, trigger back-test", accent: true },
              { kicker: "FINAL 4–6 WEEKS", title: "Review and parallel run", sub: "Audit Report, Parallel-Run Report, Production Runbook" },
            ],
            { y: 340, cardH: 200 },
          ) + text(80, 670, "Each stage can end with a written decision not to continue. The ledger becomes the record only after a parallel run.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-insurance.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for insurance: parametric products, claims data exchange and reinsurance records with policyholder data kept off-chain",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Insurance", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Parametric · Claims · Reinsurance", { size: 22, fill: C.muted });
        ["Carriers", "Reinsurers", "Brokers"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Counterparties", titleSize: 18 },
            { title: "Ledger: no personal data", titleSize: 18, accent: true },
            { title: "Your core systems", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
