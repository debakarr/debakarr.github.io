import { problem, ptr, cells, vars, table, type State } from '../kit.ts';

export default problem({
  kicker: 'Sliding window',
  title: 'How many letters would you have to repaint?',
  intro: 'Repairs = <strong>window size − most common letter</strong>. Stay within k.',
  hook: "Window size minus the majority is the repair bill.",
  code: ['left = most = 0', 'for right, ch in enumerate(s):', '    count[ch] += 1; most = max(most, count[ch])', '    if right - left + 1 - most > k:', '        count[s[left]] -= 1; left += 1', 'return len(s) - left'],
  quiz: { question: 'Window ABBBC with k = 2. Affordable?', options: ['Yes, 2 repairs', 'No, 3 repairs'], answer: 0, right: 'Correct. Keep the three Bs and repaint A and C.', wrong: 'Not quite. Count what is not a B.' },
  presets: [
    { label: 'AABABBA, k=1', s: 'AABABBA', k: 1, expect: 4 },
    { label: 'ABAB, k=2', s: 'ABAB', k: 2, expect: 4 },
    { label: 'ABCDE, k=1', s: 'ABCDE', k: 1, expect: 2 },
  ],
  run({ s, k }, add) {
    const count: Record<string, number> = {};
    let l = 0, most = 0;
    const draw = (r: number, m: State = 'on') => [cells('s', [...s], (i) => (i >= l && i <= r ? m : 'out'), { tags: ptr({ L: l, R: r }) }), table('count', Object.entries(count).filter(([, v]) => v))];
    add(0, `Up to ${k} letter${k === 1 ? '' : 's'} may be changed.`, ...draw(-1), vars({ k }));
    for (let r = 0; r < s.length; r++) {
      count[s[r]] = (count[s[r]] ?? 0) + 1;
      most = Math.max(most, count[s[r]]);
      const size = r - l + 1, need = size - most;
      add(2, `Take in ${s[r]}. Size ${size} − most ${most} = ${need} repair${need === 1 ? '' : 's'}. ${need > k ? 'Too many.' : 'Affordable.'}`, ...draw(r, need > k ? 'bad' : 'ok'), vars({ repairs: need, k, size }));
      if (need > k) { count[s[l]]--; l++; add(4, `Let go of ${s[l - 1]} on the left. The window slides at size ${r - l + 1}.`, ...draw(r), vars({ k, size: r - l + 1 })); }
    }
    add(5, `The window ended at size ${s.length - l}. That is the answer.`, ...draw(s.length - 1, 'ok'), vars({ size: s.length - l }));
    return s.length - l;
  },
});
