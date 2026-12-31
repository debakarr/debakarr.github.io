import { problem, grid, vars } from '../kit.ts';

export default problem({
  kicker: 'Search from the goal',
  title: 'Whose water reaches this ocean?',
  intro: 'Each ocean starts at its coast and <strong>climbs</strong>. The answer is where both arrive.',
  hook: "Start at the sea and climb.",
  code: ['def climb(coast):', '    reached = set(coast)', '    go to neighbours that are equal or higher', 'pacific = climb(top row + left column)', 'atlantic = climb(bottom row + right column)', 'return pacific & atlantic'],
  quiz: { question: 'You climb from height 4. Which neighbour can you step to?', options: ['3', '4 or more', 'Any'], answer: 1, right: 'Correct. Water from there can flow down, or level, to where you are.', wrong: 'Not quite. The water comes from there to you.' },
  presets: [
    { label: '3 × 3', h: [[1, 2, 3], [8, 9, 4], [7, 6, 5]], expect: [[0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]] },
    { label: 'valley', h: [[3, 3, 3], [3, 1, 3], [0, 2, 4]], expect: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1], [2, 2]] },
  ],
  run({ h }: { h: number[][] }, add) {
    const R = h.length, C = h[0].length, key = (r: number, c: number) => r * C + c;
    const P = new Set<number>(), A = new Set<number>();
    const draw = (cur = -1) => grid('heights', h, (r, c) => { const k = key(r, c); return k === cur ? 'on' : P.has(k) && A.has(k) ? 'ok' : P.has(k) || A.has(k) ? 'alt' : ''; });
    const climb = (set: Set<number>, coast: [number, number][], code: number, name: string) => {
      coast.forEach(([r, c]) => set.add(key(r, c)));
      add(code, `${name}: every cell on its coast drains straight into it.`, draw(), vars({ pacific: P.size, atlantic: A.size }));
      const q = [...coast];
      while (q.length) {
        const [r, c] = q.shift()!;
        for (const [y, x] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) if (h[y]?.[x] !== undefined && !set.has(key(y, x)) && h[y][x] >= h[r][c]) {
          set.add(key(y, x)); q.push([y, x]);
          add(2, `${name}: climb from ${h[r][c]} to ${h[y][x]}.`, draw(key(y, x)), vars({ pacific: P.size, atlantic: A.size }));
        }
      }
    };
    const row = (r: number) => h[0].map((_, c) => [r, c] as [number, number]), col = (c: number) => h.map((_, r) => [r, c] as [number, number]);
    climb(P, [...row(0), ...col(0).slice(1)], 3, 'Pacific');
    climb(A, [...row(R - 1), ...col(C - 1).slice(0, -1)], 4, 'Atlantic');
    const res = [...P].filter((k) => A.has(k)).sort((a, b) => a - b).map((k) => [Math.floor(k / C), k % C]);
    add(5, `${res.length} cells were reached by both oceans.`, draw());
    return res;
  },
});
