import { problem, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Two heaps',
  title: 'Who stands on each side of the split?',
  intro: '<strong>low</strong> holds the smaller half, <strong>high</strong> the larger half. The median is at the border.',
  hook: "Two heaps meet in the middle.",
  code: ['low, high = [], []  # max-heap, min-heap', 'push num into low, move the largest of low to high', 'if len(high) > len(low): move the smallest of high to low', 'median = top of low, or the average of both tops'],
  quiz: { question: 'low has 3 numbers, high has 2. What is the median?', options: ['Top of low', 'Top of high', 'Average of both tops'], answer: 0, right: 'Correct. With 5 numbers, the middle one is the largest of the lower 3.', wrong: 'Not quite. With 5 numbers there is a single middle one. Which half has it?' },
  presets: [
    { label: '5 2 9 4', nums: [5, 2, 9, 4], expect: [5, 3.5, 5, 4.5] },
    { label: 'rising', nums: [1, 2, 3, 4], expect: [1, 1.5, 2, 2.5] },
  ],
  run({ nums }: { nums: number[] }, add) {
    const low: number[] = [], high: number[] = [], res: number[] = [];
    const draw = (hot?: number, m: State = 'on') => [
      cells('stream', nums, (i) => (i === res.length ? 'on' : i < res.length ? 'out' : ''), { sub: false }),
      cells('low (largest on the right)', low, (i) => (low[i] === hot ? m : i === low.length - 1 ? 'alt' : ''), { sub: false, keys: low }),
      cells('high (smallest on the left)', high, (i) => (high[i] === hot ? m : i === 0 ? 'alt' : ''), { sub: false, keys: high }),
    ];
    const num = (a: number, b: number) => a - b;
    add(0, 'Both halves are empty.', ...draw());
    for (const n of nums) {
      low.push(n); low.sort(num);
      const up = low.pop()!;
      high.push(up); high.sort(num);
      add(1, up === n ? `${n} is the largest of the lower half, so it goes straight on to high.` : `${n} belongs in low. The largest there, ${up}, moves to high.`, ...draw(up));
      if (high.length > low.length) { const d = high.shift()!; low.push(d); add(2, `high is bigger than low, so its smallest, ${d}, moves back.`, ...draw(d)); }
      const med = low.length > high.length ? low[low.length - 1] : (low[low.length - 1] + high[0]) / 2;
      res.push(med);
      add(3, low.length > high.length ? `low has one more, so the median is its top: ${med}.` : `Same size: (${low[low.length - 1]} + ${high[0]}) / 2 = ${med}.`, ...draw(), vars({ median: med }));
    }
    return res;
  },
});
