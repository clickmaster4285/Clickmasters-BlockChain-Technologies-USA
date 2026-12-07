/**
 * Meta description fitting.
 *
 * Page copy is often longer than a meta description should be. Instead of
 * cutting at a fixed length and appending "…" (which produced visibly
 * truncated snippets across ~230 pages), this keeps whole sentences that fit,
 * or — when the first sentence alone is too long — ends at a natural clause
 * boundary with a full stop. Never cuts mid-word and never adds an ellipsis.
 *
 * Dependency-free so it can be unit-checked with plain Node.
 */

export const DESCRIPTION_MAX = 155;
export const DESCRIPTION_MIN = 70;

/** Words a shortened description must not end on. */
const DANGLING =
  /\s+(?:and|or|for|the|of|in|to|with|a|an|on|at|by|from|vs\.?|while|which|that|where|when|how|why|including|plus|&|—|–|-)$/i;

const SENTENCE_SPLIT = /(?<=[.!?])\s+(?=["“‘'([$€£0-9A-Z])/;

function clean(text: string) {
  return text
    .replace(/\s+/g, " ")
    .replace(/\s*(?:…|\.\.\.)\s*$/, "")
    .trim();
}

function endSentence(text: string) {
  let out = text.replace(/[\s,;:—–-]+$/, "");
  while (DANGLING.test(out)) out = out.replace(DANGLING, "");
  out = out.replace(/[\s,;:—–-]+$/, "");
  // Close an unbalanced parenthesis by dropping the open clause.
  if ((out.match(/\(/g) || []).length > (out.match(/\)/g) || []).length) {
    out = out.slice(0, out.lastIndexOf("(")).replace(/[\s,;:—–-]+$/, "");
  }
  return /[.!?]$/.test(out) ? out : `${out}.`;
}

/** Longest prefix of `text` ending at a clause boundary that fits `max`. */
function clauseCut(text: string, max: number, minKeep: number) {
  const strong = /\s[—–]\s|;\s|:\s/g;
  const weak = /,\s/g;
  for (const [pattern, floor] of [
    [strong, minKeep],
    [weak, minKeep + 20],
  ] as const) {
    let best = -1;
    for (const m of text.matchAll(pattern)) {
      const end = m.index ?? -1;
      if (end > 0 && end + 1 <= max && end >= floor) best = end;
    }
    if (best > 0) return endSentence(text.slice(0, best));
  }
  return null;
}

/**
 * Returns a complete description of at most `max` characters, or null when
 * no natural boundary exists (callers then need a hand-written description).
 */
export function fitDescription(
  input: string,
  max = DESCRIPTION_MAX,
  min = DESCRIPTION_MIN,
): string | null {
  const text = clean(input);
  if (text.length <= max) return text;

  const sentences = text.split(SENTENCE_SPLIT);
  let acc = "";
  for (const sentence of sentences) {
    const next = acc ? `${acc} ${sentence}` : sentence;
    if (next.length > max) break;
    acc = next;
  }
  if (acc.length >= min) return acc;

  // First sentence(s) too long or too short on their own: end the text at a
  // clause boundary instead.
  return clauseCut(text, max, 90);
}
