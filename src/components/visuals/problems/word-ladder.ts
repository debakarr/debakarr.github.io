import { problem, at, vars, graph, type State, type GraphShape } from '../kit.ts';

export default problem({
  kicker: 'BFS on words',
  title: 'Which words are one letter away?',
  intro: 'An edge connects words that differ in <strong>one letter</strong>. Search ring by ring.',
  hook: "One letter is one step.",
  code: ['ring = {beginWord}; length = 1', 'while ring:', '    if endWord in ring: return length', '    words -= ring', '    ring = all words that are one letter away', '    length += 1', 'return 0'],
  quiz: { question: 'Why not depth first search?', options: ['It may find a longer chain first', 'It misses words', 'It needs a set'], answer: 0, right: 'Correct. You would have to try all chains to be sure.', wrong: 'Not quite. What do you know about the first chain it finds?' },
  presets: [
    { label: 'hit to cog', list: ['hot', 'dot', 'dog', 'lot', 'log', 'cog'], end: 'cog', expect: 5 },
    { label: 'cog is missing', list: ['hot', 'dot', 'dog', 'lot', 'log'], end: 'cog', expect: 0 },
  ],
  run({ list, end }: { list: string[]; end: string }, add) {
    const pos: Record<string, [number, number]> = { hit: [3, 11], hot: [11, 11], dot: [19, 5], lot: [19, 17], dog: [27, 5], log: [27, 17], cog: [35, 11] };
    const all = ['hit', ...list];
    const near = (a: string, b: string) => [...a].filter((c, i) => c !== b[i]).length === 1;
    const edges = all.flatMap((a, i) => all.slice(i + 1).filter((b) => near(a, b)).map((b) => [a, b] as [string, string]));
    const shape: GraphShape = { nodes: Object.fromEntries(all.map((w) => [w, pos[w]])), edges };
    let ring = ['hit'], len = 1;
    const dist: Record<string, number> = { hit: 1 };
    const draw = (m: State = 'on') => [graph('', shape, { ...at('out', ...Object.keys(dist)), ...at(m, ...ring), ...(ring.includes(end) ? at('ok', end) : {}) }, { tags: dist }), vars({ length: len })];
    add(0, 'The first ring is the start word. The number beside a word is the length of the chain.', ...draw());
    while (ring.length) {
      if (ring.includes(end)) { add(2, `${end} is in this ring. The shortest chain has ${len} words.`, ...draw()); return len; }
      const next = list.filter((w) => !(w in dist) && ring.some((r) => near(r, w)));
      len++;
      next.forEach((w) => (dist[w] = len));
      ring = next;
      if (next.length) add(4, `One letter away and new: ${next.join(', ')}.`, ...draw());
    }
    add(6, `No new words, and ${end} was never reached. Return 0.`, graph('', shape, at('out', ...Object.keys(dist)), { tags: dist }));
    return 0;
  },
});
