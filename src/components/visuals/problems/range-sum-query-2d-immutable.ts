import { problem, grid, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Integral image',
  title: 'Which four corners do you need?',
  intro: '<strong>Big piece</strong> − strip above − strip on the left + the corner you took away <strong>twice</strong>.',
  hook: "Big minus top minus left plus corner.",
  code: ['sums = table with an extra row and column of zeros', 'sums[r+1][c+1] = cell + above + left - corner', 'total = sums[r2+1][c2+1]', 'total -= sums[r1][c2+1]', 'total -= sums[r2+1][c1]', 'total += sums[r1][c1]'],
  quiz: { question: 'Why do you add the corner back?', options: ['It was subtracted twice', 'It is always zero', 'To avoid negative sums'], answer: 0, right: 'Correct. It belongs to the strip above and to the one on the left.', wrong: 'Not quite. Which cells lie in both strips?' },
  presets: [
    { label: 'in the middle', m: [[3, 0, 1, 4], [5, 6, 3, 2], [1, 2, 0, 1], [4, 1, 0, 1]], q: [1, 1, 2, 2], expect: 11 },
    { label: 'at the edge', m: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], q: [0, 0, 1, 1], expect: 12 },
  ],
  run({ m, q }: { m: number[][]; q: number[] }, add) {
    const [r1, c1, r2, c2] = q;
    const s = Array.from({ length: m.length + 1 }, () => Array(m[0].length + 1).fill(0));
    m.forEach((row, r) => row.forEach((x, c) => (s[r + 1][c + 1] = x + s[r][c + 1] + s[r + 1][c] - s[r][c])));
    let total = 0;
    const draw = (inside: (r: number, c: number) => boolean, hot: [number, number] | null, state: State) => [
      `<div class="kit-pair">${grid('matrix', m, (r, c) => (inside(r, c) ? state : r >= r1 && r <= r2 && c >= c1 && c <= c2 ? 'on' : ''))}${grid('sums', s, (r, c) => (hot && r === hot[0] && c === hot[1] ? state : ''))}</div>`,
      vars({ total }),
    ];
    add(1, 'Each cell of the table holds the sum of everything above and to the left.', ...draw(() => false, null, ''));
    total = s[r2 + 1][c2 + 1];
    add(2, `The big piece, from the top left to the last corner: ${total}.`, ...draw((r, c) => r <= r2 && c <= c2, [r2 + 1, c2 + 1], 'alt'));
    total -= s[r1][c2 + 1];
    add(3, `Take away the strip above: − ${s[r1][c2 + 1]}.`, ...draw((r, c) => r < r1 && c <= c2, [r1, c2 + 1], 'bad'));
    total -= s[r2 + 1][c1];
    add(4, `Take away the strip on the left: − ${s[r2 + 1][c1]}.`, ...draw((r, c) => r <= r2 && c < c1, [r2 + 1, c1], 'bad'));
    total += s[r1][c1];
    add(5, `The corner was taken away twice. Add it back: + ${s[r1][c1]}. The sum is ${total}.`, ...draw((r, c) => r < r1 && c < c1, [r1, c1], 'ok'));
    return total;
  },
});
