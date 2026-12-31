import { problem, cells, type State } from '../kit.ts';

export default problem({
  kicker: 'Heap of size k',
  title: 'Whom does the newcomer have to beat?',
  intro: 'Keep only the <strong>k largest</strong>. The smallest of them is the answer.',
  hook: "The smallest of the k best.",
  code: ['heapq.heappush(self.best, val)', 'if len(self.best) > self.k:', '    heapq.heappop(self.best)', 'return self.best[0]'],
  quiz: { question: 'Why a min-heap for the largest numbers?', options: ['It shows who goes out next', 'It is faster', 'Python has no other'], answer: 0, right: 'Correct. The weakest of the top k sits right at the front.', wrong: 'Not quite. Which of the top k do you have to look at?' },
  presets: [
    { label: 'k = 3', k: 3, start: [4, 5, 8], vals: [3, 5, 10, 9, 4], expect: [4, 5, 5, 8, 8] },
    { label: 'k = 1', k: 1, start: [2], vals: [1, 7, 3], expect: [2, 7, 7] },
  ],
  run({ k, start, vals }: { k: number; start: number[]; vals: number[] }, add) {
    let best = start.map((v, i) => ({ v, id: i })).sort((a, b) => a.v - b.v);
    const out: number[] = [];
    const draw = (i: number, hot = -1, m: State = 'on') => [cells('arriving', vals, (j) => (j === i ? 'on' : j < i ? 'out' : ''), { sub: false }), cells(`the ${k} largest`, best.map((b) => b.v), (j) => (best[j].id === hot ? m : j === 0 ? 'ok' : ''), { sub: (j) => (j === 0 ? 'weakest' : ''), keys: best.map((b) => b.id) }), cells('answers', out, {}, { sub: false })];
    add(3, `The top ${k} at the start. The ${k > 1 ? `weakest is number ${k}` : 'only one is the largest'}.`, ...draw(-1));
    vals.forEach((v, i) => {
      const id = start.length + i;
      best = [...best, { v, id }].sort((a, b) => a.v - b.v || a.id - b.id);
      add(0, `${v} joins. Now there are ${best.length}, one too many.`, ...draw(i, id));
      const gone = best.shift()!;
      out.push(best[0].v);
      add(2, `The smallest, ${gone.v}, goes${gone.id === id ? ' (the newcomer itself)' : ''}. Number ${k} is ${best[0].v}.`, ...draw(i));
    });
    return out;
  },
});
