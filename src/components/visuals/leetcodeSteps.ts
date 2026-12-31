// Step builders for the visuals built on StepPlayer.astro. Pure functions, no
// DOM: `npm run check:steps` checks each preset's final answer.
import type { Step } from './stepPlayer';

// 704. Binary Search
export const searchPresets = [
  { label: 'find 9', nums: [-1, 0, 3, 5, 9, 12, 15, 20], target: 9 },
  { label: 'find 2 (missing)', nums: [-1, 0, 3, 5, 9, 12, 15, 20], target: 2 },
  { label: 'find 20 (last)', nums: [-1, 0, 3, 5, 9, 12, 15, 20], target: 20 },
];
export interface SearchStep extends Step {
  lo: number;
  hi: number;
  mid: number | null;
  answer: number | null;
}
export function searchSteps({ nums, target }: { nums: number[]; target: number }): SearchStep[] {
  let lo = 0;
  let hi = nums.length - 1;
  const out: SearchStep[] = [
    { lo, hi, mid: null, answer: null, code: 0, caption: `${target} could be anywhere in all ${nums.length} numbers.` },
  ];
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const value = nums[mid];
    out.push({ lo, hi, mid, answer: null, code: 2, caption: `Look at the middle: nums[${mid}] = ${value}.` });
    if (value === target) {
      out.push({ lo, hi, mid, answer: mid, code: 3, caption: `${value} is the target. Return index ${mid}.` });
      return out;
    }
    if (value < target) {
      lo = mid + 1;
      out.push({ lo, hi, mid: null, answer: null, code: 4, caption: `${value} < ${target}, so drop index ${mid} and everything left of it. lo = ${lo}.` });
    } else {
      hi = mid - 1;
      out.push({ lo, hi, mid: null, answer: null, code: 5, caption: `${value} > ${target}, so drop index ${mid} and everything right of it. hi = ${hi}.` });
    }
  }
  out.push({ lo, hi, mid: null, answer: -1, code: 6, caption: `lo (${lo}) passed hi (${hi}). No candidates left, so return -1.` });
  return out;
}

// 20. Valid Parentheses
export const bracketPresets = [
  { label: '{[()]}', s: '{[()]}' },
  { label: '([)]', s: '([)]' },
  { label: '((', s: '((' },
  { label: ')', s: ')' },
];
export interface BracketStep extends Step {
  i: number;
  stack: string[];
  /** Outcome of the current character. */
  mark: 'on' | 'ok' | 'bad';
  answer: boolean | null;
}
const OPENER: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
export function bracketSteps({ s }: { s: string }): BracketStep[] {
  const stack: string[] = [];
  const out: BracketStep[] = [];
  const add = (i: number, code: number, mark: BracketStep['mark'], caption: string, answer: boolean | null = null) =>
    out.push({ i, stack: [...stack], code, mark, caption, answer });

  add(-1, 0, 'on', 'Start with an empty stack: nothing is waiting to be closed.');
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (!(ch in OPENER)) {
      stack.push(ch);
      add(i, 5, 'on', `${ch} opens. Push it: it is now the first one that must close.`);
      continue;
    }
    const top = stack[stack.length - 1];
    const need = OPENER[ch];
    if (top !== need) {
      add(i, 4, 'bad', top ? `${ch} needs ${need} on top, but the top is ${top}. Return False.` : `${ch} needs ${need}, but the stack is empty. Return False.`, false);
      return out;
    }
    add(i, 3, 'on', `${ch} closes. It needs ${need} on top, and ${need} is there.`);
    stack.pop();
    add(i, 3, 'ok', `Pop ${need}. That pair is settled.`);
  }
  const answer = stack.length === 0;
  add(s.length, 6, answer ? 'ok' : 'bad', answer ? 'The stack is empty, so everything closed. Return True.' : `The string ended with ${stack.join(' ')} still open. Return False.`, answer);
  return out;
}

// 200. Number of Islands
export const islandPresets = [
  { label: '3 islands', grid: ['11000', '11000', '00100', '00011'] },
  { label: 'one winding island', grid: ['11111', '00001', '11111', '10000'] },
  { label: 'diagonals', grid: ['10001', '01010', '00100'] },
];
export interface IslandStep extends Step {
  /** 0 = not seen; otherwise the number of the island the cell belongs to. */
  seen: number[][];
  queue: [number, number][];
  current: [number, number] | null;
  count: number;
}
export function islandSteps({ grid }: { grid: string[] }): IslandStep[] {
  const rows = grid.length;
  const cols = grid[0].length;
  const seen = grid.map((row) => [...row].map(() => 0));
  let queue: [number, number][] = [];
  let count = 0;
  const out: IslandStep[] = [];
  const add = (code: number, current: IslandStep['current'], caption: string) =>
    out.push({ code, current, caption, count, queue: [...queue], seen: seen.map((row) => [...row]) });

  add(0, null, 'Scan the grid row by row, looking for land we have not seen.');
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== '1' || seen[r][c]) continue;
      count++;
      seen[r][c] = count;
      queue = [[r, c]];
      add(2, [r, c], `New land at row ${r}, column ${c}. Island number ${count}. Flood it.`);
      while (queue.length) {
        const [y, x] = queue.shift()!;
        let found = 0;
        for (const [ny, nx] of [[y + 1, x], [y - 1, x], [y, x + 1], [y, x - 1]]) {
          if (grid[ny]?.[nx] === '1' && !seen[ny][nx]) {
            seen[ny][nx] = count;
            queue.push([ny, nx]);
            found++;
          }
        }
        add(4, [y, x], found ? `From (${y}, ${x}) the flood reaches ${found} new land cell${found > 1 ? 's' : ''}.` : `(${y}, ${x}) has no new land next to it.`);
      }
    }
  }
  add(5, null, `Scan finished. We started ${count} flood${count === 1 ? '' : 's'}, so there ${count === 1 ? 'is 1 island' : `are ${count} islands`}.`);
  return out;
}

// 56. Merge Intervals
export type Interval = [number, number];
export const intervalPresets: { label: string; intervals: Interval[] }[] = [
  { label: 'unsorted', intervals: [[8, 10], [1, 3], [15, 18], [2, 6]] },
  { label: 'touching', intervals: [[1, 4], [4, 5]] },
  { label: 'swallowed', intervals: [[1, 9], [2, 4], [6, 12], [14, 16]] },
];
export interface IntervalStep extends Step {
  intervals: Interval[];
  merged: Interval[];
  i: number;
}
export function intervalSteps(preset: { intervals: Interval[] }): IntervalStep[] {
  const intervals = [...preset.intervals].sort((a, b) => a[0] - b[0]);
  const merged: Interval[] = [];
  const out: IntervalStep[] = [
    { intervals: preset.intervals, merged: [], i: -1, code: 0, caption: 'The input order. Overlaps are hard to spot like this.' },
  ];
  const add = (i: number, code: number, caption: string) =>
    out.push({ intervals, merged: merged.map(([a, b]) => [a, b]), i, code, caption });

  add(-1, 0, 'Sort by start. Now anything that overlaps sits next to each other.');
  intervals.forEach(([start, end], i) => {
    const last = merged[merged.length - 1];
    if (last && start <= last[1]) {
      const before = last[1];
      last[1] = Math.max(before, end);
      add(i, 4, last[1] === before
        ? `${start} ≤ ${before}, so [${start}, ${end}] overlaps. It ends inside, so the bar stays at ${before}.`
        : `${start} ≤ ${before}, so [${start}, ${end}] overlaps. Stretch the end from ${before} to ${end}.`);
    } else {
      merged.push([start, end]);
      add(i, 5, last ? `${start} > ${last[1]}: a gap. [${start}, ${end}] starts a new bar.` : `Nothing to merge with yet, so [${start}, ${end}] starts the first bar.`);
    }
  });
  add(intervals.length, 6, `Done. ${intervals.length} intervals became ${merged.length}.`);
  return out;
}

// 70. Climbing Stairs
export const stairPresets = [
  { label: 'n = 5', n: 5 },
  { label: 'n = 8', n: 8 },
  { label: 'n = 1', n: 1 },
];
export interface StairStep extends Step {
  /** ways[k] = ways to reach step k, for the steps worked out so far. */
  ways: number[];
  /** The steps being added together. */
  from: number[];
}
export function stairSteps({ n }: { n: number }): StairStep[] {
  const ways = [1, 1];
  const out: StairStep[] = [
    { ways: [...ways], from: [], code: 0, caption: 'One way to stay on the ground (step 0), one way to reach step 1.' },
  ];
  for (let k = 2; k <= n; k++) {
    ways.push(ways[k - 1] + ways[k - 2]);
    out.push({
      ways: [...ways],
      from: [k - 2, k - 1],
      code: 2,
      caption: `The last hop onto step ${k} came from step ${k - 1} or ${k - 2}: ${ways[k - 1]} + ${ways[k - 2]} = ${ways[k]} ways.`,
    });
  }
  out.push({ ways: [...ways], from: [], code: 3, caption: `Step ${n} is the top: ${ways[n]} way${ways[n] === 1 ? '' : 's'}.` });
  return out;
}

// 141. Linked List Cycle. `pos` is the index the tail links back to, or -1.
export const cyclePresets = [
  { label: 'loops to 2', values: [3, 2, 0, -4], pos: 1 },
  { label: 'long tail', values: [1, 2, 3, 4, 5, 6], pos: 3 },
  { label: 'no loop', values: [1, 2, 3, 4, 5], pos: -1 },
];
export interface CycleStep extends Step {
  /** Node indexes; values.length stands for None. */
  slow: number;
  fast: number;
  answer: boolean | null;
}
export function cycleSteps({ values, pos }: { values: number[]; pos: number }): CycleStep[] {
  const end = values.length;
  const next = (i: number) => (i < end - 1 ? i + 1 : pos >= 0 ? pos : end);
  let slow = 0;
  let fast = 0;
  const out: CycleStep[] = [
    { slow, fast, answer: null, code: 0, caption: 'Both runners start at the head.' },
  ];
  while (fast !== end && next(fast) !== end) {
    slow = next(slow);
    fast = next(next(fast));
    out.push({
      slow, fast, answer: null, code: 2,
      caption: `Slow takes one step to ${values[slow]}. Fast takes two, to ${fast === end ? 'None' : values[fast]}.`,
    });
    if (slow === fast) {
      out.push({ slow, fast, answer: true, code: 3, caption: `Both stand on ${values[slow]}. Fast can only be caught inside a loop, so return True.` });
      return out;
    }
  }
  out.push({ slow, fast, answer: false, code: 4, caption: 'Fast has run out of list. A loop has no end, so return False.' });
  return out;
}
