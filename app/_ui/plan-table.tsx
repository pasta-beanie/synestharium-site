import Link from "next/link";
import { openPortal, startCheckout } from "@/app/actions";
import { tiers } from "@/lib/plans";
import { billingReady } from "@/lib/service";
import type { Offer, Viewer } from "@/lib/viewer";

/** Renewal and cancellation terms, shown wherever the price is. */
export function Terms({ offer }: { offer: Offer | null }) {
  if (!offer) return <p className="fineprint">The monthly price will be shown here before you can join.</p>;
  return <ul className="terms fineprint">
    <li>{offer.label}, billed in {offer.currency}. Renews every {offer.interval} until you cancel.</li>
    <li>Cancel any time from Account, then Billing. You keep access until the end of the period you have paid for.</li>
    <li>Payment is handled by Stripe. Stripe shows the total again before you pay.</li>
  </ul>;
}

/** Shared by in-app plan management so both plans show identical entitlements. */
export function PlanTable({ viewer, offer, sales, returnTo, selected, upgradeFirst }: {
  viewer: Viewer | null; offer: Offer | null; sales: "open" | "test" | "closed"; returnTo?: string; selected?: string;
  /** In-app upgrade flows lead with the paid tier so it is the first thing seen on mobile. */
  upgradeFirst?: boolean;
}) {
  const ordered = upgradeFirst ? [...tiers].reverse() : tiers;
  const checkoutNext = "/account/plan?select=plus" + (returnTo ? "&return=" + encodeURIComponent(returnTo) : "");
  return <div className="plans">
    {ordered.map((tier) => {
      const current = viewer && (tier.id === "plus" ? viewer.member : !viewer.member);
      return <article key={tier.id} className={"plan" + (tier.id === "plus" ? " plan-plus" : "") + (selected === tier.id ? " plan-selected" : "")}
        aria-labelledby={"plan-" + tier.id}>
        <header>
          <h2 id={"plan-" + tier.id}>{tier.name}</h2>
          {current && <span className="badge badge-member">Current plan</span>}
        </header>
        <p className="plan-price">{tier.id === "free" ? "Free" : offer?.label ?? "Price not set yet"}</p>
        <p className="plan-summary">{tier.summary}</p>
        <ul>{tier.unlocks.map((line) => <li key={line}>{line}</li>)}</ul>
        {tier.id === "plus" && !viewer?.member && <Terms offer={offer} />}
        <div className="plan-action">
          {tier.id === "free" ? (
            !viewer ? <Link className="button secondary" href="/signin?mode=register">Create a free account</Link>
              : current ? <Link className="button secondary" href="/edition">Go to this month&rsquo;s edition</Link>
                : <p className="fineprint">Included with The Collective.</p>
          ) : viewer?.member ? (
            viewer.hasCustomer && billingReady()
              ? <form action={openPortal}><button className="button secondary">Billing and cancellation</button></form>
              : <p className="fineprint">Your membership is active.</p>
          ) : sales === "closed" ? (
            <p className="fineprint">Not open for joining yet. The founding edition is still being finished.
              {!viewer && <> <Link href="/signin?mode=register">Create a free account</Link> to follow it.</>}</p>
          ) : !viewer ? (
            <Link className="button primary" href={"/signin?mode=register&next=" + encodeURIComponent(checkoutNext)}>Join The Collective</Link>
          ) : billingReady() ? (
            <form action={startCheckout}>
              {returnTo && <input type="hidden" name="return" value={returnTo} />}
              <button className="button primary">Continue to secure checkout</button>
            </form>
          ) : <p className="fineprint">Checkout isn&rsquo;t available right now. Please try again later.</p>}
        </div>
      </article>;
    })}
  </div>;
}
