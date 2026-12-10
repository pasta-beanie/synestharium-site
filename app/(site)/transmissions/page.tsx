import type { Metadata } from "next";
import { EntryCard } from "@/app/_ui/archive-ui";
import { TransmissionSearch } from "@/app/_ui/transmission-browser";
import { activeThemes, featuredTransmissions, findTransmission, instagramProfile, transmissions, type ArchiveEntry } from "@/lib/archive";
import { fold } from "@/lib/text";
import { findTheme } from "@/lib/themes";

export const metadata: Metadata = {
  title: "Transmissions",
  description: "Short audiovisual pieces on consciousness, the mind and the nature of reality, pairing narration with original generative film.",
};

const monthKey = (entry: ArchiveEntry) => entry.published ? entry.published.slice(0, 7) : "undated";

/** Newest month first; entries without a date go last, under "Undated". */
function byMonth(entries: ArchiveEntry[]) {
  const groups = new Map<string, ArchiveEntry[]>();
  for (const entry of [...entries].sort((a, b) => (b.published ?? "").localeCompare(a.published ?? ""))) {
    groups.set(monthKey(entry), [...(groups.get(monthKey(entry)) ?? []), entry]);
  }
  return [...groups].map(([key, items]) => ({
    key,
    label: key === "undated" ? "Undated"
      : new Date(key + "-01T00:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }),
    items,
  }));
}

export default function Transmissions() {
  const entries = featuredTransmissions(transmissions.length);
  const months = byMonth(entries);
  const index = entries.map((entry) => ({
    slug: entry.slug,
    month: monthKey(entry),
    themes: entry.themes,
    // Notes are included so a search for an idea finds reels that only name it in their notes.
    text: fold([entry.title, entry.synopsis, ...entry.themes.map((id) => findTheme(id)?.title ?? id),
      ...(findTransmission(entry.slug)?.notes ?? [])].join(" ")),
  }));
  return <div className="wrap page">
    <header className="page-head">
      <p className="section-label mono">Transmissions</p>
      <h1>Transmissions</h1>
      <p className="lede">Short audiovisual pieces that take one idea from neuroscience, physics or philosophy and follow it further
        than usual. Each pairs narration with an original generative film. Where they exist, the transcript and sources sit
        alongside the piece.</p>
    </header>
    {entries.length > 0 ? <>
      <TransmissionSearch items={index} themes={activeThemes.map(({ id, title, line }) => ({ id, title, line }))} />
      {months.map((month) => <section key={month.key} className="month-group" data-month={month.key}
        aria-labelledby={"month-" + month.key}>
        <h2 id={"month-" + month.key} className="month-label mono">
          {month.label} <span>{month.items.length}</span>
        </h2>
        <div className="entry-grid entry-grid-vertical">{month.items.map((entry) => <div key={entry.slug} data-slug={entry.slug}>
          <EntryCard entry={entry} headingLevel={3} />
        </div>)}</div>
      </section>)}
    </> : <div className="callout">
      <p>Transmissions are published on Instagram first and gathered here with their transcripts and sources as they are added.</p>
      <a className="button secondary" href={instagramProfile} rel="noopener">Watch on Instagram · @synestharium</a>
    </div>}
    <p className="page-foot">Every transmission is free to watch. <a href={instagramProfile} rel="noopener">Follow @synestharium</a> or
      the <a href="/feed.xml">RSS feed</a> for new ones. The research behind them is gathered on one page:
      <a href="/transmissions/sources">Sources</a>.</p>
  </div>;
}
