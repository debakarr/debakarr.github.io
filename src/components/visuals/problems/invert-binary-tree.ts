import { problem, at, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Tree recursion',
  title: 'What is the one job each node has to do?',
  intro: 'At every node, <strong>swap the two children</strong>. Their subtrees come along.',
  hook: "Swap here, then trust the children.",
  code: ['if not root: return None', 'root.left, root.right = root.right, root.left', 'invert(root.left)', 'invert(root.right)', 'return root'],
  quiz: { question: 'How many swaps for a tree with 7 nodes?', options: ['3', '7', '14'], answer: 1, right: 'Correct. One per node. For a leaf it swaps two empty children.', wrong: 'Not quite. Every node does the same job once, even the leaves.' },
  presets: [
    { label: 'full tree', t: [4, 2, 7, 1, 3, 6, 9], expect: [4, 7, 2, 9, 6, 3, 1] },
    { label: 'leaning', t: [1, 2, null, 3, null, null, null], expect: [1, null, 2, null, null, null, 3] },
  ],
  run({ t }: { t: (number | null)[] }, add) {
    const a = [...t];
    const swap = (i: number, j: number) => {
      if (i >= a.length) return;
      [a[i], a[j]] = [a[j], a[i]];
      const L = [], R = [];
      for (let w = 1, x = i, y = j; x < a.length; w *= 2, x = 2 * x + 1, y = 2 * y + 1) for (let k = 0; k < w; k++) { L.push(x + k); R.push(y + k); }
      for (let k = 1; k < L.length; k++) [a[L[k]], a[R[k]]] = [a[R[k]], a[L[k]]];
    };
    const done: Record<number, State> = {};
    add(0, 'Start at the root.', tree('', a, at('on', 0)));
    const go = (i: number) => {
      if (a[i] == null) return;
      const leaf = a[2 * i + 1] == null && a[2 * i + 2] == null;
      if (!leaf) {
        swap(2 * i + 1, 2 * i + 2);
        add(1, `Swap the children of ${a[i]}. Everything below them moves too.`, tree('', a, { ...done, ...at('alt', 2 * i + 1, 2 * i + 2), ...at('on', i) }));
      }
      done[i] = 'ok';
      if (leaf) add(0, `${a[i]} is a leaf. Nothing to swap.`, tree('', a, done));
      go(2 * i + 1);
      go(2 * i + 2);
    };
    go(0);
    add(4, 'Every node has done its one job. The tree is mirrored.', tree('', a, done));
    return a;
  },
});
