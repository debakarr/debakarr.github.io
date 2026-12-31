import { problem, grid } from '../kit.ts';

export default problem({
  kicker: 'Two-string table',
  title: 'Use this letter or leave it?',
  intro: 'From <strong>above</strong>: leave it. From the <strong>diagonal</strong>: use it, if it matches.',
  hook: "Match: use it or leave it, add both.",
  code: ['ways = first column 1, everything else 0', 'for each letter of s, for each letter of t:', '    ways[i][j] = ways[i-1][j]          # leave it', '    if they match: += ways[i-1][j-1]   # use it', 'return ways[rows][cols]'],
  quiz: { question: 's = "aaa", t = "a". How many ways?', options: ['1', '3'], answer: 1, right: 'Correct. Any of the three can be the one that stays.', wrong: 'Not quite. Which of the three as do you keep?' },
  presets: [
    { label: 'babb → bb', s: 'babb', t: 'bb', expect: 3 },
    { label: 'baba → ba', s: 'baba', t: 'ba', expect: 3 },
    { label: 'abc → ca', s: 'abc', t: 'ca', expect: 0 },
  ],
  run({ s, t }: { s: string; t: string }, add) {
    const w: (number | string)[][] = Array.from({ length: s.length + 1 }, (_, i) => Array.from({ length: t.length + 1 }, (_, j) => (j === 0 ? 1 : i === 0 ? 0 : '')));
    const draw = (i: number, j: number, eq = false) => grid('ways (s down, t across)', w, (r, c) => (r === i && c === j ? (eq ? 'ok' : 'on') : i > 0 && ((r === i - 1 && c === j) || (eq && r === i - 1 && c === j - 1)) ? 'alt' : ''), { rowHead: ['', ...s], colHead: ['', ...t] });
    add(0, 'To be left with nothing, delete everything: one way.', draw(-1, -1));
    for (let i = 1; i <= s.length; i++) for (let j = 1; j <= t.length; j++) {
      const eq = s[i - 1] === t[j - 1], up = +w[i - 1][j], d = +w[i - 1][j - 1];
      w[i][j] = up + (eq ? d : 0);
      add(eq ? 3 : 2, eq ? `${s[i - 1]} = ${t[j - 1]}: leave it (${up}) or use it (${d}). Together ${w[i][j]}.` : `${s[i - 1]} ≠ ${t[j - 1]}: it can only be left out. Copy ${up}.`, draw(i, j, eq));
    }
    const r = +w[s.length][t.length];
    add(4, `${r} way${r === 1 ? '' : 's'} to get "${t}" from "${s}".`, draw(-1, -1));
    return r;
  },
});
