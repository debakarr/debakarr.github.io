import { problem, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Binary search for a cut',
  title: 'Does the left half hold the smaller numbers?',
  intro: 'Blue is the <strong>left half</strong>. Its size is fixed, so one cut decides the other.',
  hook: "Find the cut, not the median.",
  code: ['a = shorter array; half = (m + n + 1) // 2', 'i = numbers taken from a, j = half - i', 'if a_left > b_right: high = i - 1', 'elif b_left > a_right: low = i + 1', 'else: the cut is right, read off the median'],
  quiz: { question: 'a_left = 9, b_right = 6. What now?', options: ['Take fewer from a', 'Take more from a', 'Done'], answer: 0, right: 'Correct. 9 has to go to the right side.', wrong: 'Not quite. 9 is on the left and 6 is on the right. Which one is misplaced?' },
  presets: [
    { label: '5 and 6 numbers', a: [1, 3, 8, 9, 15], b: [7, 11, 18, 19, 21, 25], expect: 11 },
    { label: 'even total', a: [1, 2, 9], b: [3, 4, 5, 6, 7], expect: 4.5 },
    { label: 'no overlap', a: [8, 9], b: [1, 2, 3], expect: 3 },
  ],
  run({ a, b }: { a: number[]; b: number[] }, add) {
    const half = (a.length + b.length + 1) >> 1;
    let lo = 0, hi = a.length;
    const s = (x: number) => (x === Infinity ? '∞' : x === -Infinity ? '−∞' : String(x));
    const row = (n: string, v: number[], cut: number, bad?: number, ok?: number[]) => cells(n, v, (i) => (i === bad ? 'bad' : ok?.includes(v[i]) ? 'ok' : i < cut ? 'alt' : ''), { sub: false });
    add(0, `${a.length + b.length} numbers, so the left half needs ${half} of them.`, row('a (shorter)', a, 0), row('b', b, 0), vars({ half }));
    for (;;) {
      const i = (lo + hi) >> 1, j = half - i;
      const al = i ? a[i - 1] : -Infinity, ar = i < a.length ? a[i] : Infinity, bl = j ? b[j - 1] : -Infinity, br = j < b.length ? b[j] : Infinity;
      const info = vars({ i, j, a_left: s(al), a_right: s(ar), b_left: s(bl), b_right: s(br) });
      if (al > br) { add(2, `Take ${i} from a and ${j} from b. But ${al} on the left is bigger than ${br} on the right. Take fewer from a.`, row('a (shorter)', a, i, i - 1), row('b', b, j, j), info); hi = i - 1; continue; }
      if (bl > ar) { add(3, `Take ${i} from a and ${j} from b. But ${bl} on the left is bigger than ${ar} on the right. Take more from a.`, row('a (shorter)', a, i, i), row('b', b, j, j - 1), info); lo = i + 1; continue; }
      const odd = (a.length + b.length) % 2, L = Math.max(al, bl), R = Math.min(ar, br), med = odd ? L : (L + R) / 2;
      add(1, `Take ${i} from a and ${j} from b. Nothing on the left is bigger than anything on the right.`, row('a (shorter)', a, i), row('b', b, j), info);
      add(4, odd ? `Odd total: the median is the largest on the left, ${L}.` : `Even total: (${L} + ${R}) / 2 = ${med}.`, row('a (shorter)', a, i, -1, odd ? [L] : [L, R]), row('b', b, j, -1, odd ? [L] : [L, R]), vars({ median: med }));
      return med;
    }
  },
});
