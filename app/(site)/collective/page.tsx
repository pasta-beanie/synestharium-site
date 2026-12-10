import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EditionParts } from "@/app/_ui/edition";
import { Terms } from "@/app/_ui/plan-table";
import {
  currentEdition, editionHref, editionMonth, editionReady, editionSample, membershipName,
} from "@/lib/editions";
import { upgradeHref } from "@/lib/paths";
import { tiers } from "@/lib/plans";
import { getViewer, membershipOffer, salesState } from "@/lib/viewer";
import { alternates } from "@/lib/alternates";

export const metadata: Metadata = {
  alternates: alternates("/collective"),
  title: "The Collective",
  description: "A monthly audiovisual edition from the Synestharium studio: one piece, the notes and sources behind it, a small experiment, and one conversation.",
};
export const dynamic = "force-dynamic";

export default async function CollectivePage() {
  const edition = currentEdition();
  const sample = editionSample(edition);
  const [viewer, offer] = await Promise.all([getViewer().catch(() => null), membershipOffer()]);
  const sales = salesState(editionReady(edition), offer);
  const plus = tiers.find(({ id }) => id === "plus")!;
  const target = editionHref(edition);
  const joinHref = viewer ? upgradeHref(target)
    : "/signin?mode=register&next=" + encodeURIComponent("/account/plan?select=plus&return=" + encodeURIComponent(target));
  const nameMismatch = process.env.NODE_ENV === "development" && offer?.productName && offer.productName !== membershipName;

  return <section className="wrap page offer">
    <p className="eyebrow mono">{membershipName}</p>
    <h1>A monthly edition from the studio</h1>
    <p className="intro">Each month, one question followed through a piece of work: the piece itself, the notes and sources
      behind it, one small experiment, and one focused conversation that can shape what gets made next.</p>

    {nameMismatch && <p className="dev-banner mono" role="note">Local check: the Stripe product is named
      &ldquo;{offer.productName}&rdquo;, not &ldquo;{membershipName}&rdquo;. Renaming it in Stripe needs Ben&rsquo;s approval.</p>}
    {sales === "test" && <p className="dev-banner mono" role="note">Test mode: checkout is open although the edition is unfinished.</p>}

    <article className="edition-card" aria-labelledby="edition-title">
      <Link href={"/transmissions/" + sample.slug} className="edition-card-art" aria-label={"Watch the free sample, " + sample.title}>
        {sample.poster && <Image src={sample.poster} alt="" fill sizes="(max-width: 700px) 40vw, 220px" />}
        <span className="edition-card-play mono">Free sample</span>
      </Link>
      <div className="edition-card-body">
        <p className="entry-meta mono"><span>Edition {edition.number}</span><span>{editionMonth(edition)}</span>
          {sales !== "open" && <span>Preview</span>}</p>
        <h2 id="edition-title">{edition.title}</h2>
        <p>{edition.premise}</p>
        <Link className="text-link" href={"/transmissions/" + sample.slug}>Watch the free sample: {sample.title} →</Link>
      </div>
    </article>

    <section className="detail-block" aria-labelledby="inside-title">
      <h2 id="inside-title" className="label mono">What&rsquo;s in this edition</h2>
      <EditionParts edition={edition} />
    </section>

    <section className="detail-block offer-terms" aria-labelledby="join-title">
      <h2 id="join-title" className="label mono">Membership</h2>
      <div className="plan plan-plus">
        <header><h3>{membershipName}</h3>{viewer?.member && <span className="badge badge-member">Current plan</span>}</header>
        <p className="plan-price">{offer?.label ?? "Price not set yet"}</p>
        <p className="plan-summary">What members get today:</p>
        <ul>{plus.unlocks.map((line) => <li key={line}>{line}</li>)}</ul>
        <p className="fineprint"><strong>Cadence:</strong> one edition a month is the intended rhythm. This is the founding edition, so
          the rhythm is still being set, and the page says plainly what is finished.</p>
        {!viewer?.member && <Terms offer={offer} />}
        <div className="plan-action">
          {viewer?.member ? <Link className="button primary" href={target}>Open this month&rsquo;s edition</Link>
            : sales !== "closed" ? <Link className="button primary" href={joinHref}>Join The Collective</Link>
              : <>
                <p className="notice" role="status">Not open for joining yet. The founding edition is still being finished,
                  and nobody is charged until it is.</p>
                {viewer ? <Link className="button secondary" href={target}>See your preview</Link>
                  : <Link className="button secondary" href={"/signin?mode=register&next=" + encodeURIComponent(target)}>
                    Create a free account to follow it</Link>}
              </>}
        </div>
      </div>
    </section>

    <p className="fineprint plans-foot">Already a member? <Link href={"/signin?next=" + encodeURIComponent(target)}>Sign in</Link>.</p>
  </section>;
}
