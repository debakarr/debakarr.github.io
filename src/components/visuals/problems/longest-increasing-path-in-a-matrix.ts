import { problem, grid, vars } from '../kit.ts';

export default problem({
  kicker: 'DFS with memory',
  title: 'What do the larger neighbours say?',
  intro: 'Longest path from a cell = 1 + the best answer of its <strong>larger neighbours</strong>.',
  hook: "Ask the larger neighbours, remember the answer.",
  code: ['@lru_cache', 'def longest(r, c):', '    for each larger neighbour: best = max(best, longest(y, x))', '    return best + 1', 'return max(longest(r, c) for every cell)'],
  quiz: { question: 'Why is no visited set needed?', options: ['The numbers always rise', 'The grid is small', 'The cache does it'], answer: 0, right: 'Correct. To come back, the numbers would have to fall at some point.', wrong: 'Not quite. Could a rising path return to where it began?' },
  presets: [
    { label: '3 × 3', m: [[9, 9, 4], [6, 6, 8], [2, 1, 1]], expect: 4 },
    { label: 'all equal', m: [[5, 5], [5, 5]], expect: 1 },
    { label: 'a spiral', m: [[1, 2, 3], [6, 5, 4]], expect: 6 },
  ],
  run({ m }: { m: number[][] }, add) {
    const len: (number | string)[][] = m.map((r) => r.map(() => ''));
    let best = 0;
    const open: string[] = [];
    const draw = (r = -1, c = -1, nb: string[] = []) => [`<div class="kit-pair">${grid('numbers', m, (y, x) => (y === r && x === c ? 'on' : nb.includes(`${y},${x}`) ? 'alt' : ''))}${grid('longest path from here', len, (y, x) => (y === r && x === c ? 'on' : len[y][x] !== '' ? 'ok' : ''))}</div>`, vars({ best })];
    add(1, 'Every cell asks its larger neighbours first.', ...draw());
    const go = (r: number, c: number): number => {
      if (len[r][c] !== '') return +len[r][c];
      const nb = [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].filter(([y, x]) => m[y]?.[x] > m[r][c]);
      const got = nb.map(([y, x]) => go(y, x));
      len[r][c] = 1 + Math.max(0, ...got);
      best = Math.max(best, +len[r][c]);
      add(3, nb.length ? `${m[r][c]} at row ${r}, column ${c}: the larger neighbours say ${got.join(', ')}. So ${len[r][c]}.` : `${m[r][c]} at row ${r}, column ${c}: no larger neighbour. The path ends here, length 1.`, ...draw(r, c, nb.map((x) => x.join(','))));
      return +len[r][c];
    };
    m.forEach((row, r) => row.forEach((_, c) => go(r, c)));
    add(4, `Each cell was calculated once. The longest path has ${best} cell${best > 1 ? 's' : ''}.`, ...draw());
    return best;
  },
});
