import { problem, at, grid, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Hash map of points',
  title: 'Which corner decides the rest?',
  intro: 'Choose the <strong>opposite corner</strong>. The other two follow from it, so just look them up.',
  hook: "The opposite corner decides the square.",
  code: ['add(point): points[point] += 1', 'count((x, y)):', '    for each stored point (a, b):', '        if abs(a - x) == abs(b - y) != 0:', '            total += times(a, b) * times(x, b) * times(a, y)', '    return total'],
  quiz: { question: 'The query is (1, 1), the opposite corner (4, 4). What do you look up?', options: ['(1, 4) and (4, 1)', '(2, 2) and (3, 3)', '(4, 4) again'], answer: 0, right: 'Correct. The x of one and the y of the other.', wrong: 'Not quite. The other corners share one coordinate with each of the two.' },
  presets: [
    { label: 'two squares', pts: [[1, 1], [4, 1], [1, 4], [2, 4], [4, 2], [2, 2]], q: [4, 4], expect: 2 },
    { label: 'corner missing', pts: [[1, 1], [4, 1], [2, 3]], q: [4, 4], expect: 0 },
    { label: 'a duplicate', pts: [[1, 1], [3, 1], [3, 1], [1, 3]], q: [3, 3], expect: 2 },
  ],
  run({ pts, q }: { pts: [number, number][]; q: [number, number] }, add) {
    const [x, y] = q;
    const times = (a: number, b: number) => pts.filter((p) => p[0] === a && p[1] === b).length;
    const uniq = pts.filter((p, i) => pts.findIndex((o) => o[0] === p[0] && o[1] === p[1]) === i);
    let total = 0;
    const draw = (m: Record<string, State> = {}) => [grid('points (a number means stored that many times)', Array.from({ length: 5 }, (_, r) => Array.from({ length: 5 }, (_, c) => { const t = times(c, 4 - r); return c === x && 4 - r === y ? '?' : t || ''; })), (r, c) => (c === x && 4 - r === y ? 'on' : m[`${c},${4 - r}`] ?? ''), { rowHead: [4, 3, 2, 1, 0], colHead: [0, 1, 2, 3, 4] }), vars({ total })];
    add(1, `How many squares have (${q}) as a corner? x goes across, y goes up.`, ...draw());
    for (const [a, b] of uniq) {
      if (Math.abs(a - x) !== Math.abs(b - y) || a === x) { add(3, `(${a}, ${b}) is not on a diagonal of the query. It can't be the opposite corner.`, ...draw(at('out', `${a},${b}`))); continue; }
      const n = times(a, b), u = times(x, b), v = times(a, y), k = n * u * v;
      total += k;
      add(4, k ? `(${a}, ${b}) is opposite. (${x}, ${b}) and (${a}, ${y}) are there too: ${n} × ${u} × ${v} = ${k}.` : `(${a}, ${b}) is opposite, but ${!u ? `(${x}, ${b})` : `(${a}, ${y})`} is missing.`, ...draw({ ...at('alt', `${a},${b}`), ...at(u ? 'ok' : 'bad', `${x},${b}`), ...at(v ? 'ok' : 'bad', `${a},${y}`) }));
    }
    add(5, `${total} square${total === 1 ? '' : 's'}.`, ...draw());
    return total;
  },
});
