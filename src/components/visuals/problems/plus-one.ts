import { problem, at, cells, type State } from '../kit.ts';

export default problem({
  kicker: 'Digits',
  title: 'Who takes the extra one?',
  intro: 'A <strong>9</strong> becomes 0 and passes the one along. Any other digit takes it, and you are done.',
  hook: "Nines turn to zero, the first other digit takes the one.",
  code: ['for i in reversed(range(len(digits))):', '    if digits[i] < 9:', '        digits[i] += 1; return digits', '    digits[i] = 0', 'return [1] + digits'],
  quiz: { question: '4 9 9 8 + 1. How many digits change?', options: ['1', '3', '4'], answer: 0, right: 'Correct. The 8 takes the one, so nothing moves on.', wrong: 'Not quite. Begin at the right. Is the last digit a 9?' },
  presets: [
    { label: '1299', d: [1, 2, 9, 9], expect: [1, 3, 0, 0] },
    { label: '123', d: [1, 2, 3], expect: [1, 2, 4] },
    { label: '999', d: [9, 9, 9], expect: [1, 0, 0, 0] },
  ],
  run({ d }: { d: number[] }, add) {
    const a = [...d];
    const draw = (i: number, m: State = 'on') => cells('digits', a, (k) => (k === i ? m : k > i && a[k] === 0 && d[k] === 9 ? 'alt' : ''), { sub: false });
    add(0, 'Start at the last digit. A 1 has to be added there.', draw(a.length - 1));
    for (let i = a.length - 1; i >= 0; i--) {
      if (a[i] < 9) { a[i]++; add(2, `${a[i] - 1} is less than 9. It becomes ${a[i]}, and that's it.`, draw(i, 'ok')); return a; }
      a[i] = 0;
      add(3, 'A 9 becomes 0. The one moves on to the left.', draw(i, 'alt'));
    }
    a.unshift(1);
    add(4, 'All digits were nines. Put a 1 in front.', cells('digits', a, at('ok', 0), { sub: false }));
    return a;
  },
});
