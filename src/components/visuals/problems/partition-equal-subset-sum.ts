import { problem, cells } from '../kit.ts';

export default problem({
  kicker: 'Subset sums',
  title: 'Which sums can you reach?',
  intro: 'Every number can be <strong>left out</strong> or <strong>added</strong> to all sums so far.',
  hook: "Which sums can I reach?",
  code: ['half, odd = divmod(sum(nums), 2)', 'if odd: return False', 'reachable = {0}', 'for num in nums:', '    reachable |= {s + num for s in reachable}', 'return half in reachable'],
  quiz: { question: 'Reachable: 0, 3. The next number is 4. What now?', options: ['0, 3, 4, 7', '4, 7', '0, 3, 7'], answer: 0, right: 'Correct. The old ones stay, because you may leave the 4 out.', wrong: 'Not quite. You may leave the 4 out or take it.' },
  presets: [
    { label: '1 5 11 5', nums: [1, 5, 11, 5], expect: true },
    { label: '2 3 7 2', nums: [2, 3, 7, 2], expect: true },
    { label: '1 2 9', nums: [1, 2, 9], expect: false },
    { label: 'odd total', nums: [1, 2, 4], expect: false },
  ],
  run({ nums }: { nums: number[] }, add) {
    const total = nums.reduce((a, b) => a + b), half = total / 2;
    add(0, `The total is ${total}. ${total % 2 ? 'That is odd.' : `Each half must be ${half}.`}`, cells('nums', nums, {}, { sub: false }));
    if (total % 2) { add(1, 'An odd total has no equal halves. Return False.', cells('nums', nums, {}, { sub: false })); return false; }
    let r = [0];
    const draw = (i: number, fresh: number[] = []) => [cells('nums', nums, (k) => (k === i ? 'on' : k < i ? 'out' : ''), { sub: false }), cells(`sums up to ${half}`, Array.from({ length: half + 1 }, (_, s) => s), (s) => (fresh.includes(s) ? 'on' : r.includes(s) ? 'ok' : 'out'), { sub: (s) => (s === half ? 'goal' : '') })];
    add(2, 'With no numbers you can reach only 0.', ...draw(-1));
    nums.forEach((n, i) => {
      const fresh = r.map((s) => s + n).filter((s) => s <= half && !r.includes(s));
      add(4, fresh.length ? `Add ${n} to every sum so far. New: ${[...new Set(fresh)].join(', ')}.` : `Adding ${n} gives nothing new up to ${half}.`, ...draw(i, fresh));
      r = [...new Set([...r, ...fresh])];
    });
    const ok = r.includes(half);
    add(5, ok ? `${half} can be reached. The rest is worth ${half} too. Return True.` : `${half} can't be reached. Return False.`, ...draw(nums.length));
    return ok;
  },
});
