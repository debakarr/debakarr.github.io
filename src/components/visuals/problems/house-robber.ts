import { problem, at, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Dynamic programming',
  title: 'Rob this house, or keep the total you had?',
  intro: 'Best here = the larger of <strong>this house + best two back</strong> and <strong>best one back</strong>.',
  hook: "Rob this one, or keep what you had.",
  code: ['two_back = best = 0', 'for money in nums:', '    two_back, best = best, max(best, two_back + money)', 'return best'],
  quiz: { question: '[5, 1, 1, 5]: how much?', options: ['6', '10', '12'], answer: 1, right: 'Correct. Leaving two in a row is allowed.', wrong: 'Not quite. Nothing forces you to rob every second house.' },
  presets: [
    { label: '2 7 9 3 1', nums: [2, 7, 9, 3, 1], expect: 12 },
    { label: '5 1 1 5', nums: [5, 1, 1, 5], expect: 10 },
  ],
  run({ nums }: { nums: number[] }, add) {
    const best: number[] = [];
    const draw = (i: number) => [cells('money', nums, at('on', i)), cells('best up to here', nums.map((_, k) => best[k] ?? ''), { ...at('alt', i - 1, i - 2), ...at('ok', i) }, { sub: false })];
    add(0, 'No houses yet, so the best total is 0.', ...draw(-5));
    nums.forEach((m, i) => {
      const two = best[i - 2] ?? 0, one = best[i - 1] ?? 0;
      best.push(Math.max(one, two + m));
      add(2, `Rob it: ${m} + ${two} = ${m + two}. Leave it: ${one}. ${m + two > one ? 'Rob it.' : 'Leave it.'}`, ...draw(i));
    });
    add(3, `The best total is ${best[best.length - 1]}.`, ...draw(-5), vars({ best: best[best.length - 1] }));
    return best[best.length - 1];
  },
});
