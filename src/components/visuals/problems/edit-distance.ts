import { problem, grid } from '../kit.ts';

export default problem({
  kicker: 'Two-string table',
  title: 'Which edit is the cheapest here?',
  intro: '<strong>Above</strong>: delete. <strong>Left</strong>: insert. <strong>Diagonal</strong>: replace, or free if the letters match.',
  hook: "Same letter: free. Otherwise 1 + the best of three.",
  code: ['edges: i deletions or j insertions', 'for each pair of letters:', '    if equal: copy the diagonal', '    else: 1 + min(above, left, diagonal)', 'return edits[rows][cols]'],
  quiz: { question: 'How many edits from "" to "abc"?', options: ['0', '1', '3'], answer: 2, right: 'Correct. Insert each letter.', wrong: 'Not quite. Every edit changes just one letter.' },
  presets: [
    { label: 'horse → ros', a: 'horse', b: 'ros', expect: 3 },
    { label: 'abcd → bcda', a: 'abcd', b: 'bcda', expect: 2 },
    { label: 'cat → cut', a: 'cat', b: 'cut', expect: 1 },
  ],
  run({ a, b }: { a: string; b: string }, add) {
    const t: (number | string)[][] = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i && j ? '' : i + j)));
    const hits = new Set<string>();
    const draw = (i: number, j: number, eq = false) => grid('edits (first word down, second across)', t, (r, c) => (r === i && c === j ? (eq ? 'ok' : 'on') : i > 0 && (eq ? r === i - 1 && c === j - 1 : r >= i - 1 && r <= i && c >= j - 1 && c <= j) ? 'alt' : hits.has(`${r},${c}`) ? 'ok' : ''), { rowHead: ['', ...a], colHead: ['', ...b] });
    add(0, 'The edges: from or to an empty word, each letter costs one edit.', draw(-1, -1));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      const eq = a[i - 1] === b[j - 1], up = +t[i - 1][j], l = +t[i][j - 1], d = +t[i - 1][j - 1], m = Math.min(up, l, d);
      t[i][j] = eq ? d : 1 + m;
      add(eq ? 2 : 3, eq ? `${a[i - 1]} = ${b[j - 1]}: no edit needed. Copy ${d}.` : `${a[i - 1]} ≠ ${b[j - 1]}: 1 + min(${up}, ${l}, ${d}) = ${1 + m} (${m === d ? 'replace' : m === up ? 'delete' : 'insert'}).`, draw(i, j, eq));
      if (eq) hits.add(`${i},${j}`);
    }
    add(4, `The corner says ${t[a.length][b.length]} edits.`, draw(-1, -1));
    return t[a.length][b.length];
  },
});
