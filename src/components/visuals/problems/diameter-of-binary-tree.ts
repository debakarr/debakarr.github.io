import { problem, at, vars, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Tree recursion',
  title: 'How long is the path that bends here?',
  intro: 'A node <strong>records</strong> left + right, but <strong>returns</strong> only its own depth.',
  hook: "Left depth plus right depth, at every node.",
  code: ['def depth(node):', '    if not node: return 0', '    left, right = depth(node.left), depth(node.right)', '    best = max(best, left + right)', '    return 1 + max(left, right)'],
  quiz: { question: 'Left depth 3, right depth 1. What does the node return?', options: ['4, the longer side plus itself', '5, everything', '3'], answer: 0, right: 'Correct. The parent can only extend one side.', wrong: 'Not quite. The parent wants to know how deep it goes from there.' },
  presets: [
    { label: 'through the root', t: [1, 2, 3, 4, 5], expect: 3 },
    { label: 'below the root', t: [1, 2, null, 3, 4, null, null, 5, null, null, 6], expect: 4 },
  ],
  run({ t }: { t: (number | null)[] }, add) {
    let best = 0;
    const tag: Record<number, string> = {}, done: Record<number, State> = {};
    add(0, 'The depths come from the bottom up.', tree('', t), vars({ best }));
    const go = (i: number): number => {
      if (t[i] == null) return 0;
      const l = go(2 * i + 1), r = go(2 * i + 2), up = l + r > best;
      best = Math.max(best, l + r);
      tag[i] = `d${1 + Math.max(l, r)}`;
      add(3, `Node ${t[i]}: ${l} down on the left, ${r} on the right. A path of ${l + r} bends here${up ? ', the longest so far' : ''}. It reports depth ${1 + Math.max(l, r)}.`, tree('', t, { ...done, ...at('on', i) }, tag), vars({ left: l, right: r, best }));
      done[i] = 'ok';
      return 1 + Math.max(l, r);
    };
    go(0);
    return best;
  },
});
