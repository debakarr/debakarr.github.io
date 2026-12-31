import { problem, at, cells, bars } from '../kit.ts';

export default problem({
  kicker: 'Two passes',
  title: 'What does each neighbour demand?',
  intro: 'One pass for the <strong>left</strong> neighbour, one for the <strong>right</strong>. Each child gets the <strong>larger</strong> demand.',
  hook: "Once from the left, once from the right.",
  code: ['sweets = [1] * n', 'left to right: if ratings[i] > ratings[i - 1]:', '    sweets[i] = sweets[i - 1] + 1', 'right to left: if ratings[i] > ratings[i + 1]:', '    sweets[i] = max(sweets[i], sweets[i + 1] + 1)', 'return sum(sweets)'],
  quiz: { question: 'ratings = [1, 2, 2]. How many sweets?', options: ['4', '5'], answer: 0, right: 'Correct. 1, 2, 1. Equal ratings demand nothing.', wrong: 'Not quite. Is the last child better than its neighbour?' },
  presets: [
    { label: '1 0 2', ratings: [1, 0, 2], expect: 5 },
    { label: 'a peak', ratings: [1, 3, 4, 3, 2, 1], expect: 13 },
    { label: 'equal ones', ratings: [1, 2, 2], expect: 4 },
  ],
  run({ ratings }: { ratings: number[] }, add) {
    const n = ratings.length, s = ratings.map(() => 1);
    const draw = (i: number, j: number) => [bars('ratings', ratings, { ...at('on', i), ...at('alt', j) }), cells('sweets', s, at('ok', i), { sub: false })];
    add(0, 'Everyone gets one sweet to begin with.', ...draw(-1, -1));
    for (let i = 1; i < n; i++) {
      const up = ratings[i] > ratings[i - 1];
      if (up) s[i] = s[i - 1] + 1;
      add(up ? 2 : 1, up ? `${ratings[i]} is better than ${ratings[i - 1]} on the left: one more, ${s[i]}.` : `${ratings[i]} is not better than ${ratings[i - 1]} on the left. No demand.`, ...draw(i, i - 1));
    }
    for (let i = n - 2; i >= 0; i--) {
      const up = ratings[i] > ratings[i + 1], old = s[i];
      if (up) s[i] = Math.max(old, s[i + 1] + 1);
      add(up ? 4 : 3, up ? `${ratings[i]} is better than ${ratings[i + 1]} on the right: max(${old}, ${s[i + 1]} + 1) = ${s[i]}.` : `${ratings[i]} is not better than ${ratings[i + 1]} on the right. It stays at ${s[i]}.`, ...draw(i, i + 1));
    }
    const sum = s.reduce((a, b) => a + b);
    add(5, `Together: ${s.join(' + ')} = ${sum}.`, ...draw(-1, -1));
    return sum;
  },
});
