import { problem, at, vars, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Limits from above',
  title: 'What range may this node live in?',
  intro: 'Each node gets a <strong>floor</strong> and a <strong>ceiling</strong> from its ancestors.',
  hook: "Pass the limits down.",
  code: ['def fits(node, low, high):', '    if not node: return True', '    if not low < node.val < high: return False', '    return fits(node.left, low, node.val) and fits(node.right, node.val, high)', 'return fits(root, -inf, inf)'],
  quiz: { question: 'You go right from 5, then left from 8. What is the range?', options: ['below 8', 'between 5 and 8', 'above 5'], answer: 1, right: 'Correct. The floor from 5 still counts.', wrong: 'Not quite. Going left at 8 does not cancel the limit from 5.' },
  presets: [
    { label: 'valid', t: [5, 3, 8, 1, 4, 6, 9], expect: true },
    { label: 'sneaky 4', t: [5, 3, 8, null, null, 4, 9], expect: false },
    { label: 'equal value', t: [2, 2, 3], expect: false },
  ],
  run({ t }: { t: (number | null)[] }, add) {
    const done: Record<number, State> = {};
    const s = (n: number) => (n === Infinity ? '∞' : n === -Infinity ? '−∞' : String(n));
    add(4, 'The root may be anything.', tree('', t, at('on', 0)));
    const go = (i: number, lo: number, hi: number): boolean => {
      const v = t[i];
      if (v == null) return true;
      const ok = lo < v && v < hi;
      add(ok ? 3 : 2, `${v} must be between ${s(lo)} and ${s(hi)}. ${ok ? 'It fits.' : 'It does not. Return False.'}`, tree('', t, { ...done, ...at(ok ? 'on' : 'bad', i) }, { [i]: `${s(lo)}..${s(hi)}` }), vars({ low: s(lo), high: s(hi) }));
      if (!ok) return false;
      done[i] = 'ok';
      return go(2 * i + 1, lo, v) && go(2 * i + 2, v, hi);
    };
    const r = go(0, -Infinity, Infinity);
    if (r) add(1, 'Every node fits its range. Return True.', tree('', t, done));
    return r;
  },
});
