import { problem, at, graph, type State, type GraphShape } from '../kit.ts';

export default problem({
  kicker: 'Union find',
  title: 'Could you get there before this road?',
  intro: 'The tag shows the <strong>group leader</strong>. Same leader on both ends: this edge is too many.',
  hook: "The edge that connects nothing new.",
  code: ['parent = list(range(n + 1))', 'for a, b in edges:', '    root_a, root_b = leader(a), leader(b)', '    if root_a == root_b: return [a, b]', '    parent[root_a] = root_b'],
  quiz: { question: 'Every edge of the circle could be removed. Why do we find the last one?', options: ['It completes the circle', 'By luck', 'It has the largest numbers'], answer: 0, right: 'Correct. Until then, no two of its nodes were connected twice.', wrong: 'Not quite. When is a circle closed, if the edges come one by one?' },
  presets: [
    { label: 'triangle', e: [[1, 2], [1, 3], [2, 3]], expect: [2, 3] },
    { label: 'square and tail', e: [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], expect: [1, 4] },
  ],
  run({ e }: { e: [number, number][] }, add) {
    const all: [number, number][] = [[16, 5], [5, 5], [5, 16], [16, 16], [27, 5]];
    const n = e.length;
    const lead = Array.from({ length: n + 1 }, (_, i) => i);
    const shape: GraphShape = { nodes: Object.fromEntries(all.slice(0, n).map((p, i) => [i + 1, p])), edges: e };
    const draw = (k: number, m: State = 'on') => [graph('roads', shape, k >= 0 ? at(m, ...e[k]) : {}, { tags: Object.fromEntries(lead.slice(1).map((l, i) => [i + 1, `→${l}`])), links: Object.fromEntries(e.map((_, i) => [i, i < k ? 'ok' : i === k ? m : 'out'])) })];
    add(0, 'No roads yet. Everybody follows only themselves.', ...draw(-1));
    for (let k = 0; k < n; k++) {
      const [a, b] = e[k], la = lead[a], lb = lead[b];
      if (la === lb) { add(3, `${a} and ${b} both follow ${la}. They were connected already. Return [${a}, ${b}].`, ...draw(k, 'bad')); return e[k]; }
      for (let i = 1; i <= n; i++) if (lead[i] === la) lead[i] = lb;
      add(4, `${a} — ${b}: different groups. Join them.`, ...draw(k));
    }
  },
});
