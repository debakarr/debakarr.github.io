import { problem, table } from '../kit.ts';

export default problem({
  kicker: 'Fast power',
  title: 'What does half the exponent save?',
  intro: '<strong>Odd</strong>: take one factor into the result. Then <strong>square</strong> x and <strong>halve</strong> n.',
  hook: "Square the base, halve the exponent.",
  code: ['if n < 0: x, n = 1 / x, -n', 'result = 1', 'while n:', '    if n % 2: result *= x', '    x *= x; n //= 2', 'return result'],
  quiz: { question: 'About how many rounds for n = 1000?', options: ['10', '500', '1000'], answer: 0, right: 'Correct. 1000 can be halved about ten times.', wrong: 'Not quite. How often can you halve 1000 until nothing is left?' },
  presets: [
    { label: '2^10', x: 2, n: 10, expect: 1024 },
    { label: '3^5', x: 3, n: 5, expect: 243 },
    { label: '2^-2', x: 2, n: -2, expect: 0.25 },
  ],
  run({ x, n }: { x: number; n: number }, add) {
    let r = 1;
    const draw = (hot = '') => table('', [['result', r], ['x', x], ['n', n]], hot);
    if (n < 0) { add(0, `A negative exponent: use 1 / ${x} = ${1 / x} and ${-n} instead.`, draw('n')); x = 1 / x; n = -n; }
    add(1, `Wanted: ${x} to the power of ${n}. The answer is always result × xⁿ.`, draw());
    while (n) {
      if (n % 2) { r *= x; add(3, `${n} is odd. Take one ${x} into the result: ${r}.`, draw('result')); }
      const old = n;
      x *= x; n = Math.floor(n / 2);
      add(4, n ? `Square x and halve n: ${old} becomes ${n}.` : 'Halve n: nothing is left.', draw('n'));
    }
    add(5, `The answer is ${r}.`, draw('result'));
    return r;
  },
});
