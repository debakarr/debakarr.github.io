import { problem, at, cells, type State } from '../kit.ts';

export default problem({
  kicker: 'Max-heap',
  title: 'Which two are the heaviest right now?',
  intro: 'Take the <strong>two heaviest</strong> out, and put the difference back.',
  hook: "Two heaviest out, difference back in.",
  code: ['heap = [-s for s in stones]', 'while len(heap) > 1:', '    first, second = pop, pop', '    if first != second: push the difference', 'return the last stone, or 0'],
  quiz: { question: 'Stones 9, 9, 3. What is left?', options: ['0', '3', '9'], answer: 1, right: 'Correct. The two 9s destroy each other.', wrong: 'Not quite. Which two are smashed first?' },
  presets: [
    { label: 'six stones', s: [2, 7, 4, 1, 8, 1], expect: 1 },
    { label: 'nothing left', s: [5, 3, 2], expect: 0 },
  ],
  run({ s }: { s: number[] }, add) {
    let h = s.map((v, id) => ({ v, id })).sort((a, b) => b.v - a.v);
    const draw = (m: Record<number, State> = {}) => cells('stones, heaviest first', h.map((x) => x.v), m, { sub: false, keys: h.map((x) => x.id) });
    add(0, 'All stones go into the heap.', draw());
    while (h.length > 1) {
      const [a, b] = h;
      add(2, `The heaviest two are ${a.v} and ${b.v}.`, draw(at('on', 0, 1)));
      h = h.slice(2);
      if (a.v !== b.v) { a.v -= b.v; h = [...h, a].sort((x, y) => y.v - x.v); }
      add(3, a.v && h.includes(a) ? `${a.v} is left over. Put it back.` : 'Same weight, so both are gone.', draw(h.includes(a) ? at('alt', h.indexOf(a)) : {}));
    }
    const r = h[0]?.v ?? 0;
    add(4, h.length ? `One stone is left. It weighs ${r}.` : 'No stone is left. Return 0.', draw(at('ok', 0)));
    return r;
  },
});
