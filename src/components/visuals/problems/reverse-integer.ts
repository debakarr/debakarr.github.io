import { problem, at, cells, type State } from '../kit.ts';

export default problem({
  kicker: 'Digit by digit',
  title: 'How does a digit change sides?',
  intro: '<strong>% 10</strong> takes the last digit off, <strong>× 10 + digit</strong> appends it.',
  hook: "Take from the right, append on the right.",
  code: ['sign, x = sign of x, abs(x); result = 0', 'while x:', '    x, digit = divmod(x, 10)', '    if one more digit does not fit: return 0', '    result = result * 10 + digit', 'return sign * result'],
  quiz: { question: 'What happens to the zero in 120?', options: ['It becomes 021', 'It disappears', 'Error'], answer: 1, right: 'Correct. 0 × 10 + 0 is 0, so the result is 21.', wrong: 'Not quite. What is result after the first round?' },
  presets: [
    { label: '123', x: 123, expect: 321 },
    { label: '-120', x: -120, expect: -21 },
    { label: 'too large', x: 1534236469, expect: 0 },
  ],
  run({ x }: { x: number }, add) {
    const limit = 2 ** 31 - 1, sign = x < 0 ? -1 : 1;
    x = Math.abs(x);
    let r = 0;
    const dig = (n: number) => (n ? [...String(n)] : []);
    const draw = (m: State = 'on') => [cells('x', dig(x), at('alt', dig(x).length - 1), { sub: false }), cells('result', dig(r), at(m, dig(r).length - 1), { sub: false })];
    add(0, sign < 0 ? 'Remember the minus sign and work with the positive number.' : 'The last digit goes first.', ...draw());
    while (x) {
      const d = x % 10;
      x = Math.floor(x / 10);
      if (r > Math.floor((limit - d) / 10)) { add(3, `${r} × 10 + ${d} would be more than ${limit}. Return 0.`, ...draw('bad')); return 0; }
      const old = r;
      r = r * 10 + d;
      add(4, `Take the ${d}: ${old} × 10 + ${d} = ${r}.${r ? '' : ' A zero at the end simply disappears.'}`, ...draw());
    }
    add(5, sign < 0 ? `Put the sign back: ${-r}.` : `Done: ${r}.`, ...draw('ok'));
    return sign * r;
  },
});
