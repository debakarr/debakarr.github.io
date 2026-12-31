import { problem, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Backtracking',
  title: 'Where does the first piece end?',
  intro: 'Cut only after a <strong>palindrome</strong>. Then cut up the rest in the same way.',
  hook: "Cut off a palindrome, repeat with the rest.",
  code: ['def cut(start):', '    if start == len(s): found.append(pieces[:]); return', '    for end in range(start + 1, len(s) + 1):', '        piece = s[start:end]', '        if piece is a palindrome:', '            pieces.append(piece); cut(end); pieces.pop()'],
  quiz: { question: 'How many partitions does "aaa" have?', options: ['3', '4', '8'], answer: 1, right: 'Correct. Two places to cut, and every piece is fine: 2 × 2.', wrong: 'Not quite. There are 2 places between the letters. Cut or not?' },
  presets: [
    { label: 'aab', s: 'aab', expect: [['a', 'a', 'b'], ['aa', 'b']] },
    { label: 'abba', s: 'abba', expect: [['a', 'b', 'b', 'a'], ['a', 'bb', 'a'], ['abba']] },
  ],
  run({ s }: { s: string }, add) {
    const found: string[][] = [], pieces: string[] = [];
    const draw = (a = 0, b = 0, m: State = 'on') => [cells('s', [...s], (i) => (i >= a && i < b ? m : i < a ? 'out' : ''), { sub: false }), cells('pieces', pieces, (i) => (i === pieces.length - 1 && m === 'on' ? 'on' : m === 'ok' ? 'ok' : ''), { sub: false }), vars({ found: found.map((f) => f.join('|')).join('   ') || 'none' })];
    add(0, 'Where can the first piece end?', ...draw());
    const cut = (start: number) => {
      if (start === s.length) { found.push([...pieces]); add(1, `Nothing left to cut. Save ${pieces.join(' | ')}.`, ...draw(s.length, s.length, 'ok')); return; }
      for (let end = start + 1; end <= s.length; end++) {
        const p = s.slice(start, end);
        if (p !== [...p].reverse().join('')) { add(3, `"${p}" is not a palindrome. Don't cut here.`, ...draw(start, end, 'bad')); continue; }
        pieces.push(p);
        add(5, `"${p}" is a palindrome. Cut, and go on with "${s.slice(end)}".`, ...draw(start, end));
        cut(end);
        pieces.pop();
      }
    };
    cut(0);
    return found;
  },
});
