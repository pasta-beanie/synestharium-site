"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Option = { slug: string; title: string };

const words = (text: string) => text.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 2);

/** The reel whose slug best covers the words of a mistyped address, or none if the overlap is weak. */
function closest(path: string, options: Option[]) {
  let tail = path.replace(/^\/transmissions\//, "");
  try { tail = decodeURIComponent(tail); } catch { /* A malformed address: match on it as typed. */ }
  const asked = new Set(words(tail));
  if (asked.size === 0) return undefined;
  // Score by how many of the typed words a slug contains; ties go to the slug closest in length.
  let best: { option: Option; shared: number; score: number; fit: number } | undefined;
  for (const option of options) {
    const own = new Set(words(option.slug));
    const shared = [...asked].filter((word) => own.has(word)).length;
    const score = shared / asked.size, fit = shared / own.size;
    if (!best || score > best.score || (score === best.score && fit > best.fit)) best = { option, shared, score, fit };
  }
  const enough = best && (best.shared >= 2 || (asked.size === 1 && best.shared === 1));
  return enough && best!.score >= 0.5 ? best!.option : undefined;
}

/** On a 404 under /transmissions/, suggests the reel the visitor most likely meant. */
export function ClosestTransmission({ options }: { options: Option[] }) {
  const [match, setMatch] = useState<Option>();

  useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith("/transmissions/")) setMatch(closest(path, options));
  }, [options]);

  if (!match) return null;
  return <p className="intro">Did you mean <Link className="text-link" href={"/transmissions/" + match.slug}>{match.title}</Link>?</p>;
}
