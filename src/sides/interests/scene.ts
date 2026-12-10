/**
 * An original pixel-art room: overgrown ruins framing a pale, misty sky, with moss-topped blocks on
 * poles, swaying plants and birds. Everything is drawn at 480 × 270 and scaled up with crisp pixels.
 */

type Ctx = CanvasRenderingContext2D;

export const W = 480;
export const H = 270;
export const GROUND = 250;

export const C = {
  farthest: "#c3c5cc",
  far: "#a9acb5",
  mid: "#837d8a",
  midLight: "#9a95a1",
  near: "#1c1520",
  nearLight: "#2d2433",
  nearDark: "#130e16",
  mark: "#8e8796",
  plant: "#48d870",
  plantDark: "#2b9a4f",
  bird: "#140f17",
};

export type Block = { x: number; top: number; size: number };

/** moss-topped blocks on poles in the near layer; x is the centre */
export const BLOCKS: Block[] = [
  { x: 165, top: 175, size: 26 },
  { x: 212, top: 196, size: 24 },
  { x: 262, top: 128, size: 28 },
  { x: 320, top: 108, size: 26 },
  { x: 356, top: 188, size: 26 },
];

/** other places things can rest, in scene pixels */
export const SPOTS = {
  leftLedge: { x: 118, y: 58 },
  rightLedge: { x: 362, y: 52 },
  leftStep: { x: 64, y: 160 },
  rightStep: { x: 432, y: 150 },
  rubble: { x: 305, y: GROUND - 5 },
};

export const blockTop = (i: number) => ({ x: BLOCKS[i].x, y: BLOCKS[i].top });

export function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rect = (ctx: Ctx, x: number, y: number, w: number, h: number, color: string) => {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
};

const outline = (ctx: Ctx, x: number, y: number, w: number, h: number, color: string) => {
  rect(ctx, x, y, w, 1, color);
  rect(ctx, x, y + h - 1, w, 1, color);
  rect(ctx, x, y, 1, h, color);
  rect(ctx, x + w - 1, y, 1, h, color);
};

/** a sagging chain, every third link missing so it reads as links */
const chain = (ctx: Ctx, x1: number, y1: number, x2: number, y2: number, sag: number, color: string) => {
  const n = Math.ceil(Math.hypot(x2 - x1, y2 - y1));
  for (let i = 0; i <= n; i++) {
    if (i % 3 === 2) continue;
    const t = i / n;
    rect(ctx, x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + sag * 4 * t * (1 - t), 1, 1, color);
  }
};

const grass = (ctx: Ctx, rand: () => number, x1: number, x2: number, y: number) => {
  for (let x = x1; x < x2; x++) {
    if (rand() < 0.55) {
      const h = 1 + Math.floor(rand() * (rand() < 0.15 ? 7 : 4));
      rect(ctx, x, y - h, 1, h, C.near);
    }
  }
};

const vines = (ctx: Ctx, rand: () => number, x1: number, x2: number, y: number, maxLen: number) => {
  for (let x = x1; x < x2; x += 2 + Math.floor(rand() * 6)) {
    if (rand() < 0.45) continue;
    const len = 3 + rand() * maxLen;
    let vx = x;
    for (let i = 0; i < len; i++) {
      if (rand() < 0.22) vx += rand() < 0.5 ? -1 : 1;
      rect(ctx, vx, y + i, 1, 1, C.near);
    }
  }
};

/** sky, distant towers, an overhead girder, horizon fences and far-off blocks */
export function drawFar(ctx: Ctx) {
  const rand = seeded(11);
  const top = [212, 214, 221];
  const bottom = [178, 181, 191];
  for (let y = 0; y < H; y++) {
    const t = y / H;
    rect(ctx, 0, y, W, 1, `rgb(${top.map((v, i) => Math.round(v + (bottom[i] - v) * t)).join(",")})`);
  }
  for (let i = 0; i < 1100; i++) {
    rect(ctx, rand() * W, rand() * H, 1, 1, rand() < 0.5 ? "rgba(255,255,255,0.22)" : "rgba(60,55,70,0.07)");
  }

  // ghostly towers deep in the fog
  rect(ctx, 116, 20, 46, H, C.farthest);
  rect(ctx, 126, 6, 3, 16, C.farthest);
  rect(ctx, 150, 10, 2, 12, C.farthest);
  rect(ctx, 332, 12, 54, H, C.farthest);
  rect(ctx, 318, 64, 82, 8, C.farthest);
  rect(ctx, 352, 2, 3, 12, C.farthest);
  for (let y = 30; y < 200; y += 14) {
    rect(ctx, 122, y, 6, 3, C.far);
    rect(ctx, 340, y + 6, 8, 3, C.far);
  }

  // overhead girder with braces
  rect(ctx, 136, 6, 112, 3, C.far);
  rect(ctx, 136, 18, 112, 3, C.far);
  for (let x = 136; x < 248; x += 12) {
    rect(ctx, x, 9, 2, 9, C.far);
    for (let i = 0; i < 9; i++) rect(ctx, x + 2 + i, 9 + i, 1, 1, C.far);
  }
  rect(ctx, 150, 21, 1, 40, C.far);
  rect(ctx, 232, 21, 1, 26, C.far);

  // fences along the horizon
  rect(ctx, 92, 204, 300, 1, C.far);
  rect(ctx, 92, 214, 300, 1, C.far);
  for (let x = 92; x < 392; x += 7) rect(ctx, x, 198, 1, 44, C.far);

  // far-off blocks on poles
  for (const b of [
    { x: 196, top: 150, size: 16 },
    { x: 296, top: 168, size: 14 },
    { x: 396, top: 152, size: 18 },
    { x: 238, top: 178, size: 12 },
  ]) {
    rect(ctx, b.x - b.size / 2, b.top, b.size, b.size, C.far);
    rect(ctx, b.x, b.top + b.size, 1, GROUND - b.top - b.size, C.far);
  }

  // fog thickening toward the ground
  for (let y = 140; y < H; y++) rect(ctx, 0, y, W, 1, `rgba(204,206,214,${((y - 140) / (H - 140)) * 0.4})`);
}

/** mid-distance blocks, chains and cables */
export function drawMid(ctx: Ctx) {
  for (const b of [
    { x: 192, top: 116, size: 22 },
    { x: 398, top: 168, size: 22 },
    { x: 288, top: 150, size: 20 },
  ]) {
    const left = b.x - b.size / 2;
    rect(ctx, left, b.top, b.size, b.size, C.mid);
    outline(ctx, left + 3, b.top + 3, b.size - 6, b.size - 6, C.midLight);
    rect(ctx, b.x, b.top + b.size, 1, GROUND - b.top - b.size, C.mid);
  }
  chain(ctx, 150, 92, 262, 142, 16, C.mid);
  chain(ctx, 104, 128, 192, 126, 12, C.mid);
  chain(ctx, 338, 80, 322, 120, 6, C.mid);
  chain(ctx, 382, 120, 470, 96, 14, C.mid);
  rect(ctx, 176, 21, 1, 74, C.mid);
  rect(ctx, 208, 21, 1, 48, C.mid);
}

/** the dark overgrown ruins in front: walls, ledges, ground, and the blocks on poles */
export function drawNear(ctx: Ctx) {
  const rand = seeded(47);

  const masses: [number, number, number, number][] = [
    [0, 0, 46, H],
    [0, 0, 120, 18],
    [0, 58, 150, 34],
    [0, 92, 72, H - 92],
    [0, 160, 104, H - 160],
    [440, 0, 40, H],
    [356, 0, 124, 15],
    [408, 60, 72, H - 60],
    [338, 52, 142, 30],
    [382, 150, 98, H - 150],
  ];
  for (const [x, y, w, h] of masses) rect(ctx, x, y, w, h, C.near);

  // texture: speckles and seams
  for (const [x, y, w, h] of masses) {
    for (let i = 0; i < (w * h) / 16; i++) {
      rect(ctx, x + rand() * w, y + rand() * h, rand() < 0.3 ? 2 : 1, 1, rand() < 0.6 ? C.nearLight : C.nearDark);
    }
    for (let sy = y + 5; sy < y + h - 2; sy += 8 + Math.floor(rand() * 12)) {
      if (rand() < 0.5) rect(ctx, x + 2, sy, w - 4, 1, C.nearLight);
    }
  }

  // small light marks: vents and rivets
  for (const [x, y] of [
    [58, 70], [58, 73], [58, 76], [18, 138], [24, 210], [86, 196],
    [452, 36], [452, 39], [452, 42], [420, 204], [396, 66], [460, 172],
  ]) {
    rect(ctx, x, y, 3, 1, C.mark);
  }

  // moss on the ledges, vines hanging underneath
  grass(ctx, rand, 0, 150, 58);
  grass(ctx, rand, 338, 480, 52);
  grass(ctx, rand, 46, 104, 160);
  grass(ctx, rand, 382, 440, 150);
  grass(ctx, rand, 0, 120, 0);
  vines(ctx, rand, 6, 148, 92, 46);
  vines(ctx, rand, 340, 478, 82, 56);
  vines(ctx, rand, 46, 118, 18, 26);
  vines(ctx, rand, 356, 440, 15, 22);

  // the ground, with rubble and moss
  for (let x = 0; x < W; x++) {
    const top = GROUND + Math.round(Math.sin(x * 0.13) * 1.5 + rand() * 2);
    rect(ctx, x, top, 1, H - top, C.near);
  }
  for (const [x, w, h] of [[118, 14, 7], [300, 10, 5], [372, 18, 9], [140, 6, 4]]) {
    for (let i = 0; i < w; i++) rect(ctx, x + i, GROUND - Math.round(Math.sin((i / w) * Math.PI) * h), 1, h, C.near);
  }
  grass(ctx, rand, 0, W, GROUND);

  // blocks on poles
  for (const b of BLOCKS) {
    const left = b.x - b.size / 2;
    rect(ctx, b.x, b.top + b.size, 1, GROUND - b.top - b.size, C.near);
    rect(ctx, left, b.top, b.size, b.size, C.near);
    outline(ctx, left + 4, b.top + 4, b.size - 8, b.size - 8, C.nearLight);
    for (let i = 0; i < b.size * 2; i++) rect(ctx, left + rand() * b.size, b.top + rand() * b.size, 1, 1, C.nearDark);
    grass(ctx, rand, left, left + b.size, b.top);
    vines(ctx, rand, left + 2, left + b.size - 2, b.top + b.size, 10);
  }
}

export type Plant = { x: number; height: number; phase: number; speed: number };

export const PLANTS: Plant[] = (() => {
  const rand = seeded(5);
  return [150, 168, 177, 198, 226, 233, 272, 284, 302, 331, 343, 214, 250].map((x) => ({
    x,
    height: 26 + rand() * 120,
    phase: rand() * Math.PI * 2,
    speed: 0.6 + rand() * 0.8,
  }));
})();

/** a strand of glowing green plant, swaying */
export function drawPlant(ctx: Ctx, p: Plant, t: number, sway: number) {
  for (let i = 0; i < p.height; i++) {
    const frac = i / p.height;
    const off = Math.sin(t * p.speed + p.phase + i * 0.09) * (0.6 + 3 * frac) * sway;
    const x = p.x + off;
    rect(ctx, x, GROUND - i, 1, 1, frac > 0.12 ? C.plant : C.plantDark);
    if (i % 6 === 3) rect(ctx, x + (i % 12 === 3 ? 1 : -1), GROUND - i, 1, 1, C.plantDark);
  }
}

export type Bird = { cx: number; cy: number; rx: number; ry: number; a: number; b: number; p: number };

export const BIRDS: Bird[] = (() => {
  const rand = seeded(9);
  return Array.from({ length: 9 }, () => ({
    cx: 180 + rand() * 120,
    cy: 46 + rand() * 50,
    rx: 24 + rand() * 70,
    ry: 8 + rand() * 26,
    a: 0.12 + rand() * 0.18,
    b: 0.2 + rand() * 0.3,
    p: rand() * Math.PI * 2,
  }));
})();

const WINGS_UP = [[0, 0], [4, 0], [1, 1], [3, 1], [2, 2]];
const WINGS_DOWN = [[2, 0], [1, 1], [3, 1], [0, 2], [4, 2]];

export function drawBird(ctx: Ctx, bird: Bird, t: number) {
  const x = bird.cx + Math.sin(t * bird.a + bird.p) * bird.rx;
  const y = bird.cy + Math.sin(t * bird.b + bird.p * 1.3) * bird.ry;
  const frame = Math.floor(t * 6 + bird.p * 3) % 2 ? WINGS_UP : WINGS_DOWN;
  for (const [dx, dy] of frame) rect(ctx, x + dx - 2, y + dy - 1, 1, 1, C.bird);
}
