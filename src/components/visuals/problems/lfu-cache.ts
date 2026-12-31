import { problem, chain, calls } from '../kit.ts';

export default problem({
  kicker: 'Cache design',
  title: 'Who was used least?',
  intro: 'One <strong>shelf per count</strong>. A used key moves up one shelf. The front of the <strong>lowest</strong> shelf is thrown out.',
  hook: "One shelf for each count.",
  code: ['get: missing? return -1', 'get: move the key from shelf c to the back of c + 1', 'put, known key: new value, counts as a use', 'put, cache full: throw out the front of the lowest shelf', 'put, new key: goes on shelf 1'],
  quiz: { question: 'Two keys have the same count. Who goes?', options: ['The one not used for longer', 'The larger key', 'Either'], answer: 0, right: 'Correct. It stands at the front of the shelf.', wrong: 'Not quite. In which order do the keys stand on a shelf?' },
  presets: [
    { label: 'capacity 2', cap: 2, ops: [['put', 1, 10], ['put', 2, 20], ['get', 1], ['put', 3, 30], ['get', 2], ['get', 3], ['put', 4, 40], ['get', 1]], expect: [10, -1, 30, -1] },
    { label: 'capacity 3', cap: 3, ops: [['put', 1, 10], ['put', 2, 20], ['put', 3, 30], ['get', 1], ['get', 3], ['put', 4, 40], ['get', 2]], expect: [10, 30, -1] },
  ],
  run({ cap, ops }: { cap: number; ops: [string, number, number?][] }, add) {
    const shelf: [number, number][][] = [[], [], [], []];
    const res: number[] = [], log: string[] = [];
    const draw = (hot = -1) => [...[3, 2, 1].map((c) => chain(`used ${c}×`, shelf[c].map(([k, v]) => `${k}:${v}`), (i) => (shelf[c][i][0] === hot ? 'on' : ''), { end: '' })), calls(log)];
    const use = (key: number, value?: number) => {
      const c = shelf.findIndex((s) => s.some((e) => e[0] === key));
      if (c < 0) return null;
      const [entry] = shelf[c].splice(shelf[c].findIndex((e) => e[0] === key), 1);
      if (value !== undefined) entry[1] = value;
      shelf[c + 1].push(entry);
      return { c, value: entry[1] };
    };
    add(4, `The cache holds ${cap} keys. The front of a shelf is on the left.`, ...draw());
    for (const [op, k, v] of ops) {
      if (op === 'get') {
        const hit = use(k);
        res.push(hit ? hit.value : -1);
        log.push(`get(${k}) = ${hit ? hit.value : -1}`);
        add(hit ? 1 : 0, hit ? `Key ${k} is there. It moves up from shelf ${hit.c} to ${hit.c + 1}.` : `Key ${k} is not there. Return -1.`, ...draw(k));
        continue;
      }
      log.push(`put(${k}, ${v})`);
      if (shelf.flat().length === cap) {
        const low = shelf.findIndex((s) => s.length), many = shelf[low].length > 1;
        const [gone] = shelf[low].shift()!;
        add(3, `The cache is full. The lowest shelf is ${low}: throw out key ${gone}${many ? ', the one at the front' : ''}.`, ...draw());
      }
      shelf[1].push([k, v!]);
      add(4, `Key ${k} is new and goes on shelf 1.`, ...draw(k));
    }
    return res;
  },
});
