import { problem, ptr, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Two pointers',
  title: 'Which number can never be in the answer?',
  intro: 'Compare the sum of both ends with the target, and <strong>drop</strong> the end that can no longer help.',
  hook: "Too big: drop the big one. Too small: drop the small one.",
  code: ['left, right = 0, len(numbers) - 1', 'while left < right:', '    total = numbers[left] + numbers[right]', '    if total == target: return [left + 1, right + 1]', '    if total > target: right -= 1', '    else: left += 1'],
  quiz: { question: 'The sum is too small. Which finger moves?', options: ['Left', 'Right'], answer: 0, right: 'Correct. Moving the right one would make it even smaller.', wrong: 'Not quite. What happens to the sum if the right one moves in?' },
  presets: [
    { label: '2 7 11 15', nums: [2, 7, 11, 15], target: 9, expect: [1, 2] },
    { label: 'meets in the middle', nums: [1, 3, 4, 6, 8, 11], target: 10, expect: [3, 4] },
    { label: 'negatives', nums: [-5, -2, 0, 3, 9], target: 1, expect: [2, 4] },
  ],
  run({ nums, target }: { nums: number[]; target: number }, add) {
    let l = 0, r = nums.length - 1;
    const draw = (m: State) => [cells('numbers', nums, (i) => (i < l || i > r ? 'out' : i === l || i === r ? m : ''), { tags: ptr({ left: l, right: r }), sub: (i) => i + 1 }), vars({ target, total: nums[l] + nums[r] })];
    add(0, 'One finger on each end.', ...draw('on'));
    while (l < r) {
      const t = nums[l] + nums[r];
      if (t === target) { add(3, `${nums[l]} + ${nums[r]} = ${target}. Return [${l + 1}, ${r + 1}].`, ...draw('ok')); return [l + 1, r + 1]; }
      const big = t > target;
      add(2, `${nums[l]} + ${nums[r]} = ${t}. Too ${big ? 'big' : 'small'}.`, ...draw('on'));
      const gone = big ? nums[r--] : nums[l++];
      add(big ? 4 : 5, `${gone} is too ${big ? 'big even for the smallest' : 'small even for the largest'} partner left. Drop it.`, ...draw('on'));
    }
  },
});
