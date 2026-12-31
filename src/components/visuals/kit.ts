// Drawing kit for the visuals in ./problems. Every function returns stage HTML.
// Styles live in ProblemVisualizer.astro.

/** '' = plain, on = in focus, alt = second focus, ok = settled, bad = rejected, out = no longer relevant. */
export type State = '' | 'on' | 'alt' | 'ok' | 'bad' | 'out';
export type Value = string | number | boolean | null | undefined;
type Lookup<T> = Record<number | string, T> | ((i: number) => T | undefined | false);
type Add = (code: number, caption: string, ...views: string[]) => void;

export interface Preset {
  label: string;
  /** The answer the last step must reach; checked by `npm run check:steps`. */
  expect: unknown;
}
export interface Problem<P extends Preset = any> {
  kicker: string;
  title: string;
  intro: string;
  hook: string;
  code: string[];
  quiz: { question: string; options: string[]; answer: number; right: string; wrong: string };
  presets: P[];
  /** Calls add() once per step and returns the final answer. */
  run: (preset: P, add: Add) => unknown;
}
export const problem = <P extends Preset>(p: Problem<P>) => p;

export function buildSteps<P extends Preset>(p: Problem<P>, preset: P) {
  const steps: { code: number; caption: string; html: string }[] = [];
  const answer = p.run(preset, (code, caption, ...views) => steps.push({ code, caption, html: views.join('') }));
  return { steps, answer };
}

const esc = (v: Value) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
const look = <T>(l: Lookup<T> | undefined, i: number) => (typeof l === 'function' ? l(i) : l?.[i]) || '';
const title = (text: string) => (text ? `<p class="stepviz-label">${esc(text)}</p>` : '');
const block = (label: string, body: string) => `<div class="kit-block">${title(label)}${body}</div>`;

/** Mark each listed index with a state: at('on', 1, 2). Combine with spread. */
export const at = (state: State, ...ids: (number | string)[]) => Object.fromEntries(ids.map((i) => [i, state])) as Record<number | string, State>;
/** Tag indexes with pointer names, joining names that share an index. */
export function ptr(names: Record<string, number>) {
  const out: Record<number, string> = {};
  for (const [name, i] of Object.entries(names)) out[i] = out[i] ? `${out[i]} ${name}` : name;
  return out;
}

interface CellOptions {
  tags?: Lookup<string>;
  /** Small text inside the cell; defaults to the index. Pass false to hide it. */
  sub?: Lookup<Value> | false;
  /** Identity of each item, so reordered items slide. */
  keys?: (string | number)[];
}
export function cells(label: string, values: Value[], marks: Lookup<State> = {}, { tags, sub, keys }: CellOptions = {}) {
  const items = values.map((v, i) => {
    const small = sub === false ? '' : `<small>${esc(sub ? look(sub, i) : i)}</small>`;
    const tag = tags ? `<span class="kit-tag">${esc(look(tags, i))}</span>` : '';
    const key = keys ? ` data-key="${esc(keys[i])}"` : '';
    return `<div class="kit-col"${key}><div class="stepviz-cell is-${look(marks, i) || 'plain'}"><b>${v === '' ? '&nbsp;' : esc(v)}</b>${small}</div>${tag}</div>`;
  });
  return block(label, `<div class="kit-row">${items.join('') || '<span class="kit-empty">empty</span>'}</div>`);
}

/** Linked list: values joined by arrows. */
export function chain(label: string, values: Value[], marks: Lookup<State> = {}, { tags, keys, end = 'None' }: { tags?: Lookup<string>; keys?: (string | number)[]; end?: string } = {}) {
  const items = values.map((v, i) => {
    const key = keys ? ` data-key="${esc(keys[i])}"` : '';
    const tag = tags ? `<span class="kit-tag">${esc(look(tags, i))}</span>` : '';
    const arrow = i < values.length - 1 || end ? '<i>→</i>' : '';
    return `<div class="kit-node"${key}><div class="kit-link"><div class="stepviz-cell is-${look(marks, i) || 'plain'}"><b>${esc(v)}</b></div>${arrow}</div>${tag}</div>`;
  });
  return block(label, `<div class="kit-chain">${items.join('')}${end ? `<span class="kit-empty">${end}</span>` : ''}</div>`);
}

export function grid(
  label: string,
  rows: Value[][],
  mark: (r: number, c: number) => State | undefined | false = () => '',
  { rowHead, colHead }: { rowHead?: Value[]; colHead?: Value[] } = {},
) {
  const cols = Math.max(...rows.map((r) => r.length));
  const head = colHead ? `${rowHead ? '<span></span>' : ''}${Array.from({ length: cols }, (_, c) => `<span class="kit-head">${esc(colHead[c])}</span>`).join('')}` : '';
  const body = rows
    .map((row, r) => (rowHead ? `<span class="kit-head">${esc(rowHead[r])}</span>` : '') + Array.from({ length: cols }, (_, c) => `<div class="kit-square is-${mark(r, c) || 'plain'}">${esc(row[c])}</div>`).join(''))
    .join('');
  const size = `grid-template-columns: ${rowHead ? 'auto ' : ''}repeat(${cols}, minmax(0, 2.6rem))`;
  return block(label, `<div class="kit-grid" style="${size}">${head}${body}</div>`);
}

export function bars(label: string, heights: number[], marks: Lookup<State> = {}, { tags, water }: { tags?: Lookup<string>; water?: number[] } = {}) {
  const max = Math.max(...heights, 1);
  const items = heights.map((h, i) => {
    const wet = water?.[i] ? `<div class="kit-water" style="height: ${(water[i] / max) * 7}rem"></div>` : '';
    return `<div class="kit-barcol"><strong>${h}</strong>${wet}<div class="kit-bar is-${look(marks, i) || 'plain'}" style="height: ${(h / max) * 7}rem"></div><span class="kit-tag">${esc(tags ? look(tags, i) : i)}</span></div>`;
  });
  return block(label, `<div class="kit-bars">${items.join('')}</div>`);
}

/** Labelled values, for example vars({ best: 3, left: 0 }). */
export const vars = (values: Record<string, Value>) =>
  `<div class="kit-vars">${Object.entries(values).map(([k, v]) => `<span>${esc(k)} = <strong>${v === '' ? '""' : esc(v ?? 'None')}</strong></span>`).join('')}</div>`;

/** Key/value table, for hash maps and buckets. */
export function table(label: string, entries: [Value, Value][], hot?: Value) {
  const items = entries.map(([k, v]) => `<div class="kit-entry${k === hot ? ' is-on' : ''}"><span>${esc(k)}</span><b>${esc(v)}</b></div>`);
  return block(label, `<div class="kit-table">${items.join('') || '<span class="kit-empty">empty</span>'}</div>`);
}

/** Intervals on a shared line, one per row. */
export function spans(label: string, list: { a: number; b: number; s?: State; text?: string }[], max: number, min = 0) {
  const pct = (n: number) => ((n - min) / (max - min)) * 100;
  const rows = list.map(({ a, b, s, text }) => {
    const [name, wide] = [text ?? `${a}–${b}`, pct(b) - pct(a)];
    // A label that does not fit sits beside its bar, on the side with more room.
    const side = wide >= name.length * 3 ? '' : pct(b) > 70 ? ' is-before' : ' is-after';
    return `<div class="kit-lane"><div class="kit-span is-${s || 'plain'}${side}" style="left: ${pct(a)}%; width: ${wide}%"><span>${esc(name)}</span></div></div>`;
  });
  return block(label, `<div class="kit-lanes">${rows.join('') || '<div class="kit-lane"></div>'}</div>`);
}

const RADIUS = 17;
const node = (x: number, y: number, v: Value, state: string, tag: string, below = false) =>
  `<g class="kit-gnode is-${state || 'plain'}"><circle cx="${x}" cy="${y}" r="${RADIUS}"/><text x="${x}" y="${y + 5}">${esc(v)}</text>${tag ? `<text class="kit-gtag" x="${x}" y="${below ? y + 31 : y - 23}">${esc(tag)}</text>` : ''}</g>`;
const svg = (w: number, h: number, body: string, name: string) =>
  `<svg class="kit-svg" viewBox="0 0 ${w} ${h}" style="max-width: ${w * 1.25}px" role="img" aria-label="${name}">${body}</svg>`;

/** Binary tree in heap order: the children of i are 2i + 1 and 2i + 2; null means no node. */
export function tree(label: string, values: Value[], marks: Lookup<State> = {}, tags: Lookup<string> = {}) {
  let last = values.length - 1;
  while (last > 0 && values[last] == null) last--;
  const depth = Math.floor(Math.log2(last + 1));
  const width = Math.max(200, 2 ** depth * 46);
  const spot = (i: number) => {
    const level = Math.floor(Math.log2(i + 1));
    return [((i + 1 - 2 ** level + 0.5) / 2 ** level) * width, 38 + level * 62] as const;
  };
  let lines = '';
  let nodes = '';
  for (let i = 0; i <= last; i++) {
    if (values[i] == null) continue;
    const [x, y] = spot(i);
    if (i > 0) {
      const [px, py] = spot((i - 1) >> 1);
      lines += `<line x1="${px}" y1="${py}" x2="${x}" y2="${y}"/>`;
    }
    nodes += node(x, y, values[i], look(marks, i), look(tags, i));
  }
  return block(label, svg(width, 62 + depth * 62, `<g>${lines}</g><g>${nodes}</g>`, label || 'Binary tree'));
}

export interface GraphShape {
  /** name: [x, y], in units of 10 px. */
  nodes: Record<string, [number, number]>;
  edges: [Value, Value, Value?][];
  directed?: boolean;
}
export function graph(label: string, { nodes, edges, directed }: GraphShape, marks: Record<string, State> = {}, { tags = {}, links = {} }: { tags?: Record<string, Value>; links?: Record<number, State> } = {}) {
  const xs = Object.values(nodes);
  const w = Math.max(...xs.map((p) => p[0])) * 10 + 26;
  const bottom = Math.max(...xs.map((p) => p[1]));
  // Edges reach the bottom row from above, so its tags go below the nodes.
  const rows = bottom > Math.min(...xs.map((p) => p[1]));
  const h = bottom * 10 + (rows ? 36 : 26);
  const lines = edges
    .map(([a, b, weight], i) => {
      const [x1, y1] = nodes[String(a)].map((n) => n * 10);
      const [x2, y2] = nodes[String(b)].map((n) => n * 10);
      const d = Math.hypot(x2 - x1, y2 - y1) || 1;
      const [ux, uy] = [(x2 - x1) / d, (y2 - y1) / d];
      const gap = RADIUS + (directed ? 5 : 0);
      const text = weight === undefined ? '' : `<text class="kit-weight" x="${(x1 + x2) / 2 - uy * 10}" y="${(y1 + y2) / 2 + ux * 10 + 4}">${esc(weight)}</text>`;
      return `<g class="kit-edge is-${links[i] || 'plain'}"><line x1="${x1 + ux * RADIUS}" y1="${y1 + uy * RADIUS}" x2="${x2 - ux * gap}" y2="${y2 - uy * gap}"${directed ? ' marker-end="url(#kit-arrow)"' : ''}/>${text}</g>`;
    })
    .join('');
  const dots = Object.entries(nodes).map(([id, [x, y]]) => node(x * 10, y * 10, id, marks[id] ?? '', tags[id] === undefined ? '' : String(tags[id]), rows && y === bottom)).join('');
  const defs = '<defs><marker id="kit-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto"><path d="M0 0 L10 5 L0 10 z"/></marker></defs>';
  return block(label, svg(w, h, `${defs}<g>${lines}</g><g>${dots}</g>`, label || 'Graph'));
}

/** Calls made on a class, newest last. */
export const calls = (list: string[]) =>
  block('calls', `<div class="kit-calls">${list.slice(-5).map((c, i, a) => `<code class="${i === a.length - 1 ? 'is-on' : ''}">${esc(c)}</code>`).join('') || '<span class="kit-empty">none yet</span>'}</div>`);
