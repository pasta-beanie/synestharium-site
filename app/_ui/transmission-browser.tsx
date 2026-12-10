"use client";

import { useDeferredValue, useEffect, useId, useRef, useState } from "react";
import { fold } from "@/lib/text";

export type SearchItem = { slug: string; month: string; themes: string[]; text: string };
export type ThemeOption = { id: string; title: string; line: string };

const safe = (value: string) => value.replace(/[^a-z0-9-]/gi, "");

/**
 * Theme chips and search for the server-rendered transmission grid. The cards stay in the HTML; this only
 * writes a style rule hiding the ones that don't match, so the page ships a small index instead of every card.
 * The current theme and query live in the address (?theme=mind&q=memory), so a filtered view can be shared.
 */
export function TransmissionSearch({ items, themes }: { items: SearchItem[]; themes: ThemeOption[] }) {
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState("");
  const deferred = useDeferredValue(query);
  const inputId = useId();
  const input = useRef<HTMLInputElement>(null);

  // "/" jumps to the search box from anywhere on the page, unless the visitor is already typing somewhere.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      event.preventDefault();
      input.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Read the address once on arrival; the page itself is static.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("theme") ?? "";
    if (themes.some((option) => option.id === fromUrl)) setTheme(fromUrl);
    setQuery(params.get("q") ?? "");
  }, [themes]);

  // Keep the address in step without adding history entries for every keystroke.
  useEffect(() => {
    const params = new URLSearchParams();
    if (theme) params.set("theme", theme);
    if (deferred.trim()) params.set("q", deferred.trim());
    const search = params.toString();
    const next = window.location.pathname + (search ? "?" + search : "");
    if (next !== window.location.pathname + window.location.search) window.history.replaceState(null, "", next);
  }, [theme, deferred]);

  const words = fold(deferred).split(/\s+/).filter(Boolean);
  const filtering = words.length > 0 || theme !== "";
  const total = items.length;
  const matches = items.filter((item) => (!theme || item.themes.includes(theme)) && words.every((word) => item.text.includes(word)));
  const matched = new Set(matches.map((item) => item.slug));
  const liveMonths = new Set(matches.map((item) => item.month));
  const hidden = !filtering ? [] : [
    ...items.filter((item) => !matched.has(item.slug)).map((item) => `[data-slug="${safe(item.slug)}"]`),
    ...[...new Set(items.map((item) => item.month))].filter((month) => !liveMonths.has(month)).map((month) => `[data-month="${safe(month)}"]`),
    ".month-label span",
  ];
  const themeTitle = themes.find((option) => option.id === theme)?.title;
  const themeLine = themes.find((option) => option.id === theme)?.line;
  // Chip counts follow the search text (not the chosen theme), so they show where the current matches sit.
  const textMatches = items.filter((item) => words.every((word) => item.text.includes(word)));
  const counts = new Map(themes.map((option) => [option.id, textMatches.filter((item) => item.themes.includes(option.id)).length]));

  return <>
    {hidden.length > 0 && <style>{hidden.join(",") + "{display:none}"}</style>}
    <div className="theme-filter" role="group" aria-label="Filter by theme">
      <button type="button" aria-pressed={!theme} onClick={() => setTheme("")}>All <span className="chip-count">{textMatches.length}</span></button>
      {themes.map((option) => <button key={option.id} type="button" aria-pressed={theme === option.id}
        data-empty={counts.get(option.id) === 0 ? "" : undefined}
        onClick={() => setTheme(theme === option.id ? "" : option.id)}>
        {option.title} <span className="chip-count">{counts.get(option.id) ?? 0}</span>
      </button>)}
    </div>
    <div className="search-row">
      <label htmlFor={inputId} className="visually-hidden">Search transmissions</label>
      <input ref={input} id={inputId} className="search-input" type="search" placeholder="Search by title, idea, person or theme"
        value={query} onChange={(event) => setQuery(event.target.value)} autoComplete="off" spellCheck={false}
        aria-keyshortcuts="/" onKeyDown={(event) => { if (event.key === "Escape" && query) { event.preventDefault(); setQuery(""); } }} />
      <kbd className="search-key" aria-hidden="true">/</kbd>
    </div>
    {themeLine && <p className="theme-line">{themeLine}</p>}
    <p className="count-line mono" role="status">
      {!filtering ? `${total} ${total === 1 ? "transmission" : "transmissions"}`
        : `${matches.length} of ${total}${themeTitle ? " · " + themeTitle : ""}`}
    </p>
    {filtering && matches.length === 0 && <p className="search-empty">
      Nothing matches{deferred.trim() ? ` “${deferred.trim()}”` : ""}{themeTitle ? ` in ${themeTitle}` : ""}.
      {" "}<button type="button" className="text-button" onClick={() => { setQuery(""); setTheme(""); }}>Show everything</button>
    </p>}
  </>;
}
