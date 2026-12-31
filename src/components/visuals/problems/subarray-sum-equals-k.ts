import { problem, cells, vars, table } from '../kit.ts';

export default problem({
  kicker: 'Running totals',
  title: 'Have you seen total − k before?',
  intro: 'If the total was once <strong>total − k</strong>, the stretch since then is worth exactly k.',
  hook: "Have I seen this total minus k?",
  code: ['seen = {0: 1}; total = found = 0', 'for num in nums:', '    total += num', '    found += seen[total - k]', '    seen[total] += 1', 'return found'],
  quiz: { question: 'The total is 5, k = 5. Which earlier total do you look for?', options: ['0', '5', '10'], answer: 0, right: 'Correct. That is the one from before the first number.', wrong: 'Not quite. Calculate total − k.' },
  presets: [
    { label: 'with a negative', nums: [1, 2, 3, -3, 3], k: 3, expect: 5 },
    { label: '1 1 1, k = 2', nums: [1, 1, 1], k: 2, expect: 2 },
    { label: 'k = 0', nums: [2, -2, 0], k: 0, expect: 3 },
  ],
  run({ nums, k }: { nums: number[]; k: number }, add) {
    const seen = new Map([[0, 1]]);
    let total = 0, found = 0;
    const draw = (i: number, hot?: number) => [cells('nums', nums, (j) => (j === i ? 'on' : j < i ? 'alt' : ''), { sub: false }), vars({ total, 'total − k': i < 0 ? '–' : total - k, found }), table('totals seen: how often', [...seen], hot)];
    add(0, 'Before the first number, the total is 0. Note that as seen once.', ...draw(-1));
    nums.forEach((n, i) => {
      total += n;
      const hits = seen.get(total - k) ?? 0;
      found += hits;
      add(3, `The total is ${total}. ${hits ? `${total - k} was there ${hits === 1 ? 'once' : `${hits} times`}: ${hits} new stretch${hits > 1 ? 'es' : ''}.` : `${total - k} was never there.`}`, ...draw(i, total - k));
      seen.set(total, (seen.get(total) ?? 0) + 1);
      add(4, `Note the total ${total}.`, ...draw(i, total));
    });
    add(5, `${found} stretches add up to ${k}.`, ...draw(nums.length));
    return found;
  },
});
