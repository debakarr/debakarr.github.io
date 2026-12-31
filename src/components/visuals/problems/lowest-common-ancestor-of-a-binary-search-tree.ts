import { problem, at, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Search tree',
  title: 'Where do the two paths split?',
  intro: 'Both smaller? Go left. Both bigger? Go right. <strong>Otherwise you have arrived.</strong>',
  hook: "Walk down until they split.",
  code: ['node = root', 'while True:', '    if p < node and q < node: node = node.left', '    elif p > node and q > node: node = node.right', '    else: return node'],
  quiz: { question: 'node equals p. What happens?', options: ['Go left', 'Go towards q', 'Return node'], answer: 2, right: 'Correct. p is here and q is below, so this is the ancestor.', wrong: 'Not quite. A node counts as its own descendant.' },
  presets: [
    { label: '7 and 9', t: [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p: 7, q: 9, expect: 8 },
    { label: '2 and 5', t: [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p: 2, q: 5, expect: 2 },
    { label: '3 and 5', t: [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p: 3, q: 5, expect: 4 },
  ],
  run({ t, p, q }: { t: (number | null)[]; p: number; q: number }, add) {
    const gone: Record<number, State> = {};
    const drop = (i: number) => { if (t[i] != null) { gone[i] = 'out'; drop(2 * i + 1); drop(2 * i + 2); } };
    const base = at('alt', t.indexOf(p), t.indexOf(q));
    let i = 0;
    const draw = (m: State = 'on') => tree(`p = ${p}, q = ${q}`, t, { ...base, ...gone, ...at(m, i) });
    add(0, 'Start at the root. Both nodes are somewhere below.', draw());
    for (;;) {
      const v = t[i]!;
      if (p < v && q < v) { drop(2 * i + 2); gone[i] = 'out'; i = 2 * i + 1; add(2, `Both are smaller than ${v}. Go left.`, draw()); }
      else if (p > v && q > v) { drop(2 * i + 1); gone[i] = 'out'; i = 2 * i + 2; add(3, `Both are bigger than ${v}. Go right.`, draw()); }
      else { add(4, v === p || v === q ? `${v} is one of the two, and the other is below it. Return ${v}.` : `${Math.min(p, q)} is to the left of ${v} and ${Math.max(p, q)} to the right. They split here: return ${v}.`, draw('ok')); return v; }
    }
  },
});
