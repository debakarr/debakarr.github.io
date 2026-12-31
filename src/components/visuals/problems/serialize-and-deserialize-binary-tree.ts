import { problem, at, cells, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Preorder with gaps',
  title: 'What does a list of values forget?',
  intro: 'Write <strong>#</strong> for every missing child, and the string describes exactly one tree.',
  hook: "Write down the empty spots too.",
  code: ['def write(node):', '    out.append(str(node.val) if node else "#")', '    if node: write(node.left); write(node.right)', 'def read():', '    token = next(tokens)', '    if token == "#": return None', '    node = TreeNode(int(token)); node.left = read(); node.right = read()'],
  quiz: { question: 'A tree has 4 nodes. How many # signs?', options: ['3', '4', '5'], answer: 2, right: 'Correct. n nodes always leave n + 1 empty spots.', wrong: 'Not quite. 4 nodes have 8 child slots, and 3 of them are used.' },
  presets: [
    { label: '4 nodes', t: [1, 2, 3, null, null, 4, null], expect: '1,2,#,#,3,4,#,#,#' },
    { label: 'one side', t: [5, 5, null], expect: '5,5,#,#,#' },
  ],
  run({ t }: { t: (number | null)[] }, add) {
    const out: string[] = [];
    const draw = (m: Record<number, State>) => [tree('tree', t, m), cells('string', out, at('on', out.length - 1), { sub: false })];
    const seen: Record<number, State> = {};
    const write = (i: number) => {
      const v = t[i];
      if (v == null) { out.push('#'); return; }
      out.push(String(v));
      add(1, `Write ${v}, then its left side, then its right side.`, ...draw({ ...seen, ...at('on', i) }));
      seen[i] = 'ok';
      const gaps = [2 * i + 1, 2 * i + 2].filter((c) => t[c] == null).length;
      write(2 * i + 1); write(2 * i + 2);
      if (gaps) add(1, `${v} has ${gaps} missing ${gaps > 1 ? 'children' : 'child'}, so # is written for ${gaps > 1 ? 'both' : 'it'}.`, ...draw(seen));
    };
    write(0);
    const back: (number | null)[] = t.map(() => null);
    let k = 0;
    const read = (i: number) => {
      const token = out[k++];
      if (token === '#') { add(5, 'Read #. Nothing here, go back up.', cells('string', out, (j) => (j === k - 1 ? 'on' : j < k ? 'out' : ''), { sub: false }), tree('rebuilt', back)); return; }
      back[i] = +token;
      add(6, `Read ${token}. Make a node, then read its left and right.`, cells('string', out, (j) => (j === k - 1 ? 'on' : j < k ? 'out' : ''), { sub: false }), tree('rebuilt', back, at('on', i)));
      read(2 * i + 1); read(2 * i + 2);
    };
    read(0);
    return out.join(',');
  },
});
