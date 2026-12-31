import { problem, grid } from '../kit.ts';

export default problem({
  kicker: 'Flood from the edge',
  title: 'Who can reach the edge?',
  intro: 'Save everything connected to an <strong>O on the edge</strong>. What is left is surrounded.',
  hook: "Start at the edge and save what you reach.",
  code: ['stack = all cells on the edge', 'take a cell; if it holds "O":', '    board[r][c] = "S"  # safe', '    add its four neighbours', 'every "S" becomes "O", everything else "X"'],
  quiz: { question: 'Can an O in the very middle be safe?', options: ['No', 'Yes, through a chain of Os to the edge'], answer: 1, right: 'Correct. The flood follows the chain inward.', wrong: 'Not quite. What if its neighbours lead all the way to the edge?' },
  presets: [
    { label: 'one trapped', b: ['XXXX', 'XOOX', 'XXOX', 'XOXX'], expect: ['XXXX', 'XXXX', 'XXXX', 'XOXX'] },
    { label: 'chain to the edge', b: ['XXXXX', 'XOXOX', 'XOOXX', 'XXOXX'], expect: ['XXXXX', 'XOXXX', 'XOOXX', 'XXOXX'] },
  ],
  run({ b }: { b: string[] }, add) {
    const g = b.map((r) => [...r]), R = g.length, C = g[0].length;
    const draw = (cur = -1) => grid('board', g, (r, c) => (r * C + c === cur ? 'on' : g[r][c] === 'S' ? 'ok' : g[r][c] === 'O' ? 'alt' : 'out'));
    add(0, 'Which Os on the edge are there?', draw());
    const flood = (r: number, c: number, first: boolean) => {
      if (g[r]?.[c] !== 'O') return;
      g[r][c] = 'S';
      add(2, first ? `An O on the edge, at row ${r}, column ${c}. It is safe.` : `Its neighbour at row ${r}, column ${c} is connected, so it is safe too.`, draw(r * C + c));
      flood(r - 1, c, false); flood(r + 1, c, false); flood(r, c + 1, false); flood(r, c - 1, false);
    };
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (!r || !c || r === R - 1 || c === C - 1) flood(r, c, true);
    const left = g.flat().filter((x) => x === 'O').length;
    add(3, `Nobody else can be reached. ${left} O${left === 1 ? ' is' : 's are'} surrounded.`, draw());
    g.forEach((row, r) => row.forEach((x, c) => (g[r][c] = x === 'S' ? 'O' : 'X')));
    add(4, 'Flip the surrounded ones. The safe ones become O again.', grid('board', g, (r, c) => (g[r][c] === 'O' ? 'ok' : b[r][c] === 'O' ? 'on' : 'out')));
    return g.map((r) => r.join(''));
  },
});
