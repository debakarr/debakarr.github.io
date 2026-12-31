import { problem, at, vars, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Tree recursion',
  title: 'What can a node promise its parent?',
  intro: 'A node may <strong>bend</strong> the path for its own total, but passes up only its <strong>better arm</strong>.',
  hook: "Bend here, but pass up only one arm.",
  code: ['def arm(node):', '    if not node: return 0', '    left = max(0, arm(node.left))', '    right = max(0, arm(node.right))', '    best = max(best, node.val + left + right)', '    return node.val + max(left, right)'],
  quiz: { question: 'Why not return node + left + right?', options: ['It could overflow', 'The parent cannot extend a path that forks', 'It is always smaller'], answer: 1, right: 'Correct. With the parent attached, that would no longer be a chain.', wrong: 'Not quite. Draw the path with the parent added. Is it still one line?' },
  presets: [
    { label: 'bend at 20', t: [-10, 9, 20, null, null, 15, 7], expect: 42 },
    { label: 'through the root', t: [1, 2, 3], expect: 6 },
    { label: 'all negative', t: [-3, -2, -5], expect: -2 },
  ],
  run({ t }: { t: (number | null)[] }, add) {
    let best = -Infinity;
    const arms: Record<number, string> = {}, done: Record<number, State> = {};
    add(0, 'Children answer before their parents, so the work starts at the leaves.', tree('', t));
    const go = (i: number): number => {
      const v = t[i];
      if (v == null) return 0;
      const l = Math.max(0, go(2 * i + 1)), r = Math.max(0, go(2 * i + 2));
      const total = v + l + r, up = v + Math.max(l, r);
      const better = total > best;
      best = Math.max(best, total);
      add(4, `Bend at ${v}: ${v} + ${l} + ${r} = ${total}. ${better ? 'New best.' : `Best stays ${best}.`}`, tree('', t, { ...done, ...at('on', i) }, arms), vars({ left: l, right: r, best }));
      arms[i] = `↑${up}`; done[i] = 'ok';
      add(5, `Pass up only one arm: ${v} + ${Math.max(l, r)} = ${up}.${up < 0 ? ' It is negative, so the parent will ignore it.' : ''}`, tree('', t, done, arms), vars({ best }));
      return up;
    };
    go(0);
    return best;
  },
});
