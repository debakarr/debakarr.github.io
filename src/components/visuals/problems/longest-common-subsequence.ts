import { problem, grid } from '../kit.ts';

export default problem({
  kicker: 'Two-string table',
  title: 'Do the last letters match?',
  intro: 'Match: <strong>diagonal + 1</strong>. No match: the larger of <strong>above</strong> and <strong>left</strong>.',
  hook: "Match: go diagonal. No match: best of the two sides.",
  code: ['table = zeros, (rows + 1) × (cols + 1)', 'for each pair of letters:', '    if equal: table[i][j] = table[i-1][j-1] + 1', '    else: table[i][j] = max(table[i-1][j], table[i][j-1])', 'return table[rows][cols]'],
  quiz: { question: 'Letters match. Why look diagonally and not above?', options: ['Both letters are used up', 'It is larger', 'It is a habit'], answer: 0, right: 'Correct. Each letter can be used once, so remove it on both sides.', wrong: 'Not quite. Above still contains the letter of the second word.' },
  presets: [
    { label: 'abcde / ace', a: 'abcde', b: 'ace', expect: 3 },
    { label: 'axby / bay', a: 'axby', b: 'bay', expect: 2 },
    { label: 'abc / xyz', a: 'abc', b: 'xyz', expect: 0 },
  ],
  run({ a, b }: { a: string; b: string }, add) {
    const t: (number | string)[][] = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i && j ? '' : 0)));
    const matches = new Set<string>();
    const draw = (i: number, j: number, eq = false) => grid('longest common length', t, (r, c) => (r === i && c === j ? (eq ? 'ok' : 'on') : i > 0 && (eq ? r === i - 1 && c === j - 1 : (r === i - 1 && c === j) || (r === i && c === j - 1)) ? 'alt' : matches.has(`${r},${c}`) ? 'ok' : ''), { rowHead: ['', ...a], colHead: ['', ...b] });
    add(0, 'The empty string has nothing in common with anything, so the edges are 0.', draw(-1, -1));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      const eq = a[i - 1] === b[j - 1];
      t[i][j] = eq ? +t[i - 1][j - 1] + 1 : Math.max(+t[i - 1][j], +t[i][j - 1]);
      add(eq ? 2 : 3, eq ? `${a[i - 1]} = ${b[j - 1]}: diagonal ${t[i - 1][j - 1]} + 1 = ${t[i][j]}.` : `${a[i - 1]} ≠ ${b[j - 1]}: max(${t[i - 1][j]}, ${t[i][j - 1]}) = ${t[i][j]}.`, draw(i, j, eq));
      if (eq) matches.add(`${i},${j}`);
    }
    add(4, `The corner says ${t[a.length][b.length]}.`, draw(-1, -1));
    return t[a.length][b.length];
  },
});
