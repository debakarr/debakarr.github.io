import { problem, at, cells, graph, type GraphShape } from '../kit.ts';

export default problem({
  kicker: 'Graph walk with a map',
  title: 'Has this neighbour been copied already?',
  intro: 'The map remembers the <strong>copy</strong> of every node, so loops do no harm.',
  hook: "One copy per node, kept in a map.",
  code: ['copies = {node: Node(node.val)}', 'while queue:', '    current = queue.popleft()', '    for friend in current.neighbors:', '        if friend not in copies: copy it, queue.append(friend)', '        copies[current].neighbors.append(copies[friend])', 'return copies[node]'],
  quiz: { question: 'What goes wrong without the map?', options: ['Wrong values', 'An endless loop', 'Too few nodes'], answer: 1, right: 'Correct. 1 copies 2, 2 copies 1, and so on forever.', wrong: 'Not quite. Follow 1, then 2, then its neighbour.' },
  presets: [
    { label: 'square', n: 4, e: [[1, 2], [1, 4], [2, 3], [3, 4]], expect: 8 },
    { label: 'triangle and tail', n: 4, e: [[1, 2], [1, 3], [2, 3], [3, 4]], expect: 8 },
  ],
  run({ n, e }: { n: number; e: [number, number][] }, add) {
    const pos: Record<string, [number, number]> = { 1: [3, 5], 2: [12, 5], 3: [12, 14], 4: [3, 14] };
    const adj = (v: number) => e.flatMap(([a, b]) => (a === v ? [b] : b === v ? [a] : []));
    const copied = [1], half: [number, number][] = [];
    let q = [1];
    const draw = (cur: number, hot = 0) => {
      const cn = Object.fromEntries(copied.map((v) => [`${v}'`, pos[v]]));
      const ce = half.filter(([a, b], i) => half.findIndex(([x, y]) => (x === a && y === b) || (x === b && y === a)) === i).map(([a, b]) => [`${a}'`, `${b}'`] as [string, string]);
      return [`<div class="kit-pair">${graph('original', { nodes: pos, edges: e }, { ...at('ok', ...copied), ...at('alt', hot), ...at('on', cur) })}${graph('copy', { nodes: { ...cn }, edges: ce } as GraphShape, at('ok', ...copied.map((v) => `${v}'`)))}</div>`, cells('queue', q, {}, { sub: false })];
    };
    add(0, "Copy the first node and put it in the map: 1 → 1'.", ...draw(0));
    while (q.length) {
      const cur = q.shift()!;
      for (const f of adj(cur)) {
        const fresh = !copied.includes(f);
        if (fresh) { copied.push(f); q.push(f); }
        half.push([cur, f]);
        add(fresh ? 4 : 5, fresh ? `${cur} — ${f}: ${f} is new. Make ${f}' and connect ${cur}' to it.` : `${cur} — ${f}: ${f}' exists. Just connect ${cur}' to it.`, ...draw(cur, f));
      }
    }
    add(6, `${n} nodes copied, and every edge added from both ends.`, ...draw(0));
    return half.length;
  },
});
