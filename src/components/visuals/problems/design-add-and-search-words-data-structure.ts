import { problem, at, cells, graph, type State, type GraphShape } from '../kit.ts';

export default problem({
  kicker: 'Trie with wildcards',
  title: 'What if the next letter could be anything?',
  intro: 'A letter follows <strong>one</strong> branch. A dot tries <strong>all</strong> of them.',
  hook: "At a dot, try every branch.",
  code: ['def match(node, i):', '    if i == len(word): return node.is_word', '    if word[i] == ".":', '        return any(match(child, i + 1) for child in node.next.values())', '    return word[i] in node.next and match(node.next[word[i]], i + 1)'],
  quiz: { question: 'Which pattern is the most work?', options: ['bad', 'b..', '...'], answer: 2, right: 'Correct. Three dots may visit every node.', wrong: 'Not quite. Every dot multiplies the branches, a letter picks one.' },
  presets: [
    { label: '.at', p: '.at', expect: true },
    { label: 'pad', p: 'pad', expect: false },
    { label: '..', p: '..', expect: false },
  ],
  run({ p }: { p: string }, add) {
    const words = ['bad', 'dad', 'mat'];
    const spots: Record<string, [number, number]> = { '•': [12, 4], b: [3, 10], d: [12, 10], m: [21, 10], ba: [3, 16], da: [12, 16], ma: [21, 16], bad: [3, 22], dad: [12, 22], mat: [21, 22] };
    const shape: GraphShape = { nodes: spots, edges: Object.keys(spots).filter((k) => k !== '•').map((k) => [k.slice(0, -1) || '•', k]) };
    const dead: Record<string, State> = {};
    const draw = (m: Record<string, State>, i: number) => [graph('words: bad, dad, mat', shape, { ...at('ok', ...words), ...dead, ...m }), cells('pattern', [...p], at('on', i), { sub: false })];
    add(0, `Start at the root with the first character of ${p}.`, ...draw(at('on', '•'), 0));
    const go = (n: string, i: number): boolean => {
      const name = n || '•';
      if (i === p.length) {
        const ok = words.includes(n);
        add(1, ok ? `The pattern is used up and "${n}" is a word. True.` : `The pattern is used up, but "${n}" is not a word.`, ...draw(at(ok ? 'on' : 'bad', name), i));
        if (!ok) dead[name] = 'out';
        return ok;
      }
      const kids = Object.keys(spots).filter((k) => k !== '•' && k.length === n.length + 1 && k.startsWith(n));
      if (p[i] === '.') {
        add(3, `A dot. Try every branch: ${kids.map((k) => k[k.length - 1]).join(', ')}.`, ...draw({ ...at('alt', ...kids), ...at('on', name) }, i));
        for (const k of kids) { if (go(k, i + 1)) return true; dead[k] = 'out'; }
        return false;
      }
      const k = n + p[i], ok = kids.includes(k);
      add(4, ok ? `Follow the branch ${p[i]}.` : `"${name}" has no branch ${p[i]}. This way is a dead end.`, ...draw(at(ok ? 'on' : 'bad', ok ? k : name), i));
      return ok && go(k, i + 1);
    };
    const r = go('', 0);
    if (!r) add(3, 'Every option failed. Return False.', ...draw({}, p.length));
    return r;
  },
});
