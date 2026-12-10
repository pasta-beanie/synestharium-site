# The Collective: founding pilot

Status on 10 December 2026: built and tested locally. Not deployed. Sales are closed.

## What changed, kept and hid

**Keep**
- Supabase magic-link sign-in, the `next` cookie and the confirm step.
- Stripe Checkout, the webhook, `reconcileCustomer` and the post-checkout check. One price (`STRIPE_PRICE_ID`).
- `billing_customers.access_until` as the only entitlement, and every check that reads it.
- The three moderated rooms, their SQL checks, Realtime policy and moderation.
- Every URL. Old ones redirect: `/plans` and `/membership` go to `/collective`, `/dashboard` goes to `/edition`.

**Change**
- One name: The Collective (was Synestharium+ for the paid tier).
- Public nav: Watch · The Collective · Sign in. Archive and About moved to the footer.
- `/collective`: the offer page, with the edition, what members get today, cadence, price and terms before sign-in.
- `/edition/[slug]`: the member start page. Watch, read the notes, try the experiment, join one room. Billing is linked at the foot.
- After checkout, and after any sign-in without a saved destination, people land on `/edition`.
- Checkout refuses to start unless sales are open (see below). Each new subscription is tagged with `edition` and `source`.
- The two December reels are now in the public catalogue, with transcripts and sources.

**Hide (routes and content kept)**
- Learn and the syllabus, Spaces (including the planned 3D world), Library, and Direct messages: removed from navigation and the home page.

## The founding edition: Can a pattern remember?

| Part | Status | From |
|---|---|---|
| Real visual: Memory Does Not Require a Brain (free sample) | Ready | Reel 49, published 3 Dec 2026 |
| Deeper audiovisual piece | **Missing** | Nothing made yet |
| Studio notes with sources | **Draft** | Compiled from the reel 49 topic note, the reel 48 and 49 post text, and the reel 49 model |
| Experiment: Trail or coated floor | Ready | Browser port of `reels/49/visual/model.py` |
| Question: "How much of what helps you remember lives outside you?" in The Mind | Ready | Reel 49's closing line |

Second reel this month: You Carry the Pattern of the Collective (reel 48, Bartlett).

### Production list
1. **Deeper piece.** Your script, your topic title. Candidates already in `obsidian/topics.md`: 7 "The Neurons That Remember You Keep Leaving" (representational drift) and 85 "Can Chaos Remember Its Past?" (hysteresis). Neither has sources recorded yet. A long-form cut through `/youtube` would fit. Upload it to the private `member-media` bucket and add it to the edition.
2. **Review the notes** in `content/editions.ts`. Then set `notes.status` to `"ready"`.
3. **Sources for reel 48.** Only the book is cited (Bartlett 1932, no link). Add an edition or a DOI if you want one.

## Switching sales on

Checkout opens only when all three of these hold:
1. Every part of the edition is `"ready"`.
2. `STRIPE_PRICE_ID` is a monthly price.
3. `COLLECTIVE_SALES=open` is set on Render.

Until then `/collective` shows a free sign-up. A free account is the waitlist: it lands on the edition preview.

**Deploy note:** once this is deployed, new checkouts stop until all three hold. Existing members keep their access.

To test checkout locally with an unfinished edition: use Stripe test keys in `.env.local` and set `COLLECTIVE_SALES=test`. That setting only works under `next dev`.

## Needs Ben's approval
- **Price.** No Stripe keys are on this machine, so the price could not be read. `/collective` reads it live from `STRIPE_PRICE_ID` and shows it. Nothing about the price was changed.
- **Stripe product name.** It is probably still "Synestharium+". Under `next dev`, the offer page flags a mismatch. Renaming it is your call, done in the Stripe dashboard.
- **Billing Portal settings.** The terms say "you keep access until the end of the period you've paid for". That is true only if the portal cancels at period end. Turning on cancellation reasons would also answer "why not renew". Both are live settings, so check them yourself.
- Launch, and inviting anyone.

## Measuring the pilot (existing tools only)
- **Who joins from the preview:** in Stripe, subscriptions with metadata `source = edition-preview`. Free sign-ups appear in Supabase under Authentication, then Users.
- **Who uses the edition:** the `member_progress` table, rows whose `work` starts with `e1-`. One row per member per part: `e1-watch`, `e1-notes`, `e1-experiment`, `e1-conversation`. Room posts in The Mind are in the existing collective tables.
- **Who renews, or why not:** Stripe shows renewals (`invoice.paid`) and cancellations. Reasons need Billing Portal cancellation reasons (see approvals). Otherwise, ask in the room.

## Test results (10 Dec 2026, 375 × 812 viewport, local)

Verified:
- Signed out: home, the sample page and `/collective` render. Nothing scrolls sideways. The reel plays from Instagram with no account.
- Member pages redirect to sign-in and keep the return path.
- Old URLs redirect correctly.
- Free account: sees the edition preview and part statuses, but no notes text, experiment or room link. The room shows the members-only gate.
- Member (local preview account): `/edition?welcome=1` and `/dashboard` land on the edition. Notes open. The experiment runs: clean floor reached food in 411 steps, coated floor still trapped after 1,500. Room and billing links are present.
- Cancelled checkout shows "You haven't been charged".
- Model check over 40 seeds: clean floor escaped 40 of 40 (median 322 steps), coated floor 0 of 40, even over 6,000 steps.
- Typecheck and production build pass.

Blocked (no Supabase or Stripe test credentials on this machine, and no Stripe CLI):
- Real magic-link sign-in.
- Opening the link in a different browser. By reading the code: the destination cookie stays in the first browser, so the second browser signs in and lands on `/edition`. From there it is one tap to Join, then checkout.
- Test checkout, access after payment, webhook sync, returning member, cancelling in the Billing Portal, and usage rows being written.
