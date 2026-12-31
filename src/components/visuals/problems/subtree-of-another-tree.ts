import { problem, at, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Tree recursion',
  title: 'Does the match start at this node?',
  intro: 'Try <strong>every node</strong> as the starting point and compare from there.',
  hook: "Is it here, or in one of my children?",
  code: ['if not root: return not sub', 'if same(root, sub): return True', 'return is_subtree(root.left, sub) or is_subtree(root.right, sub)'],
  quiz: { question: 'root has an extra node below the match. Still a subtree?', options: ['Yes', 'No'], answer: 1, right: 'Correct. A subtree is a node with all of its descendants.', wrong: 'Not quite. All descendants count, so an extra one breaks the match.' },
  presets: [
    { label: 'found', t: [3, 4, 5, 1, 2], s: [4, 1, 2], expect: true },
    { label: 'extra node', t: [3, 4, 5, 1, 2, null, null, null, null, 0], s: [4, 1, 2], expect: false },
  ],
  run({ t, s }: { t: (number | null)[]; s: (number | null)[] }, add) {
    const done: Record<number, State> = {};
    const same = (i: number, j: number): boolean => {
      const a = t[i] ?? null, b = s[j] ?? null;
      if (a === null || b === null) return a === b;
      return a === b && same(2 * i + 1, 2 * j + 1) && same(2 * i + 2, 2 * j + 2);
    };
    const below = (i: number): number[] => (t[i] == null ? [] : [i, ...below(2 * i + 1), ...below(2 * i + 2)]);
    const draw = (m: Record<number, State>) => [tree('root', t, { ...done, ...m }), tree('sub', s)];
    add(0, 'We do not know where a match could start, so ask every node.', ...draw({}));
    const go = (i: number): boolean => {
      if (t[i] == null) return false;
      if (same(i, 0)) { add(1, `Starting at ${t[i]}, everything matches. Return True.`, ...draw(at('ok', ...below(i)))); return true; }
      add(1, t[i] === s[0] ? `${t[i]} is the right value, but the trees below it differ.` : `${t[i]} is not ${s[0]}, so no match starts here.`, ...draw(at(t[i] === s[0] ? 'bad' : 'on', i)));
      done[i] = 'out';
      return go(2 * i + 1) || go(2 * i + 2);
    };
    const res = go(0);
    if (!res) add(2, 'No node works as a start. Return False.', ...draw({}));
    return res;
  },
});
