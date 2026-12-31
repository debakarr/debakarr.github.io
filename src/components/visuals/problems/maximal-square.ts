import { problem, grid, vars, type Value } from '../kit.ts';

export default problem({
  kicker: 'Dynamic programming',
  title: 'How large is the square that ends here?',
  intro: 'Side = 1 + the <strong>smallest</strong> of above, left and diagonal.',
  hook: "Smallest of three neighbours, plus one.",
  code: ['side = grid of zeros', 'for every cell:', '    if it is "1":', '        side = 1 + min(above, left, diagonal)', '    best = max(best, side)', 'return best * best'],
  quiz: { question: 'Above 3, left 1, diagonal 3. Which side?', options: ['4', '2', '1'], answer: 1, right: 'Correct. The weakest neighbour sets the limit.', wrong: 'Not quite. Take the smallest of the three.' },
  presets: [
    { label: '3 × 4', m: [[1, 0, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1]], expect: 4 },
    { label: 'all ones', m: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], expect: 9 },
    { label: 'a hole', m: [[1, 1, 1], [1, 0, 1], [1, 1, 1]], expect: 1 },
  ],
  run({ m }: { m: number[][] }, add) {
    const s: Value[][] = m.map((r) => r.map(() => ''));
    let best = 0, end: [number, number] = [-9, -9];
    const draw = (r = -9, c = -9, near = false) => [`<div class="kit-pair">${grid('grid', m, (y, x) => (y <= end[0] && y > end[0] - best && x <= end[1] && x > end[1] - best ? 'ok' : y === r && x === c ? 'on' : m[y][x] ? '' : 'out'))}${grid('side', s, (y, x) => (y === r && x === c ? 'on' : near && y >= r - 1 && y <= r && x >= c - 1 && x <= c ? 'alt' : ''))}</div>`, vars({ best })];
    add(0, 'Each cell is the bottom right corner of a square. How large can it be?', ...draw());
    m.forEach((row, r) => row.forEach((v, c) => {
      if (!v) { s[r][c] = 0; add(2, `Row ${r}, column ${c} is a 0. No square ends here.`, ...draw(r, c)); return; }
      const [u, l, d] = [+(s[r - 1]?.[c] ?? 0), +(s[r]?.[c - 1] ?? 0), +(s[r - 1]?.[c - 1] ?? 0)];
      const k = 1 + Math.min(u, l, d);
      s[r][c] = k;
      if (k > best) { best = k; end = [r, c]; }
      add(3, `Row ${r}, column ${c}: 1 + min(${u}, ${l}, ${d}) = ${k}.`, ...draw(r, c, true));
    }));
    add(5, `The largest side is ${best}, so the area is ${best * best}.`, ...draw());
    return best * best;
  },
});
