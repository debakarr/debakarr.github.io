import { problem, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Backtracking',
  title: 'Which letter for this digit?',
  intro: 'Each <strong>digit</strong> is one level. Each of its <strong>letters</strong> is one branch.',
  hook: "One digit per level, one letter per branch.",
  code: ['def spell(i, word):', '    if i == len(digits): found.append(word); return', '    for letter in KEYS[digits[i]]:', '        spell(i + 1, word + letter)', 'spell(0, "")'],
  quiz: { question: 'How many combinations for "279"?', options: ['10', '48', '27'], answer: 1, right: 'Correct. 3 × 4 × 4. The 7 and the 9 have four letters.', wrong: 'Not quite. How many letters are on 7 and 9?' },
  presets: [
    { label: '23', d: '23', expect: ['ad', 'ae', 'af', 'bd', 'be', 'bf', 'cd', 'ce', 'cf'] },
    { label: '7', d: '7', expect: ['p', 'q', 'r', 's'] },
  ],
  run({ d }: { d: string }, add) {
    const K: Record<string, string> = { 2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl', 6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz' };
    const found: string[] = [];
    const draw = (w: string, m: State = 'on') => [...[...d].map((x, i) => cells(`key ${x}`, [...K[x]], (k) => (K[x][k] === w[i] ? m : ''), { sub: false })), vars({ word: w, found: found.join(' ') || 'none' })];
    add(4, 'Start with an empty word.', ...draw(''));
    const spell = (i: number, w: string) => {
      if (i === d.length) { found.push(w); add(1, `A letter for every digit: "${w}" is finished.`, ...draw(w, 'ok')); return; }
      for (const l of K[d[i]]) {
        if (i < d.length - 1) add(3, `Take ${l} for the ${d[i]}. Now the next digit.`, ...draw(w + l));
        spell(i + 1, w + l);
      }
    };
    spell(0, '');
    add(2, `${found.length} combinations.`, ...draw(''));
    return found;
  },
});
