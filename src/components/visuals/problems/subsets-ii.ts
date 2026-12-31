import { problem, cells, table, type State } from '../kit.ts';

export default problem({
  kicker: 'Backtracking with duplicates',
  title: 'Have I tried this number for this place?',
  intro: 'After sorting, equal numbers are neighbours. For the <strong>same place</strong>, use only the first.',
  hook: "Same number, same level: skip it.",
  code: ['nums.sort()', 'def grow(start):', '    found.append(path[:])', '    for i in range(start, len(nums)):', '        if i > start and nums[i] == nums[i - 1]: continue', '        path.append(nums[i]); grow(i + 1); path.pop()'],
  quiz: { question: 'How many different subsets does [5, 5, 5] have?', options: ['8', '4', '3'], answer: 1, right: 'Correct. Zero, one, two or three 5s.', wrong: 'Not quite. Only the number of 5s makes a difference.' },
  presets: [
    { label: '1 2 2', nums: [1, 2, 2], expect: [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]] },
    { label: '5 5 5', nums: [5, 5, 5], expect: [[], [5], [5, 5], [5, 5, 5]] },
  ],
  run({ nums }: { nums: number[] }, add) {
    const found: number[][] = [], path: number[] = [], used: number[] = [];
    const draw = (i = -1, m: State = 'bad') => [cells('nums', nums, (k) => (k === i ? m : used.includes(k) ? 'on' : ''), { sub: false }), cells('path', path, {}, { sub: false }), table('found', found.map((f, k) => [k + 1, `[${f}]`]), found.length)];
    add(0, 'Sorted, so equal numbers stand side by side.', ...draw());
    const grow = (start: number) => {
      found.push([...path]);
      add(2, path.length ? `Take ${path[path.length - 1]}. Save [${path}].` : 'The empty subset counts too.', ...draw());
      for (let i = start; i < nums.length; i++) {
        if (i > start && nums[i] === nums[i - 1]) { add(4, `Another ${nums[i]} for the same place${path.length ? ` after [${path}]` : ''}. That was tried already: skip.`, ...draw(i)); continue; }
        path.push(nums[i]); used.push(i);
        grow(i + 1);
        path.pop(); used.pop();
      }
    };
    grow(0);
    add(3, `${found.length} subsets, no duplicates.`, ...draw());
    return found;
  },
});
