import { problem, grid, table } from '../kit.ts';

export default problem({
  kicker: 'Greedy counting',
  title: 'What frame does the most frequent task need?',
  intro: 'Each row has <strong>n + 1</strong> slots, so equal tasks in the same column are far enough apart.',
  hook: "The most frequent task builds the frame.",
  code: ['counts = Counter(tasks).values()', 'most = max(counts)', 'ties = how many tasks have that count', 'frame = (most - 1) * (n + 1) + ties', 'return max(len(tasks), frame)'],
  quiz: { question: 'A occurs 4 times, n = 3. How long at least?', options: ['12', '13', '16'], answer: 1, right: 'Correct. 3 rows of 4, and one last A.', wrong: 'Not quite. After the last A, no gap is needed.' },
  presets: [
    { label: 'AAA BBB, n = 2', tasks: 'AAABBB', n: 2, expect: 8 },
    { label: 'gaps filled', tasks: 'AAABBCD', n: 2, expect: 7 },
    { label: 'more than enough', tasks: 'AABBCCD', n: 1, expect: 7 },
  ],
  run({ tasks, n }: { tasks: string; n: number }, add) {
    const count: Record<string, number> = {};
    for (const c of tasks) count[c] = (count[c] ?? 0) + 1;
    const order = Object.entries(count).sort((a, b) => b[1] - a[1]);
    const most = order[0][1], ties = order.filter((o) => o[1] === most).length;
    const frame = (most - 1) * (n + 1) + ties, r = Math.max(tasks.length, frame);
    const rows: string[][] = Array.from({ length: most }, (_, i) => Array(i < most - 1 ? n + 1 : ties).fill(''));
    const draw = (hot = '') => [grid('schedule, read row by row', rows, (y, x) => (x >= rows[y].length ? 'out' : rows[y][x] === hot && hot ? 'on' : rows[y][x] ? 'ok' : '')), table('tasks', order, hot)];
    add(0, `Count the tasks. ${order[0][0]} is the most frequent, ${most} times.`, ...draw());
    add(3, `The frame: ${most - 1} row${most > 2 ? 's' : ''} of ${n + 1}, and ${ties} at the end. That is ${frame} slots.`, ...draw());
    let turn = 0;
    order.forEach(([c, k]) => {
      let k2 = k;
      if (k === most) { const col = order.findIndex((o) => o[0] === c); rows.forEach((row, y) => { if (y < most - 1 && col > n) row.push(c); else row[y < most - 1 ? col : col] = c; }); }
      else while (k2--) {
        const free = rows.slice(0, most - 1).findIndex((row) => row.includes(''));
        const row = free >= 0 && rows.slice(0, most - 1).some((x) => x.includes('') && !x.includes(c)) ? rows.slice(0, most - 1).find((x) => x.includes('') && !x.includes(c))! : rows[turn++ % (most - 1)];
        const at0 = row.indexOf('');
        if (at0 >= 0) row[at0] = c; else row.push(c);
      }
      add(3, k === most ? `${c} goes into every row, always in the same column.` : `${c} goes into different rows${rows.some((x) => x.length > n + 1) ? '. A row may get longer, the gaps only grow' : ''}.`, ...draw(c));
    });
    const idle = r - tasks.length;
    add(4, idle ? `max(${tasks.length}, ${frame}) = ${r}. ${idle} slot${idle > 1 ? 's' : ''} stay${idle > 1 ? '' : 's'} empty.` : `max(${tasks.length}, ${frame}) = ${r}. No idling at all.`, ...draw());
    return r;
  },
});
