import { problem, grid, table, type State } from '../kit.ts';

export default problem({
  kicker: 'Heap of size k',
  title: 'Is it closer than the worst of the best?',
  intro: 'Keep the <strong>k closest</strong>. A new point has to beat only the farthest of them.',
  hook: "Keep k, throw out the farthest.",
  code: ['best = []  # max-heap by distance', 'for x, y in points:', '    distance = x * x + y * y', '    if len(best) < k: push', '    else: push, then remove the farthest', 'return the points in best'],
  quiz: { question: 'Why leave out the square root?', options: ['The order stays the same', 'It gives whole numbers only', 'Python has none'], answer: 0, right: 'Correct. If a < b, then √a < √b as well.', wrong: 'Not quite. We only compare. Does the root change who is closer?' },
  presets: [
    { label: 'k = 2', pts: [[3, 3], [5, -1], [-2, 4], [1, 2]], k: 2, expect: [[3, 3], [1, 2]] },
    { label: 'k = 1', pts: [[4, 1], [-2, 2], [0, 5]], k: 1, expect: [[-2, 2]] },
  ],
  run({ pts, k }: { pts: [number, number][]; k: number }, add) {
    let best: number[] = [];
    const d = (i: number) => pts[i][0] ** 2 + pts[i][1] ** 2;
    const name = (i: number) => `(${pts[i]})`;
    const draw = (i: number, m: State = 'on') => [grid('map, + is the origin', Array.from({ length: 11 }, (_, r) => Array.from({ length: 11 }, (_, c) => { const y = 5 - r, x = c - 5; return x === 0 && y === 0 ? '+' : pts.some((p) => p[0] === x && p[1] === y) ? '●' : ''; })), (r, c) => { const j = pts.findIndex((p) => p[0] === c - 5 && p[1] === 5 - r); return j < 0 ? '' : j === i ? m : best.includes(j) ? 'ok' : j < i ? 'out' : 'alt'; }), table('kept: point and squared distance', best.map((j) => [name(j), d(j)]))];
    add(0, `Nothing kept yet. There is room for ${k}.`, ...draw(-1));
    pts.forEach((_, i) => {
      const full = best.length === k;
      best = [...best, i].sort((a, b) => d(b) - d(a));
      if (!full) { add(3, `${name(i)}: squared distance ${d(i)}. There is room, so keep it.`, ...draw(i)); return; }
      const gone = best.shift()!;
      add(4, gone === i ? `${name(i)}: ${d(i)} is not closer than the ones we have. It goes.` : `${name(i)}: ${d(i)} beats the farthest, ${name(gone)} with ${d(gone)}. That one goes.`, ...draw(i, gone === i ? 'bad' : 'on'));
    });
    add(5, `The ${k} closest: ${best.map(name).join(' and ')}.`, ...draw(pts.length));
    return best.map((i) => pts[i]);
  },
});
