import { problem, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Binary search on the answer',
  title: 'If 5 works, do you need to test 6?',
  intro: 'Too slow on the left, fast enough on the right. Find the <strong>first speed that works</strong>.',
  hook: "Search the answer, not the array.",
  code: ['low, high = 1, max(piles)', 'while low < high:', '    speed = (low + high) // 2', '    hours = sum(ceil(pile / speed) for pile in piles)', '    if hours <= h: high = speed', '    else: low = speed + 1', 'return low'],
  quiz: { question: 'Speed 6 works. Which is the next range?', options: ['low to 5', 'low to 6', '7 to high'], answer: 1, right: 'Correct. 6 itself could be the answer, so keep it.', wrong: 'Not quite. 6 works. What if 5 does not?' },
  presets: [
    { label: '8 hours', piles: [3, 6, 7, 11], h: 8, expect: 4 },
    { label: 'one hour each', piles: [4, 9, 12], h: 3, expect: 12 },
    { label: 'plenty of time', piles: [5, 8], h: 13, expect: 1 },
  ],
  run({ piles, h }: { piles: number[]; h: number }, add) {
    let lo = 1, hi = Math.max(...piles);
    const top = hi;
    const known: Record<number, State> = {};
    const draw = (k = 0) => [cells('speeds', Array.from({ length: top }, (_, i) => i + 1), (i) => (i + 1 === k ? 'on' : known[i + 1] ?? ''), { sub: (i) => (i + 1 < lo ? '✗' : known[i + 1] === 'ok' || i + 1 === top ? '✓' : '?') }), cells('hours per pile', piles.map((p) => (k ? Math.ceil(p / k) : '')), {}, { sub: (i) => `${piles[i]}` })];
    add(0, `The slowest speed is 1. More than ${top} never helps: one pile per hour is the limit.`, ...draw());
    while (lo < hi) {
      const k = (lo + hi) >> 1, hours = piles.reduce((a, p) => a + Math.ceil(p / k), 0), ok = hours <= h;
      add(ok ? 4 : 5, `Speed ${k} takes ${hours} hours. ${ok ? `That fits into ${h}. Maybe slower works too.` : `More than ${h}: too slow, and so is everything below.`}`, ...draw(k), vars({ hours, h }));
      if (ok) { for (let x = k; x <= top; x++) known[x] = 'ok'; hi = k; } else { for (let x = 1; x <= k; x++) known[x] = 'out'; lo = k + 1; }
    }
    for (let x = lo; x <= top; x++) known[x] = 'ok';
    add(6, `The first speed that works is ${lo}.`, ...draw(lo));
    return lo;
  },
});
