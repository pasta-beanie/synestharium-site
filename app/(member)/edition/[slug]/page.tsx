import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditionParts } from "@/app/_ui/edition";
import { EditionReel, UsageDetails, UsageLink } from "@/app/_ui/edition-client";
import { TrailExperiment } from "@/app/_ui/trail-experiment";
import { reelEmbedSrc, reelPageHref, registerLabel } from "@/lib/archive";
import {
  currentEdition, editionHref, editionMonth, editionReady, editionRoom, editionSample, findEdition, statusLabel,
} from "@/lib/editions";
import { upgradeHref } from "@/lib/paths";
import { hasAccess } from "@/lib/service";
import { membershipOffer, requireViewer, salesState } from "@/lib/viewer";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: findEdition((await params).slug)?.title ?? "Edition" };
}

function Step({ number, title, status, children }: { number: string; title: string; status?: string; children: React.ReactNode }) {
  return <section className="edition-step" aria-labelledby={"step-" + number}>
    <header className="edition-step-head">
      <span className="mono edition-part-number">{number}</span>
      <h2 id={"step-" + number}>{title}</h2>
      {status && <span className="badge badge-planned">{status}</span>}
    </header>
    {children}
  </section>;
}

export default async function EditionPage({ params, searchParams }: {
  params: Promise<{ slug: string }>; searchParams: Promise<{ welcome?: string }>;
}) {
  const edition = findEdition((await params).slug);
  if (!edition) notFound();
  const { welcome } = await searchParams;
  const viewer = await requireViewer();
  // Member content uses the same billing check as room entry, not only the cached viewer.
  let member = viewer.member;
  if (member && !viewer.dev) { try { member = await hasAccess(viewer.id); } catch { member = false; } }
  const sample = editionSample(edition);
  const room = editionRoom(edition);
  const current = currentEdition().slug === edition.slug;

  const head = <header className="screen-head">
    <p className="eyebrow mono">{current ? "This month’s edition" : "Edition " + edition.number} · {editionMonth(edition)}</p>
    <h1>{edition.title}</h1>
    <p className="intro">{edition.premise}</p>
  </header>;

  if (!member) {
    const sales = salesState(editionReady(edition), await membershipOffer());
    return <div className="screen narrow">
      {head}
      {viewer.statusUnavailable && <p className="notice" role="status">Membership status is temporarily unavailable. Refresh to try again.</p>}
      <div className="notice">
        {sales === "closed"
          ? <p>You&rsquo;re following the founding edition. It isn&rsquo;t open for joining yet, and nobody is charged until it is.
            Here is what it will hold, and what is finished so far.</p>
          : <><p>The notes, the experiment and the conversation are for members of The Collective.</p>
            <Link className="button primary small" href={upgradeHref(editionHref(edition))}>Join The Collective</Link></>}
      </div>
      <EditionParts edition={edition} />
      <p className="fineprint">The free sample is open to everyone: <Link href={"/transmissions/" + sample.slug}>{sample.title}</Link>.</p>
    </div>;
  }

  return <div className="screen narrow edition-page">
    {welcome && <p className="notice notice-success" role="status">Welcome to The Collective. Start with the piece, then work down the page.</p>}
    {head}

    <Step number="01" title="Watch">
      <div className="edition-watch">
        <EditionReel edition={edition.slug} embedSrc={reelEmbedSrc(sample.instagram)} pageHref={reelPageHref(sample.instagram)}
          title={sample.title} poster={sample.poster} />
        <div>
          <h3>{sample.title}</h3>
          <p className="muted">{edition.visual.detail}</p>
          <div className="gap-note">
            <span className="badge badge-planned">{statusLabel[edition.piece.status]}</span>
            <p><strong>{edition.piece.label}.</strong> {edition.piece.detail}</p>
          </div>
        </div>
      </div>
    </Step>

    <Step number="02" title="Read the studio notes" status={edition.notes.status === "ready" ? undefined : statusLabel[edition.notes.status]}>
      <UsageDetails edition={edition.slug} part="notes" summary={"Open the notes (" + edition.notes.sections.length + " short sections, with sources)"}>
        <div className="prose">{edition.notes.sections.map((section) => <section key={section.heading}>
          <h3>{section.heading} <span className={"mono register-tag register-" + section.register}>{registerLabel[section.register].title}</span></h3>
          {section.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 32)}>{paragraph}</p>)}
        </section>)}</div>
        <h3 className="label mono">Sources</h3>
        <ul className="sources">{edition.notes.sources.map((source) => <li key={source.title}>
          <span className="mono source-kind">{source.kind}</span>
          <span>{source.url ? <a href={source.url} rel="noopener">{source.title}</a> : <cite>{source.title}</cite>}
            <span className="muted"> · {[source.author, source.year].filter(Boolean).join(", ")}</span></span>
        </li>)}</ul>
      </UsageDetails>
    </Step>

    <Step number="03" title={"Try the experiment: " + edition.experiment.label}>
      <p className="muted">{edition.experiment.detail}</p>
      <TrailExperiment edition={edition.slug} />
    </Step>

    <Step number="04" title="Join the conversation">
      <blockquote className="rule"><p>&ldquo;{edition.question.text}&rdquo;</p></blockquote>
      <p className="muted">This month&rsquo;s question is discussed in {room.name}. Answers can shape what the studio makes next.</p>
      <UsageLink edition={edition.slug} part="conversation" href={"/community/" + room.id} className="button primary small">
        Join the conversation in {room.name}</UsageLink>
    </Step>

    <p className="fineprint edition-foot"><Link href="/account">Billing and cancellation</Link> are in your account.</p>
  </div>;
}
