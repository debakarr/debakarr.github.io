import { problem, grid, type Value } from '../kit.ts';

export default problem({
  kicker: 'Breadth first search',
  title: 'Which ring touches the goal first?',
  intro: 'Go out in <strong>rings</strong>, in all eight directions. The number is the length of the path to that cell.',
  hook: "The first ring to touch the goal wins.",
  code: ['if start or goal is blocked: return -1', 'queue = [(0, 0, 1)]; seen = {(0, 0)}', 'take the next cell; is it the goal? return length', '    for each free neighbour not in seen:', '        seen.add(...); queue.append(length + 1)', 'return -1'],
  quiz: { question: 'All cells of a 3 × 3 grid are free. How long is the shortest path?', options: ['5', '3', '4'], answer: 1, right: 'Correct. Diagonally through the middle.', wrong: 'Not quite. Diagonal steps are allowed.' },
  presets: [
    { label: '3 × 3', g: [[0, 0, 0], [1, 1, 0], [1, 1, 0]], expect: 4 },
    { label: 'around walls', g: [[0, 1, 0, 0], [0, 1, 0, 1], [0, 0, 1, 0], [1, 0, 0, 0]], expect: 5 },
    { label: 'no way', g: [[0, 0, 1], [0, 1, 1], [1, 1, 0]], expect: -1 },
  ],
  run({ g }: { g: number[][] }, add) {
    const n = g.length, d: Value[][] = g.map((r) => r.map((v) => (v ? '■' : '')));
    const draw = (ring: number) => [grid('length of the path', d, (r, c) => (g[r][c] ? 'out' : d[r][c] === ring ? 'on' : d[r][c] !== '' ? 'ok' : r === n - 1 && c === n - 1 ? 'alt' : ''))];
    if (g[0][0] || g[n - 1][n - 1]) { add(0, 'Blocked. Return -1.', ...draw(0)); return -1; }
    d[0][0] = 1;
    add(1, 'The start is ring 1. The goal is at the bottom right.', ...draw(1));
    let ring: [number, number][] = [[0, 0]], len = 1;
    while (ring.length) {
      if (d[n - 1][n - 1] !== '') { add(2, `The goal is in ring ${len}. The shortest path has ${len} cells.`, ...draw(len)); return len; }
      const next: [number, number][] = [];
      len++;
      for (const [r, c] of ring) for (let y = r - 1; y <= r + 1; y++) for (let x = c - 1; x <= c + 1; x++) if (d[y]?.[x] === '') { d[y][x] = len; next.push([y, x]); }
      ring = next;
      if (ring.length) add(4, `Ring ${len}: ${ring.length} new cell${ring.length > 1 ? 's' : ''}.`, ...draw(len));
    }
    add(5, 'The wave gets no further, and the goal wasn\'t reached. Return -1.', ...draw(-1));
    return -1;
  },
});
