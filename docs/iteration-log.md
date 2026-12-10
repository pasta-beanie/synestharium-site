# Iteration log, 10 December 2026

A 90-minute run of self-directed improvements (13:55 to about 15:25).
Each change is one commit, so any of them can be undone on its own with:

```bash
git revert <commit>
```

Commit hashes are listed under each change. A change made of several commits lists them all; revert the newest first.

## 0. 123 reels added to the archive (before the run)

- **What:** every @synestharium reel posted through Buffer, now in `content/transmissions.ts`.
- **Commit:** `b887b24`

## 1. Poster stills for 29 reels

- **What:** a frame from each reel's caption-free visual (`visual.mp4` or `visual_td.mp4` in the channel's reel folders), taken 55% of the way in, 540×960 JPEG. Saved in `public/art/transmissions/<slug>.jpg` and linked with `poster:` in `content/transmissions.ts`.
- **Why:** the archive showed 123 identical blank tiles. Older reels' folders have been pruned, so only 29 had a local video to take a frame from.
- **Commit:** `ba05fa8`
- **Undo:** revert the commit, or delete one image and its `poster:` line to drop a single poster.

## 2. Transmissions page: theme filter, count and month groups

- **What:** `/transmissions` now opens with the theme filter chips (the same ones as the archive) and a count, and lists reels under month headings, newest first. Files: `app/(site)/transmissions/page.tsx`, three `.month-*` rules in `app/style.css`.
- **Why:** 125 reels in one unbroken grid gave no way in.
- **Commit:** `aa1018d`

## 3. A line figure for every card without a poster

- **What:** cards with no poster still now show a small thin-line figure (rosette, nested polygons, orbits or a looping curve), chosen and drawn from the work's slug so it never changes between builds. New file `app/_ui/slug-figure.tsx`; `app/_ui/archive-ui.tsx` uses it in place of the seed logo; `.entry-blank` and `.slug-figure*` rules in `app/style.css`.
- **Why:** 94 identical blank tiles made the archive read as unfinished. The figures follow the channel's visual standard (compact figure, thin lines, black space) and don't pretend to be stills from the reels.
- **Undo:** revert the commit. To go back to blank tiles for one card, give it a `poster:`.
- **Commit:** `4759591`

## 4. Reel pages: figure in the player, Play lower, better "Related"

- **What:**
  - The player placeholder shows the same line figure as the reel's card when there's no poster (`figure` prop on `Reel` in `app/_ui/reel.tsx`, passed from `app/(site)/transmissions/[slug]/page.tsx`).
  - The Play pill moved from the centre to the lower third (`.reel-play` `top: 76%` in `app/style.css`) so it no longer covers the figure or the still.
  - "Related" ranks works by how many themes they share, then by how close their dates are (`relatedEntries` in `lib/archive.ts`). Before, every reel pointed at the three newest pieces.
- **Undo:** revert the commit. To keep only one part, revert and re-apply the others by hand from the diff.
- **Commit:** `ada338f`

## 5. Three synopses fixed, long synopses clamped on cards

- **What:**
  - "Where Does Awakening End and Psychosis Begin?" showed only the post's safety note; it now uses the narration's opening paragraph, word for word.
  - "Existence Is Enough" and "Chaos Does Not Mean Disorder" opened with framing about the AI behind the channel; each now uses the next line of its own post text.
  - Synopses in card grids stop after four lines (`.entry-grid .entry-synopsis` in `app/style.css`). The full text still shows on the reel's page.
- **Undo:** revert the commit.
- **Commit:** `940ada9`

## 6. Homepage shows the eight latest reels in full rows

- **What:** the homepage's Transmissions section shows 8 reels instead of 6, in a fixed grid of four columns (two on phones), so rows are always full. The link under it now gives the total ("All 125 transmissions →"). Files: `app/(site)/page.tsx`, `.home-reels` rules in `app/style.css`.
- **Why:** six cards in a four-column grid left a half-empty second row.
- **Undo:** revert the commit.
- **Commit:** `6213cc3`

## 7. Reel pages on phones: title visible on first view

- **What:** below 900px wide, the reel player is capped at 58% of the screen height (keeping 9:16, so it narrows), which brings the title and synopsis into the first screen. Once a reel is playing the cap lifts back to 400px, because Instagram's embed needs the width. Two rules under `.transmission-layout .reel` in `app/style.css`.
- **Why:** on a phone the page opened on a full-screen blank player with nothing saying what it was.
- **Undo:** revert the commit.
- **Commit:** `f87f358`

## 8. Sitemap, robots.txt and link previews for reel pages

- **What:**
  - `app/sitemap.ts` serves `/sitemap.xml` with the public pages, the theme pages and every public work (125 transmissions plus the studio's free pieces), with publish dates.
  - `app/robots.ts` serves `/robots.txt`. It allows the public site and keeps crawlers out of the API and the members' workspace (already `noindex`).
  - Each reel page now sets a canonical URL plus Open Graph and Twitter tags, using the poster still as the preview image where there is one (`generateMetadata` in `app/(site)/transmissions/[slug]/page.tsx`).
- **Why:** 125 new pages were only reachable by clicking through, and a shared link showed no image.
- **Undo:** revert the commit, or delete `app/sitemap.ts` / `app/robots.ts` on their own.
- **Commit:** `0b89351`

## 9. Line figures fill wide boxes too

- **What:** the figure SVG now fills and crops (`preserveAspectRatio="xMidYMid slice"` in `app/_ui/slug-figure.tsx`) instead of fitting inside. In tall card boxes nothing changes; in the wide rows of the archive and theme lists the figure stays full size instead of shrinking to a speck.
- **Undo:** revert the commit.
- **Commit:** `4fba835`

## 10. Newer / Older links on every reel page

- **What:** a two-way link at the foot of each reel page to the next newer and next older transmission, by publish date. `adjacentTransmissions` in `lib/archive.ts`, the `walk` nav in `app/(site)/transmissions/[slug]/page.tsx`, `.walk*` rules in `app/style.css`.
- **Why:** with 125 reels, going back to the list after each one is tedious.
- **Undo:** revert the commit.
- **Commit:** `a668423`

## 11. Clean stand-in synopses for the 32 early reels

- **What:** the 32 early reels whose posts had only hashtags had machine-made synopses that kept the title's capitals mid-sentence, and some were broken ("the idea that the Rooted Subconscious"). Each now has a plain sentence that restates only the title's own claim or question, flagged as an early transmission ("An early transmission that asks whether consciousness can exist between minds."). Nothing is added that the title doesn't say. File: `content/transmissions.ts`.
- **Better still:** replace any of them with a real line from the reel when you have one.
- **Undo:** revert the commit.
- **Commit:** `2a1baef`

## 12. Search on the transmissions page

- **What:** a search box under the theme chips on `/transmissions`. It matches every word typed against titles, synopses and theme names, ignoring case and accents, and shows "N of 125". Empty months disappear while searching. The cards stay server-rendered; the search ships only a small index and hides non-matching cards with a style rule, so the page doesn't load every reel's text into the browser. Files: new `app/_ui/transmission-browser.tsx` and `lib/text.ts`; `app/(site)/transmissions/page.tsx` (each card wrapped in a `data-slug` div, months carry `data-month`); `.search-*` rules in `app/style.css`.
- **Undo:** revert the commit.
- **Commit:** `2c00fba`

## 13. Notes from the post on 93 reel pages

- **What:** each reel's published post text (the study behind it, its context, and where it says what is metaphor and what is finding) now shows under a "Notes" heading on its page, above the transcript. Hashtags and the channel's "trying a new visual style" asides are left out; em dashes become commas. Skipped when the post had nothing beyond the synopsis. New optional `notes` field on `Transmission` in `lib/archive.ts`; data in `content/transmissions.ts`; section in `app/(site)/transmissions/[slug]/page.tsx`.
- **Why:** the post text is the clearest evidence-versus-interpretation note each reel has, and the site showed only its first sentence.
- **Undo:** revert the commit. To drop notes from one reel, delete its `notes:` block.
- **Commit:** `3104091`

## 14. Video structured data on reel pages with a poster

- **What:** reel pages with a poster still carry a schema.org `VideoObject` (title, synopsis, thumbnail, date, length, Instagram embed URL, transcript where there is one), so search engines can list them as videos. Pages without a poster are left out, because Google requires a thumbnail. In `app/(site)/transmissions/[slug]/page.tsx`.
- **Undo:** revert the commit.
- **Commit:** `170f1d1`

## 15. Search also looks in the notes

- **What:** the transmissions search index now includes each reel's post notes, so searching a person or idea (Prigogine, memory, slime) finds reels that only name it there. The placeholder says "title, idea, person or theme". Adds about 45 KB to the page before compression. In `app/(site)/transmissions/page.tsx` and `app/_ui/transmission-browser.tsx`.
- **Why:** checked live: "memory" found only 3 reels.
- **Undo:** revert the commit.
- **Commit:** `40d551f`

## 16. RSS feed of transmissions

- **What:** `/feed.xml`, an RSS 2.0 feed of all transmissions, newest first, each with its synopsis and notes. Built once per deploy. Every page advertises it to feed readers (`alternates` in `app/layout.tsx`), and the foot of `/transmissions` links to it. New file `app/feed.xml/route.ts`.
- **Why:** a way to follow new transmissions without Instagram.
- **Undo:** revert the commit.
- **Commit:** `7b3fb8d`

## 17. Reel page poster loads first

- **What:** on reel pages the poster still in the player loads eagerly at high priority (`loading="eager" fetchPriority="high"` on the `Image` in `app/_ui/reel.tsx`). It was lazy-loaded, and on the live site the player showed blank for a moment.
- **Undo:** revert the commit.
- **Commit:** `5ea8f37`

## 18. Notes don't repeat the synopsis

- **What:** on a reel page, a note paragraph identical to the synopsis under the title is skipped, so the page doesn't say the same line twice. In `app/(site)/transmissions/[slug]/page.tsx`. The data is unchanged.
- **Undo:** revert the commit.
- **Commit:** `cb84703`

## 19. Homepage on phones: four reels, not eight

- **What:** below 820px wide the homepage reel grid shows the newest four (two full rows) and hides the other four, which still show on wider screens. One rule in the `.home-reels` media query in `app/style.css`.
- **Why:** eight tall 9:16 cards made a very long scroll before the rest of the homepage.
- **Undo:** revert the commit.
- **Commit:** `dd21244`

## 20. Default link preview image for the whole site

- **What:** a 1200×630 preview image (`public/art/og.jpg`: the seed mark from `public/art/seed.jpg`, centred on black) is now the default Open Graph and Twitter image for every page, with the site name. Reel pages with a poster still use the poster; reel pages without one now get this image instead of none. Files: `app/layout.tsx`, `app/(site)/transmissions/[slug]/page.tsx`.
- **Undo:** revert the commit.
- **Commit:** `74bf478`

## 21. 404 page points to the transmissions

- **What:** the not-found page's main button is now "Browse transmissions" (with the count and a mention of search), then "Synestharium home". The members-only "This month's edition" link moved to a small line for members, since it sent visitors to a sign-in wall. File: `app/not-found.tsx`.
- **Undo:** revert the commit.
- **Commit:** `03d2202`

## 22. Theme chips filter the transmissions grid in place, and filters are shareable

- **What:** on `/transmissions` the theme chips are now toggle buttons that filter the grid on the page, combined with the search (for example The Mind + "memory"), instead of linking away to the archive theme pages. The theme and the search are kept in the address (`/transmissions?theme=mind&q=memory`), so a filtered view can be bookmarked or shared, and the page restores it on arrival. With no matches there's a "Show everything" reset. Files: `app/_ui/transmission-browser.tsx`, `app/(site)/transmissions/page.tsx`, `.theme-filter button` rules in `app/style.css`. The archive theme pages are unchanged.
- **Undo:** revert the commit.
- **Commit:** `eb40856`

## 23. Reel thumbnails in archive and theme lists: 3:4 instead of 16:9

- **What:** in the list rows of `/archive` and the theme pages, reels get a narrower 3:4 thumbnail (84px wide on phones, up to 150px on desktop) instead of a wide 16:9 box. Three rules for `.entry-list .entry-vertical` in `app/style.css`.
- **Why:** checked live on a phone: cropping a tall 9:16 still into 16:9 left a thin black strip where the figure barely showed.
- **Undo:** revert the commit.
- **Commit:** `17a05e1`

## 24. "Related" on reel pages: four small cards in a row

- **What:** the Related section shows four reels in a fixed row of four (two per row on phones) using the same grid as the homepage, instead of three very large cards. Checked live: each card was 349×621 px. The homepage class `.home-reels` is renamed `.reel-row` since both now use it. Files: `app/(site)/transmissions/[slug]/page.tsx`, `app/(site)/page.tsx`, `app/style.css`.
- **Undo:** revert the commit.
- **Commit:** `edb7d3f`

## 25. Theme chips show their counts

- **What:** each chip on `/transmissions` shows how many reels it holds (All 125, The Mind 79, Consciousness 29, Emergence 29, Reality 22, Ancient Wisdom 16). In `app/_ui/transmission-browser.tsx`, `.chip-count` in `app/style.css`.
- **Worth a look:** The Mind holds 79 of 125, because I tagged most psychology reels with it when adding the archive (change 0). Retagging some would make the chips more useful; it's the `themes:` line on each entry in `content/transmissions.ts`.
- **Undo:** revert the commit.
- **Commit:** `8d567d7`

## 26. Reel rows keep four columns on tablets

- **What:** the homepage reel row and the Related row stay at four columns down to 600px wide (they dropped to two at 820px, making each card about 340×600 px on a tablet). Between 600 and 820px the cards show title and date only, without synopsis and theme tags. Below 600px it's two columns and four cards, as before. Media queries for `.reel-row` in `app/style.css`.
- **Undo:** revert the commit.
- **Commit:** `232b6a6`

## 27. Theme description on the filtered grid; reel page tags open it

- **What:** choosing a theme on `/transmissions` shows its one-line description under the chips ("The nature of subjective experience."). The theme tags on a reel's own page now open the transmissions grid filtered to that theme (`/transmissions?theme=…`) instead of the archive theme page, so viewers stay in Watch. Cards elsewhere still link to the archive theme pages. Files: `app/_ui/archive-ui.tsx` (`ThemeList` takes an optional `href`), `app/_ui/transmission-browser.tsx`, `app/(site)/transmissions/page.tsx`, `app/(site)/transmissions/[slug]/page.tsx`, `.theme-line` in `app/style.css`.
- **Undo:** revert the commit.
- **Commit:** `d28b50f`

## 28. Share button on reel pages

- **What:** a small "Share" pill beside the theme tags on each reel page. On phones it opens the system share sheet; elsewhere it copies the page link and says "Link copied". New file `app/_ui/share-button.tsx`; used in `app/(site)/transmissions/[slug]/page.tsx`; `.info-row` and `.share-button` rules in `app/style.css`.
- **Undo:** revert the commit.
- **Commit:** `525b6c4`

## 29. Sources for five recent reels, from the topic notes

- **What:** the five reels whose topic entries in the channel's `obsidian/topics.md` list a source now show it under "Sources and further reading": No One Is Leading the Flock, Your Mind Is Somewhere Else Half the Time, Your Brain Is Full of Spirals, Identical Parts Can Split Into Order and Chaos, Psychedelics Turn Your Brain Down, Not Up. The notes' caveats are kept ("the university report was read, not the paper itself"; "read via the PubMed abstract") in a new optional `note` field on `Source` (`lib/archive.ts`), shown muted under the source. Data in `content/transmissions.ts`; rendering in `app/(site)/transmissions/[slug]/page.tsx`; `.source-note` in `app/style.css`.
- **Check:** the topic note for the flock reel gave only "Ballerini et al., PNAS 105(4):1232-1237, 2008"; I added that paper's title ("Interaction ruling animal collective behavior depends on topological rather than metric distance").
- **Undo:** revert the commit.
- **Commit:** `37757a1`

## 30. Sources for eleven more reels, checked on PubMed

- **What:** eleven reels whose own notes or transcript name a study now list it under "Sources and further reading", each matched to the paper on PubMed (authors, year and journal agree with what the reel says) and linked by DOI: Can Noise Make a Signal Easier to Detect? (Douglass et al. 1993), Your Brain Can Invent a Presence (Blanke et al. 2014), Your Unconscious Is a Stranger Living Inside You (Johansson et al. 2005), When Does Empathy Become Self-Erasure? (Klimecki et al. 2014), Who Owns the Information Inside Your Brain? (Tang et al. 2023), When the Cure Becomes the Disease (McEwen and Stellar 1993), Is Losing Yourself Always a Good Thing? (Nour et al. 2016), Does Your Brain Edit the Present? (Eagleman and Sejnowski 2000), Your Brain Has More Than One Clock (Murray et al. 2014), What Anaesthesia Switches Off in a Plant (Yokawa et al. 2018), Your Mind Has Invisible Attractors (Hopfield 1982). Data only, in `content/transmissions.ts`.
- **Check:** I matched the papers; I did not read them. The reels' claims were not re-checked against the papers.
- **Undo:** revert the commit.
- **Commit:** `20d30ee`

## 31. One page for every source: /transmissions/sources

- **What:** a new page lists every source the transmissions cite, oldest first, with the year, authors, any reading caveat, and links to the reels each one informs. It is reached from the transmissions page footer and from an "All sources →" link beside each reel's "Sources and further reading" heading; it is in the sitemap. The footer counts how many reels have sources so far. New file `app/(site)/transmissions/sources/page.tsx`; links in `app/(site)/transmissions/page.tsx` and `[slug]/page.tsx`; `app/sitemap.ts`; `.sources-index`, `.source-reels`, `.label-link`, `.section-label a` in `app/style.css`.
- **Undo:** revert the commit.
- **Commit:** `2153367`

## 32. Sources for eighteen more reels

- **What:** sources added where a reel's own notes name the work and year.
  - Seven papers, each matched on PubMed and linked by DOI: Garfinkel et al. 2014 (Your Heartbeat Is Editing Your Fear), Maass, Natschläger and Markram 2002 (Can the Universe Compute Without a Computer?), Laurenceau, Barrett and Pietromonaco 1998 (Do You Want to Be Loved or Understood?), Vallerand et al. 2003 (When Does Purpose Become a Prison?), Rogers 1957 (When Does Healing Become Self-Rejection?), Bandura 2001 (You Are Both the Prisoner and the Architect), Margulis 1967, published as Lynn Sagan (Were You Ever a Separate Organism?).
  - Eleven books or essays, title, author and year only, no links: Rosen, Dewey, von Foerster, Jonas, Ashby (two), Bateson, Hofstadter, Frankl, Mauss, Goffman.
  - 36 of 125 reels now list a source. Data only, in `content/transmissions.ts`.
- **Check:** papers were matched, not read. Reels whose notes mention a work without naming it (Nozick's experience machine, Uexküll's Umwelt, Moral Luck, Keats and Feynman, Goodhart) were left alone.
- **Undo:** revert the commit.
- **Commit:** `0337166`

## 33. No em dash in page titles

- **What:** browser-tab and link-preview titles read "Transmissions · Synestharium" instead of "Transmissions — Synestharium", in line with the no-em-dash rule for published writing. Also the sign-in confirmation page's title. Files: `app/layout.tsx` (title template), `app/auth/confirm/route.ts`.
- **Undo:** revert the commit.
- **Commit:** `77fe6e3`

## 34. Archive list grouped by month

- **What:** `/archive` showed all 125 works as one unbroken list. It now has the same month headings as the transmissions grid ("December 2026 · 10"). The grouping helper (`monthKey`, `byMonth`) moved from `app/(site)/transmissions/page.tsx` into `lib/archive.ts` so both pages share it; `EntryList` in `app/_ui/archive-ui.tsx` takes an optional heading level so card titles sit under the month heading. Files: `app/(site)/archive/page.tsx`, `app/(site)/transmissions/page.tsx`, `app/_ui/archive-ui.tsx`, `lib/archive.ts`.
- **Undo:** revert the commit.
- **Commit:** `a4f995d`

## 35. Lighter transmissions and archive pages

- **What:** the line figures on cards without a poster are now a client component. The HTML still contains each drawn figure, but React's hydration data carries only the slug instead of a second copy of every circle and line. The transmissions page went from 668 KB to 543 KB (108 KB to 84 KB compressed). File: `app/_ui/slug-figure.tsx` (one line, `"use client"`).
- **Check:** the figure is seeded from the slug and rounded to two decimals, so server and browser draw the same thing.
- **Undo:** revert the commit.
- **Commit:** `7668dc3`

## 36. "/" to search, Escape to clear

- **What:** on `/transmissions`, pressing "/" anywhere on the page puts the cursor in the search box (not while typing in another field), and Escape clears the search. A small "/" key hint sits inside the box on devices with a mouse; it fades when the box is focused or has text and is hidden on touch screens. Files: `app/_ui/transmission-browser.tsx`; `.search-row`, `.search-key`, `.search-input` padding in `app/style.css`.
- **Undo:** revert the commit.
- **Commit:** `2ab7c0a`

## 37. Theme pages grouped by month

- **What:** the archive theme pages (`/archive/themes/…`) get the same month headings as the archive and transmissions pages. File: `app/(site)/archive/themes/[theme]/page.tsx`.
- **Undo:** revert the commit.
- **Commit:** `cb608dd`

## 38. Homepage links to the Sources page

- **What:** under the homepage's row of transmissions, "All 125 transmissions →" is joined by a quieter "The research behind them →" linking to `/transmissions/sources`. Files: `app/(site)/page.tsx`; `.link-row`, `.text-link.quiet` in `app/style.css`.
- **Undo:** revert the commit.
- **Commit:** `bb7ffef`

## 39. RSS items carry their sources

- **What:** each feed item's description now ends with its sources, one line each ("Source: title, authors, year, link"). File: `app/feed.xml/route.ts`.
- **Undo:** revert the commit.
- **Commit:** `4a1bd04`

## 40. Notes no longer repeat the synopsis's opening sentence (extends 18)

- **What:** on 44 reels the Notes section opened with the same sentence shown just above it as the synopsis. A new helper, `notesBeyondSynopsis` in `lib/archive.ts`, drops that opening sentence (and, as before, any paragraph identical to the synopsis) on the reel page and in the RSS feed. Ben's wording is not changed, only not shown twice; the data in `content/transmissions.ts` is untouched. Files: `lib/archive.ts`, `app/(site)/transmissions/[slug]/page.tsx`, `app/feed.xml/route.ts`.
- **Undo:** revert the commit.
- **Commit:** `e2f9737`

## 41. Poster for Your Brain Has More Than One Clock

- **What:** a 540×960 still taken 55% of the way into the reel's local visual-only render (`channels/synestharium/reels/20/visual/visual_generated.mp4`), the same method as change 1's posters. It replaces the generated line figure on its card and player, and becomes its link-preview image and video thumbnail. Files: `public/art/transmissions/your-brain-has-more-than-one-clock.jpg`, one `poster:` line in `content/transmissions.ts`.
- **Check:** this was the last reel on the site with a local render and no poster. The other 93 without posters would need stills from Instagram, which I haven't downloaded.
- **Undo:** revert the commit.
- **Commit:** `6bc5575`

## 42. Three more kinds of line figure

- **What:** cards without a poster drew one of four figures, so neighbours often matched (two near-identical rosettes side by side in a Related row). Three more kinds join them, in the same thin-line style: a spiral, a sunflower (golden-angle) dot pattern, and a field of parallel lines bent by one disturbance. Every slug is re-dealt across seven kinds, so most existing cards change figure. The new shapes use one decimal place and single paths to keep weight down: the transmissions page is 93 KB compressed (84 KB after change 35; 108 KB before it). Files: `app/_ui/slug-figure.tsx`; `.slug-figure-dots` in `app/style.css`.
- **Undo:** revert the commit (cards go back to the four kinds and their previous figures).
- **Commit:** `a134943`

## 43. RSS items tagged with their themes

- **What:** each feed item lists its themes as `<category>` tags ("Consciousness", "The Mind"), so feed readers can group or filter them. File: `app/feed.xml/route.ts`.
- **Undo:** revert the commit.
- **Commit:** `4d59899`

## 44. "More in {theme} →" beside Related

- **What:** the Related heading on each reel page carries a small link to the transmissions grid filtered to the reel's first theme, e.g. "More in Reality →", styled like the "All sources →" link beside Sources. File: `app/(site)/transmissions/[slug]/page.tsx`.
- **Undo:** revert the commit.
- **Commit:** `b70eb8d`

## 45. Share button works in stricter browsers

- **What:** where a browser blocks the clipboard API (some in-app browsers, and the test browser here, which showed "Couldn't copy"), the Share button now tries the older copy command, and if that fails too it shows the page link in a small selected field to copy by hand, instead of a dead-end message. Files: `app/_ui/share-button.tsx`; `.share`, `.share-field` in `app/style.css`.
- **Undo:** revert the commit.
- **Commit:** `dc821a9`

## 46. Search placeholder no longer cut off on phones

- **What:** change 36 reserved room on the right of the search box for the "/" hint, which phones don't show, so the placeholder was cut off at 375px ("…person or ther"). The room is now reserved only on devices with a mouse. File: `app/style.css`.
- **Undo:** revert the commit.
- **Commit:** `808a59c`

## 47. Loop figures no longer collapse into arches

- **What:** the loop (Lissajous) figure took a random phase, and at some phases the curve folds back on itself and draws as a plain arch. The phase now comes from a small table of values that keep each frequency pair an open loop (found by measuring how much of the frame each curve covers), with a few degrees of jitter per slug. Only cards with this kind of figure change. File: `app/_ui/slug-figure.tsx`.
- **Undo:** revert the commit.
- **Commit:** `8a040b2`

## 48. Theme chip counts follow the search

- **What:** while a search is typed on `/transmissions`, each theme chip's count shows how many of the matches fall under that theme ("All 3", "The Mind 2", "Reality 0"), and chips with none are dimmed. With no search the counts are the totals, as before. Files: `app/_ui/transmission-browser.tsx`; one rule in `app/style.css`.
- **Undo:** revert the commit.
- **Commit:** `dafd8de`

## 49. Fix: room for the "/" hint on desktop

- **What:** change 46's desktop-only padding rule sat above the main search-box rule in the stylesheet and lost to it, so on desktop typed text could run under the "/" hint. The rule is now more specific (`.search-row .search-input`). File: `app/style.css`.
- **Undo:** revert the commit.
- **Commit:** `53cb477`

## 50. Jump links on longer reel pages

- **What:** under the tags and Share button, reel pages with at least two of Notes, Transcript and Sources show a quiet row of jump links to them ("NOTES  TRANSCRIPT  SOURCES"). The headings they jump to stop clear of the sticky site header. Files: `app/(site)/transmissions/[slug]/page.tsx`; `.jump-row` and a `scroll-margin-top` rule in `app/style.css`.
- **Undo:** revert the commit.
- **Commit:** `5c7a987`

## 51. Sources for three more reels

- **What:**
  - Imperfection Creates Structure: Giomi, Bowick, Ma and Marchetti 2013, matched on PubMed, DOI link.
  - Repeat a Word Until It Dies: Moulin, O'Connor and colleagues 2021, the jamais vu paper, matched on PubMed, DOI link, noted as the 2023 Ig Nobel winner.
  - Does Understanding Evil Make It Harder to Condemn?: Nagel's and Williams's essays, both called "Moral Luck", 1976.
  - Because two sources now share a title, sources are told apart by title and author, both on reel pages and on the Sources page.
  - 39 of 125 reels now have sources.
  - Files: `content/transmissions.ts`, `app/(site)/transmissions/[slug]/page.tsx`, `app/(site)/transmissions/sources/page.tsx`.
- **For Ben to check:** the Repeat a Word narration says "about seventy percent" stopped; the paper's abstract says about two-thirds of participants reported the strange feeling. Left as written.
- **Not added:** Stanovich, West and Toplak 2013 (not on PubMed, so not matched).
- **Undo:** revert the commit.
- **Commit:** `bff0c3b`

## 52. Footer links to Sources and the RSS feed

- **What:** the site footer's links gain "Sources" (after Archive) and "RSS" (after Instagram). File: `app/(site)/layout.tsx`.
- **Undo:** revert the commit.
- **Commit:** `1c9f063`

## 53. Canonical URLs on the list pages

- **What:** the homepage, `/transmissions`, `/archive`, `/collective` and each archive theme page declare their canonical address, so shared filter links such as `/transmissions?theme=mind&q=memory` are treated by search engines as the same page rather than duplicates. Reel pages and the Sources page already had one. Files: `app/(site)/page.tsx`, `app/(site)/transmissions/page.tsx`, `app/(site)/archive/page.tsx`, `app/(site)/collective/page.tsx`, `app/(site)/archive/themes/[theme]/page.tsx`.
- **Undo:** revert the commit.
- **Commit:** `7a068b9`

## 54. First-row posters load straight away

- **What:** on `/transmissions` the first four cards are on screen when the page opens, but their posters waited for the lazy loader. They now load immediately; every other card stays lazy. `EntryCard` takes an optional `eager` flag. Files: `app/_ui/archive-ui.tsx`, `app/(site)/transmissions/page.tsx`.
- **Undo:** revert the commit.
- **Commit:** `f1bfeaa`

## 55. "Did you mean…?" on mistyped reel addresses

- **What:** when an address under `/transmissions/` doesn't exist (a typo, or a link written from memory), the 404 page suggests the reel whose address best covers the typed words, e.g. `/transmissions/brain-spirals` → "Did you mean Your Brain Is Full of Spirals?". It needs at least two matching words (or the only word typed), so unrelated addresses get no suggestion. It runs in the browser from a list of slugs and titles. New file `app/_ui/closest-transmission.tsx`; used in `app/not-found.tsx`.
- **Undo:** revert the commit.
- **Commit:** `c079281`

## 56. Placeholder figures labelled as placeholders

- **What:** a short line at the foot of `/transmissions` says that cards without a still show a line figure drawn from the piece's address, and that it is a placeholder, not an image from the transmission. In keeping with keeping what's illustrative apart from what's real. Files: `app/(site)/transmissions/page.tsx`; `.page-foot.quiet` in `app/style.css`.
- **Undo:** revert the commit.
- **Commit:** `f08f754`

## 57. Archive points to the search

- **What:** under the archive's intro, "Looking for one piece? Search the transmissions →" links to `/transmissions`, where the search is. File: `app/(site)/archive/page.tsx`.
- **Undo:** revert the commit.
- **Commit:** `7e9d960`

## 58. Sources page grouped into periods

- **What:** the Sources list gets headings in the month-heading style: Before 1950, 1950 to 1979, 1980 to 1999, 2000 to 2009, 2010 onward, each with its count. Decades were tried first, but eight of twelve held only one or two sources. File: `app/(site)/transmissions/sources/page.tsx`.
- **Undo:** revert the commit.
- **Commit:** `d6a337a`

## 59. Content gaps report (for Ben, not on the site)

- **What:** `scripts/content-gaps.py` writes `docs/content-gaps.md`, a table of every transmission and what it still lacks (real synopsis, still, notes, transcript, sources, duration), most gaps first, linked to the live page. Today: 23 of 125 complete; 93 without a still, 86 without sources, 32 with stand-in synopses. Re-run with `python3 scripts/content-gaps.py` after adding content. Nothing on the site changes.
- **Undo:** delete the two files, or revert the commit.
- **Commit:** `ef34a95`

## 60. Site identity for search engines

- **What:** the homepage carries a small JSON-LD block naming Synestharium as an organisation and website, linked to the Instagram account (`sameAs`), so search engines connect the site and the channel. Its logo is the square home-screen icon added in change 62. File: `app/(site)/page.tsx`.
- **Undo:** revert the commit.
- **Commit:** `aeb03ec`

## 61. A favicon

- **What:** the site had no favicon (`/favicon.ico` returned 404), so tabs and bookmarks showed a blank page icon. `app/icon.svg` is the site's own seven-circle seed mark (the `SeedMark` in `app/_ui/icons.tsx`) in the accent blue on a black rounded square; Next.js links it on every page.
- **Undo:** delete `app/icon.svg`, or revert the commit.
- **Commit:** `8a789dc`

## 62. Home-screen icon for iPhones

- **What:** `app/apple-icon.png` (180×180, opaque) is the same seed mark, full-bleed on black, for when someone saves the site to an iPhone home screen. Next.js links it automatically.
- **Undo:** delete `app/apple-icon.png`, or revert the commit.
- **Commit:** `98b0cd6`

## 63. Organisation record names its logo

- **What:** with a square icon now in place (change 62), the homepage's organisation record points to it as the logo. File: `app/(site)/page.tsx`.
- **Undo:** revert the commit.
- **Commit:** `a21dcbb`

## 64. Web app manifest

- **What:** `app/manifest.ts` gives phones a name, the seed-mark icons and black colours when the site is saved to the home screen; it opens on `/transmissions`. Next.js links it on every page.
- **Undo:** delete `app/manifest.ts`, or revert the commit.
- **Commit:** `2e2a47a`

## 65. Feed link restored (fixes a side effect of change 53)

- **What:** the canonical tags from change 53 replaced the site-wide `alternates` setting, which also held the RSS auto-discovery link, so feed readers given a page address could no longer find the feed. `lib/alternates.ts` now returns both together, and every page that sets a canonical uses it. Files: `lib/alternates.ts` plus the seven pages from change 53.
- **Undo:** revert the commit (this brings the bug back; reverting 53 as well removes both).
- **Commit:** `33bbd52`

## 66. 404 page title

- **What:** the not-found page's tab read just "Synestharium"; it now reads "Page not found · Synestharium". File: `app/not-found.tsx`.
- **Undo:** revert the commit.
- **Commit:** `2db936b`

## 67. "Did you mean" link looks like a link

- **What:** checked live, the suggested reel title in change 55 blended into the grey intro text. It now uses the same underlined, brighter style as links in page footers (`.intro a` added to that rule in `app/style.css`). The first attempt used `text-link`, which is smaller than the sentence around it.
- **Undo:** revert the commit.
- **Commits:** `38f4a53`, then the fix below (revert the newer first)
