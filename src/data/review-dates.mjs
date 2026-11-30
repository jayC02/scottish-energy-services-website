// Dates a page's content was last reviewed, shared by the pages that show them and
// by the sitemap's <lastmod>. Plain .mjs with no imports so astro.config.mjs and
// page code can both load it.

export const coverageReviewedIso = '2026-11-07';

/**
 * Reviewed date (YYYY-MM-DD) for a canonical path, or undefined when the page records none.
 * `serviceContent` is src/data/service-content.json (each service has a `reviewed` date).
 */
export function reviewedDateFor(pathname, serviceContent) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/areas') return coverageReviewedIso;
  const service = path.match(/^\/services\/([^/]+)$/)?.[1];
  return service ? serviceContent[service]?.reviewed : undefined;
}
