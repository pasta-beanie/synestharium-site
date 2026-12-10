import { notesBeyondSynopsis, transmissions } from "@/lib/archive";
import { findTheme } from "@/lib/themes";

// RSS feed of every transmission, newest first, built once at deploy.
export const dynamic = "force-static";

const site = new URL(process.env.SITE_URL || "https://synestharium.com").origin;

const escape = (text: string) => text
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

const rfc822 = (iso: string) => new Date(iso + "T12:00:00Z").toUTCString();

export function GET() {
  const items = transmissions.map((entry) => {
    const url = site + "/transmissions/" + entry.slug;
    const sources = (entry.sources ?? []).map((source) =>
      "Source: " + [source.title, source.author, source.year].filter(Boolean).join(", ") + (source.url ? " " + source.url : ""));
    const body = [entry.synopsis, ...notesBeyondSynopsis(entry), ...sources];
    return `    <item>
      <title>${escape(entry.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      ${entry.published ? `<pubDate>${rfc822(entry.published)}</pubDate>` : ""}
      <description>${escape(body.join("\n\n"))}</description>
${entry.themes.map((id) => `      <category>${escape(findTheme(id)?.title ?? id)}</category>`).join("\n")}
    </item>`;
  }).join("\n");
  const newest = transmissions.find((entry) => entry.published)?.published;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Synestharium · Transmissions</title>
    <link>${site}/transmissions</link>
    <atom:link href="${site}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Short audiovisual pieces on consciousness, the mind and the nature of reality.</description>
    <language>en-gb</language>
    ${newest ? `<lastBuildDate>${rfc822(newest)}</lastBuildDate>` : ""}
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
