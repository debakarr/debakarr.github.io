import { problem, cells, vars, table, type State } from '../kit.ts';

export default problem({
  kicker: 'Fixed sliding window',
  title: 'What changes when the window moves by one?',
  intro: 'One letter in, one letter out. A match is when <strong>nothing is missing</strong>.',
  hook: "Same length, same counts.",
  code: ['need = Counter(s1); missing = len(s1)', 'for i, ch in enumerate(s2):', '    if need[ch] > 0: missing -= 1', '    need[ch] -= 1', '    if the window is too long: give back s2[i - len(s1)]', '    if missing == 0: return True', 'return False'],
  quiz: { question: 's1 = "aab", the window is "aba". Match?', options: ['Yes', 'No'], answer: 0, right: 'Correct. Two a and one b, in another order.', wrong: 'Not quite. Count the letters and ignore their order.' },
  presets: [
    { label: 'ab in eidbaooo', s1: 'ab', s2: 'eidbaooo', expect: true },
    { label: 'ab in eidboaoo', s1: 'ab', s2: 'eidboaoo', expect: false },
    { label: 'aab in abcaba', s1: 'aab', s2: 'abcaba', expect: true },
  ],
  run({ s1, s2 }: { s1: string; s2: string }, add) {
    const need: Record<string, number> = {};
    for (const c of s1) need[c] = (need[c] ?? 0) + 1;
    const known = Object.keys(need);
    let missing = s1.length;
    const k = s1.length;
    const draw = (i: number, m: State = 'alt', hot?: string) => [cells('s2', [...s2], (j) => (j <= i && j > i - k ? (m === 'ok' ? 'ok' : j === i ? 'on' : 'alt') : ''), { sub: false }), table('still needed', known.map((c) => [c, need[c]]), hot), vars({ missing })];
    add(0, `${k} letters are needed: ${s1}.`, ...draw(-1));
    for (let i = 0; i < s2.length; i++) {
      const c = s2[i], useful = (need[c] ?? 0) > 0;
      if (useful) missing--;
      need[c] = (need[c] ?? 0) - 1;
      let text = `${c} comes in${useful ? ' and is needed' : known.includes(c) ? ', but there are enough of it' : ', but nobody needs it'}.`;
      if (i >= k) { const o = s2[i - k]; need[o]++; if (need[o] > 0) missing++; text += ` ${o} goes out${need[o] > 0 ? ' and is missing again' : ''}.`; }
      if (missing === 0) { add(5, `${text} Nothing is missing: "${s2.slice(i - k + 1, i + 1)}" is a match.`, ...draw(i, 'ok', c)); return true; }
      add(i >= k ? 4 : 3, text, ...draw(i, 'alt', c));
    }
    add(6, 'No window had all the letters. Return False.', ...draw(s2.length + k));
    return false;
  },
});
