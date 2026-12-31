import { problem, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Quickselect',
  title: 'Which group must contain the answer?',
  intro: 'Split around a <strong>pivot</strong>, count, and go on with <strong>one</strong> group only.',
  hook: "Split, then search only one side.",
  code: ['pivot = random.choice(nums)', 'split into larger, equal, smaller', 'if k <= len(larger): go on with larger', 'elif k <= len(larger) + len(equal): return pivot', 'else: k -= skipped ones, go on with smaller'],
  quiz: { question: 'k = 5. There are 3 larger numbers and 1 equal. What next?', options: ['k = 1 in the smaller ones', 'k = 5 in the smaller ones', 'k = 5 in the larger ones'], answer: 0, right: 'Correct. The top 4 are skipped, so number 5 is the first of the rest.', wrong: 'Not quite. How many numbers have you skipped?' },
  presets: [
    { label: 'k = 2', nums: [3, 2, 1, 5, 6, 4], k: 2, expect: 5 },
    { label: 'k = 4, duplicates', nums: [3, 2, 3, 1, 2, 4, 5, 5, 6], k: 4, expect: 4 },
  ],
  run({ nums, k }: { nums: number[]; k: number }, add) {
    let a = [...nums];
    add(0, `Look for number ${k} from the top.`, cells('nums', a, {}, { sub: false }), vars({ k }));
    for (;;) {
      const p = a[a.length >> 1], big = a.filter((x) => x > p), eq = a.filter((x) => x === p), small = a.filter((x) => x < p);
      const row = (hot: string) => [cells('nums', a, (i) => (a[i] === p ? 'on' : ''), { sub: false }), cells('larger', big, () => (hot === 'big' ? 'ok' : hot ? 'out' : 'alt'), { sub: false }), cells('equal', eq, () => (hot === 'eq' ? 'ok' : hot ? 'out' : 'on'), { sub: false }), cells('smaller', small, () => (hot === 'small' ? 'ok' : hot ? 'out' : ''), { sub: false }), vars({ k })];
      add(1, `The pivot is ${p}. ${big.length} larger, ${eq.length} equal, ${small.length} smaller.`, ...row(''));
      if (k <= big.length) { add(2, `Number ${k} is among the ${big.length} larger ones. Forget the rest.`, ...row('big')); a = big; }
      else if (k <= big.length + eq.length) { add(3, `Number ${k} is the pivot itself: ${p}.`, ...row('eq')); return p; }
      else { const skip = big.length + eq.length; add(4, `The top ${skip} are not enough. Look for number ${k} − ${skip} = ${k - skip} among the smaller ones.`, ...row('small')); k -= skip; a = small; }
    }
  },
});
