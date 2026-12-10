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
