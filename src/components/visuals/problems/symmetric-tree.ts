import { problem, at, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Mirror in the middle',
  title: 'Who is reflected where?',
  intro: 'Compare two nodes, then <strong>outside with outside</strong> and <strong>inside with inside</strong>.',
  hook: "Outside with outside, inside with inside.",
  code: ['def mirror(a, b):', '    if a is None or b is None: return a is b', '    if a.val != b.val: return False', '    mirror(a.left, b.right)   # outside', '    mirror(a.right, b.left)   # inside', 'return mirror(root.left, root.right)'],
  quiz: { question: 'a.left is compared with …', options: ['b.left', 'b.right'], answer: 1, right: 'Correct. Left and right change places in a mirror.', wrong: 'Not quite. That would check whether both are the same.' },
  presets: [
    { label: 'symmetrical', t: [1, 2, 2, 3, 4, 4, 3], expect: true },
    { label: 'same, not mirrored', t: [1, 2, 2, null, 3, null, 3], expect: false },
    { label: 'wrong value', t: [1, 2, 2, 3, 4, 5, 3], expect: false },
  ],
  run({ t }: { t: (number | null)[] }, add) {
    const done: number[] = [];
    const draw = (a = -1, b = -1, m: State = 'on') => tree('tree', t, { ...at('ok', ...done), ...at(m, a, b) });
    add(5, 'The mirror stands under the root. Compare its two sides.', draw());
    const go = (a: number, b: number): boolean => {
      const x = t[a] ?? null, y = t[b] ?? null;
      if (x === null || y === null) {
        if (x === null && y === null) { if (a < t.length || b < t.length) add(1, 'Both are missing here. That is fine.', draw()); return true; }
        add(1, `There is a ${x ?? y} on one side and nothing on the other. Return False.`, draw(x === null ? -1 : a, y === null ? -1 : b, 'bad'));
        return false;
      }
      if (x !== y) { add(2, `${x} is not ${y}. Return False.`, draw(a, b, 'bad')); return false; }
      add(2, `${x} = ${y}. Now compare their children, crosswise.`, draw(a, b));
      done.push(a, b);
      return go(2 * a + 1, 2 * b + 2) && go(2 * a + 2, 2 * b + 1);
    };
    const res = go(1, 2);
    if (res) add(0, 'Every node has its mirror image. Return True.', draw());
    return res;
  },
});
