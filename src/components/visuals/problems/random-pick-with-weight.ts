import { problem, cells, spans, type State } from '../kit.ts';

export default problem({
  kicker: 'Weighted sampling',
  title: 'Which piece did the dart hit?',
  intro: 'Each index owns a piece of the line as long as its <strong>weight</strong>. Find the first border that is <strong>at least</strong> the dart.',
  hook: "Lay the weights in a line and throw a dart.",
  code: ['self.borders = list(accumulate(w))', 'dart = random.randint(1, borders[-1])', 'return bisect_left(borders, dart)'],
  quiz: { question: 'borders = [1, 4, 6]. The dart lands on 4. Which index?', options: ['0', '1', '2'], answer: 1, right: 'Correct. Index 1 owns the numbers 2, 3 and 4.', wrong: 'Not quite. Look for the first border that is at least 4.' },
  presets: [
    { label: 'weights 1 3 2', w: [1, 3, 2], darts: [4, 1, 5], expect: [1, 0, 2] },
    { label: 'one large weight', w: [1, 8, 1], darts: [7, 2, 10], expect: [1, 1, 2] },
  ],
  run({ w, darts }: { w: number[]; darts: number[] }, add) {
    const borders = w.map((_, i) => w.slice(0, i + 1).reduce((a, b) => a + b));
    const total = borders[borders.length - 1];
    const picks: number[] = [];
    const draw = (dart = 0, hit = -1, looked: number[] = []) => [
      spans('the line', [...w.map((x, i) => ({ a: borders[i] - x, b: borders[i], s: (i === hit ? 'ok' : '') as State, text: `#${i}` })), ...(dart ? [{ a: dart - 1, b: dart, s: 'on' as State, text: `${dart}` }] : [])], total),
      cells('borders', borders, (i) => (i === hit ? 'ok' : looked.includes(i) ? 'alt' : ''), { sub: (i) => `#${i}` }),
      cells('picked', picks, {}, { sub: false }),
    ];
    add(0, `Running sums of ${w.join(', ')} give the borders ${borders.join(', ')}.`, ...draw());
    for (const dart of darts) {
      add(1, `Draw a number from 1 to ${total}. This time it is ${dart}.`, ...draw(dart));
      let lo = 0, hi = w.length - 1;
      const looked: number[] = [];
      while (lo < hi) { const mid = (lo + hi) >> 1; looked.push(mid); if (borders[mid] >= dart) hi = mid; else lo = mid + 1; }
      picks.push(lo);
      add(2, `The first border that is at least ${dart} is ${borders[lo]}. The dart hit index ${lo}.`, ...draw(dart, lo, looked));
    }
    return picks;
  },
});
