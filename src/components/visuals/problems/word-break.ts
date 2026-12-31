import { problem, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Dynamic programming',
  title: 'Can a word carry you to this position?',
  intro: 'A position is reachable if a word <strong>ends here</strong> and <strong>starts at a reachable one</strong>.',
  hook: "Which positions can I reach?",
  code: ['reach = [True] + [False] * len(s)', 'for end in range(1, len(s) + 1):', '    for word in wordDict:', '        if reach[end - len(word)] and the word is written there:', '            reach[end] = True', 'return reach[len(s)]'],
  quiz: { question: 'Two ways lead to position 5. What do we store?', options: ['Both ways', 'The shorter one', 'Only that 5 is reachable'], answer: 2, right: 'Correct. The rest of the text is the same for both.', wrong: 'Not quite. Does the rest of the text care how you got there?' },
  presets: [
    { label: 'applepen', s: 'applepen', words: ['apple', 'pen'], expect: true },
    { label: 'cars', s: 'cars', words: ['car', 'ca', 'rs'], expect: true },
    { label: 'catsand', s: 'catsand', words: ['cats', 'cat', 'an'], expect: false },
  ],
  run({ s, words }: { s: string; words: string[] }, add) {
    const reach = [true];
    const draw = (from: number, end: number, m: State) => [
      cells('s', [...s], (i) => (i >= from && i < end ? m : ''), { sub: false }),
      cells('reachable positions', Array.from({ length: s.length + 1 }, (_, i) => (reach[i] === undefined ? '' : reach[i] ? '✓' : '·')), (i) => (i === end ? (reach[i] ? 'ok' : 'bad') : reach[i] ? 'ok' : '')),
      vars({ words: words.join(', ') }),
    ];
    add(0, 'Position 0 is where you start, so it is reachable.', ...draw(0, 0, ''));
    for (let e = 1; e <= s.length; e++) {
      const w = words.find((x) => x.length <= e && reach[e - x.length] && s.startsWith(x, e - x.length));
      const lost = words.find((x) => x.length <= e && s.startsWith(x, e - x.length));
      reach[e] = !!w;
      if (w) add(4, `"${w}" ends at ${e} and starts at ${e - w.length}, which is reachable. So ${e} is too.`, ...draw(e - w.length, e, 'on'));
      else add(3, lost ? `"${lost}" ends at ${e}, but it starts at ${e - lost.length}, which can't be reached.` : `No word ends at position ${e}.`, ...draw(e, e, ''));
    }
    const ok = reach[s.length];
    add(5, ok ? 'The end is reachable. Return True.' : 'The end is not reachable. Return False.', ...draw(0, s.length, ''));
    return ok;
  },
});
