"use client";

import { useEffect, useRef, useState } from "react";

function copyWithSelection(text: string) {
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  let copied = false;
  try { copied = document.execCommand("copy"); } catch { copied = false; }
  field.remove();
  return copied;
}

/**
 * Opens the device's share sheet where there is one; otherwise copies the page link.
 * If the browser allows neither, the link is shown selected so it can be copied by hand.
 */
export function ShareButton({ title }: { title: string }) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  const [url, setUrl] = useState("");
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state !== "copied") return;
    const timer = window.setTimeout(() => setState("idle"), 2400);
    return () => window.clearTimeout(timer);
  }, [state]);

  useEffect(() => {
    if (state === "manual") field.current?.select();
  }, [state]);

  async function share() {
    const link = window.location.origin + window.location.pathname;
    setUrl(link);
    if (navigator.share) {
      try { await navigator.share({ title, url: link }); } catch { /* Dismissed by the visitor. */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(link);
      setState("copied");
    } catch {
      // Some in-app browsers block the clipboard API; the older copy command often still works there.
      setState(copyWithSelection(link) ? "copied" : "manual");
    }
  }

  return <span className="share">
    <button type="button" className="share-button" onClick={share}>
      <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"
        strokeLinecap="round" strokeLinejoin="round"><path d="M12 15V3" /><path d="m7 8 5-5 5 5" /><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" /></svg>
      <span aria-live="polite">{state === "copied" ? "Link copied" : "Share"}</span>
    </button>
    {state === "manual" && <input ref={field} className="share-field" readOnly value={url} aria-label="Link to this transmission"
      onFocus={(event) => event.currentTarget.select()} />}
  </span>;
}
