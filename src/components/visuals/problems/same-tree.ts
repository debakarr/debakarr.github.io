import { problem, at, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Tree recursion',
  title: 'Do the two trees agree in every position?',
  intro: 'Compare the <strong>same position</strong> in both trees, then do the same for the children.',
  hook: "Same root, same left, same right.",
  code: ['if not p and not q: return True', 'if not p or not q: return False', 'if p.val != q.val: return False', 'return same(p.left, q.left) and same(p.right, q.right)'],
  quiz: { question: 'Both positions are empty. What do we return?', options: ['True', 'False'], answer: 0, right: 'Correct. Two empty trees are the same tree.', wrong: 'Not quite. Is there anything that differs?' },
  presets: [
    { label: 'same', p: [1, 2, 3, null, null, 4], q: [1, 2, 3, null, null, 4], expect: true },
    { label: 'other side', p: [1, 2, null], q: [1, null, 2], expect: false },
    { label: 'one value off', p: [1, 2, 3], q: [1, 2, 4], expect: false },
  ],
  run({ p, q }: { p: (number | null)[]; q: (number | null)[] }, add) {
    const done: Record<number, State> = {};
    const draw = (i: number, m: State) => [tree('p', p, { ...done, ...at(m, i) }), tree('q', q, { ...done, ...at(m, i) })];
    const go = (i: number): boolean => {
      const a = p[i] ?? null, b = q[i] ?? null;
      if (a === null && b === null) return true;
      if (a === null || b === null) { add(1, `One tree has ${a ?? b} here, the other has nothing. Return False.`, ...draw(i, 'bad')); return false; }
      if (a !== b) { add(2, `${a} and ${b} differ. Return False.`, ...draw(i, 'bad')); return false; }
      add(3, `Both have ${a}. Check the children.`, ...draw(i, 'on'));
      done[i] = 'ok';
      return go(2 * i + 1) && go(2 * i + 2);
    };
    const res = go(0);
    if (res) add(0, 'Every position agrees, the empty ones too. Return True.', ...draw(0, 'ok'));
    return res;
  },
});
