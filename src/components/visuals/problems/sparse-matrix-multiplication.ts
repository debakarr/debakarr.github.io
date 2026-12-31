import { problem, grid, type State } from '../kit.ts';

export default problem({
  kicker: 'Sparse matrices',
  title: 'Where does this number go?',
  intro: 'A number in <strong>column k</strong> needs only <strong>row k</strong> of the second matrix. A zero needs nothing.',
  hook: "One zero skips a whole row.",
  code: ['rows = the non-zero entries of each row of mat2', 'for r, row in enumerate(mat1):', '    for k, a in enumerate(row):', '        if a:', '            for c, b in rows[k]: out[r][c] += a * b', 'return out'],
  quiz: { question: 'mat1[0][2] = 5. Which row of mat2 do you need?', options: ['Row 0', 'Row 2', 'All of them'], answer: 1, right: 'Correct. The column of one is the row of the other.', wrong: 'Not quite. The middle index k has to match.' },
  presets: [
    { label: '2×3 times 3×3', x: [[1, 0, 0], [-1, 0, 3]], y: [[7, 0, 0], [0, 0, 0], [0, 0, 1]], expect: [[7, 0, 0], [-7, 0, 3]] },
    { label: 'rows add up', x: [[2, 1], [0, 0]], y: [[1, 0, 4], [3, 0, 0]], expect: [[5, 0, 8], [0, 0, 0]] },
  ],
  run({ x, y }: { x: number[][]; y: number[][] }, add) {
    const out = x.map(() => y[0].map(() => 0));
    const draw = (r = -1, k = -1, m: State = 'on') => [
      `<div class="kit-pair">${grid('mat1', x, (i, j) => (i === r && j === k ? m : x[i][j] ? '' : 'out'))}${grid('mat2', y, (i, j) => (i === k && m === 'on' ? (y[i][j] ? 'alt' : 'out') : y[i][j] ? '' : 'out'))}</div>`,
      grid('result', out, (i, j) => (i === r && k >= 0 && m === 'on' && y[k][j] ? 'ok' : '')),
    ];
    add(0, 'Note where the second matrix is not zero. The result starts with zeros.', ...draw());
    x.forEach((row, r) => row.forEach((a, k) => {
      if (!a) { add(3, `Row ${r}, column ${k} holds a zero. Skip row ${k} of mat2 altogether.`, ...draw(r, k, 'bad')); return; }
      y[k].forEach((b, c) => (out[r][c] += a * b));
      add(4, y[k].some(Boolean) ? `${a} is in column ${k}. Add ${a} × row ${k} of mat2 to row ${r} of the result.` : `${a} needs row ${k} of mat2, but that has only zeros.`, ...draw(r, k));
    }));
    add(5, 'Every number that isn\'t zero has been used. Done.', ...draw());
    return out;
  },
});
