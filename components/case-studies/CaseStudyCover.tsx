import Image from "next/image";
import { isCaseStudyCover } from "@/lib/case-study-image";

type Props = {
  src: string;
  alt: string;
  /** Rendered width of the image, as for next/image `sizes`. */
  sizes: string;
  className?: string;
  priority?: boolean;
};

/**
 * Case study cover. Covers are text-heavy diagrams generated with AVIF
 * copies at 1280 and 1920px and WebP at 1920 and 3840px
 * (scripts/content-images/case-studies.mjs). They bypass the Next image
 * optimizer, which would re-encode them lossy and blur the text, so this
 * serves the prepared files responsively: a 96px thumbnail or a phone no
 * longer downloads the 1920px or 3840px WebP (Dec 2026 audit PF-06).
 * Any other image falls back to next/image. The default WebP is the
 * near-lossless -1280 copy (under 100 KB; written by case-studies.mjs and
 * avif-backfill.mjs), not the lossless -1920 one (Dec 2026 remediation T11).
 */
export default function CaseStudyCover({
  src,
  alt,
  sizes,
  className,
  priority = false,
}: Props) {
  if (!isCaseStudyCover(src)) {
    return (
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={900}
        sizes={sizes}
        priority={priority}
        className={className}
      />
    );
  }

  const base = src.replace(/\.webp$/, "");
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={`${base}-1280.avif 1280w, ${base}-1920.avif 1920w`}
        sizes={sizes}
      />
      {/* Browsers without AVIF get the 1280px WebP only: the 1920px WebP and
          3840px master are over 100 KB (Dec 2026 audit BCT-03). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${base}-1280.webp`}
        alt={alt}
        width={1600}
        height={900}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
