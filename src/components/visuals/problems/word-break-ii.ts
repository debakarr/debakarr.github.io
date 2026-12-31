import { problem, cells, table } from '../kit.ts';

export default problem({
  kicker: 'Recursion with memory',
  title: 'Which words can come first?',
  intro: 'For each word that fits: put it in front of <strong>every sentence of the rest</strong>.',
  hook: "First word, times every sentence of the rest.",
  code: ['def sentences(start):', '    if start == len(s): return [""]', '    for each word that fits at start:', '        for rest in sentences(start + len(word)):', '            add word + " " + rest', 'return sentences(0)'],
  quiz: { question: 'The rest has no sentence at all. What do you return?', options: ['[""]', '[]'], answer: 1, right: 'Correct. No word is put in front of nothing.', wrong: 'Not quite. An empty sentence would mean success.' },
  presets: [
    { label: 'catsanddog', s: 'catsanddog', words: ['cat', 'cats', 'and', 'sand', 'dog'], expect: ['cat sand dog', 'cats and dog'] },
    { label: 'dead end', s: 'catsan', words: ['cat', 'cats', 'and'], expect: [] },
    { label: 'aaa', s: 'aaa', words: ['a', 'aa'], expect: ['a a a', 'a aa', 'aa a'] },
  ],
  run({ s, words }: { s: string; words: string[] }, add) {
    const memo = new Map<number, string[]>([[s.length, ['']]]);
    const draw = (from: number, len = 0) => [cells('s', [...s], (i) => (i < from ? 'out' : i < from + len ? 'on' : '')), table('sentences from each position', [...memo].sort((a, b) => a[0] - b[0]).map(([k, v]) => [k, k === s.length ? 'end' : v.length ? v.join(' | ') : 'none']), from)];
    add(1, 'At the end there is exactly one way: nothing more to do.', ...draw(s.length));
    const go = (i: number): string[] => {
      const known = memo.get(i);
      if (known) return known;
      const out: string[] = [];
      for (const w of words) if (s.startsWith(w, i)) {
        add(2, `“${w}” fits at position ${i}. ${memo.has(i + w.length) ? `The rest from ${i + w.length} is already known.` : `Now solve the rest from ${i + w.length}.`}`, ...draw(i, w.length));
        for (const rest of go(i + w.length)) out.push(`${w} ${rest}`.trim());
      }
      memo.set(i, out);
      add(4, out.length ? `From position ${i}: ${out.map((x) => `“${x}”`).join(', ')}.` : `From position ${i} no word leads to the end. Remember that too.`, ...draw(i));
      return out;
    };
    const res = go(0);
    add(5, `${res.length} sentence${res.length === 1 ? '' : 's'}.`, ...draw(0));
    return res;
  },
});
