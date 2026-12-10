import type { Register, Source } from "@/lib/archive";

/*
 * Editions of The Collective: one a month.
 *
 * Each edition has five parts: a real visual (the free sample), a deeper audiovisual piece,
 * studio notes with sources, one small experiment, and one discussion question for a room.
 * A part is "ready" only when it is finished and approved. "draft" and "missing" parts are
 * labelled as such on every page, and an edition with any part not ready cannot be sold
 * (see `editionReady` and `salesOpen` in lib/editions.ts).
 */

export type PartStatus = "ready" | "draft" | "missing";

export type NoteSection = { heading: string; register: Register; paragraphs: string[] };

export type Edition = {
  slug: string;
  number: number;
  title: string;
  /** Month the edition belongs to, YYYY-MM. */
  month: string;
  /** One or two plain sentences for the preview. */
  premise: string;
  /** The published reel that serves as the free sample (a transmission slug). */
  sample: string;
  visual: { status: PartStatus; label: string; detail: string };
  piece: { status: PartStatus; label: string; detail: string };
  notes: { status: PartStatus; sections: NoteSection[]; sources: Source[] };
  experiment: { status: PartStatus; label: string; detail: string };
  question: { status: PartStatus; text: string; room: "commons" | "mind" | "laboratory" };
};

export const editions: Edition[] = [
  {
    slug: "can-a-pattern-remember",
    number: 1,
    title: "Can a pattern remember?",
    month: "2026-12",
    premise: "Memory is usually pictured inside a head. This edition follows it outside: into a trail on the floor, and into the phrases that pass from one person to the next.",
    sample: "memory-does-not-require-a-brain",
    visual: {
      status: "ready",
      label: "Memory Does Not Require a Brain",
      detail: "The published reel, free to watch. Its visual is a working navigation model, not an illustration.",
    },
    piece: {
      status: "missing",
      label: "Deeper audiovisual piece",
      detail: "Not made yet. A longer piece on where memory is kept is planned for this edition.",
    },
    notes: {
      // Compiled from the topic notes and post text for reels 48 and 49. Awaiting Ben's review.
      status: "draft",
      sections: [
        {
          heading: "What the study found",
          register: "evidence",
          paragraphs: [
            "In 2012, Chris Reid, Tanya Latty, Audrey Dussutour and Madeleine Beekman showed that the slime mould Physarum polycephalum avoids ground marked with its own extracellular slime. Offered two routes, it took the unmarked one in 39 of 40 trials.",
            "Pre-coating the floor with slime made a U-shaped trap harder to escape. The avoidance is a tendency, not a wall: the mould crosses its own slime when nothing unexplored is left.",
          ],
        },
        {
          heading: "What it does not show",
          register: "evidence",
          paragraphs: [
            "No conscious recollection was demonstrated. The paper suggests a possible functional precursor to internal memory. It does not show that this mechanism came before brains in evolution.",
          ],
        },
        {
          heading: "How the visual was made",
          register: "evidence",
          paragraphs: [
            "The reel's visual is a simple navigation model, not a replay of the experiment. A tip probes a few headings ahead, prefers food and unmarked ground, and leaves a trail under itself. The same rule and the same random seed run in two identical traps. In one the floor starts clean; in the other it starts coated.",
            "In the model the contrast is starker than in the study. Across 40 seeds the walker with a readable trail always escaped; on coated ground it never did. In the real experiment coating made escape harder, not impossible.",
          ],
        },
        {
          heading: "The thread through this month",
          register: "interpretation",
          paragraphs: [
            "Stored history can influence action through a changed environment. An internal map is not required for this particular memory function.",
            "The second reel this month, You Carry the Pattern of the Collective, starts from Frederic Bartlett's Remembering (1932). People retold a story down a chain, and it grew shorter as unfamiliar details were dropped or swapped for familiar ones. Applying this to the phrases we inherit from the people who raised us is an analogy, not something Bartlett tested.",
          ],
        },
      ],
      sources: [
        { title: "Slime mold uses an externalized spatial “memory” to navigate in complex environments (PNAS 109, 17490–17494)", author: "Reid, Latty, Dussutour and Beekman", year: 2012, kind: "research", url: "https://doi.org/10.1073/pnas.1215037109" },
        { title: "The same paper, free full text on PubMed Central", author: "Reid, Latty, Dussutour and Beekman", year: 2012, kind: "research", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3491460/" },
        { title: "Remembering: A Study in Experimental and Social Psychology", author: "Frederic Bartlett", year: 1932, kind: "book" },
      ],
    },
    experiment: {
      status: "ready",
      label: "Trail or coated floor",
      detail: "Run the reel's own model in your browser. Same rule, same seed, two floors. Count how often each one escapes.",
    },
    question: {
      status: "ready",
      text: "How much of what helps you remember lives outside you?",
      room: "mind",
    },
  },
];
