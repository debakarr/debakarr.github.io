import { problem, at, table, graph, type State } from '../kit.ts';

export default problem({
  kicker: 'Dijkstra',
  title: 'Which arrival time is certain?',
  intro: 'Always settle the node with the <strong>smallest time</strong>. No detour can beat it.',
  hook: "The earliest arrival is final.",
  code: ['heap = [(0, k)]', 'while heap:', '    time, node = heapq.heappop(heap)', '    if node in arrival: continue', '    arrival[node] = time', '    push (time + w, neighbour) for every edge', 'return the largest arrival, or -1'],
  quiz: { question: 'The heap has (3, B) and (5, C). Can B still get faster?', options: ['Yes, through C', 'No'], answer: 1, right: 'Correct. Through C it would be at least 5.', wrong: 'Not quite. How early could a signal through C arrive at B?' },
  presets: [
    { label: 'a detour wins', n: 5, k: 1, e: [[1, 2, 1], [1, 3, 5], [2, 3, 2], [2, 4, 7], [3, 4, 1], [4, 5, 2]], expect: 6 },
    { label: 'out of reach', n: 5, k: 2, e: [[1, 2, 1], [1, 3, 5], [2, 3, 2], [3, 4, 1], [4, 5, 2]], expect: -1 },
  ],
  run({ n, k, e }: { n: number; k: number; e: [number, number, number][] }, add) {
    const nodes: Record<string, [number, number]> = { 1: [3, 11], 2: [13, 4], 3: [13, 18], 4: [24, 11], 5: [35, 11] };
    const best: Record<number, number> = { [k]: 0 }, fin: number[] = [];
    let heap: [number, number][] = [[0, k]];
    const draw = (cur = -1, links: Record<number, State> = {}) => [graph('arrival times at the nodes', { nodes, edges: e, directed: true }, { ...at('alt', ...heap.map((h) => h[1])), ...at('ok', ...fin), ...at('on', cur) }, { tags: Object.fromEntries(Array.from({ length: n }, (_, i) => [i + 1, best[i + 1] ?? '∞'])), links }), table('heap: node and time', heap.map(([t, v]) => [`node ${v}`, t]))];
    add(0, `The signal starts at node ${k} at time 0.`, ...draw());
    while (heap.length) {
      heap.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const [t, v] = heap.shift()!;
      if (fin.includes(v)) { add(3, `Node ${v} again, at ${t}. It was reached earlier, so ignore this.`, ...draw(v)); continue; }
      fin.push(v);
      const out = e.map((x, i) => ({ x, i })).filter(({ x }) => x[0] === v);
      const links: Record<number, State> = {};
      const text = out.map(({ x, i }) => { links[i] = 'on'; heap.push([t + x[2], x[1]]); const better = t + x[2] < (best[x[1]] ?? Infinity); const old = best[x[1]]; if (better) best[x[1]] = t + x[2]; return `${x[1]} at ${t + x[2]}${better && old !== undefined ? ` instead of ${old}` : ''}`; });
      add(5, `Node ${v} is final at ${t}.${text.length ? ` From there: ${text.join(', ')}.` : ''}`, ...draw(v, links));
    }
    const ok = fin.length === n, r = ok ? Math.max(...fin.map((v) => best[v])) : -1;
    add(6, ok ? `The last node is reached at time ${r}.` : `${n - fin.length} node${n - fin.length > 1 ? 's never get' : ' never gets'} the signal. Return -1.`, ...draw());
    return r;
  },
});
