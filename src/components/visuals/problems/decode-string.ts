import { problem, at, cells, vars } from '../kit.ts';

export default problem({
  kicker: 'Stack',
  title: 'What was interrupted by this bracket?',
  intro: '<strong>[</strong> puts the unfinished text aside. <strong>]</strong> picks it up and adds the repeated part.',
  hook: "Opening bracket: put it aside. Closing: pick it up again.",
  code: ['stack = []; text, times = "", 0', 'digit: times = times * 10 + int(ch)', '"[": stack.append((text, times)); text, times = "", 0', '"]": before, count = stack.pop(); text = before + text * count', 'letter: text += ch', 'return text'],
  quiz: { question: 'Stack top: ("ab", 2), text = "c". Now comes a ]. What is text?', options: ['abcc', 'abcabc', 'ccab'], answer: 0, right: 'Correct. Only the inner text is repeated.', wrong: 'Not quite. What was inside the bracket, only the c or the ab too?' },
  presets: [
    { label: '3[a2[c]]', s: '3[a2[c]]', expect: 'accaccacc' },
    { label: '2[ab]3[c]d', s: '2[ab]3[c]d', expect: 'ababcccd' },
    { label: 'two digits', s: '12[z]', expect: 'zzzzzzzzzzzz' },
  ],
  run({ s }: { s: string }, add) {
    const st: [string, number][] = [];
    let text = '', n = 0;
    const q = (x: string) => `"${x}"`;
    const draw = (i: number) => [cells('s', [...s], (k) => (k === i ? 'on' : k < i ? 'out' : ''), { sub: false }), vars({ text, times: n }), cells('stack (top on the right)', st.map((e) => q(e[0])), at('alt', st.length - 1), { sub: (k) => `× ${st[k][1]}` })];
    add(0, 'Nothing read yet.', ...draw(-1));
    [...s].forEach((c, i) => {
      if (/\d/.test(c)) { n = n * 10 + +c; add(1, `A digit. The number is ${n}.`, ...draw(i)); }
      else if (c === '[') { const t = text, k = n; st.push([text, n]); text = ''; n = 0; add(2, `Put ${t ? q(t) : 'the empty text'} and the ${k} aside. Start afresh inside the bracket.`, ...draw(i)); }
      else if (c === ']') { const [b, k] = st.pop()!, inner = text; text = b + text.repeat(k); add(3, `The bracket is finished: ${q(b)} + ${k} × ${q(inner)} = ${q(text)}.`, ...draw(i)); }
      else { text += c; add(4, `Append ${c}.`, ...draw(i)); }
    });
    add(5, `The stack is empty. The result is ${q(text)}.`, ...draw(s.length));
    return text;
  },
});
