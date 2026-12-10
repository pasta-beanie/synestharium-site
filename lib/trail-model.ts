// Browser port of the navigation model behind reel 49, "Memory Does Not Require a Brain"
// (channels/synestharium/reels/49/visual/model.py and utrap.py). Same rule, same U-trap, same parameters.
// It is a minimal trail-avoidance analogy, not a model of Physarum.
//
// Each step the tip probes seven headings ahead and takes the best score
//   wF * pull toward food - wM * sense(slime ahead) + persistence + noise,
// rejecting headings that hit a wall, then deposits slime under itself.
// sense(m) = m / (m + K) saturates, so on ground that is already coated, fresh slime barely registers.

export const CELL = 3;
export const PARAMS = { speed: 2.6, probe: 16, wF: 1.0, wM: 6.0, K: 1.0, persist: 0.6, noise: 0.3, deposit: 1.0, sigma: 7.0 };
export const COAT = 8.0;
export const START = { x: 0, y: -15, heading: -Math.PI / 2 };
export const FOOD = { x: 0, y: -112, scale: 140 };
export const REACH = 18;

export type Segment = [number, number, number, number];
export type Arena = { x0: number; y0: number; nx: number; ny: number; wall: Uint8Array; segs: Segment[] };

function addWall(arena: Arena, x0: number, y0: number, x1: number, y1: number, thick = 5) {
  arena.segs.push([x0, y0, x1, y1]);
  const n = Math.floor(Math.hypot(x1 - x0, y1 - y0) / (CELL * 0.5)) + 2;
  const r = Math.ceil(thick / CELL);
  for (let k = 0; k < n; k++) {
    const u = k / (n - 1);
    const i = Math.floor((y0 + (y1 - y0) * u - arena.y0) / CELL);
    const j = Math.floor((x0 + (x1 - x0) * u - arena.x0) / CELL);
    for (let a = Math.max(i - r, 0); a <= Math.min(i + r, arena.ny - 1); a++)
      for (let b = Math.max(j - r, 0); b <= Math.min(j + r, arena.nx - 1); b++) arena.wall[a * arena.nx + b] = 1;
  }
}

/** The reel's U-trap: a 340 x 260 box, a cup opening downward, food above the cup, the tip starting inside it. */
export function makeTrap(): Arena {
  const BX = 170, BY0 = -150, BY1 = 110, UW = 70, UH = 60;
  const x0 = -BX - 10, y0 = BY0 - 10;
  const nx = Math.ceil((2 * BX + 20) / CELL), ny = Math.ceil((BY1 - BY0 + 20) / CELL);
  const arena: Arena = { x0, y0, nx, ny, wall: new Uint8Array(nx * ny), segs: [] };
  addWall(arena, -BX, BY0, BX, BY0); addWall(arena, BX, BY0, BX, BY1);
  addWall(arena, BX, BY1, -BX, BY1); addWall(arena, -BX, BY1, -BX, BY0);
  addWall(arena, -UW, -40, UW, -40);
  addWall(arena, -UW, -40, -UW, -40 + UH);
  addWall(arena, UW, -40, UW, -40 + UH);
  return arena;
}

/** Seeded generator so both conditions see exactly the same noise. */
function random(seed: number) {
  let s = seed >>> 0;
  const uniform = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const normal = () => Math.sqrt(-2 * Math.log(uniform() || 1e-12)) * Math.cos(2 * Math.PI * uniform());
  return { uniform, normal };
}

export type Walker = {
  arena: Arena; field: Float32Array; x: number; y: number; heading: number;
  steps: number; reached: boolean; path: number[];
  rng: ReturnType<typeof random>; kernel: Float32Array; radius: number;
};

export function createWalker(seed: number, coated: boolean): Walker {
  const arena = makeTrap();
  const field = new Float32Array(arena.nx * arena.ny);
  if (coated) field.fill(COAT);
  const radius = Math.ceil(2.5 * PARAMS.sigma / CELL);
  const size = 2 * radius + 1;
  const kernel = new Float32Array(size * size);
  for (let a = 0; a < size; a++) for (let b = 0; b < size; b++) {
    const gy = (a - radius) * CELL, gx = (b - radius) * CELL;
    kernel[a * size + b] = PARAMS.deposit * Math.exp(-(gx * gx + gy * gy) / (2 * PARAMS.sigma ** 2));
  }
  return { arena, field, x: START.x, y: START.y, heading: START.heading, steps: 0, reached: false,
    path: [START.x, START.y], rng: random(seed), kernel, radius };
}

const candidates = [-0.9, -0.55, -0.25, 0, 0.25, 0.55, 0.9];

function blocked(arena: Arena, x: number, y: number) {
  const i = Math.floor((y - arena.y0) / CELL), j = Math.floor((x - arena.x0) / CELL);
  return i < 0 || j < 0 || i >= arena.ny || j >= arena.nx || arena.wall[i * arena.nx + j] === 1;
}

export function sense(walker: Walker, x: number, y: number) {
  const { arena } = walker;
  const i = Math.floor((y - arena.y0) / CELL), j = Math.floor((x - arena.x0) / CELL);
  const m = walker.field[i * arena.nx + j];
  return m / (m + PARAMS.K);
}

/** Advances one step. Returns false once the walker has reached the food. */
export function step(walker: Walker) {
  if (walker.reached) return false;
  const { arena, rng } = walker;
  let best = -1e9, choice: number | null = null;
  for (const turn of candidates) {
    const a = walker.heading + turn;
    const px = walker.x + PARAMS.probe * Math.cos(a), py = walker.y + PARAMS.probe * Math.sin(a);
    const hx = walker.x + 0.5 * PARAMS.probe * Math.cos(a), hy = walker.y + 0.5 * PARAMS.probe * Math.sin(a);
    if (blocked(arena, px, py) || blocked(arena, hx, hy)) continue;
    let score = PARAMS.persist * Math.cos(turn) + PARAMS.noise * rng.normal();
    score += PARAMS.wF * Math.cos(a - Math.atan2(FOOD.y - walker.y, FOOD.x - walker.x));
    score -= PARAMS.wM * sense(walker, px, py);
    if (score > best) { best = score; choice = a; }
  }
  walker.steps++;
  if (choice === null) {
    // Boxed in: turn and try again next step.
    walker.heading += Math.PI * (0.5 + 0.5 * rng.uniform()) * (rng.uniform() < 0.5 ? 1 : -1);
    walker.path.push(walker.x, walker.y);
    return true;
  }
  walker.heading = choice;
  walker.x += PARAMS.speed * Math.cos(choice);
  walker.y += PARAMS.speed * Math.sin(choice);
  const i = Math.floor((walker.y - arena.y0) / CELL), j = Math.floor((walker.x - arena.x0) / CELL);
  const r = walker.radius, size = 2 * r + 1;
  for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) {
    const ii = i + a, jj = j + b;
    if (ii < 0 || jj < 0 || ii >= arena.ny || jj >= arena.nx) continue;
    walker.field[ii * arena.nx + jj] += walker.kernel[(a + r) * size + (b + r)];
  }
  walker.path.push(walker.x, walker.y);
  if (Math.hypot(walker.x - FOOD.x, walker.y - FOOD.y) < REACH) walker.reached = true;
  return !walker.reached;
}
