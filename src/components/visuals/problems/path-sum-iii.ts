import { problem, at, vars, table, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Totals on the path',
  title: 'Which start above me fits?',
  intro: 'Look up <strong>total − target</strong> among the totals of your own path. On the way back, <strong>take yours out</strong>.',
  hook: "Running totals, but only of your own path.",
  code: ['above = {0: 1}', 'total += node.val', 'found = above[total - target]', 'above[total] += 1', 'found += walk(left) + walk(right)', 'above[total] -= 1'],
  quiz: { question: 'What if you never take the totals out?', options: ['Paths from one branch into another would count', 'It only gets slower'], answer: 0, right: 'Correct. Such "paths" don\'t exist in the tree.', wrong: 'Not quite. What would a node on the right find in the table?' },
  presets: [
    { label: 'sum 8', t: [10, 5, -3, 3, 2, null, 11, 3, -2, null, 1], target: 8, expect: 3 },
    { label: 'sum 3', t: [1, 2, 3, null, 1], target: 3, expect: 3 },
  ],
  run({ t, target }: { t: (number | null)[]; target: number }, add) {
    const above = new Map([[0, 1]]), path: number[] = [];
    const tot: Record<number, string> = {};
    let found = 0;
    const draw = (i = -1, m: State = 'on', hot?: number) => [tree('running total above each node', t, { ...at('alt', ...path), ...(i >= 0 ? at(m, i) : {}) }, tot), table('totals on the path: how often', [...above].filter((e) => e[1] > 0), hot), vars({ found })];
    add(0, 'Before the root, the total is 0.', ...draw());
    const go = (i: number, sum: number) => {
      if (t[i] == null) return;
      const s = sum + t[i]!, hits = above.get(s - target) ?? 0;
      found += hits; tot[i] = `${s}`;
      const view = draw(i, hits ? 'ok' : 'on', s - target);
      add(2, `${t[i]}: the total is ${s}. ${hits ? `${s - target} is on the path: ${hits} path${hits > 1 ? 's' : ''} found.` : `${s - target} is not on the path.`}`, ...view);
      path.push(i); above.set(s, (above.get(s) ?? 0) + 1);
      const kids = t[2 * i + 1] != null || t[2 * i + 2] != null;
      go(2 * i + 1, s); go(2 * i + 2, s);
      path.pop(); above.set(s, above.get(s)! - 1); delete tot[i];
      if (kids) add(5, `Done below ${t[i]}. Take its total ${s} out again.`, ...draw(i));
    };
    go(0, 0);
    add(4, `${found} paths with the sum ${target}.`, ...draw());
    return found;
  },
});
