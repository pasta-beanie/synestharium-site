import type { Metadata } from "next";
import Link from "next/link";
import { transmissions, type Source } from "@/lib/archive";
import { alternates } from "@/lib/alternates";

export const metadata: Metadata = {
  title: "Sources",
  description: "Every study, book and essay the transmissions draw on, with the piece each one informs.",
  alternates: alternates("/transmissions/sources"),
};

type Cited = { source: Source; reels: { slug: string; title: string }[] };

/** One row per source (matched by title and author), oldest work first, each listing the transmissions that cite it. */
function collect(): Cited[] {
  const byTitle = new Map<string, Cited>();
  for (const entry of transmissions) {
    for (const source of entry.sources ?? []) {
      const key = source.title + "|" + (source.author ?? "");
      const row = byTitle.get(key) ?? { source, reels: [] };
      row.reels.push({ slug: entry.slug, title: entry.title });
      byTitle.set(key, row);
    }
  }
  return [...byTitle.values()].sort((a, b) => (a.source.year ?? 9999) - (b.source.year ?? 9999)
    || a.source.title.localeCompare(b.source.title));
}

/** Broad periods rather than decades, so no heading holds a single source; same order, undated last. */
const period = (year?: number) => !year ? "Undated" : year < 1950 ? "Before 1950" : year < 1980 ? "1950 to 1979"
  : year < 2000 ? "1980 to 1999" : year < 2010 ? "2000 to 2009" : "2010 onward";

function periods(rows: Cited[]) {
  const groups = new Map<string, Cited[]>();
  for (const row of rows) {
    const label = period(row.source.year);
    groups.set(label, [...(groups.get(label) ?? []), row]);
  }
  return [...groups].map(([label, items]) => ({ label, rows: items }));
}

export default function Sources() {
  const rows = collect();
  return <div className="wrap page">
    <header className="page-head">
      <p className="section-label mono"><Link href="/transmissions">Transmissions</Link></p>
      <h1>Sources</h1>
      <p className="lede">The research, books and essays behind the transmissions, oldest first. Each links to the piece it informs.
        Where a source was read through a report or an abstract rather than in full, that is noted.</p>
    </header>
    {rows.length > 0 ? periods(rows).map((group) => <section key={group.label} className="month-group" aria-labelledby={"period-" + group.label.replace(/\s+/g, "-")}>
      <h2 id={"period-" + group.label.replace(/\s+/g, "-")} className="month-label mono">{group.label} <span>{group.rows.length}</span></h2>
      <ul className="sources sources-index">{group.rows.map(({ source, reels }) => <li key={source.title + "|" + (source.author ?? "")}>
        <span className="mono source-kind">{source.year ?? source.kind}</span>
        <span>
          {source.url ? <a href={source.url} rel="noopener">{source.title}</a> : <cite>{source.title}</cite>}
          {source.author && <span className="muted"> · {source.author}</span>}
          {source.note && <span className="source-note">{source.note}</span>}
          <span className="source-reels">{reels.map((reel, index) => <span key={reel.slug}>
            {index > 0 && " · "}<Link href={"/transmissions/" + reel.slug}>{reel.title}</Link>
          </span>)}</span>
        </span>
      </li>)}</ul>
    </section>) : <p className="muted">No sources are listed yet.</p>}
    <p className="page-foot">Sources are being added as each transmission&rsquo;s notes are gathered; {rows.length} so far,
      across {transmissions.filter((entry) => entry.sources?.length).length} of {transmissions.length} transmissions.</p>
  </div>;
}
