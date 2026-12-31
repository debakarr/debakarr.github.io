import { problem, grid, vars } from '../kit.ts';

export default problem({
  kicker: 'Multi-source BFS',
  title: 'Who rots in the next minute?',
  intro: 'All rotten oranges spread <strong>at the same time</strong>. One round is one minute.',
  hook: "All sources at once, one round per minute.",
  code: ['rotten = all 2s; fresh = number of 1s', 'while rotten and fresh:', '    minutes += 1', '    infect the fresh neighbours; fresh -= 1 for each', '    rotten = the newly infected ones', 'return minutes if fresh == 0 else -1'],
  quiz: { question: 'There is no fresh orange at the start. What is the answer?', options: ['0', '-1', '1'], answer: 0, right: 'Correct. Nothing has to happen, so no time passes.', wrong: 'Not quite. How many minutes until none is fresh?' },
  presets: [
    { label: '4 minutes', g: ['211', '110', '011'], expect: 4 },
    { label: 'two sources', g: ['2111', '1111', '1112'], expect: 2 },
    { label: 'out of reach', g: ['210', '101', '011'], expect: -1 },
  ],
  run({ g }: { g: string[] }, add) {
    const a = g.map((r) => [...r].map(Number));
    const when = a.map((r) => r.map((v) => (v === 2 ? 0 : -1)));
    let rot = a.flatMap((r, y) => r.flatMap((v, x) => (v === 2 ? [[y, x]] : [])));
    let fresh = a.flat().filter((v) => v === 1).length, min = 0;
    const draw = () => [grid('minute of rotting (🍊 = still fresh)', a.map((r, y) => r.map((v, x) => (v === 0 ? '' : v === 1 ? '🍊' : when[y][x]))), (y, x) => (a[y][x] === 0 ? 'out' : a[y][x] === 1 ? 'ok' : when[y][x] === min ? 'on' : 'alt')), vars({ minutes: min, fresh })];
    add(0, `${rot.length} rotten at the start, ${fresh} fresh.`, ...draw());
    while (rot.length && fresh) {
      min++;
      const next: number[][] = [];
      for (const [r, c] of rot) for (const [y, x] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) if (a[y]?.[x] === 1) { a[y][x] = 2; when[y][x] = min; fresh--; next.push([y, x]); }
      rot = next;
      add(3, next.length ? `Minute ${min}: ${next.length} more rot${next.length === 1 ? 's' : ''}.` : `Minute ${min}: nobody has a fresh neighbour.`, ...draw());
    }
    add(5, fresh ? `${fresh} can never be reached. Return -1.` : `None is fresh any more, after ${min} minutes.`, ...draw());
    return fresh ? -1 : min;
  },
});
