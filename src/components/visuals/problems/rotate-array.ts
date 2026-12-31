import { problem, cells, type State } from '../kit.ts';

export default problem({
  kicker: 'Three reversals',
  title: 'How do two blocks change places?',
  intro: 'Reverse <strong>everything</strong>. Now the blocks are in place, but backwards. So reverse <strong>each block</strong>.',
  hook: "Turn it all round, then each part.",
  code: ['k %= n', 'reverse(0, n - 1)', 'reverse(0, k - 1)', 'reverse(k, n - 1)'],
  quiz: { question: '5 numbers, k = 12. How far do you have to rotate?', options: ['12', '2', '7'], answer: 1, right: 'Correct. Two whole rounds change nothing.', wrong: 'Not quite. After 5 places everything is as it was.' },
  presets: [
    { label: '7 numbers, k = 3', nums: [1, 2, 3, 4, 5, 6, 7], k: 3, expect: [5, 6, 7, 1, 2, 3, 4] },
    { label: 'k larger than n', nums: [1, 2, 3, 4], k: 6, expect: [3, 4, 1, 2] },
  ],
  run({ nums, k }: { nums: number[]; k: number }, add) {
    const a = [...nums], keys = nums.map((_, i) => i), n = a.length, r = k % n;
    const draw = (m: (i: number) => State) => cells('nums', a, m, { keys: [...keys] });
    const flip = (from: number, to: number) => { for (const x of [a, keys]) x.splice(from, to - from + 1, ...x.slice(from, to + 1).reverse()); };
    add(0, `${k === r ? `The last ${r} should come to the front.` : `${k} % ${n} = ${r}. Whole rounds change nothing.`}`, draw((i) => (i >= n - r ? 'on' : 'alt')));
    flip(0, n - 1);
    add(1, 'Reverse everything. Each block is in the right place, but backwards.', draw((i) => (i < r ? 'on' : 'alt')));
    flip(0, r - 1);
    add(2, `Reverse the first ${r}. This block is finished.`, draw((i) => (i < r ? 'ok' : 'alt')));
    flip(r, n - 1);
    add(3, 'Reverse the rest. Done.', draw(() => 'ok'));
    return a;
  },
});
