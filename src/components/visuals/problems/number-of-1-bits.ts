import { problem, at, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Bit trick',
  title: 'What does subtracting 1 do to the bits?',
  intro: '<strong>n & (n − 1)</strong> removes the lowest 1. Count the rounds until nothing is left.',
  hook: "Knock out one 1 at a time.",
  code: ['count = 0', 'while n:', '    n &= n - 1  # drop the lowest 1', '    count += 1', 'return count'],
  quiz: { question: 'How many rounds for 1000 0000?', options: ['1', '7', '8'], answer: 0, right: 'Correct. There is a single 1 to remove.', wrong: 'Not quite. Each round removes a 1, never a 0.' },
  presets: [
    { label: '11', n: 11, expect: 3 },
    { label: '148', n: 148, expect: 3 },
    { label: '128', n: 128, expect: 1 },
  ],
  run({ n }: { n: number }, add) {
    const bits = (x: number) => [...x.toString(2).padStart(8, '0')];
    let count = 0;
    add(0, `${n} in binary.`, cells('n', bits(n), {}, { sub: false }), vars({ count }));
    while (n) {
      const low = 7 - Math.log2(n & -n), next = n & (n - 1);
      count++;
      add(2, `Subtracting 1 flips everything from the lowest 1 down. The & removes that 1.`, cells('n', bits(n), at('on', low), { sub: false }), cells('n − 1', bits(n - 1), (i) => (i >= low ? 'alt' : ''), { sub: false }), cells('n & (n − 1)', bits(next), {}, { sub: false }), vars({ count }));
      n = next;
    }
    add(4, `Nothing left after ${count} round${count > 1 ? 's' : ''}.`, cells('n', bits(0), {}, { sub: false }), vars({ count }));
    return count;
  },
});
