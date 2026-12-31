import { problem, at, cells } from '../kit.ts';

export default problem({
  kicker: 'Reuse smaller answers',
  title: 'What is left when you drop the last bit?',
  intro: 'Ones in i = ones in <strong>half of i</strong> + its <strong>last bit</strong>.',
  hook: "Drop the last bit and look it up.",
  code: ['ones = [0] * (n + 1)', 'for i in range(1, n + 1):', '    ones[i] = ones[i >> 1] + (i & 1)', 'return ones'],
  quiz: { question: '50 has three 1s. How many does 101 have?', options: ['3', '4', '6'], answer: 1, right: 'Correct. 101 is 50 with a 1 at the end.', wrong: 'Not quite. 101 >> 1 is 50, and 101 is odd.' },
  presets: [
    { label: 'up to 8', n: 8, expect: [0, 1, 1, 2, 1, 2, 2, 3, 1] },
    { label: 'up to 5', n: 5, expect: [0, 1, 1, 2, 1, 2] },
  ],
  run({ n }: { n: number }, add) {
    const ones = [0];
    const draw = (i: number) => cells('ones', Array.from({ length: n + 1 }, (_, k) => ones[k] ?? ''), { ...(i > 0 ? at('alt', i >> 1) : {}), ...at('on', i) });
    add(0, '0 has no 1s.', draw(0));
    for (let i = 1; i <= n; i++) {
      ones[i] = ones[i >> 1] + (i & 1);
      const b = i.toString(2);
      add(2, `${i} is ${b}. Without the last bit: ${b.slice(0, -1) || '0'}, which is ${i >> 1}. So ${ones[i >> 1]} + ${i & 1} = ${ones[i]}.`, cells(`bits of ${i}`, [...b], (k) => (k === b.length - 1 ? 'on' : 'alt'), { sub: false }), draw(i));
    }
    add(3, 'Every number looked up one smaller answer.', draw(-1));
    return ones;
  },
});
