"use client";

import type { ReactNode } from "react";

/**
 * A small, deterministic line figure for works without a poster still.
 * The same slug always draws the same figure, so a card keeps its look between builds.
 * Thin strokes, a compact figure and lots of black space, after the channel's visual standard.
 */

function seeded(slug: string) {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) h = Math.imul(h ^ slug.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

const r2 = (n: number) => Math.round(n * 100) / 100;

function polygon(cx: number, cy: number, r: number, sides: number, turn: number) {
  return Array.from({ length: sides }, (_, i) => {
    const a = turn + (i / sides) * Math.PI * 2;
    return r2(cx + r * Math.cos(a)) + "," + r2(cy + r * Math.sin(a));
  }).join(" ");
}

export function SlugFigure({ slug, vertical = true }: { slug: string; vertical?: boolean }) {
  const rand = seeded(slug);
  const w = 100, h = vertical ? 178 : 56;
  const cx = w / 2, cy = vertical ? h * 0.46 : h / 2;
  const R = vertical ? 21 : 17;
  const kind = Math.floor(rand() * 4);
  const n = 5 + Math.floor(rand() * 7);
  const turn = rand() * Math.PI;
  const parts: ReactNode[] = [];

  if (kind === 0) {
    // Rosette: circles whose centres sit on a ring.
    const r = R * (0.42 + rand() * 0.25);
    for (let i = 0; i < n; i++) {
      const a = turn + (i / n) * Math.PI * 2;
      parts.push(<circle key={i} cx={r2(cx + (R - r) * Math.cos(a))} cy={r2(cy + (R - r) * Math.sin(a))} r={r2(r)} />);
    }
    parts.push(<circle key="o" cx={cx} cy={cy} r={R} opacity={0.5} />);
  } else if (kind === 1) {
    // Nested polygons, each a little turned.
    const sides = 3 + Math.floor(rand() * 4);
    const twist = 0.08 + rand() * 0.3;
    for (let i = 0; i < 6; i++) {
      parts.push(<polygon key={i} points={polygon(cx, cy, R * (1 - i * 0.15), sides, turn + i * twist)} opacity={1 - i * 0.12} />);
    }
  } else if (kind === 2) {
    // Orbits: concentric rings, one marked point on each.
    const rings = 3 + Math.floor(rand() * 3);
    for (let i = 1; i <= rings; i++) {
      const r = (R * i) / rings;
      const a = turn + rand() * Math.PI * 2;
      parts.push(<circle key={"r" + i} cx={cx} cy={cy} r={r2(r)} opacity={0.35 + 0.15 * (i % 3)} />);
      parts.push(<circle key={"p" + i} cx={r2(cx + r * Math.cos(a))} cy={r2(cy + r * Math.sin(a))} r={1.1} className="slug-figure-point" />);
    }
    parts.push(<circle key="c" cx={cx} cy={cy} r={0.9} className="slug-figure-point" />);
  } else {
    // Spokes and a lissajous-like loop.
    const fx = 1 + Math.floor(rand() * 3), fy = fx + 1 + Math.floor(rand() * 2);
    const pts = Array.from({ length: 121 }, (_, i) => {
      const t = (i / 120) * Math.PI * 2;
      return r2(cx + R * Math.sin(fx * t + turn)) + "," + r2(cy + R * Math.sin(fy * t));
    }).join(" ");
    parts.push(<polyline key="l" points={pts} />);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      parts.push(<line key={i} x1={cx} y1={cy} x2={r2(cx + R * 1.25 * Math.cos(a))} y2={r2(cy + R * 1.25 * Math.sin(a))} opacity={0.18} />);
    }
  }

  return <svg className="slug-figure" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <g fill="none" stroke="currentColor">{parts}</g>
  </svg>;
}
