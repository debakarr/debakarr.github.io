import { problem, cells } from '../kit.ts';

export default problem({
  kicker: 'Monotonic deque',
  title: 'Who can still become the maximum?',
  intro: 'The <strong>candidates</strong> go from large to small. A bigger newcomer removes the smaller ones.',
  hook: "A bigger newcomer sends the smaller ones home.",
  code: ['for i, num in enumerate(nums):', '    while the last candidate <= num: candidates.pop()', '    candidates.append(i)', '    if candidates[0] left the window: candidates.popleft()', '    if i >= k - 1: result.append(nums[candidates[0]])', 'return result'],
  quiz: { question: 'Candidates 9, 6, 4. A 7 comes in. What is left?', options: ['9, 7', '9, 6, 4, 7', '7'], answer: 0, right: 'Correct. 6 and 4 are older and smaller than 7.', wrong: 'Not quite. Only candidates smaller than 7 have to go.' },
  presets: [
    { label: 'k = 3', nums: [1, 3, -1, -3, 5, 3, 6, 7], k: 3, expect: [3, 3, 5, 5, 6, 7] },
    { label: 'falling', nums: [9, 7, 5, 4, 6], k: 3, expect: [9, 7, 6] },
  ],
  run({ nums, k }: { nums: number[]; k: number }, add) {
    let q: number[] = [];
    const res: number[] = [];
    const draw = (i: number) => [
      cells('nums', nums, (j) => (j === i ? 'on' : j <= i && j > i - k ? 'alt' : j <= i - k ? 'out' : ''), { sub: false }),
      cells('candidates', q.map((j) => nums[j]), (j) => (j === 0 ? 'ok' : ''), { sub: (j) => `pos ${q[j]}`, keys: q }),
      cells('result', res, {}, { sub: false }),
    ];
    add(0, `A window of ${k} slides over the numbers.`, ...draw(-1));
    nums.forEach((n, i) => {
      const gone = q.filter((j) => nums[j] <= n);
      q = [...q.filter((j) => nums[j] > n), i];
      add(gone.length ? 1 : 2, gone.length ? `${n} arrives. ${gone.map((j) => nums[j]).join(' and ')} ${gone.length > 1 ? 'are' : 'is'} older and not bigger, so out.` : `${n} arrives and lines up at the end.`, ...draw(i));
      const left = q[0] <= i - k ? nums[q.shift()!] : null;
      if (i >= k - 1) { res.push(nums[q[0]]); add(left === null ? 4 : 3, `${left === null ? '' : `${left} has left the window. `}The front is the maximum: ${nums[q[0]]}.`, ...draw(i)); }
    });
    return res;
  },
});
