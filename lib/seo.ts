export function splitHeading(text: string, maxLength = 70) {
  const normalized = text.replace(/^H1:\s*/i, "").trim();

  if (normalized.length <= maxLength) {
    return { heading: normalized, continuation: "" };
  }

  // Prefer a natural breakpoint ("A — B", "A: B", "A | B") so the H1 is a
  // complete phrase; 15 characters is enough for a specific heading such as
  // "NFT Development Cost".
  const candidates = [
    normalized.lastIndexOf(" — ", maxLength),
    normalized.lastIndexOf(": ", maxLength),
    normalized.lastIndexOf(" | ", maxLength),
  ].filter((index) => index >= 15);
  let splitAt =
    candidates.length > 0
      ? Math.max(...candidates)
      : normalized.lastIndexOf(" ", maxLength);
  if (candidates.length === 0 && splitAt > 0) {
    // Word-boundary fallback: never end the H1 on a connecting word or comma.
    const dangling =
      /(?:,|\s(?:and|or|for|the|of|in|to|with|a|an|on|at|by|from|vs\.?|&))$/i;
    let head = normalized.slice(0, splitAt);
    while (dangling.test(head)) {
      head = head.replace(dangling, "");
      splitAt = head.length;
    }
  }
  const boundary = splitAt > 0 ? splitAt : maxLength;
  const heading = normalized.slice(0, boundary).trimEnd();
  const continuation = normalized
    .slice(boundary)
    .replace(/^(?:\s*[—|:]\s*)/, "")
    .trim();

  return { heading, continuation };
}
