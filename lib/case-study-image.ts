// Case study covers are generated as lossless 4K WebP diagrams with -1920
// WebP and -1280/-1920 AVIF copies (scripts/content-images/case-studies.mjs).
// They are served as-is through components/case-studies/CaseStudyCover.tsx:
// the Next image optimizer would re-encode them lossy and blur the text.
const COVER_PREFIX = "/images/case-studies/";

export function isCaseStudyCover(src?: string) {
  return Boolean(src?.startsWith(COVER_PREFIX));
}
