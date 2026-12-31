import { problem, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Tree recursion',
  title: 'A height, or an alarm?',
  intro: 'Every node reports its <strong>height</strong>, or <strong>−1</strong> if something below is out of balance.',
  hook: "Report a height or an alarm.",
  code: ['def height(node):', '    if not node: return 0', '    left, right = height(node.left), height(node.right)', '    if left == -1 or right == -1 or abs(left - right) > 1:', '        return -1', '    return 1 + max(left, right)'],
  quiz: { question: 'Both children report 3. Is the tree balanced?', options: ['Yes', 'No', 'Impossible to say'], answer: 0, right: 'Correct. A height, not −1, means that all is well below too.', wrong: 'Not quite. What would the children have said if something was wrong below?' },
  presets: [
    { label: 'balanced', t: [3, 9, 20, null, null, 15, 7], expect: true },
    { label: 'just about', t: [1, 2, 5, 3, 4, null, 6, 7], expect: true },
    { label: 'out of balance', t: [1, 2, 5, 3, null, null, null, 4], expect: false },
  ],
  run({ t }: { t: (number | null)[] }, add) {
    const tag: Record<number, string> = {}, m: Record<number, State> = {};
    add(0, 'The heights come from the bottom up.', tree('', t));
    const go = (i: number): number => {
      if (t[i] == null) return 0;
      const l = go(2 * i + 1), r = l < 0 ? 0 : go(2 * i + 2);
      const passed = l < 0 || r < 0, bad = passed || Math.abs(l - r) > 1, h = bad ? -1 : 1 + Math.max(l, r);
      tag[i] = `h ${h}`;
      m[i] = bad ? 'bad' : 'on';
      add(bad ? 4 : 5, passed ? `Node ${t[i]} hears −1 from below and passes it on.` : bad ? `Node ${t[i]}: heights ${l} and ${r} differ by ${Math.abs(l - r)}. Report −1.` : `Node ${t[i]}: heights ${l} and ${r}. Fine. Report ${h}.`, tree('', t, m, tag));
      if (!bad) m[i] = 'ok';
      return h;
    };
    return go(0) >= 0;
  },
});
