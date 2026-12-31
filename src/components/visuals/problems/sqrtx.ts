import { problem, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Binary search on numbers',
  title: 'Does the square still fit?',
  intro: 'The square <strong>fits</strong>: look higher. <strong>Too large</strong>: look lower. You\'re searching for the border.',
  hook: "The last number whose square still fits.",
  code: ['low, high = 0, x', 'while low <= high:', '    mid = (low + high) // 2', '    if mid * mid <= x: low = mid + 1', '    else: high = mid - 1', 'return high'],
  quiz: { question: 'What is the answer for x = 24?', options: ['4', '5', '4.9'], answer: 0, right: 'Correct. 5 × 5 = 25 is one too many.', wrong: 'Not quite. Round down to a whole number.' },
  presets: [
    { label: 'x = 8', x: 8, expect: 2 },
    { label: 'x = 16', x: 16, expect: 4 },
    { label: 'x = 1', x: 1, expect: 1 },
  ],
  run({ x }: { x: number }, add) {
    let lo = 0, hi = x;
    const all = Array.from({ length: x + 1 }, (_, i) => i);
    const draw = (mid = -1) => [cells('numbers', all, (i) => (i === mid ? 'on' : i < lo ? 'ok' : i > hi ? 'bad' : ''), { sub: false }), vars({ low: lo, high: hi })];
    add(0, `The root of ${x} lies somewhere from 0 to ${x}.`, ...draw());
    while (lo <= hi) {
      const mid = (lo + hi) >> 1, fits = mid * mid <= x, view = draw(mid);
      if (fits) lo = mid + 1; else hi = mid - 1;
      add(fits ? 3 : 4, `${mid} × ${mid} = ${mid * mid}. ${fits ? 'That fits. Look higher.' : 'Too large. Look lower.'}`, ...view);
    }
    add(5, `${hi} is the last number that fits.`, ...draw());
    return hi;
  },
});
