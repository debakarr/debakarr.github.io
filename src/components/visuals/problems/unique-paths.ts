import { problem, grid } from '../kit.ts';

export default problem({
  kicker: 'Grid DP',
  title: 'Where was the robot one step ago?',
  intro: 'Each number is how many ways lead to that cell: the one <strong>above</strong> plus the one to the <strong>left</strong>.',
  hook: "Ways here = ways above + ways left.",
  code: ['row = [1] * n', 'for _ in range(1, m):', '    for c in range(1, n):', '        row[c] += row[c - 1]', 'return row[-1]'],
  quiz: { question: 'How many ways to reach any cell in the top row?', options: ['0', '1', 'Its column number'], answer: 1, right: 'Correct. The only way there is straight right.', wrong: 'Not quite. The robot never moves up, so how could it get there?' },
  presets: [
    { label: '3 × 7', m: 3, n: 7, expect: 28 },
    { label: '4 × 4', m: 4, n: 4, expect: 20 },
    { label: '1 × 5', m: 1, n: 5, expect: 1 },
  ],
  run({ m, n }, add) {
    const g: (number | string)[][] = Array.from({ length: m }, (_, r) => Array.from({ length: n }, (_, c) => (r && c ? '' : 1)));
    add(0, 'Along the top row and the left column there is only one way: straight.', grid('ways to reach each cell', g, (r, c) => (r && c ? '' : 'alt')));
    for (let r = 1; r < m; r++) for (let c = 1; c < n; c++) {
      g[r][c] = +g[r - 1][c] + +g[r][c - 1];
      add(3, `${g[r - 1][c]} from above + ${g[r][c - 1]} from the left = ${g[r][c]}.`, grid('ways to reach each cell', g, (y, x) => (y === r && x === c ? 'ok' : (y === r - 1 && x === c) || (y === r && x === c - 1) ? 'on' : '')));
    }
    add(4, `The bottom-right corner can be reached in ${g[m - 1][n - 1]} way${g[m - 1][n - 1] === 1 ? '' : 's'}.`, grid('ways to reach each cell', g, (r, c) => (r === m - 1 && c === n - 1 ? 'ok' : '')));
    return g[m - 1][n - 1];
  },
});
