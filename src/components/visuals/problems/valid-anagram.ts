import { problem, cells, table, type State } from '../kit.ts';

export default problem({
  kicker: 'Letter counts',
  title: 'Can you spell the second word with the tiles of the first?',
  intro: 'Letters of <strong>s</strong> add tiles. Letters of <strong>t</strong> use them up.',
  hook: "Count up, count down, end at zero.",
  code: ['if len(s) != len(t): return False', 'count = Counter(s)', 'for ch in t:', '    if count[ch] == 0: return False', '    count[ch] -= 1', 'return True'],
  quiz: { question: 'Why check the lengths first?', options: ['To save memory', 'So leftover letters are caught', 'Counter needs it'], answer: 1, right: 'Correct. "ab" and "a" would otherwise pass with a b left over.', wrong: 'Not quite. Try "ab" and "a" without the check.' },
  presets: [
    { label: 'anagram / nagaram', s: 'anagram', t: 'nagaram', expect: true },
    { label: 'aab / abb', s: 'aab', t: 'abb', expect: false },
    { label: 'rat / car', s: 'rat', t: 'car', expect: false },
  ],
  run({ s, t }, add) {
    const count: Record<string, number> = {};
    const draw = (i: number, j: number, hot?: string, state: State = 'on') => [
      cells('s', [...s], (k) => (k === i ? 'on' : k < i ? 'out' : ''), { sub: false }),
      cells('t', [...t], (k) => (k === j ? state : k < j ? 'out' : ''), { sub: false }),
      table('tiles left', Object.entries(count), hot),
    ];
    add(0, `Both words have ${s.length} letters, so carry on.`, ...draw(-1, -1));
    [...s].forEach((ch, i) => { count[ch] = (count[ch] ?? 0) + 1; add(1, `Add a tile for ${ch}. There ${count[ch] === 1 ? 'is' : 'are'} now ${count[ch]}.`, ...draw(i, -1, ch)); });
    for (let j = 0; j < t.length; j++) {
      const ch = t[j];
      if (!count[ch]) { add(3, `${ch} is needed, but no tile is left. Return False.`, ...draw(s.length, j, ch, 'bad')); return false; }
      count[ch]--;
      add(4, `Use a ${ch}. ${count[ch]} left.`, ...draw(s.length, j, ch));
    }
    add(5, 'Every tally is back to zero. Return True.', ...draw(s.length, t.length));
    return true;
  },
});
