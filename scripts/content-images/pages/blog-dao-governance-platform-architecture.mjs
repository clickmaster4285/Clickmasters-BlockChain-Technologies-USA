import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/dao-governance-platform-architecture
// Images are written to public/images/blogs/dao-governance-platform-architecture/.
// Diagrams only. Roles, timings and votes match the tested example contracts.
const K = "Guide · DAO Governance Platform";

const heading = (y) =>
  text(80, y, "DAO governance", { size: 58, weight: 700 }) +
  text(80, y + 70, "platform architecture", {
    size: 58,
    weight: 700,
    fill: C.amber,
  });

const label = (x, y, s) =>
  text(x, y, s, { size: 16, weight: 700, fill: C.amber, ls: 2 });

export default {
  slug: "blogs/dao-governance-platform-architecture",
  contentDir: "blog-dao-governance-platform-architecture-seo",
  images: [
    // 1 ─ Hero
    {
      file: "dao-governance-platform-architecture-hero.webp",
      placement: "Hero",
      alt: "DAO governance platform architecture in five layers: voting power, Governor, and timelock with treasury on-chain, then the indexer and the interface off-chain",
      svg: () => {
        let body = heading(230);
        body += text(80, 364, "From a member's vote to an executed action", {
          size: 23,
          fill: C.muted,
        });
        ["Voting", "Delegation", "Timelock", "Indexing"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        body += label(900, 122, "OFF-CHAIN");
        body += label(900, 392, "ON-CHAIN");
        [
          [140, "Interface", "Explains, simulates and signs"],
          [252, "Indexer and API", "Proposal history and delegates"],
          [410, "Governor", "Counts votes and decides"],
          [522, "Voting power", "Who could vote, at each moment"],
          [634, "Timelock and treasury", "Waits, then executes"],
        ].forEach(([y, t, s]) => {
          body += box(900, y, 600, 96, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: t === "Timelock and treasury",
          });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Contracts and roles
    {
      file: "governor-timelock-treasury-roles.webp",
      placement:
        'H2 "Smart Contract Architecture: Token, Governor and Timelock"',
      alt: "DAO smart contract architecture: members delegate votes in the voting token, the Governor reads past votes and is the timelock's only proposer, anyone can execute after the delay, a guardian can cancel, and the timelock holds the treasury and owns the protocol contracts",
      svg: () => {
        let body = "";
        const b = (x, y, t, s, accent) =>
          box(x, y, 380, 140, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent,
          });
        const cap = (x, y, s) =>
          text(x, y, s, { size: 16, fill: C.muted, anchor: "middle" });
        body += b(80, 210, "Voting token", "Delegation and vote history");
        body += b(610, 210, "Governor", "Rules, votes and results");
        body += b(1140, 210, "Timelock", "Two-day wait, then executes", true);
        body += arrow(460, 280, 598, 280);
        body += cap(530, 262, "past votes");
        body += arrow(990, 280, 1128, 280);
        body += cap(1060, 262, "queue");
        body += b(80, 590, "Members", "Delegate, propose and vote");
        body += b(610, 590, "Guardian", "Can cancel, cannot execute");
        body += b(1140, 590, "Treasury and protocol", "Owned by the timelock");
        body += arrow(270, 590, 270, 362);
        body += cap(345, 480, "delegate");
        body += arrow(460, 610, 640, 362);
        body += cap(480, 440, "propose, vote");
        body += arrow(800, 590, 800, 362);
        body += cap(860, 480, "cancel");
        body += arrow(1330, 350, 1330, 578);
        body += cap(1395, 480, "execute");
        return frame({
          kicker: K,
          title: "The Governor decides, the timelock holds and acts",
          body,
        });
      },
    },
    // 3 ─ Lifecycle
    {
      file: "dao-proposal-lifecycle-timeline.webp",
      placement: 'H2 "One Proposal, From Submission to Execution"',
      alt: "DAO proposal lifecycle over nine days in the example: a two-day voting delay ending at the snapshot, a five-day vote, then queueing and a two-day timelock before execution; the steps where the state changes with time emit no event",
      svg: () => {
        let body = "";
        [
          [80, 300, "Pending", "Voting delay, 2 days"],
          [400, 560, "Active", "Voting period, 5 days"],
          [980, 540, "Queued", "Timelock, 2 days"],
        ].forEach(([x, w, t, s], i) => {
          body += box(x, 210, w, 130, {
            title: t,
            sub: s,
            titleSize: 26,
            subSize: 18,
            accent: i === 1,
          });
        });
        body += label(80, 400, "WHAT TRIGGERS EACH CHANGE");
        [
          ["Day 0", "Ana proposes", "ProposalCreated"],
          ["Day 2", "Snapshot fixed", "No event"],
          ["Day 7", "Voting ends", "No event"],
          ["Day 7", "Anyone queues", "ProposalQueued"],
          ["Day 9", "Delay ends", "No event"],
          ["Day 9", "Anyone executes", "ProposalExecuted"],
        ].forEach(([d, t, e], i) => {
          const x = 80 + i * 243;
          const none = e === "No event";
          body += text(x + 112, 450, d, {
            size: 20,
            weight: 700,
            anchor: "middle",
          });
          body += box(x, 470, 225, 110, { title: t, titleSize: 21 });
          body += box(x, 600, 225, 84, {
            sub: e,
            subSize: 18,
            stroke: none ? C.red : undefined,
          });
        });
        body += text(
          80,
          745,
          "A dashboard that listens only to events misses every step marked in red.",
          { size: 21, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "One proposal, nine days, three silent steps",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-dao-governance-platform-architecture.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "DAO governance platform architecture: voting, delegation and execution",
      svg: () => {
        let body = heading(200);
        body += text(80, 336, "Voting, delegation and execution", {
          size: 23,
          fill: C.muted,
        });
        ["Governor", "Timelock", "Indexer"].forEach((l, i) => {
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
