import { problem, ptr, cells, type State } from '../kit.ts';

export default problem({
  kicker: 'Binary search',
  title: 'Which half can you trust?',
  intro: 'The <strong>blue</strong> half is sorted, so its two ends tell you whether the target is inside.',
  hook: "One half is always sorted. Ask that one.",
  code: ['while lo <= hi:', '    mid = (lo + hi) // 2', '    if nums[mid] == target: return mid', '    if nums[lo] <= nums[mid]:  # left half sorted', '        go left if nums[lo] <= target < nums[mid] else right', '    else:  # right half sorted', '        go right if nums[mid] < target <= nums[hi] else left', 'return -1'],
  quiz: { question: 'Can both halves be unsorted?', options: ['Yes, sometimes', 'No, there is only one drop'], answer: 1, right: 'Correct. One drop can break only one half.', wrong: 'Not quite. How many places does the order break after one rotation?' },
  presets: [
    { label: 'find 0', nums: [4, 5, 6, 7, 0, 1, 2], target: 0, expect: 4 },
    { label: 'find 3 (missing)', nums: [4, 5, 6, 7, 0, 1, 2], target: 3, expect: -1 },
    { label: 'find 6', nums: [6, 7, 1, 2, 3, 4, 5], target: 6, expect: 0 },
  ],
  run({ nums, target }: { nums: number[]; target: number }, add) {
    let lo = 0, hi = nums.length - 1;
    const draw = (mid = -1, a = 1, b = 0, m: State = 'on') => cells(`nums, looking for ${target}`, nums, (i) => (i === mid ? m : i < lo || i > hi ? 'out' : i >= a && i <= b ? 'alt' : ''), { tags: ptr({ lo, ...(mid >= 0 ? { mid } : {}), hi }) });
    add(0, `${target} could be anywhere.`, draw());
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (nums[mid] === target) { add(2, `The middle is ${target}. Return index ${mid}.`, draw(mid, 1, 0, 'ok')); return mid; }
      const left = nums[lo] <= nums[mid];
      const [a, b] = left ? [lo, mid] : [mid, hi];
      const inside = left ? nums[lo] <= target && target < nums[mid] : nums[mid] < target && target <= nums[hi];
      add(left ? 3 : 5, `The ${left ? 'left' : 'right'} half runs ${nums[a]}..${nums[b]} without a drop, so it is sorted.`, draw(mid, a, b));
      if (left === inside) hi = mid - 1; else lo = mid + 1;
      add(left ? 4 : 6, `${target} is ${inside ? '' : 'not '}inside ${nums[a]}..${nums[b]}. ${inside ? 'Go there.' : 'It can only be in the other half.'}`, draw());
    }
    add(7, 'lo passed hi. The target is not here: return -1.', draw());
    return -1;
  },
});
