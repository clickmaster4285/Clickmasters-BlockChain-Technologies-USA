// scripts/content-images/avif.mjs
// AVIF copies of the lossless content diagrams.
//
// The lossless WebP diagrams (3840px master + -1920 copy) were 100-200 KB at
// 1920px, and the 1920px copy was what almost every screen downloaded for a
// slot at most 1024 CSS px wide (Dec 2026 audit BCT-08: 55 of the 64 images
// over 100 KB). AVIF with 4:4:4 chroma keeps full color resolution, so thin
// colored text stays as sharp as the lossless original (checked at 100%),
// at roughly a third of the bytes. Blocks.tsx serves these through <picture>
// with the lossless WebP as the fallback, and only when the files exist.
import fs from "node:fs/promises";
import sharp from "sharp";

export const AVIF_WIDTHS = [1280, 1920];
const AVIF_OPTIONS = { quality: 75, chromaSubsampling: "4:4:4", effort: 4 };

const mtime = (p) =>
  fs.stat(p).then(
    (s) => s.mtimeMs,
    () => 0,
  );

/**
 * Write <base>-<w>.avif for each width (default 1280 and 1920) next to
 * <base>.webp (the master),
 * resized from the master. Skips files that are newer than the master unless
 * `force`. Returns the number of files written.
 */
export async function writeAvifVariants(
  masterWebpPath,
  { force = false, widths = AVIF_WIDTHS } = {},
) {
  const base = masterWebpPath.replace(/\.webp$/, "");
  const src = await mtime(masterWebpPath);
  if (!src) return 0;
  let written = 0;
  for (const w of widths) {
    const out = `${base}-${w}.avif`;
    if (!force && (await mtime(out)) >= src) continue;
    await sharp(masterWebpPath)
      .resize({ width: w, withoutEnlargement: true })
      .avif(AVIF_OPTIONS)
      .toFile(out);
    written++;
  }
  return written;
}

/**
 * The <img> fallback for browsers without AVIF: a 1280px near-lossless WebP
 * (<base>-1280.webp). Near-lossless keeps full color resolution, so diagram
 * text stays as sharp as the lossless copy (checked at 100%), while the file
 * drops from ~140 KB (lossless 1920px) to under 100 KB. Quality steps down
 * until the file is under 100 KB. Skips a file newer than the master unless
 * `force`. Returns 1 if written, else 0.
 */
export const WEBP_FALLBACK_WIDTH = 1280;
export async function writeWebpFallback(
  masterWebpPath,
  { force = false } = {},
) {
  const out = masterWebpPath.replace(/\.webp$/, `-${WEBP_FALLBACK_WIDTH}.webp`);
  const src = await mtime(masterWebpPath);
  if (!src || (!force && (await mtime(out)) >= src)) return 0;
  let buf;
  for (const quality of [60, 40, 20, 0]) {
    buf = await sharp(masterWebpPath)
      .resize({ width: WEBP_FALLBACK_WIDTH, withoutEnlargement: true })
      .webp({ nearLossless: true, quality, effort: 6 })
      .toBuffer();
    if (buf.length <= 100 * 1024) break;
  }
  await fs.writeFile(out, buf);
  return 1;
}
