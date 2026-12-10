/**
 * A page's `alternates`: its canonical address plus the RSS feed link.
 * Next.js replaces the root layout's `alternates` wholesale when a page sets its own,
 * so every page that sets a canonical must repeat the feed link; this keeps them together.
 */
export function alternates(canonical: string) {
  return { canonical, types: { "application/rss+xml": [{ url: "/feed.xml", title: "Synestharium · Transmissions" }] } };
}
