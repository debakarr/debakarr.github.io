import { problem, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Tree as a graph',
  title: 'How do you get upwards?',
  intro: 'Note the <strong>parent</strong> of each node. Then spread out from the target in all <strong>three</strong> directions.',
  hook: "Add the way up, then spread out.",
  code: ['parent = the node above, for every node', 'ring, seen = [target], {target}', 'for _ in range(k):', '    ring = all neighbours (left, right, parent) not in seen', '    seen.update(ring)', 'return the values in the ring'],
  quiz: { question: 'Why do you need "seen" in a tree now?', options: ['You could go straight back', 'Values may be equal', 'To save memory'], answer: 0, right: 'Correct. Down to a child and up again would count as two steps.', wrong: 'Not quite. What can you do now that you couldn\'t before?' },
  presets: [
    { label: 'target 5, k = 2', t: [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], target: 5, k: 2, expect: [7, 4, 1] },
    { label: 'target 7, k = 3', t: [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], target: 7, k: 3, expect: [6, 3] },
    { label: 'too far away', t: [1, 2, 3], target: 2, k: 3, expect: [] },
  ],
  run({ t, target, k }: { t: (number | null)[]; target: number; k: number }, add) {
    const start = t.indexOf(target);
    let ring = [start];
    const dist: Record<number, string> = {}, seen = new Set(ring);
    const draw = (last: State = 'on') => tree('distance from the target', t, (i) => (ring.includes(i) ? last : seen.has(i) ? 'alt' : ''), dist);
    add(0, 'Go through the tree once and note the parent of each node.', draw(''));
    dist[start] = '0';
    add(1, `Start at the target ${target}.`, draw());
    for (let d = 1; d <= k; d++) {
      ring = ring.flatMap((i) => [2 * i + 1, 2 * i + 2, i ? (i - 1) >> 1 : -1]).filter((i) => t[i] != null && !seen.has(i));
      ring.forEach((i) => { seen.add(i); dist[i] = String(d); });
      add(3, ring.length ? `Distance ${d}: ${ring.map((i) => t[i]).join(', ')}.` : `Distance ${d}: nothing new.`, draw());
    }
    const res = ring.map((i) => t[i]);
    add(5, res.length ? `At distance ${k}: ${res.join(', ')}.` : `No node is ${k} steps away.`, draw('ok'));
    return res;
  },
});
