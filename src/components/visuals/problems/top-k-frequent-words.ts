import { problem, at, cells, table } from '../kit.ts';

export default problem({
  kicker: 'Counting + sort key',
  title: 'Who wins when the counts are equal?',
  intro: 'The key is <strong>(−count, word)</strong>. The smallest key comes first.',
  hook: "Most frequent first, then by alphabet.",
  code: ['counts = Counter(words)', 'key = (-counts[word], word)', 'return the k words with the smallest keys'],
  quiz: { question: 'Which key comes first?', options: ['(-2, "the")', '(-2, "cat")', '(-1, "ant")'], answer: 1, right: 'Correct. The same count, and c comes before t.', wrong: 'Not quite. Compare the numbers first, then the words.' },
  presets: [
    { label: 'a tie', words: ['the', 'cat', 'the', 'dog', 'cat', 'sun'], k: 3, expect: ['cat', 'the', 'dog'] },
    { label: 'clear winner', words: ['go', 'up', 'go', 'by', 'go', 'up'], k: 2, expect: ['go', 'up'] },
  ],
  run({ words, k }: { words: string[]; k: number }, add) {
    const n = new Map<string, number>();
    const draw = (i: number, hot = '') => [cells('words', words, (j) => (j === i ? 'on' : j < i ? 'out' : ''), { sub: false }), table('counts', [...n], hot)];
    words.forEach((w, i) => { n.set(w, (n.get(w) ?? 0) + 1); add(0, `${w}: ${n.get(w)}.`, ...draw(i, w)); });
    const order = [...n].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
    const res: string[] = [];
    const keys = (i: number) => cells('keys in order', order.map((o) => o[0]), (j) => (j === i ? 'on' : j < i ? 'ok' : ''), { sub: (j) => `−${order[j][1]}` });
    add(1, 'Sort by the count, turned round with a minus sign, then by the word.', keys(-1));
    for (let i = 0; i < k; i++) {
      const [w, c] = order[i], next = order[i + 1];
      res.push(w);
      add(2, next && next[1] === c ? `${w} and ${next[0]} both occur ${c} time${c > 1 ? 's' : ''}. ${w} comes first in the alphabet.` : `Take ${w} with ${c} occurrence${c > 1 ? 's' : ''}.`, keys(i), cells('answer', res, at('ok', i), { sub: false }));
    }
    return res;
  },
});
