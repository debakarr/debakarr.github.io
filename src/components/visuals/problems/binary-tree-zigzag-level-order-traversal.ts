import { problem, at, cells, tree, type State } from '../kit.ts';

export default problem({
  kicker: 'Level by level',
  title: 'Does the direction change the search?',
  intro: 'The level is always read <strong>from left to right</strong>. Every second row is <strong>written down backwards</strong>.',
  hook: "Always walk the same way, only write differently.",
  code: ['level = [root]', 'while level:', '    values = the values of this level', '    rows.append(reversed if the row number is odd)', '    level = all children, from left to right', 'return rows'],
  quiz: { question: 'In which direction is row 3 written (counting from 0)?', options: ['Left to right', 'Right to left'], answer: 1, right: 'Correct. Odd rows are turned round.', wrong: 'Not quite. Row 0 goes from left to right, then it alternates.' },
  presets: [
    { label: 'three levels', t: [3, 9, 20, null, null, 15, 7], expect: [[3], [20, 9], [15, 7]] },
    { label: 'full tree', t: [1, 2, 3, 4, 5, 6, 7], expect: [[1], [3, 2], [4, 5, 6, 7]] },
  ],
  run({ t }: { t: (number | null)[] }, add) {
    const rows: number[][] = [], done: number[] = [];
    let level = [0];
    const draw = (m: State = 'on') => [tree('tree', t, { ...at('out', ...done), ...at(m, ...level) }), cells('level, from left to right', level.map((i) => t[i]), {}, { sub: false }), ...rows.map((r, k) => cells(`row ${k}`, r, k === rows.length - 1 ? () => 'ok' : {}, { sub: false }))];
    add(0, 'The first level is just the root.', ...draw());
    while (level.length) {
      const v = level.map((i) => t[i]!), back = rows.length % 2 === 1;
      rows.push(back ? v.reverse() : v);
      add(3, back ? `Row ${rows.length - 1} is odd: write it down backwards.` : `Row ${rows.length - 1} is even: write it down as it is.`, ...draw());
      done.push(...level);
      level = level.flatMap((i) => [2 * i + 1, 2 * i + 2]).filter((i) => t[i] != null);
      if (level.length) add(4, `The next level, again from left to right: ${level.map((i) => t[i]).join(', ')}.`, ...draw());
    }
    add(5, 'No more children. Done.', ...draw());
    return rows;
  },
});
