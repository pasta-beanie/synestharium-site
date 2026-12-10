import { currentEdition, editionRoom, membershipName } from "./editions";
import { rooms } from "./collective";

export type TierId = "free" | "plus";
export type Tier = { id: TierId; name: string; summary: string; unlocks: string[] };

const edition = currentEdition();
const piece = edition.piece.status === "ready" ? "the deeper audiovisual piece, " : "";

// Lists only what exists today. Parts still in production are labelled on the edition itself.
export const tiers: Tier[] = [
  {
    id: "free",
    name: "Free account",
    summary: "Watch the free sample and follow the edition as it comes together.",
    unlocks: [
      "Every published reel, with transcripts and sources",
      "A preview of each month’s edition",
      "One account for when you decide to join",
    ],
  },
  {
    id: "plus",
    name: membershipName,
    summary: "A monthly edition from the studio, and a conversation that shapes what comes next.",
    unlocks: [
      "This month’s edition, “" + edition.title + "”, with " + piece + "studio notes and sources, and a small experiment",
      "One focused question each month, discussed in " + editionRoom(edition).name,
      "All " + rooms.length + " moderated member rooms",
    ],
  },
];
