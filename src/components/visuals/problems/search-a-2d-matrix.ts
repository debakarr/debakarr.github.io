import { problem, grid, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Binary search',
  title: 'What if the rows were one long list?',
  intro: 'Position i is the cell in row <strong>i // columns</strong>, column <strong>i % columns</strong>.',
  hook: "One long sorted list, cut into rows.",
  code: ['left, right = 0, rows * cols - 1', 'while left <= right:', '    mid = (left + right) // 2', '    row, col = divmod(mid, cols)', '    if matrix[row][col] == target: return True', '    too small: left = mid + 1, else right = mid - 1', 'return False'],
  quiz: { question: '4 columns, position 9. Which cell?', options: ['Row 2, column 1', 'Row 1, column 2', 'Row 2, column 3'], answer: 0, right: 'Correct. 9 = 2 × 4 + 1.', wrong: 'Not quite. How many full rows of 4 fit into 9?' },
  presets: [
    { label: 'find 16', m: [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target: 16, expect: true },
    { label: 'find 3', m: [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target: 3, expect: true },
    { label: '13 is missing', m: [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target: 13, expect: false },
  ],
  run({ m, target }: { m: number[][]; target: number }, add) {
    const C = m[0].length;
    let l = 0, r = m.length * C - 1;
    const draw = (mid: number, s: State = 'on') => [grid('matrix', m, (y, x) => { const i = y * C + x; return i === mid ? s : i < l || i > r ? 'out' : ''; }), vars({ target, left: l, right: r })];
    add(0, `Positions 0 to ${r}, read row by row.`, ...draw(-1));
    while (l <= r) {
      const mid = (l + r) >> 1, row = Math.floor(mid / C), col = mid % C, v = m[row][col];
      if (v === target) { add(4, `The middle is position ${mid}: row ${row}, column ${col}. That is ${target}. Return True.`, ...draw(mid, 'ok')); return true; }
      add(3, `The middle is position ${mid}: row ${row}, column ${col}. ${v} is too ${v < target ? 'small' : 'big'}.`, ...draw(mid));
      if (v < target) l = mid + 1; else r = mid - 1;
      add(5, `Drop it and everything ${v < target ? 'before' : 'after'} it.`, ...draw(-1));
    }
    add(6, 'Nothing is left to search. Return False.', ...draw(-1));
    return false;
  },
});
