import { problem, at, vars, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Information from above',
  title: 'Is anybody above you taller?',
  intro: 'Take the <strong>highest value so far</strong> down with you. The tag shows what each node receives.',
  hook: "Carry the highest value down.",
  code: ['def count(node, highest):', '    if not node: return 0', '    good = node.val >= highest', '    highest = max(highest, node.val)', '    return good + count(node.left, highest) + count(node.right, highest)'],
  quiz: { question: 'The path is 5, 2, 5. Is the last node good?', options: ['Yes', 'No'], answer: 0, right: 'Correct. Nothing above it is larger than 5.', wrong: 'Not quite. Equal is allowed.' },
  presets: [
    { label: 'four good', t: [3, 1, 4, 3, null, 1, 5], expect: 4 },
    { label: 'falling', t: [9, 7, 8, 5, 6, 2, 4], expect: 1 },
  ],
  run({ t }: { t: (number | null)[] }, add) {
    let good = 0;
    const m: Record<number, State> = {}, tag: Record<number, string> = {};
    add(0, 'The root is always good: there is nobody above it.', tree('', t), vars({ good }));
    const go = (i: number, hi: number) => {
      const v = t[i];
      if (v == null) return;
      const ok = v >= hi;
      if (ok) good++;
      tag[i] = `≥${hi}?`;
      add(2, `${v} against the highest so far, ${hi}: ${ok ? 'good.' : 'somebody above is taller.'}`, tree('', t, { ...m, ...at(ok ? 'on' : 'bad', i) }, tag), vars({ highest: Math.max(hi, v), good }));
      m[i] = ok ? 'ok' : 'out';
      go(2 * i + 1, Math.max(hi, v)); go(2 * i + 2, Math.max(hi, v));
    };
    go(0, t[0]!);
    add(4, `${good} good node${good === 1 ? '' : 's'}.`, tree('', t, m), vars({ good }));
    return good;
  },
});
