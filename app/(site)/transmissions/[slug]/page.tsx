import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EntryCard, ThemeList } from "@/app/_ui/archive-ui";
import { Reel } from "@/app/_ui/reel";
import { ShareButton } from "@/app/_ui/share-button";
import {
  activeThemes, adjacentTransmissions, findTransmission, formatDate, notesBeyondSynopsis, reelEmbedSrc, reelPageHref, registerLabel, relatedEntries, transmissions,
} from "@/lib/archive";
import { editionForSample, editionMonth } from "@/lib/editions";
import { alternates } from "@/lib/alternates";

export const dynamicParams = false;
export const generateStaticParams = () => transmissions.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const entry = findTransmission((await params).slug);
  if (!entry) return {};
  // Link previews use the poster still where there is one.
  const images = entry.poster ? [{ url: entry.poster, width: 540, height: 960, alt: "" }]
    : [{ url: "/art/og.jpg", width: 1200, height: 630, alt: "Synestharium" }];
  return {
    title: entry.title, description: entry.synopsis,
    alternates: alternates("/transmissions/" + entry.slug),
    openGraph: { type: "video.other", siteName: "Synestharium", title: entry.title, description: entry.synopsis, url: "/transmissions/" + entry.slug, images },
    twitter: { card: "summary_large_image", title: entry.title, description: entry.synopsis },
  };
}

export default async function TransmissionPage({ params }: { params: Promise<{ slug: string }> }) {
  const entry = findTransmission((await params).slug);
  if (!entry) notFound();
  const related = relatedEntries(entry.slug, entry.related, 4);
  const { newer, older } = adjacentTransmissions(entry.slug);
  // The reel's lead theme, for a link to everything else filed under it.
  const leadTheme = activeThemes.find((theme) => theme.id === entry.themes[0]) ?? activeThemes.find((theme) => entry.themes.includes(theme.id));
  // The synopsis already sits under the title, so the notes leave out any paragraph or opening sentence that repeats it.
  const notes = notesBeyondSynopsis(entry);
  // Structured data for search engines. Google needs a thumbnail for a video, so only reels with a poster carry it.
  const site = new URL(process.env.SITE_URL || "https://synestharium.com").origin;
  const [minutes, seconds] = (entry.duration ?? "").split(":").map(Number);
  const jsonLd = entry.poster && entry.published ? {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: entry.title,
    description: entry.synopsis,
    thumbnailUrl: site + entry.poster,
    uploadDate: entry.published,
    embedUrl: reelEmbedSrc(entry.instagram),
    url: site + "/transmissions/" + entry.slug,
    ...(Number.isFinite(minutes) && Number.isFinite(seconds) ? { duration: `PT${minutes}M${seconds}S` } : {}),
    ...(entry.transcript ? { transcript: entry.transcript.join("\n\n") } : {}),
  } : null;
  // Jump links to the sections below the player, for pages long enough to need them.
  const jumps = [
    notes.length > 0 && { href: "#notes-title", label: "Notes" },
    entry.transcript && entry.transcript.length > 0 && { href: "#transcript-title", label: "Transcript" },
    entry.sources && entry.sources.length > 0 && { href: "#sources-title", label: "Sources" },
  ].filter((jump): jump is { href: string; label: string } => Boolean(jump));
  const edition = editionForSample(entry.slug);

  return <article className="wrap page transmission">
    {jsonLd && <script type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />}
    <Link className="back" href="/transmissions">← Transmissions</Link>
    <div className="transmission-layout">
      <Reel embedSrc={reelEmbedSrc(entry.instagram)} pageHref={reelPageHref(entry.instagram)} title={entry.title} poster={entry.poster} figure={entry.slug} />
      <div className="transmission-info">
        <p className="entry-meta mono">
          <span>Transmission</span>
          {entry.duration && <span>{entry.duration}</span>}
          {entry.published && <time dateTime={entry.published}>{formatDate(entry.published)}</time>}
        </p>
        <h1>{entry.title}</h1>
        <p className="lede">{entry.synopsis}</p>
        {edition && <aside className="sample-note" aria-labelledby="sample-title">
          <p className="label mono" id="sample-title">Free sample · The Collective</p>
          <p>This reel opens <strong>{edition.title}</strong>, the founding edition for {editionMonth(edition)}. Members get the
            notes and sources behind it, an experiment you can run, and one question to talk through together.</p>
          <Link className="button primary small" href="/collective">Preview the first edition</Link>
        </aside>}
        <div className="info-row">
          <ThemeList ids={entry.themes} href={(id) => "/transmissions?theme=" + id} />
          <ShareButton title={entry.title} />
        </div>
        {jumps.length > 1 && <nav className="jump-row mono" aria-label="On this page">
          {jumps.map((jump) => <a key={jump.href} href={jump.href}>{jump.label}</a>)}
        </nav>}
        {entry.register && entry.register.length > 0 && <section className="register-note" aria-labelledby="register-title">
          <h2 id="register-title" className="label mono">Kinds of claim in this piece</h2>
          <dl className="registers compact">{entry.register.map((id) => <div key={id} className={"register register-" + id}>
            <dt>{registerLabel[id].title}</dt><dd>{registerLabel[id].line}</dd>
          </div>)}</dl>
        </section>}
      </div>
    </div>

    {notes.length > 0 && <section className="detail-block" aria-labelledby="notes-title">
      <h2 id="notes-title" className="label mono">Notes</h2>
      <div className="prose notes">{notes.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
    </section>}

    {entry.transcript && entry.transcript.length > 0 && <section className="detail-block" aria-labelledby="transcript-title">
      <h2 id="transcript-title" className="label mono">Transcript</h2>
      <details className="transcript">
        <summary>Read the narration</summary>
        <div className="prose">{entry.transcript.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
      </details>
    </section>}

    {entry.sources && entry.sources.length > 0 && <section className="detail-block" aria-labelledby="sources-title">
      <h2 id="sources-title" className="label mono">Sources and further reading <Link className="label-link" href="/transmissions/sources">All sources →</Link></h2>
      <ul className="sources">{entry.sources.map((source) => <li key={source.title + "|" + (source.author ?? "")}>
        <span className="mono source-kind">{source.kind}</span>
        <span>
          {source.url ? <a href={source.url} rel="noopener">{source.title}</a> : <cite>{source.title}</cite>}
          {(source.author || source.year) && <span className="muted"> · {[source.author, source.year].filter(Boolean).join(", ")}</span>}
          {source.note && <span className="source-note">{source.note}</span>}
        </span>
      </li>)}</ul>
    </section>}

    {related.length > 0 && <section className="detail-block" aria-labelledby="related-title">
      <h2 id="related-title" className="label mono">Related{leadTheme && <Link className="label-link" href={"/transmissions?theme=" + leadTheme.id}>
        More in {leadTheme.title} →</Link>}</h2>
      <div className="entry-grid entry-grid-vertical reel-row">{related.map((item) => <EntryCard key={item.slug} entry={item} />)}</div>
    </section>}

    {(newer || older) && <nav className="walk" aria-label="More transmissions">
      {newer ? <Link className="walk-link" href={"/transmissions/" + newer.slug} rel="prev">
        <span className="mono">← Newer</span><span className="walk-title">{newer.title}</span>
      </Link> : <span />}
      {older && <Link className="walk-link walk-older" href={"/transmissions/" + older.slug} rel="next">
        <span className="mono">Older →</span><span className="walk-title">{older.title}</span>
      </Link>}
    </nav>}
  </article>;
}
