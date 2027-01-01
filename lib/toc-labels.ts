const SEPARATOR = /:\s|\s—\s/;

/** Shortens a long H2 for a contents list ("A: B" → "A"). */
const shorten = (title: string) => {
  const short = title.split(SEPARATOR)[0];
  return short.length > 12 ? short : title;
};

/**
 * Contents-list labels for a page's H2s. When several headings share the part
 * before the colon ("Test Matrix: Restart", "Test Matrix: Failover"), the
 * short form would repeat, so those entries use the part after it instead.
 */
export function tocLabels(titles: string[]): string[] {
  const count = (list: string[], value: string) =>
    list.filter((v) => v === value).length;

  const short = titles.map(shorten);
  const labels = titles.map((title, i) => {
    if (count(short, short[i]) === 1 || short[i] === title) return short[i];
    const rest = title.slice(title.search(SEPARATOR)).replace(SEPARATOR, "");
    return rest.charAt(0).toUpperCase() + rest.slice(1);
  });
  return labels.map((label, i) =>
    count(labels, label) === 1 ? label : titles[i],
  );
}
