import { problem, at, cells, tree } from '../kit.ts';

export default problem({
  kicker: 'Divide and conquer',
  title: 'Who is the root, and what goes on each side?',
  intro: '<strong>Preorder</strong> gives the next root. Its place in <strong>inorder</strong> splits the range in two.',
  hook: "Preorder picks the root, inorder splits the rest.",
  code: ['def build(lo, hi):', '    if lo > hi: return None', '    node = TreeNode(next(roots))', '    mid = where[node.val]', '    node.left = build(lo, mid - 1)', '    node.right = build(mid + 1, hi)', '    return node'],
  quiz: { question: 'Why must the left side be built first?', options: ['Preorder lists it first', 'It is smaller', 'No reason'], answer: 0, right: 'Correct. After the root, preorder continues with the left subtree.', wrong: 'Not quite. Which values follow the root in preorder?' },
  presets: [
    { label: '5 nodes', pre: [3, 9, 20, 15, 7], ino: [9, 3, 15, 20, 7], expect: [3, 9, 20, null, null, 15, 7] },
    { label: 'leaning', pre: [1, 2, 3], ino: [3, 2, 1], expect: [1, 2, null, 3, null, null, null] },
  ],
  run({ pre, ino }: { pre: number[]; ino: number[] }, add) {
    const t: (number | null)[] = Array(7).fill(null);
    let k = 0;
    const draw = (lo: number, hi: number, mid = -1, slot = -1) => [
      cells('preorder', pre, (i) => (i === k - 1 ? 'alt' : i < k ? 'out' : ''), { sub: false }),
      cells('inorder', ino, (i) => (i === mid ? 'alt' : i >= lo && i <= hi ? 'on' : 'out'), { sub: false }),
      t[0] == null ? '' : tree('tree', t, at('alt', slot)),
    ];
    add(0, 'The whole inorder list is one range.', ...draw(0, ino.length - 1));
    const go = (lo: number, hi: number, slot: number) => {
      if (lo > hi) return;
      const v = pre[k++], mid = ino.indexOf(v);
      t[slot] = v;
      const side = (a: number, b: number) => (a > b ? 'nothing' : ino.slice(a, b + 1).join(', '));
      add(3, `Next root is ${v}. Left of it: ${side(lo, mid - 1)}. Right of it: ${side(mid + 1, hi)}.`, ...draw(lo, hi, mid, slot));
      go(lo, mid - 1, 2 * slot + 1);
      go(mid + 1, hi, 2 * slot + 2);
    };
    go(0, ino.length - 1, 0);
    add(6, 'Every value has been a root once. The tree is complete.', ...draw(0, -1));
    return t;
  },
});
