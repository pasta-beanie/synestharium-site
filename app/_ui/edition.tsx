import type { Edition } from "@/content/editions";
import { editionParts, statusLabel } from "@/lib/editions";

/** The five parts of an edition, in the order a member uses them, each with its real status. */
export function EditionParts({ edition }: { edition: Edition }) {
  return <ol className="edition-parts">{editionParts(edition).map((part, index) =>
    <li key={part.key} className={"edition-part status-" + part.status}>
      <span className="mono edition-part-number">{String(index + 1).padStart(2, "0")}</span>
      <div>
        <strong>{part.label}</strong>
        <p className="muted">{part.detail}</p>
      </div>
      <span className={"badge" + (part.status === "ready" ? " badge-member" : " badge-planned")}>{statusLabel[part.status]}</span>
    </li>)}</ol>;
}
