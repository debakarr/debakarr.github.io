import { problem, cells, vars, table } from '../kit.ts';

export default problem({
  kicker: 'Dynamic programming',
  title: 'When is the worst product the best one?',
  intro: 'Carry the <strong>highest</strong> and the <strong>lowest</strong> product ending here. A minus sign swaps them.',
  hook: "Keep the best and the worst.",
  code: ['best = high = low = nums[0]', 'for num in nums[1:]:', '    options = (num, num * high, num * low)', '    high, low = max(options), min(options)', '    best = max(best, high)', 'return best'],
  quiz: { question: 'high = 6, low = -4, num = -5. What is the new high?', options: ['-5', '20', '30'], answer: 1, right: 'Correct. The lowest times a negative: -4 × -5.', wrong: 'Not quite. Work out all three: -5, -30 and 20.' },
  presets: [
    { label: '2 -3 4 -2', nums: [2, -3, 4, -2], expect: 48 },
    { label: '2 3 -2 4', nums: [2, 3, -2, 4], expect: 6 },
    { label: 'with a zero', nums: [-2, 0, -1, 3], expect: 3 },
  ],
  run({ nums }: { nums: number[] }, add) {
    let best = nums[0], high = nums[0], low = nums[0];
    const draw = (i: number) => [cells('nums', nums, (k) => (k === i ? 'on' : k < i ? 'out' : '')), table('ending here', [['high', high], ['low', low]]), vars({ best })];
    add(0, `The run starts with ${nums[0]}. It is the highest and the lowest at once.`, ...draw(0));
    nums.slice(1).forEach((n, k) => {
      const o = [n, n * high, n * low].map((x) => x + 0);
      add(2, `Candidates: ${n} alone, ${n} × ${high} = ${o[1]}, ${n} × ${low} = ${o[2]}.`, ...draw(k + 1));
      const flip = n < 0 && o[2] === Math.max(...o) && low < 0;
      high = Math.max(...o); low = Math.min(...o); best = Math.max(best, high);
      add(3, `${flip ? 'Two negatives make a positive: the lowest became the highest. ' : ''}high = ${high}, low = ${low}.`, ...draw(k + 1));
    });
    add(5, `The largest product is ${best}.`, ...draw(nums.length));
    return best;
  },
});
