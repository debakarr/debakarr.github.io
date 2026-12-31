import { problem, at, cells, type State } from '../kit.ts';

export default problem({
  kicker: 'Binary search on endings',
  title: 'Which ending leaves the most room?',
  intro: '<strong>tails</strong> holds, for each length, the smallest number a run of that length can end with.',
  hook: "Keep every ending as small as possible.",
  code: ['tails = []', 'for num in nums:', '    i = bisect_left(tails, num)', '    if i == len(tails): tails.append(num)', '    else: tails[i] = num', 'return len(tails)'],
  quiz: { question: 'tails = [2, 5, 9] and 6 arrives. What happens?', options: ['[2, 5, 9, 6]', '[2, 5, 6]', '[2, 6, 9]'], answer: 1, right: 'Correct. A run of length 3 can now end in 6 instead of 9.', wrong: 'Not quite. 6 replaces the first ending that is not smaller.' },
  presets: [
    { label: 'classic', nums: [10, 9, 2, 5, 3, 7, 101, 18], expect: 4 },
    { label: 'mixed runs', nums: [4, 5, 6, 1, 2, 3], expect: 3 },
    { label: 'all equal', nums: [7, 7, 7], expect: 1 },
  ],
  run({ nums }: { nums: number[] }, add) {
    const tails: number[] = [];
    const draw = (k: number, hot = -1, m: State = 'ok') => [cells('nums', nums, (i) => (i === k ? 'on' : i < k ? 'out' : ''), { sub: false }), cells('tails', tails, at(m, hot), { sub: (i) => `len ${i + 1}` })];
    add(0, 'No runs yet.', ...draw(-1));
    nums.forEach((n, k) => {
      const i = tails.findIndex((t) => t >= n);
      if (i < 0) { tails.push(n); add(3, `${n} is bigger than every ending. A run of length ${tails.length} exists now.`, ...draw(k, tails.length - 1)); }
      else { const old = tails[i]; tails[i] = n; add(4, old === n ? `${n} is already the ending for length ${i + 1}. Nothing changes.` : `Length ${i + 1} can end in ${n} instead of ${old}.`, ...draw(k, i, 'alt')); }
    });
    add(5, `The longest run has length ${tails.length}.`, ...draw(nums.length));
    return tails.length;
  },
});
