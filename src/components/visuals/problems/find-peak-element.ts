import { problem, bars, vars } from '../kit.ts';

export default problem({
  kicker: 'Binary search without order',
  title: 'Which way is up?',
  intro: 'Uphill there is <strong>always</strong> a peak. So you can drop the other half.',
  hook: "Go where it goes up.",
  code: ['low, high = 0, len(nums) - 1', 'while low < high:', '    mid = (low + high) // 2', '    if nums[mid] < nums[mid + 1]: low = mid + 1', '    else: high = mid', 'return low'],
  quiz: { question: 'It goes down after mid. Why high = mid, and not mid - 1?', options: ['mid may be the peak itself', 'To avoid an endless loop'], answer: 0, right: 'Correct. It is larger than its right neighbour, so it is still in the running.', wrong: 'Not quite. Can you already rule mid out?' },
  presets: [
    { label: 'two peaks', nums: [1, 2, 1, 3, 5, 6, 4], expect: 5 },
    { label: 'only rising', nums: [1, 2, 3, 4], expect: 3 },
    { label: 'only falling', nums: [9, 6, 4, 2, 1], expect: 0 },
  ],
  run({ nums }: { nums: number[] }, add) {
    let lo = 0, hi = nums.length - 1;
    const draw = (mid = -9) => bars('nums', nums, (i) => (i === mid ? 'alt' : i === mid + 1 ? 'on' : i < lo || i > hi ? 'out' : ''), { tags: { ...Object.fromEntries(nums.map((_, i) => [i, `${i}`])) } });
    add(0, 'A peak is certainly somewhere between the two ends.', draw(), vars({ low: lo, high: hi }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1, up = nums[mid] < nums[mid + 1], view = draw(mid), v = vars({ low: lo, high: hi, mid });
      if (up) lo = mid + 1; else hi = mid;
      add(up ? 3 : 4, up ? `${nums[mid]} to ${nums[mid + 1]} goes up. There must be a peak on the right.` : `${nums[mid]} to ${nums[mid + 1]} goes down. The peak is at ${mid} or further left.`, view, v);
    }
    add(5, `Only index ${lo} is left. ${nums[lo]} is a peak.`, bars('nums', nums, (i) => (i === lo ? 'ok' : 'out')), vars({ low: lo, high: hi }));
    return lo;
  },
});
