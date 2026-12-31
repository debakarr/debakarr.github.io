import { problem, ptr, cells } from '../kit.ts';

export default problem({
  kicker: 'Two pointers',
  title: 'Which letter do you need next?',
  intro: 'Walk through <strong>t</strong>. At a match, move on in <strong>s</strong> too.',
  hook: "Take the first match, always.",
  code: ['i = 0', 'for ch in t:', '    if i < len(s) and ch == s[i]:', '        i += 1', 'return i == len(s)'],
  quiz: { question: 'Is "aa" a subsequence of "aba"?', options: ['Yes', 'No'], answer: 0, right: 'Correct. Leave out the b.', wrong: 'Not quite. The letters needn\'t be next to each other.' },
  presets: [
    { label: 'abc in ahbgdc', s: 'abc', t: 'ahbgdc', expect: true },
    { label: 'axc in ahbgdc', s: 'axc', t: 'ahbgdc', expect: false },
    { label: 'wrong order', s: 'ba', t: 'aab', expect: false },
  ],
  run({ s, t }: { s: string; t: string }, add) {
    let i = 0;
    const used = new Set<number>();
    const draw = (j: number) => [cells('s', [...s], (k) => (k < i ? 'ok' : k === i ? 'alt' : ''), { tags: ptr({ next: i }), sub: false }), cells('t', [...t], (k) => (used.has(k) ? 'ok' : k === j ? 'on' : k < j ? 'out' : ''), { sub: false })];
    add(0, `The first letter you need is ${s[0]}.`, ...draw(-1));
    [...t].forEach((c, j) => {
      if (i >= s.length) return;
      if (c === s[i]) { i++; used.add(j); add(3, i < s.length ? `${c} fits. Next you need ${s[i]}.` : `${c} fits. That was the last letter.`, ...draw(j)); }
      else add(2, `${c} is not ${s[i]}. Skip it.`, ...draw(j));
    });
    const ok = i === s.length;
    add(4, ok ? 'All letters were found in order. Return True.' : `t is finished, but ${s.slice(i)} is still missing. Return False.`, ...draw(t.length));
    return ok;
  },
});
