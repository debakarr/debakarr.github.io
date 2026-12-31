import { problem, at, cells } from '../kit.ts';

export default problem({
  kicker: 'Bit by bit',
  title: 'Where does the last bit end up?',
  intro: 'Take the <strong>last bit</strong> of n and push it into the result <strong>from the right</strong>. Shown with 8 bits.',
  hook: "Off one end, onto the other.",
  code: ['result = 0', 'for _ in range(32):', '    result = (result << 1) | (n & 1)', '    n >>= 1', 'return result'],
  quiz: { question: 'Why not stop as soon as n is 0?', options: ['Leading zeros must move too', 'It would be slower', 'n is never 0'], answer: 0, right: 'Correct. They become the zeros at the end of the result.', wrong: 'Not quite. Reverse 0000 0110 and stop after three rounds. What do you get?' },
  presets: [
    { label: '0000 0110', n: 6, expect: 96 },
    { label: '1011 0001', n: 177, expect: 141 },
  ],
  run({ n }: { n: number }, add) {
    const bits = (x: number, k: number) => Array.from({ length: 8 }, (_, i) => (i < 8 - k ? '' : (x >> (7 - i)) & 1));
    let res = 0;
    add(0, 'The result is empty.', cells('n', bits(n, 8), at('on', 7), { sub: false }), cells('result', bits(0, 0), {}, { sub: false }));
    for (let k = 1; k <= 8; k++) {
      const bit = n & 1;
      res = (res << 1) | bit;
      n >>= 1;
      add(2, `Take the last bit, ${bit}. Everything in the result moves left, and ${bit} goes in on the right.`, cells('n', bits(n, 8 - k), at('alt', 7), { sub: false }), cells('result', bits(res, k), at('on', 7), { sub: false }));
    }
    add(4, `All bits have moved. The result is ${res}.`, cells('n', bits(0, 0), {}, { sub: false }), cells('result', bits(res, 8), () => 'ok', { sub: false }));
    return res;
  },
});
