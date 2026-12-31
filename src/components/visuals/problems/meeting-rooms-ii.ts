import { problem, cells, spans } from '../kit.ts';

export default problem({
  kicker: 'Heap of end times',
  title: 'Which room becomes free first?',
  intro: 'Only the <strong>earliest</strong> end time matters. If that room is busy, all of them are.',
  hook: "Is the earliest room free yet?",
  code: ['busy_until = []  # min-heap of end times', 'for start, end in sorted(intervals):', '    if busy_until and busy_until[0] <= start:', '        heapq.heapreplace(busy_until, end)', '    else: heapq.heappush(busy_until, end)', 'return len(busy_until)'],
  quiz: { question: 'Rooms are busy until 9, 12 and 15. A meeting starts at 10. New room?', options: ['Yes', 'No'], answer: 1, right: 'Correct. The first room has been free since 9.', wrong: 'Not quite. Compare 10 with the smallest end time.' },
  presets: [
    { label: 'two rooms', list: [[0, 30], [5, 10], [15, 20]], expect: 2 },
    { label: 'rush hour', list: [[1, 6], [2, 4], [3, 9], [4, 7], [7, 10]], expect: 3 },
  ],
  run({ list }: { list: [number, number][] }, add) {
    const s = [...list].sort((x, y) => x[0] - y[0]);
    const max = Math.max(...s.map((x) => x[1])) + 1;
    const rooms: { name: string; end: number }[] = [];
    const where: string[] = [];
    const draw = (i: number, hot = '') => [
      spans('meetings by start time', s.map(([a, b], k) => ({ a, b, s: k === i ? 'on' : where[k] ? 'ok' : '', text: where[k] ? `${where[k]}: ${a}–${b}` : `${a}–${b}` })), max),
      cells('rooms, by the time they are free', rooms.map((r) => r.end), (k) => (rooms[k].name === hot ? 'on' : ''), { sub: (k) => rooms[k].name, keys: rooms.map((r) => r.name) }),
    ];
    add(0, 'No rooms in use.', ...draw(-1));
    s.forEach(([a, b], i) => {
      const first = rooms[0];
      if (first && first.end <= a) { const old = first.end; first.end = b; where[i] = first.name; rooms.sort((x, y) => x.end - y.end); add(3, `Room ${first.name} is free since ${old}. The ${a}–${b} meeting takes it.`, ...draw(i, first.name)); }
      else { const name = 'ABCDE'[rooms.length]; rooms.push({ name, end: b }); where[i] = name; rooms.sort((x, y) => x.end - y.end); add(4, first ? `Even the first room to be free is busy until ${first.end}. Open room ${name} for ${a}–${b}.` : `No room yet. Open room ${name} for ${a}–${b}.`, ...draw(i, name)); }
    });
    add(5, `${rooms.length} rooms are enough.`, ...draw(-1));
    return rooms.length;
  },
});
