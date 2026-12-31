import { problem, cells, grid, type State } from '../kit.ts';

export default problem({
  kicker: 'Backtracking on a grid',
  title: 'What must happen when a path gets stuck?',
  intro: 'Highlighted cells are in use on the <strong>current path</strong>. Stepping back sets them free.',
  hook: "Mark it, try around, unmark it.",
  code: ['def walk(r, c, i):', '    if outside or board[r][c] != word[i]: return False', '    if i == len(word) - 1: return True', '    board[r][c] = "#"  # mark', '    found = walk(all 4 neighbours, i + 1)', '    board[r][c] = word[i]  # unmark', '    return found'],
  quiz: { question: 'Why does a flood fill not unmark its cells?', options: ['It only asks what is reachable', 'It forgets to', 'It uses a queue'], answer: 0, right: 'Correct. For reaching a cell, one visit is enough. Here the order of cells matters.', wrong: 'Not quite. What does a flood fill need to know about a cell?' },
  presets: [
    { label: 'SEE', b: ['ABCE', 'SFCS', 'ADEE'], w: 'SEE', expect: true },
    { label: 'ABCB', b: ['ABCE', 'SFCS', 'ADEE'], w: 'ABCB', expect: false },
    { label: 'must turn back', b: ['AAB', 'CAD'], w: 'AABD', expect: true },
  ],
  run({ b, w }: { b: string[]; w: string }, add) {
    const path: [number, number][] = [];
    const draw = (m: State) => [grid('board', b.map((r) => [...r]), (r, c) => (path.some(([y, x]) => y === r && x === c) ? m : '')), cells('word', [...w], (k) => (k < path.length ? m : ''), { sub: false })];
    add(0, `Look for a cell with ${w[0]}.`, ...draw(''));
    const walk = (r: number, c: number, i: number): boolean => {
      if (b[r]?.[c] !== w[i] || path.some(([y, x]) => y === r && x === c)) return false;
      path.push([r, c]);
      if (i === w.length - 1) { add(2, `${w[i]} is the last letter. Return True.`, ...draw('ok')); return true; }
      add(3, `${w[i]} fits. Mark it and look around for ${w[i + 1]}.`, ...draw('on'));
      if (walk(r + 1, c, i + 1) || walk(r - 1, c, i + 1) || walk(r, c + 1, i + 1) || walk(r, c - 1, i + 1)) return true;
      add(4, `No free ${w[i + 1]} next to this ${w[i]}. Stuck.`, ...draw('bad'));
      path.pop();
      add(5, `Unmark the ${w[i]} and step back.`, ...draw('on'));
      return false;
    };
    for (let r = 0; r < b.length; r++) for (let c = 0; c < b[0].length; c++) if (walk(r, c, 0)) return true;
    add(6, 'Every start has been tried. Return False.', ...draw(''));
    return false;
  },
});
