import { problem, ptr, cells } from '../kit.ts';

export default problem({
  kicker: 'Read and write',
  title: 'Is this number new?',
  intro: '<strong>read</strong> looks at everything. <strong>write</strong> moves only when something new is found.',
  hook: "One reads, one writes.",
  code: ['write = 1', 'for read in range(1, len(nums)):', '    if nums[read] != nums[write - 1]:', '        nums[write] = nums[read]; write += 1', 'return write'],
  quiz: { question: 'Can write get ahead of read?', options: ['Yes', 'No'], answer: 1, right: 'Correct. It moves at most as often as read does.', wrong: 'Not quite. When does write move at all?' },
  presets: [
    { label: '1 1 2 2 3', nums: [1, 1, 2, 2, 3], expect: [1, 2, 3] },
    { label: 'many equal', nums: [0, 0, 0, 1, 1, 4, 4], expect: [0, 1, 4] },
    { label: 'no duplicates', nums: [2, 5, 7], expect: [2, 5, 7] },
  ],
  run({ nums }: { nums: number[] }, add) {
    const a = [...nums];
    let w = 1;
    const draw = (r: number) => cells('nums', a, (i) => (i === r ? 'on' : i < w ? 'ok' : i < r ? 'out' : ''), { tags: ptr(r < a.length ? { write: w, read: r } : { write: w }) });
    add(0, 'The first number is always new. It stays.', draw(1));
    for (let r = 1; r < a.length; r++) {
      const last = a[w - 1], x = a[r];
      if (x !== last) { a[w] = x; w++; add(3, `${x} is not ${last}. It is new: write it to position ${w - 1}.`, draw(r)); }
      else add(2, `${x} is the same as the last one kept. Read on.`, draw(r));
    }
    add(4, `${w} different numbers. The rest doesn't matter.`, draw(a.length));
    return a.slice(0, w);
  },
});
