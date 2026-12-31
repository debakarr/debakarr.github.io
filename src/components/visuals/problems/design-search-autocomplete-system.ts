import { problem, at, cells, vars, table } from '../kit.ts';

export default problem({
  kicker: 'Autocomplete',
  title: 'Who still matches after this letter?',
  intro: 'Filter the <strong>last list</strong>, by a <strong>single</strong> position. Then show the best three.',
  hook: "Each letter filters the last list.",
  code: ['if c == "#": count the sentence, start again', 'matches = [s for s in matches if s[len(typed)] == c]', 'typed += c', 'return the 3 best by (-count, sentence)'],
  quiz: { question: 'No match is left after "ix". What about "ixy"?', options: ['Search again', 'Still none'], answer: 1, right: 'Correct. The list can only shrink.', wrong: 'Not quite. Can a longer beginning match more sentences?' },
  presets: [
    { label: 'i, space, a, #', sentences: ['i love you', 'island', 'iroman', 'i love code'], times: [5, 3, 2, 2], typed: 'i a#', expect: [['i love you', 'island', 'i love code'], ['i love you', 'i love code'], [], []] },
    { label: 'typed twice', sentences: ['no', 'nap'], times: [1, 1], typed: 'no#n', expect: [['nap', 'no'], ['no'], [], ['no', 'nap']] },
  ],
  run({ sentences, times, typed }: { sentences: string[]; times: number[]; typed: string }, add) {
    const count = new Map(sentences.map((s, i) => [s, times[i]]));
    let match = [...count.keys()], text = '';
    const out: string[][] = [];
    const draw = (top: string[] = []) => [
      cells('typed', [...text].map((c) => (c === ' ' ? '␣' : c)), at('on', text.length - 1), { sub: false }),
      ...[...count].map(([s, n]) => table('', [[`${n}×`, s]], match.includes(s) ? `${n}×` : undefined)),
      vars({ matches: match.length, suggestions: top.length ? top.join(' | ') : 'none' }),
    ];
    add(0, 'Nothing typed yet. All sentences are possible.', ...draw());
    for (const c of typed) {
      if (c === '#') {
        const n = (count.get(text) ?? 0) + 1, t = text;
        count.set(text, n); text = ''; match = [...count.keys()]; out.push([]);
        add(0, `The sentence is finished. “${t}” has now been typed ${n} time${n > 1 ? 's' : ''}. Start again with all sentences.`, ...draw());
        continue;
      }
      const before = match.length, pos = text.length;
      match = match.filter((s) => s[pos] === c);
      text += c;
      const top = [...match].sort((a, b) => count.get(b)! - count.get(a)! || (a < b ? -1 : 1)).slice(0, 3);
      out.push(top);
      add(1, `Position ${pos} must be ${c === ' ' ? 'a space' : c}. Of ${before} sentences, ${match.length} ${match.length === 1 ? 'is' : 'are'} left.`, ...draw(top));
    }
    return out;
  },
});
