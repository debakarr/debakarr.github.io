import { problem, at, cells, vars, graph, type State, type GraphShape } from '../kit.ts';

export default problem({
  kicker: 'Topological order',
  title: 'What does one pair of words tell you?',
  intro: 'The <strong>first different letter</strong> of two neighbouring words is a clue. An arrow means “comes before”.',
  hook: "Compare neighbours, keep the first difference.",
  code: ['for a, b in zip(words, words[1:]):', '    find the first letters x, y that differ', '    add the clue x → y', '    no difference and a is longer: return ""', 'take letters that wait for nothing, one by one', 'return the order, or "" if letters are left over'],
  quiz: { question: 'What do "abx" and "acd" tell you?', options: ['b before c', 'x before d', 'Both'], answer: 0, right: 'Correct. After the first difference, the rest says nothing.', wrong: 'Not quite. Sorting is decided at the first different letter.' },
  presets: [
    { label: 'five words', words: ['wrt', 'wrf', 'er', 'ett', 'rftt'], expect: 'wertf' },
    { label: 'contradiction', words: ['z', 'x', 'z'], expect: '' },
    { label: 'impossible prefix', words: ['abc', 'ab'], expect: '' },
  ],
  run({ words }: { words: string[] }, add) {
    const letters = [...new Set(words.join(''))];
    const nodes = Object.fromEntries(letters.map((c, i) => [c, [4 + (i % 3) * 11 + (i > 2 ? 5 : 0), 5 + Math.floor(i / 3) * 11] as [number, number]]));
    const edges: [string, string][] = [];
    const wait: Record<string, number> = Object.fromEntries(letters.map((c) => [c, 0]));
    let order = '';
    const draw = (i: number, m: Record<string, State> = {}) => {
      const shape: GraphShape = { nodes, edges, directed: true };
      return [cells('words', words, (k) => (k === i || k === i + 1 ? 'on' : ''), { sub: false }), graph('clues', shape, { ...at('ok', ...order), ...m })];
    };
    add(0, 'Every letter is a node. No clues yet.', ...draw(-5));
    for (let i = 0; i + 1 < words.length; i++) {
      const [a, b] = [words[i], words[i + 1]];
      let k = 0;
      while (k < a.length && k < b.length && a[k] === b[k]) k++;
      if (k === b.length && a.length > b.length) { add(3, `"${a}" stands before "${b}", its own beginning. No alphabet does that. Return "".`, ...draw(i)); return ''; }
      if (k < a.length && k < b.length) {
        if (!edges.some(([x, y]) => x === a[k] && y === b[k])) { edges.push([a[k], b[k]]); wait[b[k]]++; }
        add(2, `"${a}" before "${b}": first difference is ${a[k]} against ${b[k]}. So ${a[k]} comes before ${b[k]}.`, ...draw(i, { ...at('on', a[k], b[k]) }));
      }
    }
    const q = letters.filter((c) => !wait[c]);
    while (q.length) {
      const c = q.shift()!;
      order += c;
      edges.forEach(([x, y]) => { if (x === c && --wait[y] === 0) q.push(y); });
      add(4, `Nothing has to come before ${c} any more. Write it down.`, ...draw(-5, at('on', c)), vars({ order }));
    }
    const ok = order.length === letters.length;
    add(5, ok ? `All letters placed: ${order}.` : `${letters.filter((c) => !order.includes(c)).join(', ')} wait for each other. The list contradicts itself: return "".`, ...draw(-5, ok ? {} : at('bad', ...letters.filter((c) => !order.includes(c)))), vars({ order: ok ? order : '' }));
    return ok ? order : '';
  },
});
