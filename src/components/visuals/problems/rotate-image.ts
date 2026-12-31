import { problem, grid } from '../kit.ts';

export default problem({
  kicker: 'Matrix in place',
  title: 'Which two flips make a quarter turn?',
  intro: 'Swap across the <strong>diagonal</strong>, then mirror each <strong>row</strong>.',
  hook: "Two flips make a turn.",
  code: ['for r in range(n):', '    for c in range(r + 1, n):', '        swap matrix[r][c] and matrix[c][r]', 'for row in matrix:', '    row.reverse()'],
  quiz: { question: 'What if you reverse the rows first, then transpose?', options: ['The same result', 'A turn to the left', 'The original'], answer: 1, right: 'Correct. The order of the two flips decides the direction.', wrong: 'Not quite. Try it with a 2 × 2 matrix on paper.' },
  presets: [
    { label: '3 × 3', m: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], expect: [[7, 4, 1], [8, 5, 2], [9, 6, 3]] },
    { label: '2 × 2', m: [[1, 2], [3, 4]], expect: [[3, 1], [4, 2]] },
  ],
  run({ m }: { m: number[][] }, add) {
    const g = m.map((r) => [...r]), n = g.length;
    add(0, 'The coloured diagonal is the mirror line. It stays where it is.', grid('', g, (r, c) => r === c && 'alt'));
    for (let r = 0; r < n; r++) for (let c = r + 1; c < n; c++) {
      [g[r][c], g[c][r]] = [g[c][r], g[r][c]];
      add(2, `Swap ${g[c][r]} and ${g[r][c]} across the diagonal.`, grid('', g, (y, x) => ((y === r && x === c) || (y === c && x === r) ? 'on' : y === x && 'alt')));
    }
    g.forEach((row, r) => { row.reverse(); add(4, `Mirror row ${r}.`, grid('', g, (y) => (y === r ? 'on' : y < r && 'ok'))); });
    add(4, 'The first row is now the last column. That is a quarter turn to the right.', grid('', g, (_, x) => (x === n - 1 ? 'ok' : '')));
    return g;
  },
});
