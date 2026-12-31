import { problem, vars, spans, type State } from '../kit.ts';

export default problem({
  kicker: 'Greedy intervals',
  title: 'Which one leaves the most room?',
  intro: 'Sorted by <strong>end</strong>. Keep an interval if it starts once the last kept one is over.',
  hook: "Keep whatever ends first.",
  code: ['sort intervals by end', 'free_from = -inf', 'for start, end in intervals:', '    if start >= free_from: free_from = end  # keep', '    else: removed += 1', 'return removed'],
  quiz: { question: 'Why not sort by start?', options: ['It is slower', 'An early one may last all day', 'No reason'], answer: 1, right: 'Correct. [1, 100] starts first and blocks everything else.', wrong: 'Not quite. Think of an interval that starts first and never seems to end.' },
  presets: [
    { label: 'one too many', list: [[1, 2], [2, 3], [3, 4], [1, 3]], expect: 1 },
    { label: 'one long day', list: [[1, 10], [2, 4], [4, 6], [5, 8]], expect: 2 },
    { label: 'all the same', list: [[1, 2], [1, 2], [1, 2]], expect: 2 },
  ],
  run({ list }: { list: [number, number][] }, add) {
    const s = [...list].sort((x, y) => x[1] - y[1]);
    const max = Math.max(...s.map((x) => x[1])) + 1;
    const st: State[] = s.map(() => '');
    let free = -Infinity, removed = 0;
    const draw = (i = -1, m: State = 'on') => [spans('sorted by end', s.map(([a, b], k) => ({ a, b, s: k === i ? m : st[k] })), max), vars({ free_from: free === -Infinity ? '−∞' : free, removed })];
    add(0, 'Sort by end: whatever is over first comes first.', ...draw());
    s.forEach(([a, b], i) => {
      if (a >= free) { const old = free; free = b; add(3, `${a}–${b} ${old === -Infinity ? 'ends first of all' : `starts at or after ${old}`}. Keep it. Free from ${b}.`, ...draw(i)); st[i] = 'ok'; }
      else { removed++; add(4, `${a}–${b} starts before ${free}. Remove it.`, ...draw(i, 'bad')); st[i] = 'out'; }
    });
    add(5, `${removed} removed, ${s.length - removed} kept.`, ...draw());
    return removed;
  },
});
