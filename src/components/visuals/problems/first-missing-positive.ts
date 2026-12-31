import { problem, cells, type State } from '../kit.ts';

export default problem({
  kicker: 'Array as a table',
  title: 'Who sits on the wrong seat?',
  intro: 'Number <strong>x</strong> belongs on seat <strong>x</strong>. Numbers without a seat don\'t matter.',
  hook: "Everyone to their own seat.",
  code: ['for i in range(n):', '    while nums[i] has a seat and is not on it:', '        swap nums[i] with whoever sits there', 'for i in range(n):', '    if nums[i] != i + 1: return i + 1', 'return n + 1'],
  quiz: { question: 'Five numbers. What is the largest possible answer?', options: ['5', '6', 'No limit'], answer: 1, right: 'Correct. Only if 1 to 5 are all there.', wrong: 'Not quite. What if the array is 1, 2, 3, 4, 5?' },
  presets: [
    { label: '3 4 -1 1', nums: [3, 4, -1, 1], expect: 2 },
    { label: 'all there', nums: [2, 3, 1], expect: 4 },
    { label: 'nothing useful', nums: [7, 8, 9], expect: 1 },
    { label: 'duplicates', nums: [1, 1, 3], expect: 2 },
  ],
  run({ nums }: { nums: number[] }, add) {
    const a = [...nums], keys = nums.map((_, i) => i), n = a.length;
    const draw = (i: number, m: State = 'on', j = -1) => cells('nums (small: seat)', a, (k) => (k === i ? m : k === j ? 'alt' : a[k] === k + 1 ? 'ok' : ''), { sub: (k) => String(k + 1), keys: [...keys] });
    add(0, `The answer lies between 1 and ${n + 1}.`, draw(-1));
    for (let i = 0; i < n; i++) {
      while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] !== a[i]) {
        const s = a[i] - 1, x = a[i], y = a[s];
        for (const v of [a, keys]) [v[i], v[s]] = [v[s], v[i]];
        add(2, `${x} belongs on seat ${x}. Swap it with the ${y}.`, draw(i, 'on', s));
      }
      add(1, a[i] === i + 1 ? `Seat ${i + 1} holds the ${a[i]}. Right.` : a[i] >= 1 && a[i] <= n ? `Another ${a[i]} is on its seat already. Leave this one.` : `${a[i]} has no seat here. Leave it.`, draw(i));
    }
    for (let i = 0; i < n; i++) if (a[i] !== i + 1) { add(4, `Seat ${i + 1} is the first with the wrong number. ${i + 1} is missing.`, draw(i, 'bad')); return i + 1; }
    add(5, `Every seat is right. The next number, ${n + 1}, is missing.`, draw(-1));
    return n + 1;
  },
});
