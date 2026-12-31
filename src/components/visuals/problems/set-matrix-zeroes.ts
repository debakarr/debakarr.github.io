import { problem, grid, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Notes in place',
  title: 'Where can you take notes for free?',
  intro: 'The <strong>first row and column</strong> remember which lines have to be cleared.',
  hook: "Take notes in the margin.",
  code: ['first_row = 0 in matrix[0]; first_col = 0 in column 0', 'inside cell is 0: matrix[r][0] = matrix[0][c] = 0', 'inside cell: clear it if matrix[r][0] or matrix[0][c] is 0', 'if first_row: clear the first row', 'if first_col: clear the first column'],
  quiz: { question: 'What goes wrong if you clear while you search?', options: ['New zeros look like old ones', 'It is too slow', 'Nothing'], answer: 0, right: 'Correct. In the end the whole matrix may turn to zero.', wrong: 'Not quite. What does the next row see after you have cleared a column?' },
  presets: [
    { label: 'one zero', m: [[1, 2, 3], [4, 0, 6], [7, 8, 9]], expect: [[1, 0, 3], [0, 0, 0], [7, 0, 9]] },
    { label: 'zero at the edge', m: [[1, 0, 3, 4], [5, 6, 7, 8], [9, 1, 2, 0]], expect: [[0, 0, 0, 0], [5, 0, 7, 0], [0, 0, 0, 0]] },
  ],
  run({ m }: { m: number[][] }, add) {
    const g = m.map((r) => [...r]), R = g.length, C = g[0].length;
    const fr = g[0].includes(0), fc = g.some((r) => r[0] === 0);
    const edge = (r: number, c: number): State => ((r === 0 || c === 0) ? (g[r][c] === 0 ? 'alt' : '') : '');
    const info = vars({ first_row: fr ? 'True' : 'False', first_col: fc ? 'True' : 'False' });
    add(0, `First remember: the first row ${fr ? 'has' : 'has no'} zero of its own, the first column ${fc ? 'has one' : 'has none'}.`, grid('', g, (r, c) => (r === 0 || c === 0 ? 'alt' : '')), info);
    for (let r = 1; r < R; r++) for (let c = 1; c < C; c++) if (g[r][c] === 0) { g[r][0] = g[0][c] = 0; add(1, `Zero at row ${r}, column ${c}. Take a note at the start of its row and its column.`, grid('', g, (y, x) => (y === r && x === c ? 'on' : (y === r && x === 0) || (y === 0 && x === c) ? 'alt' : '')), info); }
    for (let r = 1; r < R; r++) {
      const hit: number[] = [];
      for (let c = 1; c < C; c++) if (g[r][0] === 0 || g[0][c] === 0) { g[r][c] = 0; hit.push(c); }
      add(2, `Row ${r}: ${g[r][0] === 0 ? 'its note says clear everything.' : hit.length ? `clear column${hit.length > 1 ? 's' : ''} ${hit.join(', ')}, as the top row says.` : 'no notes, nothing to clear.'}`, grid('', g, (y, x) => (y === r && hit.includes(x) ? 'on' : edge(y, x))), info);
    }
    if (fr) g[0].fill(0);
    if (fc) g.forEach((r) => (r[0] = 0));
    add(fr ? 3 : 4, fr || fc ? `Last, clear the first ${fr && fc ? 'row and column' : fr ? 'row' : 'column'}, which had a zero of ${fr && fc ? 'their' : 'its'} own.` : 'The first row and column had no zero of their own. Done.', grid('', g, (r, c) => (g[r][c] === 0 ? 'ok' : '')), info);
    return g;
  },
});
