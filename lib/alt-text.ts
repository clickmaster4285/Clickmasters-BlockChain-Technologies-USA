/**
 * Diagram alt text on this site is often a full description of a chart or
 * table ("Title: detail, detail, …"). Crawlers flag alt text over 100
 * characters, and screen readers handle a short name plus a separate
 * description better than one very long alt. splitAlt keeps the lead-in
 * ("Title") as the alt and returns the full text as a description, which
 * callers render as a visually hidden <figcaption> so nothing is lost.
 */
const ALT_MAX = 100;

export function splitAlt(text: string): { alt: string; description?: string } {
  const full = text.trim();
  if (full.length <= ALT_MAX) return { alt: full };

  const lead = full.match(/^(.{12,100}?)(?::\s|\s[—–]\s|;\s)/);
  let alt = lead ? lead[1] : full.slice(0, ALT_MAX + 1).replace(/\s+\S*$/, "");
  alt = alt
    .replace(/[\s,;:(—–-]+$/, "")
    .replace(/\s+(?:and|or|of|the|a|an|to|in|for|with|from|by|on)$/i, "");
  return { alt, description: full };
}

/**
 * Alt text built from a page title (card thumbnails, hero images), optionally
 * with a suffix such as "cover image". Uses the whole title when the result
 * fits in 100 characters, otherwise the title's lead-in before ": " or " — ".
 */
export function titleAlt(title: string, suffix?: string): string {
  const join = (t: string) => (suffix ? `${t} ${suffix}` : t).trim();
  const full = join(title.trim());
  if (full.length <= ALT_MAX) return full;
  const lead = title.trim().match(/^(.{12,}?)(?::\s|\s[—–]\s)/)?.[1];
  const short = join(lead ?? title.trim());
  return short.length <= ALT_MAX ? short : splitAlt(short).alt;
}
