// Service pages live at /services/<slug> (moved from /service/<slug> on
// 17 Dec 2026). Old /service and /service/<slug> URLs 301 here in middleware.ts.

/** Public URL path of a service page. */
export function servicePath(slug: string): string {
  return `/services/${slug}`;
}
