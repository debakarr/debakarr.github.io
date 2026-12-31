import { problem, grid } from '../kit.ts';

export default problem({
  kicker: 'Multi-source BFS',
  title: 'Which gate is heard first?',
  intro: 'All <strong>gates</strong> start at once. The first number that reaches a room is the smallest.',
  hook: "Start at the gates, not in the rooms.",
  code: ['queue = all gates', 'while queue:', '    r, c = queue.popleft()', '    for each neighbour that is still INF:', '        rooms[y][x] = rooms[r][c] + 1', '        queue.append((y, x))'],
  quiz: { question: 'Can a room get a smaller number later on?', options: ['Yes', 'No'], answer: 1, right: 'Correct. The rings arrive in order of distance.', wrong: 'Not quite. Could a nearer gate have been slower?' },
  presets: [
    { label: 'two gates', g: ['.#G.', '...#', '.#.#', 'G#..'], expect: [[3, -1, 0, 1], [2, 2, 1, -1], [1, -1, 2, -1], [0, -1, 3, 4]] },
    { label: 'locked room', g: ['G.#.', '..#.', '...#'], expect: [[0, 1, -1, 99], [1, 2, -1, 99], [2, 3, 4, -1]] },
  ],
  run({ g }: { g: string[] }, add) {
    const a = g.map((r) => [...r].map((x) => (x === '#' ? -1 : x === 'G' ? 0 : 99)));
    const draw = (d: number) => grid('rooms (■ wall, ∞ not reached)', a.map((r) => r.map((v) => (v === -1 ? '■' : v === 99 ? '∞' : v))), (y, x) => (a[y][x] === -1 ? 'out' : a[y][x] === 0 ? 'ok' : a[y][x] === 99 ? '' : a[y][x] === d ? 'on' : 'alt'));
    let ring = a.flatMap((r, y) => r.flatMap((v, x) => (v === 0 ? [[y, x]] : [])));
    add(0, `${ring.length} gate${ring.length > 1 ? 's go' : ' goes'} into the queue.`, draw(0));
    for (let d = 1; ring.length; d++) {
      const next: number[][] = [];
      for (const [r, c] of ring) for (const [y, x] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) if (a[y]?.[x] === 99) { a[y][x] = d; next.push([y, x]); }
      ring = next;
      if (next.length) add(4, `Ring ${d}: ${next.length} room${next.length > 1 ? 's are' : ' is'} ${d} step${d > 1 ? 's' : ''} from the nearest gate.`, draw(d));
    }
    const lost = a.flat().filter((v) => v === 99).length;
    add(1, `The queue is empty.${lost ? ` ${lost} room${lost > 1 ? 's' : ''} can't reach a gate and stay${lost > 1 ? '' : 's'} INF.` : ''}`, draw(-9));
    return a;
  },
});
