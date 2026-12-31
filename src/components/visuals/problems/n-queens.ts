import { problem, grid, type State } from '../kit.ts';

export default problem({
  kicker: 'Backtracking',
  title: 'Which column is still free in this row?',
  intro: 'One queen per <strong>row</strong>. Grey squares are attacked. No free square means go back.',
  hook: "One per row, three sets to check.",
  code: ['def place(row):', '    if row == n: save the board; return', '    for col in range(n):', '        if col, row - col or row + col is taken: continue', '        put the queen, note all three', '        place(row + 1)', '        take the queen back, remove all three'],
  quiz: { question: 'Queen on row 2, column 5. Which square shares a diagonal?', options: ['Row 4, column 6', 'Row 4, column 3', 'Row 3, column 5'], answer: 1, right: 'Correct. 2 + 5 = 4 + 3.', wrong: 'Not quite. Compare row + col and row − col.' },
  presets: [
    { label: 'n = 4, first solution', n: 4, expect: ['.Q..', '...Q', 'Q...', '..Q.'] },
    { label: 'n = 5, first solution', n: 5, expect: ['Q....', '..Q..', '....Q', '.Q...', '...Q.'] },
  ],
  run({ n }: { n: number }, add) {
    const q: number[] = [];
    const hit = (r: number, c: number) => q.some((qc, qr) => qc === c || Math.abs(qc - c) === Math.abs(qr - r));
    const draw = (m: State = 'on', bad = -1) => grid('board', Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => (q[r] === c ? '♛' : ''))), (r, c) => (q[r] === c ? (r === q.length - 1 ? m : 'ok') : r === bad ? 'bad' : hit(r, c) ? 'out' : ''));
    add(0, 'Start in the first row.', draw());
    const place = (row: number): boolean => {
      if (row === n) { add(1, 'A queen in every row. A solution!', draw('ok')); return true; }
      let any = false;
      for (let c = 0; c < n; c++) {
        if (hit(row, c)) continue;
        any = true;
        q.push(c);
        add(4, `Row ${row}: column ${c} is free. Put a queen there.`, draw());
        if (place(row + 1)) return true;
        q.pop();
        add(6, `Take the queen in row ${row} back and look further to the right.`, draw());
      }
      if (!any) add(3, `Row ${row}: every square is attacked. Go back.`, draw('on', row));
      return false;
    };
    place(0);
    return q.map((c) => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1));
  },
});
