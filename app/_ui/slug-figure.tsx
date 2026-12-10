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
/** One decimal: enough for the denser figures at card size, and half the bytes. */
const r1 = (n: number) => Math.round(n * 10) / 10;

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
  const kind = Math.floor(rand() * 7);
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
  } else if (kind === 4) {
    // Spiral: a single line winding out from the centre.
    const turns = 3 + rand() * 2.5;
    const steps = 110;
    const pts = Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps;
      const a = turn + t * turns * Math.PI * 2;
      return r1(cx + R * t * Math.cos(a)) + "," + r1(cy + R * t * Math.sin(a));
    }).join(" ");
    parts.push(<polyline key="s" points={pts} />);
  } else if (kind === 5) {
    // Phyllotaxis: dots placed at the golden angle, as in a sunflower head. One path keeps it light.
    const count = 45 + Math.floor(rand() * 35);
    let d = "";
    for (let i = 1; i <= count; i++) {
      const r = R * Math.sqrt(i / count);
      const a = turn + i * 2.39996;
      // A zero-length stroke with round caps draws a dot.
      d += `M${r1(cx + r * Math.cos(a))} ${r1(cy + r * Math.sin(a))}h0`;
    }
    parts.push(<path key="p" d={d} className="slug-figure-dots" />);
  } else if (kind === 6) {
    // Field: parallel lines bent by one local disturbance.
    const lines = 7 + Math.floor(rand() * 5);
    const x0 = cx + (rand() - 0.5) * R, y0 = cy + (rand() - 0.5) * R;
    const pull = (rand() < 0.5 ? -1 : 1) * (4 + rand() * 5);
    let d = "";
    for (let j = 0; j < lines; j++) {
      const y = cy - R + (2 * R * j) / (lines - 1);
      for (let i = 0; i <= 14; i++) {
        const x = cx - R + (2 * R * i) / 14;
        const bend = pull * Math.exp(-((x - x0) ** 2 + (y - y0) ** 2) / (2 * (R * 0.45) ** 2));
        d += (i === 0 ? "M" : "L") + r1(x) + " " + r1(y + bend);
      }
    }
    parts.push(<path key="f" d={d} opacity={0.85} />);
  } else {
    // Spokes and a lissajous-like loop.
    const fx = 1 + Math.floor(rand() * 3), fy = fx + 1 + Math.floor(rand() * 2);
    // At some phases the curve folds back on itself and reads as plain arches. These phases (degrees, found by
    // measuring how much ground each curve covers) keep every frequency pair an open loop; a few degrees of jitter vary it.
    const openPhase: Record<string, number> = { "1,2": 25, "1,3": 9, "2,3": 55, "2,4": 25, "3,4": 4, "3,5": 8 };
    const phase = ((openPhase[fx + "," + fy] ?? 20) + ((turn * 20) % 8) - 4) * (Math.PI / 180);
    const pts = Array.from({ length: 121 }, (_, i) => {
      const t = (i / 120) * Math.PI * 2;
      return r2(cx + R * Math.sin(fx * t + phase)) + "," + r2(cy + R * Math.sin(fy * t));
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
