import { problem, vars, graph, type State, type Value } from '../kit.ts';

export default problem({
  kicker: 'Minimum spanning tree',
  title: 'Which point is closest to the network?',
  intro: 'The number beside a point is its distance to the <strong>nearest connected</strong> point.',
  hook: "Always add the nearest point.",
  code: ['cost = 0 for the first point, inf for the others', 'while cost:', '    i = the point with the smallest cost', '    total += cost.pop(i)', '    for every other point: cost = min(cost, distance to i)', 'return total'],
  quiz: { question: 'The network has 6 points. How many lines?', options: ['5', '6', '15'], answer: 0, right: 'Correct. Each new point brings exactly one line.', wrong: 'Not quite. The first point needs no line, and each other one needs one.' },
  presets: [
    { label: 'five points', pts: [[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]], expect: 20 },
    { label: 'a branch', pts: [[4, 4], [0, 4], [8, 4], [4, 8], [4, 1]], expect: 15 },
  ],
  run({ pts }: { pts: [number, number][] }, add) {
    const L = 'ABCDE';
    const nodes = Object.fromEntries(pts.map(([x, y], i) => [L[i], [4 + x * 2.6, 32 - y * 2.6] as [number, number]]));
    const cost = pts.map((_, i) => (i ? Infinity : 0)), from = pts.map(() => -1);
    const inside: number[] = [], lines: [string, string, number][] = [];
    let total = 0;
    const s = (n: number) => (n === Infinity ? '∞' : n);
    const draw = (cur = -1) => [graph('', { nodes, edges: lines }, Object.fromEntries(pts.map((_, i) => [L[i], i === cur ? 'on' : inside.includes(i) ? 'ok' : ''])) as Record<string, State>, { tags: Object.fromEntries(pts.map((_, i) => [L[i], inside.includes(i) ? undefined : s(cost[i])]).filter((x) => x[1] !== undefined)) as Record<string, Value> }), vars({ total })];
    add(0, 'Start with A. It costs nothing.', ...draw());
    while (inside.length < pts.length) {
      let i = -1;
      cost.forEach((c, j) => { if (!inside.includes(j) && (i < 0 || c < cost[i])) i = j; });
      total += cost[i]; inside.push(i);
      if (from[i] >= 0) lines.push([L[from[i]], L[i], cost[i]]);
      const near: string[] = [];
      pts.forEach((p, j) => { const d = Math.abs(p[0] - pts[i][0]) + Math.abs(p[1] - pts[i][1]); if (!inside.includes(j) && d < cost[j]) { cost[j] = d; from[j] = i; near.push(`${L[j]} (${d})`); } });
      add(near.length ? 4 : 3, `${from[i] < 0 ? `${L[i]} is in.` : `${L[i]} is the closest: ${cost[i]} from ${L[from[i]]}. Pay ${cost[i]}.`} ${near.length ? `Now closer to the network: ${near.join(', ')}.` : inside.length < pts.length ? 'Nobody gets closer.' : ''}`, ...draw(i));
    }
    add(5, `All connected for ${total}.`, ...draw());
    return total;
  },
});
