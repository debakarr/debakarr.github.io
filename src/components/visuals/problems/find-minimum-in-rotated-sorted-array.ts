import { problem, ptr, bars } from '../kit.ts';

export default problem({
  kicker: 'Binary search',
  title: 'Which half hides the drop?',
  intro: 'Compare the <strong>middle</strong> with the <strong>right end</strong>. If the middle is bigger, the drop is to its right.',
  hook: "Compare with the right end.",
  code: ['lo, hi = 0, len(nums) - 1', 'while lo < hi:', '    mid = (lo + hi) // 2', '    if nums[mid] > nums[hi]: lo = mid + 1', '    else: hi = mid', 'return nums[lo]'],
  quiz: { question: 'Why hi = mid and not mid - 1?', options: ['mid could be the minimum', 'To avoid overflow', 'It is faster'], answer: 0, right: 'Correct. Everything after mid is bigger, but mid itself may be the answer.', wrong: 'Not quite. In [3, 1, 2] the middle is the minimum.' },
  presets: [
    { label: '4 5 6 7 0 1 2', nums: [4, 5, 6, 7, 0, 1, 2], expect: 0 },
    { label: 'not rotated', nums: [1, 2, 3, 4, 5], expect: 1 },
    { label: 'drop at the end', nums: [2, 3, 4, 5, 1], expect: 1 },
  ],
  run({ nums }: { nums: number[] }, add) {
    let lo = 0, hi = nums.length - 1;
    const draw = (mid = -1) => bars('nums', nums, (i) => (i === mid ? 'on' : i < lo || i > hi ? 'out' : mid >= 0 && i === hi ? 'alt' : lo === hi ? 'ok' : ''), { tags: ptr({ lo, ...(mid >= 0 ? { mid } : {}), hi }) });
    add(0, 'The minimum could be anywhere.', draw());
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      const right = nums[mid] > nums[hi];
      add(2, `Middle ${nums[mid]}, right end ${nums[hi]}. ${right ? 'Bigger, so the drop is still ahead.' : 'Smaller, so it only climbs from here.'}`, draw(mid));
      if (right) lo = mid + 1; else hi = mid;
      add(right ? 3 : 4, right ? `Drop ${nums[mid]} and everything left of it.` : `Drop everything right of ${nums[mid]}, but keep ${nums[mid]}.`, draw());
    }
    add(5, `One candidate left: ${nums[lo]}.`, draw());
    return nums[lo];
  },
});
