/**
 * Sets a short question as large as a box allows. It tries every way of breaking the words into lines, keeps the
 * lines tight, and measures the real ink of each line, so a descender never lands on an ascender below it: a line
 * that would collide is moved sideways first (to the other margin if possible), and the lines open up only when
 * nothing else helps. Works for any text the owner writes; nothing here knows the seven questions.
 */
export interface SetLine {
  text: string;
  /** Left edge of the line's box and its baseline, in em from the top left of the ink. */
  x: number;
  y: number;
}
export interface Setting {
  /** Font size in px. */
  size: number;
  lines: SetLine[];
  /** Ink height in em. */
  height: number;
}

const EM = 100; // measuring size in px
const STEP = 2; // px per column of a profile
const PAD = 40;
const TIGHT = 0.8; // the closest two baselines may stand, in em
const CLEAR = 0.045; // clear space between two lines' ink, in em

interface Profile {
  left: number; // ink edges, in em from the pen position
  right: number;
  up: number;
  down: number;
  /** Per column from the ink's left edge: ink above and below the baseline, in em (0 = none). */
  above: number[];
  below: number[];
}

let canvas: CanvasRenderingContext2D | null = null;
const cache = new Map<string, Profile>();

/** One letter's ink per px column, from PAD px left of the pen: [above, below] the baseline, in em. Drawn once. */
const letters = new Map<string, [number[], number[]]>();
function letter(c: CanvasRenderingContext2D, ch: string, font: string): [number[], number[]] {
  const key = `${font}|${ch}`;
  const had = letters.get(key);
  if (had) return had;
  const width = Math.ceil(c.measureText(ch).width + PAD * 2);
  const base = Math.round(EM * 1.1);
  const height = Math.round(EM * 1.6);
  c.canvas.width = width;
  c.canvas.height = height;
  c.font = font;
  c.textBaseline = 'alphabetic';
  c.fillText(ch, PAD, base);
  const { data } = c.getImageData(0, 0, width, height);
  const above = new Array<number>(width).fill(0);
  const below = new Array<number>(width).fill(0);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] < 90) continue;
      const d = (base - y) / EM;
      if (d > above[x]) above[x] = d;
      if (-d > below[x]) below[x] = -d;
    }
  }
  letters.set(key, [above, below]);
  return [above, below];
}

/** Letters measured before the font arrived are the fallback's: forget them once, so the next setting measures again. */
let forgotten = false;
export function forgetLetters(): void {
  if (forgotten) return;
  forgotten = true;
  letters.clear();
  cache.clear();
}

function profile(text: string, family: string, tracking: number): Profile {
  const key = `${family}|${tracking}|${text}`;
  const had = cache.get(key);
  if (had) return had;
  canvas ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const c = canvas!;
  const font = `400 ${EM}px ${family}`;
  c.font = font;
  // Letter by letter, so tracking and kerning are right in browsers without canvas letterSpacing.
  const chars = [...text];
  const pens = chars.map((ch, i) => c.measureText(chars.slice(0, i + 1).join('')).width - c.measureText(ch).width + i * tracking * EM);
  const width = Math.ceil(c.measureText(text).width + PAD * 2);
  const cols = Math.ceil(width / STEP);
  const above = new Array<number>(cols).fill(0);
  const below = new Array<number>(cols).fill(0);
  chars.forEach((ch, i) => {
    const [up, down] = letter(c, ch, font);
    for (let x = 0; x < up.length; x++) {
      if (!up[x] && !down[x]) continue;
      const col = Math.floor((x + pens[i]) / STEP);
      if (col < 0 || col >= cols) continue;
      if (up[x] > above[col]) above[col] = up[x];
      if (down[x] > below[col]) below[col] = down[x];
    }
  });
  let first = above.findIndex((v, i) => v > 0 || below[i] > 0);
  let last = cols - 1;
  while (last > 0 && !above[last] && !below[last]) last--;
  if (first < 0) [first, last] = [Math.floor(PAD / STEP), Math.floor((width - PAD) / STEP)];
  const p: Profile = {
    left: (first * STEP - PAD) / EM,
    right: ((last + 1) * STEP - PAD) / EM,
    up: Math.max(0.1, ...above),
    down: Math.max(0, ...below),
    above: above.slice(first, last + 1),
    below: below.slice(first, last + 1),
  };
  cache.set(key, p);
  return p;
}

/** The closest these two lines may stand when their ink starts at xa and xb (em). */
function leading(a: Profile, xa: number, b: Profile, xb: number): number {
  const shift = Math.round(((xb - xa) * EM) / STEP);
  const side = Math.round((CLEAR * EM) / STEP);
  let need = TIGHT;
  for (let i = 0; i < a.below.length; i++) {
    const down = a.below[i];
    if (down <= 0.02) continue;
    for (let s = -side; s <= side; s++) {
      const up = b.above[i - shift + s];
      if (up && down + up + CLEAR > need) need = down + up + CLEAR;
    }
  }
  return need;
}

export function typeset(text: string, box: { width: number; height: number }, family: string, tracking = 0, maxSize = Infinity): Setting | null {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (!words.length || box.width < 40 || box.height < 40) return null;
  // A long question: its shortest neighbours stay together, so there are never more than 11 units to break.
  while (words.length > 11) {
    let at = 0;
    for (let i = 1; i < words.length - 1; i++) if (words[i].length + words[i + 1].length < words[at].length + words[at + 1].length) at = i;
    words.splice(at, 2, `${words[at]} ${words[at + 1]}`);
  }
  const n = words.length;

  const options: { parts: Profile[]; texts: string[]; best: number }[] = [];
  for (let mask = 0; mask < 1 << (n - 1); mask++) {
    const texts: string[] = [words[0]];
    for (let i = 1; i < n; i++) {
      if ((mask >> (i - 1)) & 1) texts.push(words[i]);
      else texts[texts.length - 1] += ` ${words[i]}`;
    }
    if (texts.length > 7) continue;
    const parts = texts.map((t) => profile(t, family, tracking));
    const wide = Math.max(...parts.map((p) => p.right - p.left));
    const tall = parts[0].up + TIGHT * (parts.length - 1) + parts[parts.length - 1].down;
    options.push({ parts, texts, best: Math.min(box.width / wide, box.height / tall, maxSize) });
  }
  options.sort((a, b) => b.best - a.best || b.texts.length - a.texts.length);

  let win: (Setting & { score: number }) | null = null;
  for (const o of options) {
    if (win && o.best <= win.score) break;
    const { parts, texts } = o;
    const wide = Math.max(...parts.map((p) => p.right - p.left));
    // Room to move sideways, first at the size we hope for.
    const room = Math.max(wide, Math.min(box.width / o.best, wide * 1.6));
    const at = parts.map((p) => {
      const free = room - (p.right - p.left);
      const list = [0];
      // A step smaller than half an em would look like a mistake.
      if (free > 0.5) list.push(free);
      if (free > 1) list.push(free / 2);
      for (let x = 0.6; x < free - 0.1; x += 0.2) list.push(x);
      return list;
    });
    // Cheapest path through the lines: tight leading first, then as few moved lines as possible.
    const cost = (k: number) => (k === 0 ? 0 : k === 1 ? 0.05 : k === 2 ? 0.1 : 0.12);
    let row = at[0].map((_, k) => ({ sum: k === 0 ? 0 : 0.09 + cost(k), from: -1 }));
    const trail = [row];
    for (let i = 1; i < parts.length; i++) {
      row = at[i].map((xb, k) => {
        let sum = Infinity;
        let from = 0;
        at[i - 1].forEach((xa, j) => {
          const s = trail[i - 1][j].sum + (leading(parts[i - 1], xa, parts[i], xb) - TIGHT) * 3 + cost(k);
          if (s < sum) [sum, from] = [s, j];
        });
        return { sum, from };
      });
      trail.push(row);
    }
    let k = row.reduce((m, r, i) => (r.sum < row[m].sum ? i : m), 0);
    const xs: number[] = [];
    for (let i = parts.length - 1; i >= 0; i--) {
      xs[i] = at[i][k];
      k = trail[i][k].from;
    }
    // One leading for the whole question: the widest gap any pair needs.
    let lead = TIGHT;
    for (let i = 1; i < parts.length; i++) lead = Math.max(lead, leading(parts[i - 1], xs[i - 1], parts[i], xs[i]));
    const height = parts[0].up + lead * (parts.length - 1) + parts[parts.length - 1].down;
    const width = Math.max(...parts.map((p, i) => xs[i] + p.right - p.left));
    const size = Math.min(box.width / width, box.height / height, maxSize);
    // A line moved to the other margin stays at the margin at the final size.
    const free = box.width / size;
    const lines = parts.map((p, i) => {
      const w = p.right - p.left;
      const flush = xs[i] > 0 && Math.abs(xs[i] - (room - w)) < 0.001;
      return { text: texts[i], x: (flush ? free - w : xs[i]) - p.left, y: parts[0].up + lead * i };
    });
    const safe = parts.every((p, i) => i === 0 || leading(parts[i - 1], lines[i - 1].x + parts[i - 1].left, p, lines[i].x + p.left) <= lead + 0.001);
    const settled = safe ? lines : parts.map((p, i) => ({ text: texts[i], x: xs[i] - p.left, y: parts[0].up + lead * i }));
    // Slightly smaller but tight beats larger with its lines apart.
    const score = size * (1 - 0.012 * xs.filter((x) => x > 0).length - 0.4 * (lead - TIGHT));
    if (!win || score > win.score) win = { size, lines: settled, height, score };
  }
  return win && { size: win.size, lines: win.lines, height: win.height };
}

/** How far below a zero-height line box the browser puts the baseline, in em (half-leading of a line-height of 0). */
export function baselineShift(family: string): number {
  const ctx = document.createElement('canvas').getContext('2d');
  if (!ctx) return 0.3;
  ctx.font = `100px ${family}`;
  const m = ctx.measureText('H');
  return (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 200;
}
