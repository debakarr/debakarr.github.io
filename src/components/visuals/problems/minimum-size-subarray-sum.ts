import { problem, ptr, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Sliding window',
  title: 'Is it still enough without the first one?',
  intro: 'Too little: <strong>grow</strong> on the right. Enough: note the length and <strong>shrink</strong> on the left.',
  hook: "Enough? Then try it shorter.",
  code: ['left = total = 0', 'for right, num in enumerate(nums):', '    total += num', '    while total >= target:', '        best = min(best, right - left + 1)', '        total -= nums[left]; left += 1', 'return best, or 0'],
  quiz: { question: 'The loop in a loop: is it O(n²)?', options: ['Yes', 'No, O(n)'], answer: 1, right: 'Correct. The left end moves at most n times in total.', wrong: 'Not quite. How often can the left end move altogether?' },
  presets: [
    { label: 'target 7', target: 7, nums: [2, 3, 1, 2, 4, 3], expect: 2 },
    { label: 'one is enough', target: 5, nums: [1, 2, 8, 1], expect: 1 },
    { label: 'never enough', target: 20, nums: [3, 4, 5], expect: 0 },
  ],
  run({ target, nums }: { target: number; nums: number[] }, add) {
    let left = 0, total = 0, best = Infinity;
    const draw = (right: number, m: State = 'on') => [cells('nums', nums, (i) => (i >= left && i <= right ? m : i < left ? 'out' : ''), { tags: right >= 0 && right < nums.length && left <= right ? ptr({ left, right }) : {} }), vars({ total, target, best: best === Infinity ? '–' : best })];
    add(0, `Look for the shortest stretch with a sum of at least ${target}.`, ...draw(-1));
    nums.forEach((x, right) => {
      total += x;
      add(2, `Take in ${x}. The sum is ${total}. ${total >= target ? 'That is enough.' : 'Not enough yet.'}`, ...draw(right, total >= target ? 'ok' : 'on'));
      while (total >= target) {
        const len = right - left + 1, better = len < best;
        best = Math.min(best, len);
        total -= nums[left]; left++;
        add(5, `Length ${len}${better ? ' is the new best' : `, best is ${best}`}. Let go of ${nums[left - 1]}: ${total} is ${total >= target ? 'still enough' : 'too little'}.`, ...draw(right, total >= target ? 'ok' : 'on'));
      }
    });
    const res = best === Infinity ? 0 : best;
    add(6, res ? `The shortest stretch has length ${res}.` : 'It was never enough. Return 0.', ...draw(-1));
    return res;
  },
});
