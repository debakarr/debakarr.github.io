import { problem, at, cells } from '../kit.ts';

export default problem({
  kicker: 'Length prefix',
  title: 'How does the reader know where a word ends?',
  intro: 'The encoder writes <strong>length # text</strong>. The decoder reads the length and jumps.',
  hook: "Say how long it is, then say it.",
  code: ['encoded = "".join(f"{len(s)}#{s}" for s in strs)', 'while i < len(s):', '    mark = s.index("#", i)', '    end = mark + 1 + int(s[i:mark])', '    out.append(s[mark + 1:end]); i = end', 'return out'],
  quiz: { question: 'Why can a # inside the text do no harm?', options: ['It gets removed', 'We jump over the text', 'It is rare'], answer: 1, right: 'Correct. The length says how far to jump, so the text is never searched.', wrong: 'Not quite. Watch where the search for # starts each time.' },
  presets: [
    { label: 'hi, a#b, empty', words: ['hi', 'a#b', ''], expect: ['hi', 'a#b', ''] },
    { label: 'looks like a code', words: ['3#x', 'ok'], expect: ['3#x', 'ok'] },
  ],
  run({ words }: { words: string[] }, add) {
    let s = '';
    const out: string[] = [];
    const show = (a: string[]) => a.map((w) => `"${w}"`);
    for (const w of words) { s += `${w.length}#${w}`; add(0, `"${w}" has ${w.length} characters, so write ${w.length}#${w}.`, cells('encoded', [...s], (k) => (k >= s.length - w.length - 2 ? 'on' : ''))); }
    let i = 0;
    while (i < s.length) {
      const m = s.indexOf('#', i), n = +s.slice(i, m), e = m + 1 + n;
      add(2, `Read the number ${n}. The text starts right after the #.`, cells('encoded', [...s], (k) => (k >= i && k < m ? 'on' : k === m ? 'alt' : k < i ? 'out' : '')), cells('decoded', show(out), {}, { sub: false }));
      out.push(s.slice(m + 1, e));
      add(4, `Take the next ${n} character${n === 1 ? '' : 's'} without looking at them: "${s.slice(m + 1, e)}".`, cells('encoded', [...s], (k) => (k > m && k < e ? 'ok' : k <= m ? 'out' : '')), cells('decoded', show(out), at('ok', out.length - 1), { sub: false }));
      i = e;
    }
    add(5, 'The end of the string, and the same list is back.', cells('encoded', [...s], () => 'out'), cells('decoded', show(out), () => 'ok', { sub: false }));
    return out;
  },
});
