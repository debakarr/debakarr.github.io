import { problem, at, cells } from '../kit.ts';

export default problem({
  kicker: 'Dynamic programming',
  title: 'What is the cheapest way to stand here?',
  intro: 'Paid here = this step + the <strong>cheaper</strong> of the two before it.',
  hook: "Cheaper of the two below, plus this one.",
  code: ['two_back = one_back = 0', 'for price in cost:', '    two_back, one_back = one_back, price + min(two_back, one_back)', 'return min(two_back, one_back)'],
  quiz: { question: 'Why min at the end, and not just the last step?', options: ['The top can be reached from two steps', 'The last may be free', 'To round down'], answer: 0, right: 'Correct. From the second to last you jump right over the last one.', wrong: 'Not quite. From which steps can you reach the top?' },
  presets: [
    { label: '10 15 20', cost: [10, 15, 20], expect: 15 },
    { label: 'expensive steps', cost: [1, 100, 1, 1, 1, 100, 1, 1, 100, 1], expect: 6 },
  ],
  run({ cost }: { cost: number[] }, add) {
    const paid: number[] = [];
    const draw = (i: number) => [cells('price of each step', cost, at('on', i), { sub: false }), cells('paid when standing here', cost.map((_, k) => paid[k] ?? ''), { ...at('alt', i - 1, i - 2), ...at('ok', i) }, { sub: false })];
    add(0, 'You may start on step 0 or on step 1 for free.', ...draw(-5));
    cost.forEach((c, i) => {
      const a = paid[i - 1] ?? 0, b = paid[i - 2] ?? 0;
      paid.push(c + (i < 2 ? 0 : Math.min(a, b)));
      add(2, i < 2 ? `Start on step ${i}: pay ${c}.` : `Come from ${a <= b ? 'one' : 'two'} back: ${c} + min(${b}, ${a}) = ${paid[i]}.`, ...draw(i));
    });
    const n = cost.length, r = Math.min(paid[n - 1], paid[n - 2]);
    add(3, `The top can be reached from the last two: min(${paid[n - 2]}, ${paid[n - 1]}) = ${r}.`, ...draw(n));
    return r;
  },
});
