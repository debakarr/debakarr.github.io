import { problem, ptr, cells } from '../kit.ts';

export default problem({
  kicker: 'Three zones',
  title: 'Which zone does this number belong to?',
  intro: '<strong>0</strong> goes left, <strong>2</strong> goes right, <strong>1</strong> stays. Everything between i and high is still unknown.',
  hook: "Zeros to the left, twos to the right.",
  code: ['low, i, high = 0, 0, len(nums) - 1', 'while i <= high:', '    0: swap with low;  low += 1; i += 1', '    2: swap with high; high -= 1', '    1: i += 1'],
  quiz: { question: 'You swapped a 2 to the end. What now?', options: ['Move i on', 'Look at position i again'], answer: 1, right: 'Correct. What came from the end hasn\'t been looked at yet.', wrong: 'Not quite. Do you know the number that has just arrived at i?' },
  presets: [
    { label: '2 0 2 1 1 0', nums: [2, 0, 2, 1, 1, 0], expect: [0, 0, 1, 1, 2, 2] },
    { label: 'backwards', nums: [2, 2, 1, 0], expect: [0, 1, 2, 2] },
  ],
  run({ nums }: { nums: number[] }, add) {
    const a = [...nums], keys = nums.map((_, k) => k);
    let low = 0, i = 0, high = a.length - 1;
    const swap = (x: number, y: number) => { for (const v of [a, keys]) [v[x], v[y]] = [v[y], v[x]]; };
    const draw = () => cells('nums', a, (k) => (k === i && i <= high ? 'on' : k < low || k > high ? 'ok' : k < i ? 'alt' : ''), { keys: [...keys], tags: ptr(i <= high ? { low, i, high } : {}) });
    add(0, 'Everything is unknown at first.', draw());
    while (i <= high) {
      if (a[i] === 0) { const same = low === i; swap(low, i); low++; i++; add(2, `A 0. ${same ? 'It is already at the left border.' : 'Swap it to the left border.'} Both move on.`, draw()); }
      else if (a[i] === 2) { swap(high, i); high--; add(3, i <= high ? `A 2. Swap it to the right border. The ${a[i]} from there is still unknown.` : 'A 2, and it is at the right border already.', draw()); }
      else { i++; add(4, 'A 1. It stays. Move on.', draw()); }
    }
    add(1, 'Nothing unknown is left. The array is sorted.', draw());
    return a;
  },
});
