import { problem, at, cells, grid } from '../kit.ts';

export default problem({
  kicker: 'Path in a grid',
  title: 'Which word gives the next letter?',
  intro: '<strong>Down</strong> uses a letter of s1, <strong>right</strong> one of s2. It must be the next letter of s3.',
  hook: "Down takes from one word, right from the other.",
  code: ['if len(s1) + len(s2) != len(s3): return False', 'reach[0][0] = True', 'for every cell (i, j):', '    from above, if s1[i-1] == s3[i+j-1]', '    from the left, if s2[j-1] == s3[i+j-1]', 'return reach[-1][-1]'],
  quiz: { question: 'You are in row 2, column 3. Which letter of s3 is next?', options: ['Number 5', 'Number 6', 'Number 3'], answer: 1, right: 'Correct. 2 + 3 letters are used, so the sixth comes next.', wrong: 'Not quite. How many letters have been used in total?' },
  presets: [
    { label: 'aaxaby', a: 'aab', b: 'axy', c: 'aaxaby', expect: true },
    { label: 'acab', a: 'ab', b: 'ac', c: 'acab', expect: true },
    { label: 'abyaxa', a: 'aab', b: 'axy', c: 'abyaxa', expect: false },
  ],
  run({ a, b, c }: { a: string; b: string; c: string }, add) {
    const t: (boolean | null)[][] = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(null));
    const draw = (i: number, j: number, k: number) => [cells('s3', [...c], at('on', k), { sub: false }), grid('letters used: s1 down, s2 across', t.map((r) => r.map((v) => (v === null ? '' : v ? '✓' : '·'))), (y, x) => (y === i && x === j ? (t[y][x] ? 'on' : 'bad') : t[y][x] ? 'ok' : t[y][x] === false ? 'out' : ''), { rowHead: ['', ...a], colHead: ['', ...b] })];
    t[0][0] = true;
    add(1, 'No letters used. This is where you start.', ...draw(0, 0, -1));
    for (let i = 0; i <= a.length; i++) for (let j = 0; j <= b.length; j++) {
      if (!i && !j) continue;
      const x = c[i + j - 1];
      const up = i > 0 && !!t[i - 1][j] && a[i - 1] === x, left = j > 0 && !!t[i][j - 1] && b[j - 1] === x;
      t[i][j] = up || left;
      add(up ? 3 : left ? 4 : 2, up && left ? `The next letter is ${x}. It works from above and from the left.` : up ? `The next letter is ${x}. s1 has it: step down.` : left ? `The next letter is ${x}. s2 has it: step right.` : `The next letter is ${x}. No step leads here.`, ...draw(i, j, i + j - 1));
    }
    const r = !!t[a.length][b.length];
    add(5, r ? 'The corner can be reached. Return True.' : 'The corner can\'t be reached. Return False.', ...draw(-1, -1, -1));
    return r;
  },
});
