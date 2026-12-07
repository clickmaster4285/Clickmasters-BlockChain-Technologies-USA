import { CalendarDays } from "lucide-react";

const fmt = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

function parse(value?: string) {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

/**
 * Visible "Published … · Updated …" line in <time> elements, from the same
 * date / dateModified fields the page's structured data uses. Shows "Updated"
 * only when it is a later day than "Published".
 */
export function ArticleDates({
  date,
  dateModified,
  className = "",
}: {
  date?: string;
  dateModified?: string;
  className?: string;
}) {
  const published = parse(date);
  const modified = parse(dateModified);
  if (!published && !modified) return null;
  const showModified =
    modified &&
    (!published ||
      modified.toISOString().slice(0, 10) >
        published.toISOString().slice(0, 10));

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <CalendarDays className="h-4 w-4 text-amber-base" aria-hidden="true" />
      {published && (
        <span>
          Published{" "}
          <time dateTime={published.toISOString().slice(0, 10)}>
            {fmt.format(published)}
          </time>
        </span>
      )}
      {published && showModified && <span aria-hidden="true">·</span>}
      {showModified && (
        <span>
          Updated{" "}
          <time dateTime={modified.toISOString().slice(0, 10)}>
            {fmt.format(modified)}
          </time>
        </span>
      )}
    </span>
  );
}
