import type { Metadata } from "next";
import Link from "next/link";
import { EntryCard } from "@/app/_ui/archive-ui";
import ScrollStory from "@/app/_ui/scroll-story";
import SeedField from "@/app/_ui/seed-field";
import {
  archive, entriesForTheme, featuredTransmissions, instagramProfile, registerLabel, transmissions, type Register,
} from "@/lib/archive";
import { guidelines } from "@/lib/collective";
import { EditionParts } from "@/app/_ui/edition";
import { currentEdition, editionMonth, editionSample } from "@/lib/editions";
import { themes } from "@/lib/themes";
import { alternates } from "@/lib/alternates";

export const metadata: Metadata = {
  alternates: alternates("/"),
  title: { absolute: "Synestharium: consciousness and the nature of reality" },
  description: "An audiovisual exploration of consciousness and the nature of reality. Where neuroscience meets philosophy, ancient wisdom and generative art.",
};

function Section({ id, number, label, title, children, className = "" }: {
  id: string; number: string; label: string; title: string; children: React.ReactNode; className?: string;
}) {
  return <section id={id} className={"section wrap " + className} aria-labelledby={id + "-title"} data-reveal>
    <header className="section-head">
      <p className="section-label mono"><span>{number}</span> {label}</p>
      <h2 id={id + "-title"}>{title}</h2>
    </header>
    {children}
  </section>;
}

// Who publishes the site, for search engines: the project and its Instagram channel.
const siteUrl = new URL(process.env.SITE_URL || "https://synestharium.com").origin;
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": siteUrl + "/#org", name: "Synestharium", url: siteUrl,
      logo: siteUrl + "/apple-icon.png", sameAs: [instagramProfile] },
    { "@type": "WebSite", "@id": siteUrl + "/#site", name: "Synestharium", url: siteUrl, publisher: { "@id": siteUrl + "/#org" } },
  ],
};

export default function Home() {
  const reels = featuredTransmissions(8);
  const studio = archive.filter((entry) => entry.format !== "transmission");
  const registers = Object.entries(registerLabel) as [Register, { title: string; line: string }][];
  const collectiveRule = guidelines[1];
  const edition = currentEdition();
  const sample = editionSample(edition);

  return <div className="home">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c") }} />
    <ScrollStory />
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-art" aria-hidden="true"><SeedField /></div>
      <div className="wrap hero-copy">
        <h1 id="hero-title">
          <span className="wordmark">Synestharium</span>
          <span className="tagline">An exploration of consciousness and the nature of reality.</span>
        </h1>
        <p className="hero-line">Where neuroscience meets philosophy, ancient wisdom, and generative art.</p>
        <p className="hero-sub">Audiovisual transmissions exploring the mind, the universe, and the invisible patterns connecting them.</p>
        <div className="actions">
          <Link className="button primary" href={"/transmissions/" + sample.slug}>Watch the free sample</Link>
          <Link className="button ghost" href="/collective">The Collective</Link>
        </div>
      </div>
    </section>

    <Section id="transmissions" number="01" label="Transmissions" title="Ideas, set to light and sound">
      <p className="section-lede">Short audiovisual pieces that take one idea from neuroscience, physics or philosophy and follow it
        further than usual. Each pairs narration with an original generative film.</p>
      {reels.length > 0 ? <>
        <div className="entry-grid entry-grid-vertical reel-row">{reels.map((entry) =>
          <EntryCard key={entry.slug} entry={entry} />)}</div>
        <p className="link-row">
          <Link className="text-link" href="/transmissions">All {transmissions.length} transmissions →</Link>
          <Link className="text-link quiet" href="/transmissions/sources">The research behind them →</Link>
        </p>
      </> : <div className="callout">
        <p>Transmissions are published on Instagram first and gathered here with their transcripts and sources.</p>
        <a className="button secondary" href={instagramProfile} rel="noopener">Watch on Instagram · @synestharium</a>
      </div>}

      {studio.length > 0 && <>
        <h3 className="subhead">From the studio</h3>
        <div className="entry-grid">{studio.map((entry) => <EntryCard key={entry.slug} entry={entry} />)}</div>
      </>}
    </Section>

    <Section id="themes" number="02" label="Areas of exploration" title="Five questions that keep returning">
      <ol className="theme-index">{themes.map((theme, index) => {
        const count = entriesForTheme(theme.id).length;
        return <li key={theme.id}>
          <span className="mono theme-number">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{count > 0 ? <Link href={"/archive/themes/" + theme.id}>{theme.title}</Link> : theme.title}</h3>
            <p>{theme.line}</p>
          </div>
          <span className="mono theme-count">{count > 0 ? count + (count === 1 ? " work" : " works") : ""}</span>
        </li>;
      })}</ol>
    </Section>

    <Section id="philosophy" number="03" label="The philosophy" title="Open questions, honestly held" className="philosophy">
      <div className="prose">
        <p>Synestharium does not claim to have solved consciousness or found the final nature of reality. Nobody has.
          The work sits where neuroscience, physics and philosophy start asking the same questions, and where older
          contemplative traditions turn out to have asked them first.</p>
        <p>The aim is not to hand you conclusions. It is to loosen a few assumptions about what you are and what the world is,
          and to look closely at what remains.</p>
        <p>That only works if the different kinds of claim stay distinct:</p>
      </div>
      <dl className="registers">{registers.map(([id, entry]) => <div key={id} className={"register register-" + id}>
        <dt>{entry.title}</dt>
        <dd>{entry.line}</dd>
      </div>)}</dl>
      <p className="section-foot">The visuals are made in TouchDesigner and other generative systems. They are not illustrations of the
        science. They are a second way into the same question.</p>
    </Section>

    <Section id="collective" number="04" label="The Collective" title="A monthly edition from the studio">
      <div className="collective-intro">
        <div className="prose">
          <p>Each month, one question followed through a piece of work, the notes and sources behind it, a small experiment,
            and one focused conversation that can shape what gets made next.</p>
          <p><strong>Edition {edition.number}, {editionMonth(edition)}: {edition.title}</strong> {edition.premise}</p>
          <blockquote className="rule">
            <p>&ldquo;{collectiveRule}&rdquo;</p>
            <footer className="mono">From the Collective&rsquo;s guidelines</footer>
          </blockquote>
        </div>
        <EditionParts edition={edition} />
      </div>
      <div className="actions">
        <Link className="button primary" href={"/transmissions/" + sample.slug}>Watch the free sample</Link>
        <Link className="button secondary" href="/collective">See this month&rsquo;s edition</Link>
      </div>
    </Section>

    <section className="support wrap" aria-labelledby="support-title" data-reveal>
      <h2 id="support-title">Support the work</h2>
      <p>Synestharium is independent. Joining The Collective helps keep it that way.</p>
      <div className="actions">
        <Link className="text-link" href="/collective">The Collective →</Link>
        <Link className="text-link muted-link" href="/signin">Sign in</Link>
      </div>
    </section>
  </div>;
}
