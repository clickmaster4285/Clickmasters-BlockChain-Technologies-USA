# Service Page SEO Content Prompt (reusable)

Copy everything below the line into Claude Code, run from the root of the target website's repository. Replace every `{{PLACEHOLDER}}` first. Do one page per run.

---

You are writing a researched, publish-ready SEO content package for ONE service page on this website, then applying it to the site so it renders. Work carefully: accuracy beats volume. Today is {{TODAY, e.g. 5 December 2026}}.

## Inputs

- **Company / brand:** {{COMPANY_NAME}}
- **Domain:** {{DOMAIN}}
- **Page URL (existing or new):** {{PAGE_PATH, e.g. /services/seo-agency}}
- **Service / topic:** {{SERVICE_TOPIC}}
- **Page role:** {{one of: "service page" (commercial, one service) | "pillar/hub page" (broad topic, routes to child pages) | "blog post" (informational, supports service pages)}}
- **Child or target pages to link** (with exact anchor text if you have it):
  {{- /path-a — "anchor text a"}}
  {{- /path-b — "anchor text b"}}
- **Approved company claims** (the ONLY company facts allowed on the page): {{e.g. "founded 2014", "500+ projects", "offices in X"}}. If none, use none.
- **Banned claims:** {{e.g. NDA promises, named proprietary methods, specific support prices}}
- **Primary market / regulations that matter:** {{e.g. US + EU; HIPAA; GDPR}}
- **Package folder:** `content/{{slug}}-seo/`

## Step 0 — Understand the codebase before writing anything

1. Find how pages for this URL pattern are rendered (router folder, data files, CMS, markdown pipeline). Find where SEO title/description are set, how the sitemap is generated, and how structured data (Service, FAQPage, BreadcrumbList, BlogPosting) is emitted.
2. Find every existing page on the site that touches this topic (grep the data/content folders for the main keywords). List them — you will need them for the cannibalization audit and internal links.
3. Find the site's cost/pricing pages and any process/methodology page. Any price, timeline or phase you publish MUST match what the site already says. If two existing pages disagree, do not pick silently — flag the conflict and say which you used.
4. If a markdown → page build script exists, read it to learn exactly which markdown it supports (headings, tables, lists, links, FAQ section format, CTA format, editor-note stripping). **Check whether it strips only the note marker (e.g. `[CONFIRM]`) or the whole claim.** Assume a claim next to a note WILL publish unless proven otherwise — so never put an unapproved claim in page copy.
5. Do not change shared site code in this step. Note what registration/wiring the page will need.

## Step 0B — Build the content pipeline if the site doesn't have one

If Step 0 found an existing markdown/content pipeline and diagram generator, reuse them and skip this step.

If the site is CMS-driven (WordPress, Webflow, Shopify, a headless CMS, etc.), do NOT build a renderer or routes: build only the diagram generator (A), then deliver the page in the CMS's own format — HTML or block markup ready to paste, plus title, meta description, slug, image files with alt text, and FAQ/Service JSON-LD as a separate snippet. If you have API or repo access to the CMS/theme, use its existing templates and ask before publishing anything.

For code-based sites, adapt everything below to the site's actual framework, folder structure, styling system and conventions — the file names are a reference design, not requirements. Build the following ONCE (later pages reuse it). Match the site's stack (examples below assume Node + a React/Next.js site; translate to the equivalent if the site uses something else). Keep it small, dependency-light and documented with a header comment in each file.

**A. Diagram generator — `scripts/content-images/`** (dependency: `sharp`)
- `lib.mjs`: helpers that return SVG strings, so diagrams are code, not stock art:
  - brand palette constant `C` (read the site's CSS/Tailwind theme for the real colours), `FONT`, `MONO`
  - `esc()` (XML-escape), `wrap(text, maxWidth, size)` (word-wrap by estimated glyph width), `text()`, `rect()`, `box()` (title + subtitle card), `arrow()`, `path()`, `pill()`, `numCircle()`
  - layout builders: `frame({kicker, title, subtitle, body})` (common background, header, footer brand mark), `timeline()` (phases with durations), `stack()` (layered architecture), `sequence()` (numbered step flow, wrapping to two rows with a connector), `decisionChain()` (question → yes/no → outcome), plus a comparison grid / table helper.
- `pages/<slug>.mjs` (one per page): `export default { slug /* image dir, may contain a slash e.g. "blogs/my-post" */, contentDir, images: [{ file, alt, heading /* H2/H3 it sits under */, w, h, og?: true, svg: () => frame({...}) }] }`.
- `generate.mjs`: `node scripts/content-images/generate.mjs [slug-or-script-name ...]` → for each image render the SVG with sharp at **3840px wide, lossless WebP**, plus a `-1920.webp` copy; OG images at **1200×630** (lossy WebP, quality ~90); write `public/images/<slug>/…`; and write `content/<contentDir>/10-images.md` (file, size, alt, placement).
- Rules: text must never overflow its box (use `wrap` and check), minimum readable font size at 1920px, every diagram shows real data from the page, no unapproved company claims, footer brand mark only.

**B. Markdown → page data — `scripts/content-pages/`**
- `pages.mjs`: `export const PAGES = [{ key, source /* "<slug>-seo/11-page-content.md" */, h1, path, navLabel, kicker, breadcrumb: [{name, path}], meta: {title, description}, imageDir, og, hero: {file, alt}, images: [{heading, file, alt, w?, h?}] }]`.
- `build.mjs`: `node scripts/content-pages/build.mjs` → for each entry read the markdown and write `data/content-pages/<key>.json`:
  - **Clean:** remove HTML comments, editor-note blockquotes, and bracketed notes `[CONFIRM …]`, `[VERIFY …]`, `[PLACEHOLDER …]`, `[EDITOR NOTE …]`, `[LEGAL REVIEW …]`, `[IMAGE: …]` (bracket-depth aware, multi-line). Note in the file header that this removes the NOTE only, not the sentence beside it.
  - **Parse** a markdown subset into typed blocks: headings (`h`, with slug ids), paragraphs (`p`), nested `ul`/`ol`, tables (`table` head + rows), code, blockquotes (`quote`), images (`img`), a CTA line (`cta`: a paragraph that starts with bold links → buttons), and slots. Inline nodes: text, code, bold, italic, links (`a` with href).
  - **Structure:** content before the first H2 = `hero.blocks` (lead paragraph, CTA, trust bullets, `>` "at a glance" quote); each H2 = a section `{id, title, blocks, kind?}` where `kind` is `"faq"` for "Frequently Asked Questions" (each `###` = a question → `faq: [{q, a, text}]`), `"related"` for a heading starting "Related", `"cta"` for the closing H2 after the FAQ that contains a bold-link CTA.
  - **Images:** insert each `images[]` entry after the H2/H3 whose text starts with its `heading` (case-insensitive); fail loudly if a heading doesn't match.
  - **Output** `{ key, path, breadcrumb, kicker, navLabel, meta, title (inlines), titleText, hero: {blocks, image}, ogImage, sections, faq }`, and print `key: N sections, M FAQs` plus a warning for any leftover note markers.
- `data/content-pages/index.ts`: imports every JSON, exports the TypeScript types (`Inline`, `Block`, `ContentSection`, `ContentPageData`), `getContentPage(path)` and `getAllContentPagePaths()`.

**C. Renderer — `components/content-page/`**
- `Blocks.tsx`: renders every block type with the site's typography; internal links via the router's Link component, external links `target="_blank" rel="noopener"`; images as `<img src="…-1920.webp" srcSet="…-1920.webp 1920w, ….webp 3840w">` served directly (no re-encoding, no hover zoom, so diagram text stays sharp); tables horizontally scrollable on mobile.
- `ContentPage.tsx`: built with the site's EXISTING design system (same hero style, colours, fonts, cards, buttons; do not invent a new theme): hero with breadcrumb, kicker pill, H1, lead, CTA buttons, trust chips and an enquiry form or hero image; "at a glance" box; numbered section cards; sticky "On this page" contents (client component with IntersectionObserver) on desktop and a collapsible one on mobile; FAQ accordion; closing CTA band; related-links grid. JSON-LD: Service (or BlogPosting for posts) + FAQPage (+ BreadcrumbList only if the site layout doesn't already emit one — check for duplicates).
- Wire the enquiry form to the site's existing lead/contact handler; never put API keys in client code.

**D. Routing, metadata, sitemap**
- The route for the page's URL pattern checks `getContentPage(path)` first and renders `ContentPage`; otherwise falls back to the legacy page. Static generation must include content-only paths (pages with no legacy data entry), and unknown paths must return a real 404.
- Metadata (title, description, canonical, OG image) comes from the content page; add the page to the site's title/description override files if the site uses them.
- Make sure the sitemap includes the new paths.

**E. Verification tooling**
- Use Playwright (or the site's existing e2e tool) to screenshot pages at 1440×900 and 390×844 into a scratch folder, and look at the screenshots before reporting.

## Step 1 — Research (use web search and fetch real pages)

- Run research in parallel where you can (e.g. separate subagents for competitor/SERP research, market and statistics fact-finding, and regulation/standards checks), then re-verify every figure yourself against the source before it goes on the page. Prefer opening the source page over trusting a search snippet; if only a snippet was available, mark the fact low-confidence in file 06.
- Search the target queries as a buyer would. Record the search results page (SERP) make-up: who ranks, and the content type (agency pages, guides, directories, government sources).
- Fetch and score 8–12 competitor pages on the same rubric you will use for this page (see Step 4). Note their gaps.
- Collect facts only from primary or reputable sources (official docs, regulators, standards bodies, recognized research/data firms). Record **source URL + publication date + date you checked** for every number.
- Never invent statistics, clients, case results, certifications, team sizes, guarantees or quotes. If a fact can't be verified, leave it out or mark it low-confidence in the fact-check file — not on the page.
- Keyword volumes/difficulty: include only if you actually retrieved them from a tool; otherwise write "not available". Never estimate volumes.
- Regulatory or time-sensitive statements must be dated ("as of {{month year}}").

## Step 2 — Write the package (files in `content/{{slug}}-seo/`)

| File | Contents |
|---|---|
| `01-page-audit.md` | Current page (or gap if new): live metadata, heading tree, word count, every factual claim listed, keep/fix/remove table, outdated items |
| `02-competitor-research.md` | SERP make-up for 5–8 queries, scored competitor table, what each does well, gaps we can own, any prices they publish |
| `03-keyword-research.md` | Primary keyword, 8–12 secondary, 20+ long-tail, 12–16 real buyer questions, excluded keywords (owned by other pages), placement plan (title/H1/H2/FAQ) |
| `04-audience-and-search-intent.md` | 4–7 audience segments, their intent and stage, buyer questions mapped to the section that answers each |
| `05-cannibalization-audit.md` | Every site page touching the topic, the primary keyword each OWNS, what this page must not target, price/timeline source table (each figure → page it came from), conflicts found |
| `06-fact-check-and-evidence.md` | Every claim on the old page and new page: claim → source → date → verdict (verified / reworded / removed). Claims deliberately not used, with reasons |
| `07-content-strategy.md` | Positioning, differentiation vs competitors, final outline with the purpose of each section, trust and conversion plan |
| `08-recommended-page-draft.md` | Metadata block + `[CONFIRM]` list at top, then the full page body (identical to file 11's body) |
| `09-on-page-seo-and-internal-links.md` | Title (≤60 chars incl. brand), meta description (≤155), H1, heading tree, featured-snippet targets, internal link table (anchor → target → section), inbound links to add from other pages, schema recommendations, pre-publish checklist |
| `10-images.md` | Each image: file name, what it shows, where it goes, alt text (descriptive, includes the data shown) |
| `10-quality-review.md` | Verification summary; **SEO score /100 before → after** on the rubric below, with the same rubric applied to the top competitors; remaining issues; `[CONFIRM]` items for the company; re-verification dates for time-sensitive facts; suggested company claims that would strengthen the page (NOT on the page) |
| `11-page-content.md` | The page source in the exact format the site's build/renderer expects |
| `README.md` | One-screen summary: URL, status, file table, metadata, key decisions, SEO score, word/FAQ/link counts, key findings, next steps |
| `registration.json` (if the site has a page registry) | Whatever fields the registry needs: key, source, path, H1, nav label, kicker, breadcrumb, meta title/description, hero image + alt, inline images with the heading each sits under |

## Step 3 — How the page itself must be written

**Order (adapt headings to the topic, keep the logic):**

1. **Hero:** H1 with the primary keyword; a bold 40–60 word direct answer/definition that could be lifted as a featured snippet; one CTA line; 3–5 short trust bullets (approved claims only); an "at a glance" summary.
2. **What it is / what it covers:** define the topic plainly; distinguish it from similar terms buyers confuse.
3. **Routing section (pillars and service pages with sub-services):** a table "If you need… → this service → link", then one short subsection per child page with a contextual link. Summarize children in NEW words; never copy their paragraphs.
4. **How it works / the system:** layers, components or architecture, with a diagram.
5. **Decision section:** options compared in a table (when to choose which), including "when you don't need this at all".
6. **Process:** phases with durations and the deliverable or gate of each — must match the site's existing process page.
7. **Risk/security/compliance:** what goes wrong in real life, with dated figures and sources; the controls that prevent it.
8. **Operations after launch / what ongoing work looks like.**
9. **Failure modes:** 3 common mistakes, what happens, how to avoid each.
10. **Cost and timeline table:** every figure copied from the site's own cost pages (cite the page in file 05); say what drives cost up or down.
11. **Ways to work with us** and **when we are not the right fit** (honest disqualifiers build trust).
12. **Comparison:** us vs a typical vendor, factual, no superlatives.
13. **Related services and guides:** link list.
14. **FAQ:** 10–12 real buyer questions (from file 03/04), 40–90 word answers, each self-contained.
15. **Closing CTA:** what happens after they contact you, step by step.

**Style rules:**
- Plain, specific, confident. Short sentences. No hype ("cutting-edge", "revolutionary", "world-class", "seamless"), no filler intros, no "In today's fast-paced world".
- Every number has a source and date, or comes from the site's own pricing pages.
- Name real standards, tools, regulations and versions; flag anything deprecated or sunset.
- Say what the company does NOT do where relevant (e.g. "we don't audit our own code; an independent firm does").
- 3,000–4,000 words of body for pillar/service pages (2,500–4,000 for blogs), plus FAQs.
- Internal links: in-sentence, descriptive anchors; each child/target page linked 2–3 times; the exact target anchor used at least once, early on. 20+ internal destinations for a pillar. Check every internal link returns 200.
- Do not target any keyword owned by another page in file 05; link to that page instead.
- Company claims: approved list only. Anything else goes in `10-quality-review.md` as a suggestion.

## Step 4 — SEO score rubric (/100, apply identically to us and competitors)

- Search intent match and direct answer up front — 15
- Topical depth and coverage of buyer questions — 15
- Accuracy, sourcing and dated evidence — 15
- Original value (decision tables, diagrams, failure modes, honest fit) — 10
- On-page SEO (title, meta, H1/H2 keyword placement, snippet targets) — 10
- Internal linking and keyword ownership (no cannibalization) — 10
- Trust and E-E-A-T signals (author/company, transparency, no unverifiable claims) — 10
- Conversion path (clear CTAs, next steps, pricing transparency) — 10
- Readability and structure (scannable, tables, FAQs) — 5

## Step 5 — Images

Write `scripts/content-images/pages/{{slug}}.mjs` (or the existing pipeline's equivalent) with 6–10 original diagrams: a hero, one per major section (decision table, system layers, process timeline, risk figures with sources, cost table, failure modes) and an OG image at 1200×630. Run `node scripts/content-images/generate.mjs {{slug}}`. Diagrams must show real content from the page, never stock-style art, and contain no unapproved company claims. Open each generated image (Read the -1920 copy) and fix overlapping, clipped or too-small text, then regenerate. Every image `heading` must match an H2/H3 in `11-page-content.md`.

## Step 6 — Apply, verify, report

1. Register/wire the page using the site's existing mechanism (page registry, data file, CMS entry, route). Set the SEO title/description wherever the site keeps overrides. If the route only accepts known slugs, make sure the new path is generated and included in the sitemap.
2. Build the page content (run the site's content build script if it has one) and fix any leftover editor notes or unmatched image headings.
3. Load the page on the local dev server: confirm HTTP 200, title, meta description, H1, images, FAQ/Service/Breadcrumb schema (no duplicates), no `noindex`. Screenshot desktop and mobile and look at them.
4. Do not commit, push or deploy unless asked. Preserve file line endings (check CRLF vs LF before editing).
5. Final report to me: URL, H1/title/description, SEO score before → after with the competitor scores, word/FAQ/link counts, link placement table, `[CONFIRM]` items needing my approval, price/timeline conflicts found between existing pages, low-confidence facts, and recommended next steps (inbound links to add, pages to fix).

Ask me before: publishing any company claim not on the approved list, changing an existing page's prices, or deleting anything.
