import { problem, cells, spans, type State } from '../kit.ts';

export default problem({
  kicker: 'Sweep with a heap',
  title: 'Which intervals are open right now?',
  intro: 'Go through the queries <strong>from left to right</strong>. The smallest open interval is on top.',
  hook: "Sort the questions too.",
  code: ['sort the intervals by start, and the queries', 'for q in sorted(queries):', '    push all intervals that start by q: (size, end)', '    while the top ended before q: pop it', '    answer = size on top, or -1', 'put the answers back into the original order'],
  quiz: { question: 'An interval in the middle of the heap has ended. Remove it?', options: ['Right away', 'Only when it gets to the top'], answer: 1, right: 'Correct. Until then it does no harm.', wrong: 'Not quite. Which entry do we read?' },
  presets: [
    { label: 'four queries', iv: [[1, 4], [2, 4], [3, 6], [4, 4]], q: [2, 3, 4, 5], expect: [3, 3, 1, 4] },
    { label: 'unsorted, with a gap', iv: [[1, 3], [2, 8], [10, 11]], q: [10, 3, 9], expect: [2, 3, -1] },
  ],
  run({ iv, q }: { iv: [number, number][]; q: number[] }, add) {
    const s = [...iv].sort((a, b) => a[0] - b[0]);
    const max = Math.max(...s.map((x) => x[1]), ...q) + 1;
    let heap: number[] = [], k = 0;
    const size = (i: number) => s[i][1] - s[i][0] + 1;
    const ans: Record<number, number> = {}, gone = new Set<number>();
    const draw = (x: number, best = -1) => [
      spans('intervals and the current query', [...s.map(([a, b], i) => ({ a: a - 0.5, b: b + 0.5, s: (i === best ? 'ok' : gone.has(i) ? 'out' : heap.includes(i) ? 'alt' : '') as State, text: `${a}–${b}` })), ...(x > 0 ? [{ a: x - 0.5, b: x + 0.5, s: 'on' as State, text: `${x}` }] : [])], max, 0),
      cells('heap by size', heap.map(size), (i) => (heap[i] === best ? 'ok' : ''), { sub: (i) => `${s[heap[i]][0]}–${s[heap[i]][1]}`, keys: heap }),
      cells('answers', q.map((y) => ans[y] ?? ''), (i) => (q[i] === x ? 'on' : ''), { sub: (i) => `q ${q[i]}` }),
    ];
    add(0, 'Sort the intervals by their start, and the queries too.', ...draw(0));
    for (const x of [...new Set(q)].sort((a, b) => a - b)) {
      const fresh: number[] = [];
      while (k < s.length && s[k][0] <= x) { heap.push(k); fresh.push(k); k++; }
      heap.sort((a, b) => size(a) - size(b) || s[a][1] - s[b][1]);
      if (fresh.length) add(2, `Query ${x}: ${fresh.map((i) => `${s[i][0]}–${s[i][1]}`).join(' and ')} ${fresh.length > 1 ? 'have' : 'has'} begun. Into the heap.`, ...draw(x));
      const out: number[] = [];
      while (heap.length && s[heap[0]][1] < x) { gone.add(heap[0]); out.push(heap.shift()!); }
      if (out.length) add(3, `${out.map((i) => `${s[i][0]}–${s[i][1]}`).join(' and ')} ended before ${x}. Throw ${out.length > 1 ? 'them' : 'it'} out.`, ...draw(x));
      ans[x] = heap.length ? size(heap[0]) : -1;
      add(4, heap.length ? `The smallest open interval for ${x} is ${s[heap[0]][0]}–${s[heap[0]][1]}, size ${ans[x]}.` : `Nothing is open at ${x}. The answer is -1.`, ...draw(x, heap[0]));
    }
    const res = q.map((y) => ans[y]);
    add(5, `In the original order: ${res.join(', ')}.`, ...draw(0));
    return res;
  },
});
