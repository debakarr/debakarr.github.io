import { problem, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Search the answer',
  title: 'Is this limit enough?',
  intro: 'Fill each part up to the <strong>limit</strong>. Too many parts? The limit must go <strong>up</strong>.',
  hook: "Guess the limit, count the parts.",
  code: ['low, high = max(nums), sum(nums)', 'while low < high:', '    mid = (low + high) // 2', '    if parts_needed(mid) <= k: high = mid', '    else: low = mid + 1', 'return low'],
  quiz: { question: 'Limit 20 needs 3 parts, 4 are allowed. What now?', options: ['Raise the limit', 'Try a lower one'], answer: 1, right: 'Correct. It works, so perhaps a smaller one does too.', wrong: 'Not quite. Fewer parts than allowed is fine.' },
  presets: [
    { label: '2 parts', nums: [7, 2, 5, 10, 8], k: 2, expect: 18 },
    { label: '3 parts', nums: [4, 3, 2, 6, 5, 1], k: 3, expect: 8 },
  ],
  run({ nums, k }: { nums: number[]; k: number }, add) {
    let low = Math.max(...nums), high = nums.reduce((a, b) => a + b);
    const split = (limit: number) => { const p: number[] = []; let part = 0, load = 0; for (const n of nums) { if (load + n > limit) { part++; load = 0; } load += n; p.push(part); } return p; };
    const draw = (limit?: number) => {
      const p = limit === undefined ? [] : split(limit);
      const sums = p.length ? Array.from({ length: p[p.length - 1] + 1 }, (_, i) => nums.filter((_n, j) => p[j] === i).reduce((a, b) => a + b, 0)) : [];
      return [cells('nums (small: part)', nums, (i) => (p.length ? (p[i] >= k ? 'bad' : p[i] % 2 ? 'alt' : 'ok') : ''), { sub: (i) => (p.length ? String(p[i] + 1) : ' ') }), cells('sum of each part', sums, (i) => (i >= k ? 'bad' : ''), { sub: (i) => String(i + 1) }), vars({ low, high, ...(limit === undefined ? {} : { limit }) })];
    };
    add(0, `The limit is at least ${low}, the largest number, and at most ${high}, the sum.`, ...draw());
    while (low < high) {
      const mid = (low + high) >> 1, n = split(mid).at(-1)! + 1, ok = n <= k, shown = draw(mid);
      if (ok) high = mid; else low = mid + 1;
      add(ok ? 3 : 4, ok ? `Limit ${mid}: ${n} part${n > 1 ? 's are' : ' is'} enough. Try a lower one, up to ${mid} at most.` : `Limit ${mid} needs ${n} parts, but only ${k} are allowed. Go above ${mid}.`, ...shown);
    }
    add(5, `The border is found. ${low} is the smallest limit that works.`, ...draw(low));
    return low;
  },
});
