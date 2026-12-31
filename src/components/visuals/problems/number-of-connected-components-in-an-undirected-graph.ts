import { problem, at, vars, graph, type State, type GraphShape } from '../kit.ts';

export default problem({
  kicker: 'Union find',
  title: 'Does this edge change the number of groups?',
  intro: 'Everyone starts alone. An edge between two <strong>different groups</strong> makes them one.',
  hook: "Every useful edge removes one group.",
  code: ['parent = list(range(n)); groups = n', 'for a, b in edges:', '    a, b = leader(a), leader(b)', '    if a != b: parent[a] = b; groups -= 1', 'return groups'],
  quiz: { question: '10 nodes, 6 edges. What is the smallest possible number of groups?', options: ['4', '6', '1'], answer: 0, right: 'Correct. Each edge removes at most one group: 10 − 6.', wrong: 'Not quite. How many groups can a single edge remove?' },
  presets: [
    { label: 'two groups', n: 5, e: [[0, 1], [1, 3], [2, 4]], expect: 2 },
    { label: 'edge inside a group', n: 5, e: [[0, 1], [1, 3], [0, 3], [2, 4]], expect: 2 },
    { label: 'no edges', n: 3, e: [], expect: 3 },
  ],
  run({ n, e }: { n: number; e: [number, number][] }, add) {
    const all: [number, number][] = [[4, 5], [14, 5], [24, 5], [9, 16], [24, 16]];
    const shape: GraphShape = { nodes: Object.fromEntries(all.slice(0, n).map((p, i) => [i, p])), edges: e };
    const lead = Array.from({ length: n }, (_, i) => i);
    let groups = n;
    const draw = (k: number, m: State = 'on') => graph('', shape, k >= 0 && k < e.length ? at(m, ...e[k]) : {}, { tags: Object.fromEntries(lead.map((l, i) => [i, `→${l}`])), links: Object.fromEntries(e.map((_, i) => [i, i < k ? 'ok' : i === k ? m : 'out'])) });
    add(0, `${n} nodes, so ${n} groups.`, draw(-1), vars({ groups }));
    e.forEach(([x, y], k) => {
      const a = lead[x], b = lead[y];
      if (a === b) { add(2, `${x} and ${y} already follow ${a}. Nothing changes.`, draw(k, 'alt'), vars({ groups })); return; }
      for (let i = 0; i < n; i++) if (lead[i] === a) lead[i] = b;
      groups--;
      add(3, `${x} — ${y} joins two groups. Everyone behind ${a} now follows ${b}.`, draw(k), vars({ groups }));
    });
    add(4, `All edges read: ${groups} groups.`, draw(e.length), vars({ groups }));
    return groups;
  },
});
