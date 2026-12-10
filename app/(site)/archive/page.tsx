import type { Metadata } from "next";
import Link from "next/link";
import { EntryList, ThemeFilter } from "@/app/_ui/archive-ui";
import { archive, byMonth, instagramProfile } from "@/lib/archive";
import { alternates } from "@/lib/alternates";

export const metadata: Metadata = {
  alternates: alternates("/archive"),
  title: "Archive",
  description: "Every Synestharium transmission, study and experiment, filed by the questions they explore.",
};

export default function Archive() {
  return <div className="wrap page">
    <header className="page-head">
      <p className="section-label mono">Archive</p>
      <h1>Archive</h1>
      <p className="lede">Every published work, filed by the questions it explores.</p>
      <p className="muted">Looking for one piece? <Link className="text-link" href="/transmissions">Search the transmissions →</Link></p>
    </header>
    {archive.length > 0 ? <>
      <ThemeFilter />
      <p className="count-line mono" role="status">{archive.length} {archive.length === 1 ? "work" : "works"}</p>
      {byMonth(archive).map((month) => <section key={month.key} className="month-group" aria-labelledby={"archive-" + month.key}>
        <h2 id={"archive-" + month.key} className="month-label mono">{month.label} <span>{month.items.length}</span></h2>
        <EntryList entries={month.items} headingLevel={3} />
      </section>)}
    </> : <div className="callout">
      <p>The archive is empty for now. Transmissions are published on Instagram first and gathered here with their transcripts and sources.</p>
      <a className="button secondary" href={instagramProfile} rel="noopener">Watch on Instagram · @synestharium</a>
    </div>}
  </div>;
}
