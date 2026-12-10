import { editions, type Edition, type PartStatus } from "@/content/editions";
import { findTransmission } from "./archive";
import { rooms } from "./collective";

export const membershipName = "The Collective";

/** The newest edition is "this month's edition". */
export const currentEdition = (): Edition => [...editions].sort((a, b) => b.month.localeCompare(a.month))[0];
export const findEdition = (slug: string) => editions.find((entry) => entry.slug === slug);
export const editionHref = (edition: Edition) => "/edition/" + edition.slug;
export const editionForSample = (slug: string) => editions.find((entry) => entry.sample === slug);
export const editionSample = (edition: Edition) => findTransmission(edition.sample)!;
export const editionRoom = (edition: Edition) => rooms.find(({ id }) => id === edition.question.room)!;

export function editionMonth(edition: Edition) {
  return new Date(edition.month + "-01T00:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}

/** Every part in the order a member uses them, with its status, for previews and checks. */
export function editionParts(edition: Edition): { key: string; label: string; detail: string; status: PartStatus }[] {
  return [
    { key: "visual", label: "Watch: " + edition.visual.label, detail: edition.visual.detail, status: edition.visual.status },
    { key: "piece", label: "Watch: " + edition.piece.label, detail: edition.piece.detail, status: edition.piece.status },
    { key: "notes", label: "Read: studio notes with sources",
      detail: edition.notes.sections.map(({ heading }) => heading).join(" · "), status: edition.notes.status },
    { key: "experiment", label: "Try: " + edition.experiment.label, detail: edition.experiment.detail, status: edition.experiment.status },
    { key: "question", label: "Discuss: one question in " + editionRoom(edition).name,
      detail: "“" + edition.question.text + "”", status: edition.question.status },
  ];
}

export const editionReady = (edition: Edition) => editionParts(edition).every(({ status }) => status === "ready");

export const statusLabel: Record<PartStatus, string> = { ready: "Ready", draft: "Draft, in review", missing: "Not made yet" };

/** Usage keys recorded through the existing progress table, one per part a member opens. */
export const usageParts = ["watch", "notes", "experiment", "conversation"] as const;
export type UsagePart = typeof usageParts[number];
export const usageKey = (edition: Edition, part: UsagePart) => ("e" + edition.number + "-" + part);
