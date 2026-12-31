import { problem, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Greedy blocks',
  title: 'How far does the next jump reach?',
  intro: 'Blue squares need the <strong>same number of jumps</strong>. At the end of the block, count one more.',
  hook: "Count the blocks, not the jumps.",
  code: ['jumps = 0; block_end = farthest = 0', 'for i in range(len(nums) - 1):', '    farthest = max(farthest, i + nums[i])', '    if i == block_end:', '        jumps += 1; block_end = farthest', 'return jumps'],
  quiz: { question: 'Why not always take the longest jump?', options: ['A shorter one may land on a better square', 'It could go past the end', 'It takes longer'], answer: 0, right: 'Correct. What matters is how far you get from there.', wrong: 'Not quite. Try [2, 3, 1, 1, 4].' },
  presets: [
    { label: '2 3 1 1 4', nums: [2, 3, 1, 1, 4], expect: 2 },
    { label: 'longer', nums: [1, 2, 1, 3, 1, 1, 2], expect: 3 },
    { label: 'already there', nums: [0], expect: 0 },
  ],
  run({ nums }: { nums: number[] }, add) {
    let jumps = 0, end = 0, far = 0, start = 0;
    const draw = (i: number) => [cells('longest jump', nums, (k) => (k === i ? 'on' : k >= start && k <= end ? 'alt' : k < start ? 'out' : '')), vars({ jumps, block_end: end, farthest: far })];
    add(0, 'With 0 jumps you are on square 0.', ...draw(-1));
    for (let i = 0; i < nums.length - 1; i++) {
      const old = far;
      far = Math.max(far, i + nums[i]);
      add(2, `From square ${i} you get to ${i + nums[i]}. ${far > old ? `The farthest is ${far} now.` : `The farthest is still ${far}.`}`, ...draw(i));
      if (i === end) { jumps++; start = end + 1; end = far; add(4, `The block is finished. Jump number ${jumps} covers the squares ${start} to ${Math.min(end, nums.length - 1)}.`, ...draw(-1)); }
    }
    add(5, `The last square is in the current block: ${jumps} jump${jumps === 1 ? '' : 's'}.`, ...draw(nums.length - 1));
    return jumps;
  },
});
