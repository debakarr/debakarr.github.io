import { problem, cells, type State } from '../kit.ts';

export default problem({
  kicker: 'Counting ways',
  title: 'How many paths meet at this total?',
  intro: 'Each total passes its count on to <strong>total + num</strong> and <strong>total − num</strong>.',
  hook: "Count the ways to each total.",
  code: ['ways = {0: 1}', 'for num in nums:', '    for total, count in ways.items():', '        after[total + num] += count', '        after[total - num] += count', '    ways = after', 'return ways[target]'],
  quiz: { question: 'ways = {1: 2, 5: 3}, the next number is 2. How many ways lead to 3?', options: ['2', '3', '5'], answer: 2, right: 'Correct. 1 + 2 and 5 − 2 meet there: 2 + 3.', wrong: 'Not quite. Two different totals lead to 3.' },
  presets: [
    { label: 'five 1s', nums: [1, 1, 1, 1, 1], target: 3, expect: 5 },
    { label: '1 2 3', nums: [1, 2, 3], target: 0, expect: 2 },
    { label: 'with a zero', nums: [0, 2], target: 2, expect: 2 },
  ],
  run({ nums, target }: { nums: number[]; target: number }, add) {
    let w = new Map([[0, 1]]);
    const sorted = () => [...w].sort((a, b) => a[0] - b[0]);
    const draw = (i: number, m: State = 'on') => { const s = sorted(); return [cells('nums', nums, (k) => (k === i ? 'on' : k < i ? 'out' : ''), { sub: false }), cells('ways for each total', s.map((x) => x[1]), (k) => (s[k][0] === target ? 'ok' : ''), { sub: (k) => String(s[k][0]) })]; };
    add(0, 'One way to have 0: no numbers used yet. The small number is the total.', ...draw(-1));
    nums.forEach((n, i) => {
      const next = new Map<number, number>();
      let met = '';
      for (const [t, c] of sorted()) for (const x of n ? [t + n, t - n] : [t, t]) { if (next.has(x) && n) met = `Paths meet, so counts add up.`; next.set(x, (next.get(x) ?? 0) + c); }
      w = next;
      add(5, `Every total goes on with +${n} and −${n}. ${n ? met : 'Both lead to the same total, so all counts double.'}`, ...draw(i));
    });
    const r = w.get(target) ?? 0;
    add(6, `${r} way${r === 1 ? '' : 's'} to reach ${target}.`, ...draw(nums.length));
    return r;
  },
});
