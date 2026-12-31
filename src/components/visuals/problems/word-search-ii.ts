import { problem, grid, table, type State } from '../kit.ts';

export default problem({
  kicker: 'Trie + backtracking',
  title: 'Does any word begin like this path?',
  intro: 'Every step on the board is also a step in the <strong>trie</strong>. No branch, no point in going on.',
  hook: "Walk the board and the trie together.",
  code: ['build a trie of all words', 'def walk(r, c, parent):', '    if the trie has no branch for this letter: return', '    if a word ends here: found.append(word)', '    mark the cell, walk the 4 neighbours, unmark it', 'start a walk from every cell'],
  quiz: { question: 'What does the trie save compared with one search per word?', options: ['Memory', 'Walking shared beginnings again', 'Marking cells'], answer: 1, right: 'Correct. Words that start alike are searched together.', wrong: 'Not quite. The trie costs memory. What do oath and oat have in common?' },
  presets: [
    { label: 'oat, tea', board: ['oat', 'bae'], words: ['oat', 'tea', 'tab'], expect: ['oat', 'tea'] },
    { label: 'nothing fits', board: ['ab', 'cd'], words: ['ad', 'bca'], expect: [] },
  ],
  run({ board, words }: { board: string[]; words: string[] }, add) {
    const R = board.length, C = board[0].length;
    const prefixes = new Set(words.flatMap((w) => [...w].map((_, i) => w.slice(0, i + 1))));
    const found: string[] = [], path: [number, number][] = [];
    const draw = (m: State, bad?: [number, number]) => [
      grid('board', board.map((r) => [...r]), (r, c) => (bad && bad[0] === r && bad[1] === c ? 'bad' : path.some(([y, x]) => y === r && x === c) ? m : '')),
      table('words', words.map((w) => [w, found.includes(w) ? '✓' : '·'])),
    ];
    add(0, 'All words go into one trie, so they can be searched together.', ...draw(''));
    const walk = (r: number, c: number, pre: string) => {
      const p = pre + board[r][c];
      if (!prefixes.has(p)) { if (pre) add(2, `"${p}": no word begins like this. Turn round.`, ...draw('on', [r, c])); return; }
      path.push([r, c]);
      const hit = words.includes(p) && !found.includes(p);
      if (hit) found.push(p);
      add(hit ? 3 : 4, hit ? `"${p}" is a word. Found it.` : `"${p}" is the start of a word. Go on.`, ...draw(hit ? 'ok' : 'on'));
      for (const [y, x] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) if (y >= 0 && y < R && x >= 0 && x < C && !path.some(([a, b]) => a === y && b === x)) walk(y, x, p);
      path.pop();
    };
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) walk(r, c, '');
    add(5, found.length ? `Every cell has been a start. Found: ${found.join(', ')}.` : 'Every cell has been a start, and no word fits.', ...draw(''));
    return found;
  },
});
