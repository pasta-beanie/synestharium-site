"use client";

import { useDeferredValue, useId, useState } from "react";
import { fold } from "@/lib/text";

export type SearchItem = { slug: string; month: string; text: string };

const safe = (value: string) => value.replace(/[^a-z0-9-]/gi, "");

/**
 * Search for the server-rendered transmission grid. The cards stay in the HTML; this only writes a
 * style rule hiding the ones that don't match, so the page ships a small index instead of every card.
 */
export function TransmissionSearch({ items }: { items: SearchItem[] }) {
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const inputId = useId();
  const words = fold(deferred).split(/\s+/).filter(Boolean);
  const total = items.length;
  const matches = words.length === 0 ? items : items.filter((item) => words.every((word) => item.text.includes(word)));
  const matched = new Set(matches.map((item) => item.slug));
  const liveMonths = new Set(matches.map((item) => item.month));
  const hidden = words.length === 0 ? "" : [
    ...items.filter((item) => !matched.has(item.slug)).map((item) => `[data-slug="${safe(item.slug)}"]`),
    ...[...new Set(items.map((item) => item.month))].filter((month) => !liveMonths.has(month)).map((month) => `[data-month="${safe(month)}"]`),
  ].join(",");

  return <>
    {words.length > 0 && <style>{(hidden ? hidden + "," : "") + ".month-label span{display:none}"}</style>}
    <div className="search-row">
      <label htmlFor={inputId} className="visually-hidden">Search transmissions</label>
      <input id={inputId} className="search-input" type="search" placeholder="Search by title, idea, person or theme"
        value={query} onChange={(event) => setQuery(event.target.value)} autoComplete="off" spellCheck={false} />
    </div>
    <p className="count-line mono" role="status">
      {words.length === 0 ? `${total} ${total === 1 ? "transmission" : "transmissions"}` : `${matches.length} of ${total}`}
    </p>
    {words.length > 0 && matches.length === 0 &&
      <p className="search-empty">Nothing matches “{deferred.trim()}”. Try a single word, such as memory or time.</p>}
  </>;
}
