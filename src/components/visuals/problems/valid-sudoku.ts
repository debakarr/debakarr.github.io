import { problem, grid } from '../kit.ts';

export default problem({
  kicker: 'Hash set',
  title: 'Who has seen this digit already?',
  intro: 'Each digit is checked against its <strong>row</strong>, its <strong>column</strong> and its <strong>box</strong>.',
  hook: "Has this row, column or box seen it?",
  code: ['seen = set()', 'for each cell (r, c) with a digit:', '    facts = row r, column c, box (r // 3, c // 3)', '    if any fact is in seen: return False', '    seen |= facts', 'return True'],
  quiz: { question: 'Row 7, column 2. Which box?', options: ['(2, 0)', '(0, 2)', '(3, 1)'], answer: 0, right: 'Correct. 7 // 3 = 2 and 2 // 3 = 0: bottom left.', wrong: 'Not quite. Divide both by 3 and drop the rest.' },
  presets: [
    { label: 'valid', b: ['5...7....', '...1.5...', '.9....6..', '8...6....', '.........', '.......2.', '.6....2..', '....1....', '.......7.'], expect: true },
    { label: 'clash in a box', b: ['5...7....', '6..1.....', '.95......', '8...6....', '.........', '.........', '.........', '.........', '.........'], expect: false },
    { label: 'clash in a column', b: ['8...7....', '...1.....', '.........', '4........', '....2....', '.........', '8........', '.........', '.........'], expect: false },
  ],
  run({ b }: { b: string[] }, add) {
    const seen: [number, number, string][] = [];
    const same = (r: number, c: number, y: number, x: number) => y === r || x === c || (Math.floor(y / 3) === Math.floor(r / 3) && Math.floor(x / 3) === Math.floor(c / 3));
    const draw = (r: number, c: number, bad?: [number, number, string]) => grid('board', b.map((x) => [...x].map((v) => (v === '.' ? '' : v))), (y, x) => {
      if (r < 0) return '';
      if (y === r && x === c) return bad ? 'bad' : 'on';
      if (bad && bad[0] === y && bad[1] === x) return 'bad';
      return same(r, c, y, x) ? 'alt' : '';
    });
    add(0, 'Nothing seen yet.', draw(-1, -1));
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
      const d = b[r][c];
      if (d === '.') continue;
      const box = `(${Math.floor(r / 3)}, ${Math.floor(c / 3)})`;
      const hit = seen.find(([y, x, v]) => v === d && same(r, c, y, x));
      if (hit) { add(3, `Another ${d} in the same ${hit[0] === r ? 'row' : hit[1] === c ? 'column' : 'box'}. Return False.`, draw(r, c, hit)); return false; }
      add(4, `${d}: new in row ${r}, column ${c} and box ${box}. Remember it.`, draw(r, c));
      seen.push([r, c, d]);
    }
    add(5, 'No digit met itself. Return True.', draw(-1, -1));
    return true;
  },
});
