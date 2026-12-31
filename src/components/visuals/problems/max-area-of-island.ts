import { problem, grid, vars } from '../kit.ts';

export default problem({
  kicker: 'Flood fill',
  title: 'How much land lies behind each neighbour?',
  intro: 'Counted cells <strong>sink</strong>, so nobody counts them twice.',
  hook: "Flood it, count it, keep the largest.",
  code: ['def area(r, c):', '    if outside or grid[r][c] == 0: return 0', '    grid[r][c] = 0  # sink it', '    return 1 + area(all four neighbours)', 'return max(area(r, c) for every cell)'],
  quiz: { question: 'Do two cells that touch only at a corner belong together?', options: ['Yes', 'No'], answer: 1, right: 'Correct. Only the four sides count.', wrong: 'Not quite. Which four neighbours does the code ask?' },
  presets: [
    { label: 'two islands', g: ['1100', '0101', '0001', '0011'], expect: 4 },
    { label: 'only corners', g: ['101', '010', '101'], expect: 1 },
    { label: 'no land', g: ['000', '000'], expect: 0 },
  ],
  run({ g }: { g: string[] }, add) {
    const a = g.map((r) => [...r].map(Number));
    let best = 0, size = 0;
    const isle: string[] = [], done: string[] = [];
    const draw = (cur = '') => [grid('map', g.map((r) => [...r]), (r, c) => { const k = `${r},${c}`; return k === cur ? 'on' : isle.includes(k) ? 'alt' : done.includes(k) ? 'out' : a[r][c] ? 'ok' : ''; }), vars({ area: size, best })];
    add(4, 'Look for land, cell by cell.', ...draw());
    const area = (r: number, c: number): void => {
      if (!a[r]?.[c]) return;
      a[r][c] = 0; size++;
      add(2, `Land at row ${r}, column ${c}. Sink it. The area is ${size}.`, ...draw(`${r},${c}`));
      isle.push(`${r},${c}`);
      area(r + 1, c); area(r - 1, c); area(r, c + 1); area(r, c - 1);
    };
    a.forEach((row, r) => row.forEach((_, c) => {
      size = 0;
      area(r, c);
      if (!size) return;
      const up = size > best;
      best = Math.max(best, size);
      add(4, `No more land here. This island has ${size} cell${size > 1 ? 's' : ''}.${up ? ' The largest so far.' : ''}`, ...draw());
      done.push(...isle.splice(0));
    }));
    size = 0;
    add(4, best ? `The largest island has ${best} cell${best > 1 ? 's' : ''}.` : 'No land anywhere. Return 0.', ...draw());
    return best;
  },
});
