import { problem, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Addition from bits',
  title: 'Which columns carry?',
  intro: '<strong>XOR</strong> adds without carrying. <strong>AND</strong> finds the carries, and they move one column left.',
  hook: "Add without carrying, then add the carries.",
  code: ['while b:', '    total = a ^ b          # add, ignore carries', '    carry = (a & b) << 1   # both 1: carry', '    a, b = total, carry', 'return a'],
  quiz: { question: 'a & b is 0. What is a ^ b?', options: ['0', 'The final sum', 'The carry'], answer: 1, right: 'Correct. No column carries, so there is nothing left to add.', wrong: 'Not quite. If nothing carries, what does ignoring the carries change?' },
  presets: [
    { label: '3 + 5', a: 3, b: 5, expect: 8 },
    { label: '15 + 1', a: 15, b: 1, expect: 16 },
    { label: '-2 + 5', a: -2, b: 5, expect: 3 },
  ],
  run({ a, b }: { a: number; b: number }, add) {
    const row = (name: string, x: number, m?: (i: number) => State) => cells(name, [...(x & 255).toString(2).padStart(8, '0')], m ?? {}, { sub: false });
    const bit = (x: number, i: number) => (x >> (7 - i)) & 1;
    add(0, `Add ${a} and ${b}, shown with 8 bits.${a < 0 ? ` A negative number has 1s on the left.` : ''}`, row('a', a), row('b', b));
    while (b & 255) {
      const total = a ^ b, carry = (a & b) << 1, both = a & b;
      const any = both & 255;
      add(2, any ? 'Columns with one 1 stay 1. Columns with two 1s (highlighted) become 0 and carry.' : 'No column has two 1s, so nothing carries.', row('a', a, (i) => (bit(both, i) ? 'on' : '')), row('b', b, (i) => (bit(both, i) ? 'on' : '')), row('a ^ b', total, (i) => (bit(total, i) ? 'ok' : '')), row('carry, moved left', carry, (i) => (bit(carry, i) ? 'alt' : '')));
      a = total; b = carry;
    }
    const r = ((a & 255) ^ 128) - 128;
    add(4, `No carries left. The sum is ${r}.`, row('a', a, (i) => (bit(a, i) ? 'ok' : '')), vars({ sum: r }));
    return r;
  },
});
