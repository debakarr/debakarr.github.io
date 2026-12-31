import { problem, at, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Dynamic programming',
  title: 'Which number came last?',
  intro: 'Ways for a total = the sum of the ways for every total <strong>one number earlier</strong>.',
  hook: "Which number came last? Add them all up.",
  code: ['ways = [1] + [0] * target', 'for total in range(1, target + 1):', '    for num in nums:', '        if num <= total: ways[total] += ways[total - num]', 'return ways[target]'],
  quiz: { question: 'Are 1 + 3 and 3 + 1 counted separately?', options: ['Yes', 'No'], answer: 0, right: 'Correct. They have different last numbers.', wrong: 'Not quite. Total 4 looks back by 3 and also by 1.' },
  presets: [
    { label: '1 2 3 → 4', nums: [1, 2, 3], target: 4, expect: 7 },
    { label: '2 5 → 9', nums: [2, 5], target: 9, expect: 3 },
    { label: '2 → 3', nums: [2], target: 3, expect: 0 },
  ],
  run({ nums, target }: { nums: number[]; target: number }, add) {
    const w = [1];
    const draw = (t: number, from: number[] = []) => [vars({ nums: nums.join(', ') }), cells('ways for each total', Array.from({ length: target + 1 }, (_, i) => w[i] ?? ''), { ...at('on', ...from), ...at('ok', t) })];
    add(0, 'One way to reach 0: take nothing.', ...draw(0));
    for (let t = 1; t <= target; t++) {
      const from = nums.filter((n) => n <= t).map((n) => t - n);
      w[t] = from.reduce((a, f) => a + w[f], 0);
      add(3, from.length ? `Total ${t}: come from ${from.join(', ')}. ${from.map((f) => w[f]).join(' + ')} = ${w[t]}.` : `Total ${t}: every number is too big. 0 ways.`, ...draw(t, from));
    }
    add(4, `${w[target]} way${w[target] === 1 ? '' : 's'} to reach ${target}.`, ...draw(target));
    return w[target];
  },
});
