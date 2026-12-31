import { problem, at, chain } from '../kit.ts';

export default problem({
  kicker: 'Copy with a map',
  title: 'Where does the copied arrow point?',
  intro: 'First copy all <strong>nodes</strong>. Then translate every <strong>arrow</strong> with the map.',
  hook: "First the nodes, then the arrows.",
  code: ['copies = {None: None}', 'for each node: copies[node] = Node(node.val)', 'for each node:', '    copies[node].next = copies[node.next]', '    copies[node].random = copies[node.random]', 'return copies[head]'],
  quiz: { question: 'Why are the keys nodes and not values?', options: ['Values may repeat', 'It is faster', 'Values can be negative'], answer: 0, right: 'Correct. Two nodes with a 7 would share one entry.', wrong: 'Not quite. What if the list is 7 → 7?' },
  presets: [
    { label: 'three nodes', v: [7, 13, 11], rnd: [-1, 0, 2], expect: [-1, 0, 2] },
    { label: 'equal values', v: [3, 3, 5, 3], rnd: [3, 0, -1, 2], expect: [3, 0, -1, 2] },
  ],
  run({ v, rnd }: { v: number[]; rnd: number[] }, add) {
    const made: number[] = [], got: Record<number, number> = {};
    const name = (i: number) => (i < 0 ? 'None' : `#${i}`);
    const draw = (i: number, hot = -1) => [
      chain('original', v, at('on', i), { tags: (k) => `#${k} ⤳ ${name(rnd[k])}` }),
      made.length ? chain('copy', made, { ...at('alt', hot), ...at('ok', i) }, { tags: (k) => (k in got ? `#${k} ⤳ ${name(got[k])}` : `#${k}`), end: made.length === v.length && Object.keys(got).length === v.length ? 'None' : '' }) : '',
    ];
    add(0, '⤳ shows the random pointer. #0 is the first node.', ...draw(-1));
    v.forEach((x, i) => { made.push(x); add(1, `Copy node #${i} with value ${x} and note it in the map. No pointers yet.`, ...draw(i)); });
    rnd.forEach((r, i) => { got[i] = r; add(4, r < 0 ? `Node #${i}: random is None, and None translates to None.` : `Node #${i}: random leads to #${r}. The map says which copy that is.`, ...draw(i, r)); });
    add(5, 'Same shape, and only new nodes.', ...draw(-1));
    return v.map((_, i) => got[i]);
  },
});
