import { problem, ptr, cells, vars, table, type State } from '../kit.ts';

export default problem({
  kicker: 'Sliding window',
  title: 'It has everything. How much can you cut off?',
  intro: 'The right edge grows until nothing is missing. Then the <strong>left edge cuts</strong>.',
  hook: "Grow until it's valid, shrink until it isn't.",
  code: ['need, missing = Counter(t), len(t)', 'for right, ch in enumerate(s):', '    if need[ch] > 0: missing -= 1', '    need[ch] -= 1', '    while missing == 0:', '        save the window if it is the shortest', '        need[s[left]] += 1; missing += 1 if needed; left += 1', 'return best'],
  quiz: { question: 'need["B"] is -1. What does it mean?', options: ['A bug', 'The window has a spare B', 'B is missing'], answer: 1, right: 'Correct. Cutting one B costs nothing.', wrong: 'Not quite. Every letter we take in lowers its count, needed or not.' },
  presets: [
    { label: 'ABC', s: 'ADOBECODEBANC', t: 'ABC', expect: 'BANC' },
    { label: 'needs two A', s: 'ABAAC', t: 'AA', expect: 'AA' },
    { label: 'impossible', s: 'ABBA', t: 'AC', expect: '' },
  ],
  run({ s, t }, add) {
    const need: Record<string, number> = {};
    for (const c of t) need[c] = (need[c] ?? 0) + 1;
    const wanted = [...new Set<string>(t)];
    let missing = t.length, l = 0, best = '';
    const draw = (r: number, m: State) => [cells('s', [...s], (i) => (i >= l && i <= r ? m : 'out'), { sub: false, tags: ptr({ L: l, R: r }) }), table('need', wanted.map((c) => [c, need[c]])), vars({ missing, best })];
    add(0, `We need all of ${t}. ${missing} letters are missing.`, ...draw(-1, ''));
    for (let r = 0; r < s.length; r++) {
      const c = s[r];
      const useful = (need[c] ?? 0) > 0;
      if (useful) missing--;
      need[c] = (need[c] ?? 0) - 1;
      add(useful ? 2 : 3, useful ? `Take in ${c}. We needed it, so ${missing} missing.` : `Take in ${c}. Not needed right now.`, ...draw(r, missing ? 'on' : 'ok'));
      while (missing === 0) {
        const w = s.slice(l, r + 1);
        const better = !best || w.length < best.length;
        if (better) best = w;
        const cut = s[l];
        need[cut]++;
        if (need[cut] > 0) missing++;
        l++;
        add(6, `${better ? `${w} is the shortest so far. ` : ''}Cut ${cut}: ${missing ? 'we needed that, so grow again.' : 'nothing lost, keep cutting.'}`, ...draw(r, missing ? 'on' : 'ok'));
      }
    }
    add(7, best ? `The shortest window is ${best}.` : 'No window ever had everything. Return an empty string.', ...draw(s.length, ''));
    return best;
  },
});
