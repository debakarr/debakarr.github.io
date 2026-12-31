import { problem, cells, vars, type State } from '../kit.ts';

export default problem({
  kicker: 'Backtracking',
  title: 'Another one of these, or done with it for good?',
  intro: 'Choose in order: <strong>repeat</strong> the current number or move to a <strong>later</strong> one. Never go back.',
  hook: "Take it again, or leave it for good.",
  code: ['def pick(start, left):', '    if left == 0: found.append(path[:]); return', '    for i in range(start, len(candidates)):', '        if candidates[i] > left: break', '        path.append(candidates[i])', '        pick(i, left - candidates[i])', '        path.pop()'],
  quiz: { question: 'What if we called pick(i + 1, ...)?', options: ['Each number could be used only once', 'Nothing changes', 'It would loop forever'], answer: 0, right: 'Correct. Starting at i is what allows the same number again.', wrong: 'Not quite. Which numbers can the next call choose from?' },
  presets: [
    { label: '2 3 6 7 → 7', c: [2, 3, 6, 7], target: 7, expect: [[2, 2, 3], [7]] },
    { label: '3 5 → 8', c: [3, 5], target: 8, expect: [[3, 5]] },
  ],
  run({ c, target }: { c: number[]; target: number }, add) {
    const found: number[][] = [], path: number[] = [];
    const draw = (start: number, i: number, left: number, m: State = 'on') => [
      cells('candidates', c, (k) => (k === i ? m : k < start ? 'out' : ''), { sub: false }),
      cells('path', path, (k) => (left === 0 ? 'ok' : k === path.length - 1 ? 'on' : ''), { sub: false }),
      vars({ left, found: found.map((f) => `[${f}]`).join(' ') || 'none' }),
    ];
    const pick = (start: number, left: number) => {
      if (left === 0) { found.push([...path]); add(1, `Nothing left to pay. Save ${path.join(' + ')}.`, ...draw(start, -1, 0)); return; }
      for (let i = start; i < c.length; i++) {
        if (c[i] > left) { add(3, `${c[i]} is more than the ${left} that is left, and so is everything after it. Go back.`, ...draw(start, i, left, 'bad')); return; }
        path.push(c[i]);
        add(4, `Take ${c[i]}. ${left - c[i]} left.`, ...draw(start, i, left - c[i]));
        pick(i, left - c[i]);
        path.pop();
      }
    };
    add(0, `Start with nothing and ${target} to pay.`, ...draw(0, -1, target));
    pick(0, target);
    add(2, `All choices tried: ${found.length} combination${found.length === 1 ? '' : 's'}.`, ...draw(c.length, -1, target));
    return found;
  },
});
