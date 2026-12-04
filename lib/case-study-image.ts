// Case study covers are generated as lossless 4K WebP diagrams
// (scripts/content-images/case-studies.mjs) with a -1920 copy. They are served
// as-is: the Next image optimizer would re-encode them lossy at 1920px and blur
// the text.
const COVER_PREFIX = "/images/case-studies/";

export function isCaseStudyCover(src?: string) {
  return Boolean(src?.startsWith(COVER_PREFIX));
}

/** "full" = 3840px master (page hero); "card" = 1920px copy (grids, thumbnails). */
export function caseStudyImageProps(src: string, size: "full" | "card") {
  if (!isCaseStudyCover(src)) return { src };
  return {
    src: size === "card" ? src.replace(/\.webp$/, "-1920.webp") : src,
    unoptimized: true,
  };
}
