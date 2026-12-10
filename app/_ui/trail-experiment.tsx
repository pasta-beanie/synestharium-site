"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createWalker, FOOD, REACH, step, type Walker } from "@/lib/trail-model";
import { markUsage } from "./edition-client";

const LIMIT = 1500;           // steps per run before a walker is called stuck
const PER_FRAME = 12;
const W = 360, H = 280;       // world box: x -180..180, y -160..120
const OX = 180, OY = 160;

type Tally = Map<number, [boolean, boolean]>;
type Result = { steps: number; reached: boolean } | null;

function draw(canvas: HTMLCanvasElement | null, walker: Walker, coated: boolean) {
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return;
  const scale = canvas.width / W;
  ctx.setTransform(scale, 0, 0, scale, OX * scale, OY * scale);
  ctx.fillStyle = "#000";
  ctx.fillRect(-OX, -OY, W, H);
  if (coated) {
    // A fixed stipple stands for the slime already covering this floor.
    ctx.fillStyle = "rgba(196, 201, 207, .5)";
    for (let k = 0; k < 900; k++) {
      const h = (n: number) => { const v = Math.sin(n) * 43758.5453; return v - Math.floor(v); };
      const x = h(k * 2 + 1) * 340 - 170, y = h(k * 2 + 2) * 260 - 150;
      ctx.fillRect(x, y, 1.4, 1.4);
    }
  }
  ctx.fillStyle = "rgba(232, 234, 237, .35)";
  const path = walker.path;
  for (let k = 0; k < path.length; k += 2) ctx.fillRect(path[k] - .8, path[k + 1] - .8, 1.6, 1.6);
  ctx.strokeStyle = "rgba(232, 234, 237, .55)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (const [x0, y0, x1, y1] of walker.arena.segs) { ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); }
  ctx.stroke();
  ctx.strokeStyle = "#8fd3e8";
  ctx.beginPath(); ctx.arc(FOOD.x, FOOD.y, REACH * .55, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = walker.reached ? "#8fd3e8" : "#fff";
  ctx.beginPath(); ctx.arc(walker.x, walker.y, 3, 0, Math.PI * 2); ctx.fill();
}

const count = (tally: Tally, side: 0 | 1) => [...tally.values()].filter((entry) => entry[side]).length;

/** Runs the reel's navigation model on two floors with one seed, so the only difference is the floor. */
export function TrailExperiment({ edition }: { edition: string }) {
  const trailCanvas = useRef<HTMLCanvasElement>(null);
  const coatedCanvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef<number>(0);
  const [seed, setSeed] = useState(1);
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<[Result, Result]>([null, null]);
  const [tally, setTally] = useState<Tally>(new Map());

  const reset = useCallback((value: number) => {
    cancelAnimationFrame(frame.current);
    const a = createWalker(value, false), b = createWalker(value, true);
    draw(trailCanvas.current, a, false);
    draw(coatedCanvas.current, b, true);
    setResults([null, null]);
    setRunning(false);
    return [a, b] as const;
  }, []);

  // Draw the starting state once; each run then resets with its own seed.
  useEffect(() => { reset(1); return () => cancelAnimationFrame(frame.current); }, [reset]);

  function run() {
    markUsage(edition, "experiment");
    const next = tally.size === 0 ? seed : seed + 1;
    setSeed(next);
    const [a, b] = reset(next);
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setRunning(true);
    const finish = () => {
      const result: [Result, Result] = [{ steps: a.steps, reached: a.reached }, { steps: b.steps, reached: b.reached }];
      setResults(result);
      setRunning(false);
      setTally((t) => new Map(t).set(next, [a.reached, b.reached]));
    };
    const tick = () => {
      for (let k = 0; k < (instant ? LIMIT : PER_FRAME); k++) {
        if (a.steps < LIMIT && !a.reached) step(a);
        if (b.steps < LIMIT && !b.reached) step(b);
      }
      draw(trailCanvas.current, a, false);
      draw(coatedCanvas.current, b, true);
      const done = (a.reached || a.steps >= LIMIT) && (b.reached || b.steps >= LIMIT);
      if (done) finish(); else frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }

  const outcome = (result: Result) => !result ? (running ? "Running…" : "Ready")
    : result.reached ? "Reached the food in " + result.steps + " steps" : "Still trapped after " + LIMIT + " steps";

  return <div className="experiment">
    <div className="experiment-arenas">
      <figure>
        <canvas ref={trailCanvas} width={W * 2} height={H * 2} aria-label="Clean floor: the walker can read its own trail" role="img" />
        <figcaption><strong>Clean floor</strong> <span className="muted" aria-live="polite">{outcome(results[0])}</span></figcaption>
      </figure>
      <figure>
        <canvas ref={coatedCanvas} width={W * 2} height={H * 2} aria-label="Coated floor: slime everywhere before it starts" role="img" />
        <figcaption><strong>Coated floor</strong> <span className="muted" aria-live="polite">{outcome(results[1])}</span></figcaption>
      </figure>
    </div>
    <div className="actions">
      <button type="button" className="button primary small" onClick={run} disabled={running}>{tally.size ? "Run the next seed" : "Run"}</button>
      <span className="mono muted">Seed {seed}</span>
    </div>
    {tally.size > 0 && <p className="experiment-tally mono">Your runs: clean floor escaped {count(tally, 0)} of {tally.size} ·
      coated floor escaped {count(tally, 1)} of {tally.size}</p>}
    <p className="fineprint">The walker starts inside the cup, with food above it. Each step it looks a short way ahead, prefers food and
      unmarked ground, and leaves slime behind. Both floors use the same rule and the same random seed. This is the model from the reel,
      not a slime mould.</p>
  </div>;
}
