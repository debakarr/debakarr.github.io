import { problem, at, cells, grid, vars } from '../kit.ts';

export default problem({
  kicker: 'Dijkstra on a grid',
  title: 'Where does the water get over first?',
  intro: 'Always take the <strong>lowest cell on the shore</strong>. The highest one you needed is the time.',
  hook: "Take the lowest cell you can reach.",
  code: ['heap = [top left cell]', 'height, r, c = heapq.heappop(heap)', 'time = max(time, height)', 'if it is the bottom right corner: return time', 'push all new neighbours'],
  quiz: { question: 'Two routes: heights 1, 9, 2 or heights 5, 6, 7. Which is better?', options: ['The first', 'The second'], answer: 1, right: 'Correct. You wait until 7, not until 9.', wrong: 'Not quite. Compare the highest cells, not the sums.' },
  presets: [
    { label: '3 × 3', g: [[0, 3, 8], [1, 7, 5], [2, 4, 6]], expect: 6 },
    { label: 'a ridge', g: [[0, 1, 7], [6, 8, 2], [5, 4, 3]], expect: 6 },
  ],
  run({ g }: { g: number[][] }, add) {
    const n = g.length;
    let heap: [number, number, number][] = [[g[0][0], 0, 0]], time = 0;
    const seen = new Set(['0,0']), wet = new Set<string>();
    const draw = (r = -1, c = -1) => [grid('heights', g, (y, x) => (y === r && x === c ? 'on' : wet.has(`${y},${x}`) ? 'ok' : seen.has(`${y},${x}`) ? 'alt' : '')), cells('shore, lowest first', heap.map((h) => h[0]).sort((a, b) => a - b), at('alt', 0), { sub: false }), vars({ time })];
    add(0, 'Start in the top left.', ...draw());
    for (;;) {
      heap.sort((a, b) => a[0] - b[0]);
      const [h, r, c] = heap.shift()!;
      const old = time;
      time = Math.max(time, h);
      wet.add(`${r},${c}`);
      if (r === n - 1 && c === n - 1) { add(3, `Height ${h} is the corner. The highest cell needed was ${time}.`, ...draw(r, c)); return time; }
      for (const [y, x] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) if (g[y]?.[x] !== undefined && !seen.has(`${y},${x}`)) { seen.add(`${y},${x}`); heap.push([g[y][x], y, x]); }
      add(4, `The lowest on the shore is ${h}. ${time > old ? `Wait until ${time}.` : time > h ? `The water is at ${time} already.` : ''} Its neighbours join the shore.`, ...draw(r, c));
    }
  },
});
