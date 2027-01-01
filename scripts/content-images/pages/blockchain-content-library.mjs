import { C, frame, box, text, pill } from "../lib.mjs";

// Library index: /services/resources/blockchain-content-library
// Images are written to public/images/blockchain-content-library/. Diagrams only.
const K = "Content Library";

const heading = (y, size = 54) =>
  text(80, y, "Blockchain content library", { size, weight: 700 }) +
  text(80, y + 68, "indexed by question", {
    size,
    weight: 700,
    fill: C.amber,
  });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

export default {
  slug: "blockchain-content-library",
  contentDir: "blockchain-content-library-seo",
  images: [
    {
      file: "blockchain-content-library-by-question-hero.webp",
      placement: "Hero",
      alt: "Blockchain content library organised by question: should we use blockchain, what will it cost, how do we build it, how do we keep it secure and compliant, who should build it, and what has changed recently",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "About 600 pages in 20 sections", {
          size: 23,
          fill: C.muted,
        });
        ["Guides", "Tools", "Templates"].forEach((l, i) => {
          body += pill(80 + i * 200, 530, l, { size: 15, w: 180 });
        });
        const rows = [
          ["Should we use blockchain?", "Use cases and comparisons"],
          ["What will it cost?", "Cost guides and calculators"],
          ["How do we build it?", "How-to, process and technology"],
          ["Is it secure and compliant?", "Checklists and regulation"],
          ["Who should build it?", "Hiring and vendor guides"],
        ];
        rows.forEach(([t, s], i) => {
          body += card(900, 100 + i * 150, 600, 120, t, s, i === 0);
        });
        return frame({ kicker: K, body });
      },
    },
    {
      file: "blockchain-content-library-sections-and-counts.webp",
      placement: 'H2 "What Is in the Blockchain Content Library"',
      alt: "What is in the blockchain content library, counted on 31 December 2026: 114 service pages, 100 blog guides, 57 comparisons, 30 how-to guides, 28 templates, 20 case studies, 18 industry pages, 12 glossaries, 11 calculators and 10 cost guides, about 600 pages in 20 sections",
      svg: () => {
        const rows = [
          ["114", "Service pages"],
          ["100", "Blog guides"],
          ["57", "Comparisons"],
          ["30", "How-to guides"],
          ["28", "Templates"],
          ["20", "Case studies"],
          ["18", "Industry pages"],
          ["12", "Glossaries"],
          ["11", "Calculators"],
          ["10", "Cost guides"],
        ];
        let body = "";
        rows.forEach(([n, l], i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          body += card(
            80 + col * 292,
            220 + row * 200,
            272,
            170,
            n,
            l,
            i === 0,
          );
        });
        body += card(
          80,
          640,
          1440,
          110,
          "About 600 pages in 20 sections",
          "Counted from the site's sitemaps on 31 December 2026",
        );
        return frame({
          kicker: K,
          title: "What is in the library",
          body,
        });
      },
    },
    {
      file: "blockchain-content-library-editorial-rules.webp",
      placement:
        'H2 "How the Blockchain Content Library Is Written and Checked"',
      alt: "How the blockchain content library is written and checked: dates are shown, sources are linked, cost figures are ranges, illustrative material is labelled, code samples say whether they were tested, and uncertain facts are stated as uncertain",
      svg: () => {
        const rows = [
          ["Dates are shown", "So you can judge how current a page is"],
          ["Sources are linked", "Follow the link and read the original"],
          ["Costs are ranges", "Indicative figures, never quotes"],
          ["Scenarios are labelled", "Illustrative cases say so"],
          ["Code says if it was tested", "Tested, or marked illustrative"],
          ["Doubt is stated", "Conflicting figures are both given"],
        ];
        let body = "";
        rows.forEach(([t, s], i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          body += card(
            80 + col * 487,
            230 + row * 230,
            467,
            200,
            t,
            s,
            i === 1,
          );
        });
        return frame({
          kicker: K,
          title: "How the library is written and checked",
          body,
        });
      },
    },
    {
      file: "og-blockchain-content-library.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain content library: find the right guide, tool or template",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "About 600 pages in 20 sections", {
          size: 23,
          fill: C.muted,
        });
        ["Guides and how-tos", "Costs and tools", "Templates"].forEach(
          (l, i) => {
            body += pill(80 + i * 320, 400, l, { size: 15, w: 300 });
          },
        );
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain · Library",
          body,
        });
      },
    },
  ],
};
