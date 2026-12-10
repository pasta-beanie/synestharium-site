import type { Transmission } from "@/lib/archive";

/*
 * Transmissions: narrated audiovisual pieces, published as Instagram reels and embedded here.
 *
 * To publish one, copy the template below into the array and fill it in.
 * Only `slug`, `title`, `instagram`, `synopsis` and `themes` are required.
 * Leave anything you don't have yet (date, transcript, sources) out rather than guessing.
 * The homepage, /transmissions, the archive and the theme pages all update from this list.
 *
 * {
 *   slug: "consciousness-may-be-a-process",                 // URL: /transmissions/<slug>
 *   title: "Consciousness May Be a Process, Not a Thing",
 *   instagram: "https://www.instagram.com/reel/XXXXXXXXXXX/", // paste the reel's share link
 *   synopsis: "One or two sentences on the question the piece asks.",
 *   themes: ["consciousness", "mind"],                      // consciousness | mind | emergence | reality | ancient-wisdom
 *   published: "2026-10-04",                                // optional, ISO date
 *   duration: "1:12",                                       // optional
 *   featured: true,                                         // optional: shown on the homepage first
 *   poster: "/art/transmissions/consciousness.webp",        // optional: an exported still in /public
 *   register: ["evidence", "interpretation"],               // optional: which kinds of claim the piece makes
 *   transcript: ["First paragraph of narration…", "Second paragraph…"],
 *   sources: [
 *     { title: "Book title", author: "Author name", year: 2021, kind: "book" },
 *     { title: "Paper title", author: "Surname et al.", year: 2019, kind: "research", url: "https://doi.org/…" },
 *   ],
 *   related: ["another-slug"],                                // slugs of other archive entries
 * },
 */

export const transmissions: Transmission[] = [
  {
    slug: "memory-does-not-require-a-brain",
    title: "Memory Does Not Require a Brain",
    instagram: "https://www.instagram.com/reel/Dgfdc5Rh4A_/",
    synopsis: "A slime mould has no brain, yet it avoids ground it has already explored. Its record of where it has been is written on the floor.",
    themes: ["mind", "emergence"],
    published: "2026-12-03",
    duration: "0:57",
    featured: true,
    poster: "/art/transmissions/memory-does-not-require-a-brain.jpg",
    register: ["evidence", "interpretation"],
    transcript: [
      "This organism leaves its memory on the floor.",
      "A slime mould has no brain. As it explores, it deposits slime, then tends to avoid that marked ground.",
      "In 2012, Chris Reid and colleagues offered it two routes to food. One was marked with slime. Thirty-nine out of forty took the unmarked route.",
      "Coating the ground with slime also made a U-shaped trap harder to escape. The marks had lost their power to distinguish explored space from unexplored space.",
      "No conscious recollection was demonstrated. But past movement changed the environment, and that environment guided the next move.",
      "The record was outside the organism.",
      "How much of what helps you remember lives outside you?",
    ],
    sources: [
      { title: "Slime mold uses an externalized spatial \u201cmemory\u201d to navigate in complex environments", author: "Reid, Latty, Dussutour and Beekman", year: 2012, kind: "research", url: "https://doi.org/10.1073/pnas.1215037109" },
    ],
    related: ["you-carry-the-pattern-of-the-collective"],
  },
  {
    slug: "you-carry-the-pattern-of-the-collective",
    title: "You Carry the Pattern of the Collective",
    instagram: "https://www.instagram.com/reel/DgfDPkqSeLK/",
    synopsis: "A phrase you heard growing up can come out of your own mouth. Frederic Bartlett showed how stories reshape as they pass from person to person.",
    themes: ["mind"],
    published: "2026-12-03",
    duration: "0:53",
    poster: "/art/transmissions/you-carry-the-pattern-of-the-collective.jpg",
    register: ["evidence", "interpretation"],
    transcript: [
      "Have you ever heard someone else\u2019s voice come out of your mouth?",
      "Maybe you dropped a glass and said the exact thing someone used to say to you. Same words. Same tone. For a second, you heard where you learned it.",
      "The psychologist Frederic Bartlett passed stories down a chain of people, each retelling the version they\u2019d received. As a story travelled, people often reshaped it to fit what was familiar to them.",
      "A phrase can travel like that too. The way you were spoken to can become the way you speak to someone else. And they may remember your version long after you\u2019ve forgotten saying it.",
      "So when you hear that old voice come out of your mouth, what do you want the next person to hear?",
    ],
    sources: [
      { title: "Remembering: A Study in Experimental and Social Psychology", author: "Frederic Bartlett", year: 1932, kind: "book" },
    ],
    related: ["memory-does-not-require-a-brain"],
  },
];
