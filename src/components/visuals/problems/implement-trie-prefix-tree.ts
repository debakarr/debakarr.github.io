import { problem, at, graph, calls, type State, type GraphShape } from '../kit.ts';

export default problem({
  kicker: 'Prefix tree',
  title: 'Which part of the path already exists?',
  intro: 'Every word is a <strong>path</strong>. Green nodes are where a word ends.',
  hook: "Shared beginnings, shared path.",
  code: ['def insert(word):', '    for ch in word: node = node.next.setdefault(ch, Node())', '    node.is_word = True', 'def search(word): walk, then check node.is_word', 'def startsWith(prefix): walk, True if the path exists'],
  quiz: { question: 'After insert("cart"), is search("car") True?', options: ['Yes', 'No'], answer: 1, right: 'Correct. The path exists, but no word ends at r.', wrong: 'Not quite. The path is there, but is there a word mark on r?' },
  presets: [
    { label: 'car, cat, do', words: ['car', 'cat', 'do'], ask: ['car', 'ca', 'cow'], expect: [true, false, false] },
  ],
  run({ words, ask }: { words: string[]; ask: string[] }, add) {
    const spots: Record<string, [number, number]> = { '•': [12, 4], c: [6, 10], ca: [6, 16], car: [2, 22], cat: [10, 22], d: [18, 10], do: [18, 16] };
    const nodes = ['•'], ends = new Set<string>(), log: string[] = [];
    const id = (p: string) => p || '•';
    const draw = (m: Record<string, State>) => {
      const shape: GraphShape = { nodes: Object.fromEntries(nodes.map((n) => [n, spots[n]])), edges: nodes.slice(1).map((n) => [id(n.slice(0, -1)), n]) };
      const e = Object.fromEntries([...ends].map((w) => [w, 'ok' as State]));
      return [graph('trie (each node shows the path so far)', shape, { ...e, ...m }), calls(log)];
    };
    add(0, 'An empty trie: only the root.', ...draw({}));
    for (const w of words) {
      log.push(`insert("${w}")`);
      for (let k = 1; k <= w.length; k++) {
        const p = w.slice(0, k), fresh = !nodes.includes(p);
        if (fresh) nodes.push(p);
        add(1, fresh ? `No branch for ${w[k - 1]} yet, so create it.` : `The branch for ${w[k - 1]} exists. Reuse it.`, ...draw(at('on', p)));
      }
      ends.add(w);
      add(2, `Mark the last node: "${w}" ends here.`, ...draw({}));
    }
    const res: boolean[] = [];
    for (const w of ask) {
      let k = 0;
      while (k < w.length && nodes.includes(w.slice(0, k + 1))) k++;
      const whole = k === w.length, hit = whole && ends.has(w);
      log.push(`search("${w}") = ${hit ? 'True' : 'False'}`);
      res.push(hit);
      add(3, hit ? `The path "${w}" exists and a word ends there. True.` : whole ? `The path "${w}" exists, but no word ends there. search says False, startsWith would say True.` : `After "${w.slice(0, k)}" there is no branch for ${w[k]}. False.`, ...draw(at(hit ? 'on' : whole ? 'alt' : 'bad', id(w.slice(0, k)))));
    }
    return res;
  },
});
