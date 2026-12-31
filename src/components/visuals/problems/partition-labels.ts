import { problem, at, cells, type State } from '../kit.ts';

export default problem({
  kicker: 'Greedy',
  title: 'Does any of these letters come again?',
  intro: 'The small number is the <strong>last position</strong> of the letter. The piece must reach at least that far.',
  hook: "A piece ends where its last letter ends.",
  code: ['last = {ch: i for i, ch in enumerate(s)}', 'start = end = 0', 'for i, ch in enumerate(s):', '    end = max(end, last[ch])', '    if i == end: cut here; start = i + 1', 'return sizes'],
  quiz: { question: 'How many pieces does "abca" give?', options: ['1', '2', '3'], answer: 0, right: 'Correct. The two as hold everything together.', wrong: 'Not quite. The first a needs the last one in the same piece.' },
  presets: [
    { label: 'ababcdced', s: 'ababcdced', expect: [4, 5] },
    { label: 'pushed along', s: 'abcbdaef', expect: [6, 1, 1] },
  ],
  run({ s }: { s: string }, add) {
    const last = Object.fromEntries([...s].map((c, i) => [c, i]));
    const sizes: number[] = [];
    let start = 0, end = 0;
    const draw = (i: number, m: State = 'on') => [cells('s', [...s], (k) => (k < start ? 'out' : k === i ? 'on' : k <= i ? (m === 'ok' ? 'ok' : 'alt') : ''), { sub: (k) => String(last[s[k]]), tags: i >= 0 && i < s.length ? { [end]: 'end' } : {} }), cells('sizes', sizes, at('ok', sizes.length - 1), { sub: false })];
    add(0, 'Note the last position of each letter.', ...draw(-1));
    [...s].forEach((c, i) => {
      const old = end;
      end = Math.max(end, last[c]);
      if (i < end) { add(3, end > old ? `${c} comes again at ${end}. The piece must reach at least that far.` : `${c} is last seen at ${last[c]}. The end stays at ${end}.`, ...draw(i)); return; }
      sizes.push(i - start + 1);
      add(4, `Position ${i} is the end. None of these letters comes again. Cut: ${i - start + 1} letter${i > start ? 's' : ''}.`, ...draw(i, 'ok'));
      start = i + 1;
    });
    add(5, `${sizes.length} pieces.`, ...draw(s.length));
    return sizes;
  },
});
