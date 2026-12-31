import { problem, at, vars, graph, type State, type GraphShape } from '../kit.ts';

export default problem({
  kicker: 'Union find',
  title: 'Does this edge join two groups or close a loop?',
  intro: 'The tag on a node is its <strong>group leader</strong>. Same leader on both ends means a loop.',
  hook: "n − 1 edges, and no loops.",
  code: ['if len(edges) != n - 1: return False', 'parent = list(range(n))', 'for a, b in edges:', '    if leader(a) == leader(b): return False', '    join the two groups', 'return True'],
  quiz: { question: '6 nodes, 4 edges, no loop. A tree?', options: ['Yes', 'No'], answer: 1, right: 'Correct. 4 edges leave 2 separate groups.', wrong: 'Not quite. Start with 6 groups and join 4 times. How many are left?' },
  presets: [
    { label: 'a tree', n: 5, e: [[0, 1], [0, 2], [1, 3], [1, 4]], expect: true },
    { label: 'loop and a loner', n: 5, e: [[0, 1], [1, 3], [0, 3], [1, 4]], expect: false },
    { label: 'one edge too many', n: 4, e: [[0, 1], [1, 3], [3, 2], [0, 2]], expect: false },
  ],
  run({ n, e }: { n: number; e: [number, number][] }, add) {
    const all: [number, number][] = [[4, 5], [15, 5], [4, 16], [15, 16], [26, 5]];
    const shape: GraphShape = { nodes: Object.fromEntries(all.slice(0, n).map((p, i) => [i, p])), edges: e };
    const lead = Array.from({ length: n }, (_, i) => i);
    const draw = (k: number, m: State = 'on') => graph('', shape, k < e.length && k >= 0 ? at(m, ...e[k]) : {}, { tags: Object.fromEntries(lead.map((l, i) => [i, `→${l}`])), links: Object.fromEntries(e.map((_, i) => [i, i < k ? 'ok' : i === k ? m : 'out'])) });
    const groups = () => new Set(lead).size;
    if (e.length !== n - 1) { add(0, `${n} nodes need ${n - 1} edges, but there are ${e.length}. Return False.`, draw(-1), vars({ nodes: n, edges: e.length })); add(0, 'One edge more than a tree has always closes a loop.', draw(-1), vars({ nodes: n, edges: e.length })); return false; }
    add(1, `${e.length} edges for ${n} nodes: the count fits. Every node starts as its own leader.`, draw(-1), vars({ groups: n }));
    for (let k = 0; k < e.length; k++) {
      const [a, b] = e[k].map((x) => lead[x]);
      if (a === b) { add(3, `${e[k][0]} and ${e[k][1]} both follow ${a}. This edge closes a loop: return False.`, draw(k, 'bad'), vars({ groups: groups() })); return false; }
      for (let i = 0; i < n; i++) if (lead[i] === b) lead[i] = a;
      add(4, `${e[k][0]} and ${e[k][1]} were in different groups. Join them under ${a}.`, draw(k), vars({ groups: groups() }));
    }
    add(5, 'One group, no loop. It is a tree.', draw(e.length), vars({ groups: groups() }));
    return true;
  },
});
