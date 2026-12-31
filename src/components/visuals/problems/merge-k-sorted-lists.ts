import { problem, at, cells, chain } from '../kit.ts';

export default problem({
  kicker: 'Heap',
  title: 'Which of the k heads is the smallest?',
  intro: 'The <strong>heap</strong> holds one node per list. Take the smallest, then put its successor in.',
  hook: "A heap holds one head per list.",
  code: ['heap = one (value, list) per list', 'while heap:', '    value, i, node = heappop(heap)', '    tail.next = node; tail = node', '    if node.next: heappush(heap, node.next)', 'return dummy.next'],
  quiz: { question: '1,000 lists, 1,000,000 nodes. How big does the heap get?', options: ['1,000', '1,000,000', '1,001,000'], answer: 0, right: 'Correct. One node per list, never more.', wrong: 'Not quite. How many nodes of one list are in the heap at a time?' },
  presets: [
    { label: 'three lists', lists: [[1, 4, 5], [1, 3, 4], [2, 6]], expect: [1, 1, 2, 3, 4, 4, 5, 6] },
    { label: 'one is empty', lists: [[2, 5], [], [1]], expect: [1, 2, 5] },
  ],
  run({ lists }: { lists: number[][] }, add) {
    const pos = lists.map(() => 0);
    let heap: [number, number][] = [];
    const out: number[] = [];
    const draw = (hot = -1) => [
      ...lists.map((l, i) => chain(`list ${i + 1}`, l.slice(pos[i]), i === hot ? at('on', 0) : {})),
      cells('heap (smallest first)', heap.map((h) => h[0]), at('alt', 0), { sub: (k) => `list ${heap[k][1] + 1}` }),
      chain('merged', out, at('ok', out.length - 1), { end: '' }),
    ];
    lists.forEach((l, i) => { if (l.length) { heap.push([l[0], i]); pos[i] = 1; } });
    heap.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
    add(0, 'Put the head of every list in the heap.', ...draw());
    while (heap.length) {
      const [v, i] = heap.shift()!;
      out.push(v);
      const more = pos[i] < lists[i].length;
      if (more) { heap.push([lists[i][pos[i]++], i]); heap.sort((x, y) => x[0] - y[0] || x[1] - y[1]); }
      add(more ? 4 : 3, `Smallest is ${v} from list ${i + 1}. ${more ? `Its next node, ${lists[i][pos[i] - 1]}, goes in.` : 'That list is finished.'}`, ...draw(i));
    }
    add(5, 'The heap is empty, so every node has been placed.', chain('merged', out, () => 'ok'));
    return out;
  },
});
