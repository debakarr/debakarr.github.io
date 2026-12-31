import { problem, cells, vars, table, type State } from '../kit.ts';

export default problem({
  kicker: 'Sparse data',
  title: 'Which products are worth calculating?',
  intro: 'Keep only the values that <strong>aren\'t zero</strong>. Walk through the shorter list and look up in the other.',
  hook: "Store what isn't zero.",
  code: ['self.values = {i: x for i, x in enumerate(nums) if x}', 'short, long = the two dictionaries, by size', 'for i, x in short.items():', '    total += x * long.get(i, 0)', 'return total'],
  quiz: { question: 'One vector has 3 values, the other 5,000. How many lookups?', options: ['3', '5,000', '15,000'], answer: 0, right: 'Correct. Walk through the shorter one.', wrong: 'Not quite. You may choose which one to walk through.' },
  presets: [
    { label: 'one match', a: [1, 0, 0, 2, 3], b: [0, 3, 0, 4, 0], expect: 8 },
    { label: 'nothing in common', a: [0, 1, 0, 0, 5], b: [2, 0, 3, 0, 0], expect: 0 },
    { label: 'two matches', a: [0, 2, 0, 0, 1, 3], b: [0, 5, 0, 0, 0, 4], expect: 22 },
  ],
  run({ a, b }: { a: number[]; b: number[] }, add) {
    const pack = (v: number[]) => v.flatMap((x, i) => (x ? [[i, x] as [number, number]] : []));
    const pa = pack(a), pb = pack(b);
    const swap = pb.length < pa.length;
    const [short, long] = swap ? [pb, pa] : [pa, pb];
    let total = 0;
    const draw = (i = -1, hit: State = 'on') => [
      cells('a', a, (k) => (k === i ? hit : a[k] ? '' : 'out')),
      cells('b', b, (k) => (k === i ? hit : b[k] ? '' : 'out')),
      table('shorter dictionary (index: value)', short, i), table('longer dictionary', long, i), vars({ total }),
    ];
    add(0, `Keep only what isn't zero: ${pa.length} values of a and ${pb.length} of b.`, ...draw());
    add(1, `Walk through the values of ${swap ? 'b' : 'a'}. Look each one up in the other.`, ...draw());
    for (const [i, x] of short) {
      const y = long.find((e) => e[0] === i)?.[1];
      total += x * (y ?? 0);
      add(3, y === undefined ? `Index ${i} is missing in the other one. It adds nothing.` : `Index ${i} is in both: ${x} × ${y} = ${x * y}.`, ...draw(i, y === undefined ? 'bad' : 'ok'));
    }
    add(4, `The dot product is ${total}. That took ${short.length} lookups instead of ${a.length} products.`, ...draw());
    return total;
  },
});
