"use client";

import Link from "next/link";
import { Reel } from "./reel";

/** Records that a member used part of the edition. Failures are ignored: usage is a measure, never a gate. */
export function markUsage(edition: string, part: string) {
  const key = "usage:" + edition + ":" + part;
  try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, "1"); } catch { /* Private mode. */ }
  fetch("/api/progress", {
    method: "POST", keepalive: true, headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ edition, part }),
  }).catch(() => {});
}

export function EditionReel(props: { edition: string; embedSrc: string; pageHref: string; title: string; poster?: string }) {
  const { edition, ...reel } = props;
  return <Reel {...reel} onPlay={() => markUsage(edition, "watch")} />;
}

export function UsageDetails({ edition, part, summary, children }: {
  edition: string; part: string; summary: string; children: React.ReactNode;
}) {
  return <details className="edition-notes" onToggle={(event) => { if (event.currentTarget.open) markUsage(edition, part); }}>
    <summary>{summary}</summary>
    {children}
  </details>;
}

export function UsageLink({ edition, part, href, className, children }: {
  edition: string; part: string; href: string; className?: string; children: React.ReactNode;
}) {
  return <Link href={href} className={className} onClick={() => markUsage(edition, part)}>{children}</Link>;
}
