import { problem, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Greedy range',
  title: 'How many brackets could be open now?',
  intro: 'A star may add one, remove one or do nothing. Keep the whole <strong>range</strong> of possible counts.',
  hook: "Carry a range, not a guess.",
  code: ['low = high = 0', 'for ch in s:', '    "(": both + 1    ")": both - 1    "*": low - 1, high + 1', '    if high < 0: return False', '    low = max(low, 0)', 'return low == 0'],
  quiz: { question: 'At the end, low = 1 and high = 4. Valid?', options: ['Yes', 'No'], answer: 1, right: 'Correct. At least one bracket stays open, whatever the stars are.', wrong: 'Not quite. Is 0 one of the possible counts?' },
  presets: [
    { label: '(*))', s: '(*))', expect: true },
    { label: '(*)', s: '(*)', expect: true },
    { label: '*(', s: '*(', expect: false },
    { label: '())*', s: '())*', expect: false },
  ],
  run({ s }: { s: string }, add) {
    let lo = 0, hi = 0;
    const draw = (i: number) => [cells('s', [...s], (k) => (k === i ? 'on' : k < i ? 'out' : ''), { sub: false }), cells('brackets that could be open', Array.from({ length: s.length + 1 }, (_, k) => k), (k) => (k >= lo && k <= hi ? 'ok' : 'out'), { sub: false }), vars({ low: lo, high: hi })];
    add(0, 'At the start, nothing is open.', ...draw(-1));
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      lo += c === '(' ? 1 : -1; hi += c === ')' ? -1 : 1;
      if (hi < 0) { add(3, 'Even in the best case there is one ) too many. Return False.', ...draw(i)); return false; }
      const cut = lo < 0;
      lo = Math.max(0, lo);
      add(cut ? 4 : 2, `${c === '(' ? 'One more is open in every case.' : c === ')' ? 'One is closed in every case.' : 'The star could open one, close one or do nothing.'}${cut ? ' Counts below 0 are not allowed, so cut them off.' : ''}`, ...draw(i));
    }
    const ok = lo === 0;
    add(5, ok ? '0 is possible. Return True.' : `At least ${lo} stay${lo === 1 ? 's' : ''} open. Return False.`, ...draw(s.length));
    return ok;
  },
});
