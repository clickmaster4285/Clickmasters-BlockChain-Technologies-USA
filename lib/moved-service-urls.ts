// Service pages served under /services/<slug> instead of /service/<slug>.
// The old /service/<slug> URL 301s here (config/content-redirects.json), and
// next.config.mjs keeps these slugs out of its /services/:slug -> /service/:slug
// redirect. Add a slug here only together with those two changes and a route
// under app/services/<slug>/.
export const MOVED_SERVICE_SLUGS = new Set<string>([
  "enterprise-blockchain-solutions",
]);

/** Public URL path of a service page. */
export function servicePath(slug: string): string {
  return MOVED_SERVICE_SLUGS.has(slug) ? `/services/${slug}` : `/service/${slug}`;
}
